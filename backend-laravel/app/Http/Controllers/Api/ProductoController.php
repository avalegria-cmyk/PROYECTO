<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Producto;
use App\Models\Negocio;
use App\Models\Resena;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProductoController extends Controller
{
    /**
     * RF17, RF18: Listar productos con búsqueda y filtros
     * GET /api/productos?search=&categoria=
     */
    public function index(Request $request)
    {
        $query = Producto::query()->with(['fotos', 'negocio']);

        // Solo productos disponibles
        $query->where('disponible', true);

        // RF17: Búsqueda por texto
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nombre', 'like', "%{$search}%")
                    ->orWhere('descripcion', 'like', "%{$search}%");
            });
        }

        // RF18: Filtro por categoría (combox, goodtogo, restaurante, tienda, fiesta)
        if ($request->has('categoria')) {
            $query->where('categoria', $request->categoria);
        }

        // Filtro por rango de precio
        if ($request->has('precio_min')) {
            $query->where('precio', '>=', $request->precio_min);
        }
        if ($request->has('precio_max')) {
            $query->where('precio', '<=', $request->precio_max);
        }

        // Ordenar por destacados primero
        $query->orderBy('destacado', 'desc')
            ->orderBy('valoracion', 'desc');

        $productos = $query->paginate(12);

        return response()->json([
            'success' => true,
            'data' => $productos
        ]);
    }

    /**
     * RF19: Ver detalle completo de un producto
     * GET /api/productos/{id}
     */
    public function show($id)
    {
        $producto = Producto::with(['fotos', 'negocio', 'resenas.usuario'])->find($id);

        if (!$producto) {
            return response()->json([
                'success' => false,
                'message' => 'Producto no encontrado'
            ], 404);
        }

        if (!$producto->disponible) {
            return response()->json([
                'success' => false,
                'message' => 'Producto no disponible'
            ], 410);
        }

        return response()->json([
            'success' => true,
            'data' => $producto
        ]);
    }

    /**
     * RF19: Obtener reseñas de un producto
     * GET /api/productos/{id}/resenas
     */
    public function resenas($id)
    {
        $producto = Producto::find($id);

        if (!$producto) {
            return response()->json([
                'success' => false,
                'message' => 'Producto no encontrado'
            ], 404);
        }

        $resenas = $producto->resenas()->with('usuario')->get();

        return response()->json([
            'success' => true,
            'data' => $resenas
        ]);
    }

    /**
     * Agregar reseña a un producto
     * POST /api/productos/{id}/resenas
     */
    public function agregarResena(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'calificacion' => 'required|integer|min:1|max:5',
            'comentario' => 'nullable|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $producto = Producto::find($id);

        if (!$producto) {
            return response()->json([
                'success' => false,
                'message' => 'Producto no encontrado'
            ], 404);
        }

        // Verificar si ya dejó una reseña
        $existente = Resena::where('usuario_id', $request->user()->id)
            ->where('reviewable_id', $id)
            ->where('reviewable_type', 'Producto')
            ->first();

        if ($existente) {
            return response()->json([
                'success' => false,
                'message' => 'Ya has dejado una reseña para este producto'
            ], 409);
        }

        $resena = Resena::create([
            'usuario_id' => $request->user()->id,
            'reviewable_id' => $id,
            'reviewable_type' => 'Producto',
            'calificacion' => $request->calificacion,
            'comentario' => $request->comentario,
        ]);

        // Actualizar valoración promedio
        $promedioCalificacion = $producto->resenas()->avg('calificacion');
        $producto->valoracion = round($promedioCalificacion, 1);
        $producto->save();

        return response()->json([
            'success' => true,
            'message' => 'Reseña agregada exitosamente',
            'data' => $resena->load('usuario')
        ], 201);
    }

    /**
     * Obtener productos destacados
     * GET /api/productos/destacados
     */
    public function destacados()
    {
        $productos = Producto::where('destacado', true)
            ->where('disponible', true)
            ->with(['fotos', 'negocio'])
            ->orderBy('valoracion', 'desc')
            ->limit(10)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $productos
        ]);
    }

    /**
     * RF04: Ver perfil de negocio con sus productos
     * GET /api/negocios/{id}
     */
    public function verNegocio($id)
    {
        $negocio = Negocio::with([
            'productos' => function ($query) {
                $query->where('disponible', true)->with('fotos');
            }
        ])->find($id);

        if (!$negocio) {
            return response()->json([
                'success' => false,
                'message' => 'Negocio no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $negocio
        ]);
    }
}
