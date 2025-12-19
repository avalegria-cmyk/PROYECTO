<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Arriendo;
use App\Models\Resena;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArriendoController extends Controller
{
    /**
     * RF07: Listar arriendos con búsqueda, categorías y filtros
     * GET /api/arriendos?search=&categoria=&capacidad=&precio_min=&precio_max=&servicios_basicos=&wifi=&sector=
     */
    public function index(Request $request)
    {
        $query = Arriendo::query()->with('fotos');

        // RF07: Búsqueda por texto
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('titulo', 'like', "%{$search}%")
                    ->orWhere('descripcion', 'like', "%{$search}%")
                    ->orWhere('direccion', 'like', "%{$search}%");
            });
        }

        // RF07: Filtro por categoría
        if ($request->has('categoria')) {
            $query->where('categoria', $request->categoria);
        }

        // RF08: Filtro por capacidad
        if ($request->has('capacidad')) {
            $query->where('capacidad', '>=', $request->capacidad);
        }

        // RF08: Filtro por rango de precio
        if ($request->has('precio_min')) {
            $query->where('precio_mensual', '>=', $request->precio_min);
        }
        if ($request->has('precio_max')) {
            $query->where('precio_mensual', '<=', $request->precio_max);
        }

        // RF08: Filtro por servicios básicos
        if ($request->has('servicios_basicos')) {
            $query->where('servicios_basicos', $request->servicios_basicos == 'true' || $request->servicios_basicos == '1');
        }

        // RF08: Filtro por WiFi
        if ($request->has('wifi')) {
            $query->where('wifi', $request->wifi == 'true' || $request->wifi == '1');
        }

        // RF08: Filtro por sector
        if ($request->has('sector')) {
            $query->where('sector', 'like', "%{$request->sector}%");
        }

        // Ordenar por destacados primero, luego por valoración
        $query->orderBy('destacado', 'desc')
            ->orderBy('valoracion', 'desc');

        $arriendos = $query->paginate(12);

        return response()->json([
            'success' => true,
            'data' => $arriendos
        ]);
    }

    /**
     * RF09: Ver detalle completo de un arriendo
     * GET /api/arriendos/{id}
     */
    public function show($id)
    {
        $arriendo = Arriendo::with(['fotos', 'resenas.usuario'])->find($id);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $arriendo
        ]);
    }

    /**
     * RF09: Obtener reseñas de un arriendo
     * GET /api/arriendos/{id}/resenas
     */
    public function resenas($id)
    {
        $arriendo = Arriendo::find($id);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        $resenas = $arriendo->resenas()->with('usuario')->get();

        return response()->json([
            'success' => true,
            'data' => $resenas
        ]);
    }

    /**
     * Agregar reseña a un arriendo
     * POST /api/arriendos/{id}/resenas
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

        $arriendo = Arriendo::find($id);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        // Verificar si el usuario ya dejó una reseña
        $existente = Resena::where('usuario_id', $request->user()->id)
            ->where('reviewable_id', $id)
            ->where('reviewable_type', 'Arriendo')
            ->first();

        if ($existente) {
            return response()->json([
                'success' => false,
                'message' => 'Ya has dejado una reseña para este arriendo'
            ], 409);
        }

        $resena = Resena::create([
            'usuario_id' => $request->user()->id,
            'reviewable_id' => $id,
            'reviewable_type' => 'Arriendo',
            'calificacion' => $request->calificacion,
            'comentario' => $request->comentario,
        ]);

        // Actualizar valoración promedio del arriendo
        $promedioCalificacion = $arriendo->resenas()->avg('calificacion');
        $arriendo->valoracion = round($promedioCalificacion, 1);
        $arriendo->save();

        return response()->json([
            'success' => true,
            'message' => 'Reseña agregada exitosamente',
            'data' => $resena->load('usuario')
        ], 201);
    }


    /**
     * Obtener arriendos destacados
     * GET /api/arriendos/destacados
     */
    public function destacados()
    {
        $arriendos = Arriendo::where('destacado', true)
            ->with('fotos')
            ->orderBy('valoracion', 'desc')
            ->limit(10)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $arriendos
        ]);
    }

    /**
     * ADMIN: Crear nuevo arriendo
     * POST /api/admin/arriendos
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'titulo' => 'required|string|max:255',
            'descripcion' => 'required|string',
            'precio_mensual' => 'required|numeric|min:0',
            'capacidad' => 'required|integer|min:1',
            'categoria' => 'required|in:cuarto,departamento,casa,estudio,residencia',
            'sector' => 'required|string|max:255',
            'direccion' => 'nullable|string',
            'wifi' => 'boolean',
            'servicios_basicos' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $arriendo = Arriendo::create($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Arriendo creado exitosamente',
            'data' => $arriendo
        ], 201);
    }

    /**
     * ADMIN: Actualizar arriendo existente
     * PUT/PATCH /api/admin/arriendos/{id}
     */
    public function update(Request $request, $id)
    {
        $arriendo = Arriendo::find($id);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'titulo' => 'sometimes|string|max:255',
            'descripcion' => 'sometimes|string',
            'precio_mensual' => 'sometimes|numeric|min:0',
            'capacidad' => 'sometimes|integer|min:1',
            'categoria' => 'sometimes|in:cuarto,departamento,casa,estudio,residencia',
            'sector' => 'sometimes|string|max:255',
            'direccion' => 'nullable|string',
            'wifi' => 'boolean',
            'servicios_basicos' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $arriendo->update($request->all());

        return response()->json([
            'success' => true,
            'message' => 'Arriendo actualizado exitosamente',
            'data' => $arriendo
        ]);
    }

    /**
     * ADMIN: Eliminar arriendo
     * DELETE /api/admin/arriendos/{id}
     */
    public function destroy($id)
    {
        $arriendo = Arriendo::find($id);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        $arriendo->delete();

        return response()->json([
            'success' => true,
            'message' => 'Arriendo eliminado exitosamente'
        ]);
    }
}
