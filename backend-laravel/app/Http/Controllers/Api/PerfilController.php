<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Usuario;
use App\Models\Favorito;
use App\Models\Resena;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class PerfilController extends Controller
{
    /**
     * RF03: Ver perfil del usuario autenticado
     * GET /api/perfil
     */
    public function index(Request $request)
    {
        $usuario = $request->user()->load(['tarjetas', 'favoritos.favoritable', 'resenas.reviewable']);

        return response()->json([
            'success' => true,
            'data' => $usuario
        ]);
    }

    /**
     * RF03: Actualizar perfil del usuario
     * PUT /api/perfil
     */
    public function update(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre' => 'sometimes|string|max:255',
            'telefono' => 'nullable|string|max:20',
            'foto_perfil' => 'nullable|image|max:2048', // 2MB max
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $usuario = $request->user();

        if ($request->hasFile('foto_perfil')) {
            // Eliminar foto anterior si existe
            if ($usuario->foto_perfil) {
                Storage::disk('public')->delete($usuario->foto_perfil);
            }

            // Guardar nueva foto
            $path = $request->file('foto_perfil')->store('uploads/perfiles', 'public');
            $usuario->foto_perfil = $path;
        }

        if ($request->has('nombre')) {
            $usuario->nombre = $request->nombre;
        }

        if ($request->has('telefono')) {
            $usuario->telefono = $request->telefono;
        }

        $usuario->save();

        return response()->json([
            'success' => true,
            'message' => 'Perfil actualizado exitosamente',
            'data' => $usuario
        ]);
    }

    /**
     * RF03: Obtener lugares favoritos del usuario
     * GET /api/perfil/favoritos
     */
    public function favoritos(Request $request)
    {
        $favoritos = $request->user()->favoritos()->with('favoritable')->get();

        return response()->json([
            'success' => true,
            'data' => $favoritos
        ]);
    }

    /**
     * RF03: Agregar a favoritos
     * POST /api/ perfil/favoritos
     */
    public function agregarFavorito(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'favoritable_id' => 'required|integer',
            'favoritable_type' => 'required|string|in:Arriendo,Producto',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar si ya existe
        $existente = Favorito::where('usuario_id', $request->user()->id)
            ->where('favoritable_id', $request->favoritable_id)
            ->where('favoritable_type', $request->favoritable_type)
            ->first();

        if ($existente) {
            return response()->json([
                'success' => false,
                'message' => 'Este item ya está en favoritos'
            ], 409);
        }

        $favorito = Favorito::create([
            'usuario_id' => $request->user()->id,
            'favoritable_id' => $request->favoritable_id,
            'favoritable_type' => $request->favoritable_type,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Agregado a favoritos',
            'data' => $favorito->load('favoritable')
        ], 201);
    }

    /**
     * RF03: Eliminar de favoritos
     * DELETE /api/perfil/favoritos/{id}
     */
    public function eliminarFavorito(Request $request, $id)
    {
        $favorito = Favorito::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$favorito) {
            return response()->json([
                'success' => false,
                'message' => 'Favorito no encontrado'
            ], 404);
        }

        $favorito->delete();

        return response()->json([
            'success' => true,
            'message' => 'Eliminado de favoritos'
        ]);
    }

    /**
     * RF03: Obtener reseñas dadas por el usuario
     * GET /api/perfil/resenas
     */
    public function resenas(Request $request)
    {
        $resenas = $request->user()->resenas()->with('reviewable')->get();

        return response()->json([
            'success' => true,
            'data' => $resenas
        ]);
    }
}
