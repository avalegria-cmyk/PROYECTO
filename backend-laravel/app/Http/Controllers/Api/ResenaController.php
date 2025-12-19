<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Resena;
use App\Models\Arriendo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResenaController extends Controller
{
    /**
     * ADMIN: Listar todas las reseñas
     * GET /api/admin/resenas
     */
    public function index()
    {
        $resenas = Resena::with(['usuario'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $resenas
        ]);
    }

    /**
     * Obtener reseñas de un arriendo específico
     * GET /api/arriendos/{id}/resenas
     */
    public function getByArriendo($arriendoId)
    {
        $arriendo = Arriendo::find($arriendoId);

        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        $resenas = Resena::where('reviewable_type', 'Arriendo')
            ->where('reviewable_id', $arriendoId)
            ->with(['usuario'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $resenas
        ]);
    }

    /**
     * Crear nueva reseña (usuarios autenticados)
     * POST /api/arriendos/{id}/resenas
     */
    public function store(Request $request, $arriendoId)
    {
        $validator = Validator::make($request->all(), [
            'calificacion' => 'required|integer|min:1|max:5',
            'comentario' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        // Verificar que el arriendo exista
        $arriendo = Arriendo::find($arriendoId);
        if (!$arriendo) {
            return response()->json([
                'success' => false,
                'message' => 'Arriendo no encontrado'
            ], 404);
        }

        // Crear reseña
        $resena = Resena::create([
            'usuario_id' => $request->user()->id,
            'reviewable_id' => $arriendoId,
            'reviewable_type' => 'Arriendo',
            'calificacion' => $request->calificacion,
            'comentario' => $request->comentario,
        ]);

        // Cargar relación de usuario
        $resena->load('usuario');

        return response()->json([
            'success' => true,
            'message' => 'Reseña creada exitosamente',
            'data' => $resena
        ], 201);
    }

    /**
     * Actualizar reseña (admin o dueño)
     * PUT /api/resenas/{id}
     */
    public function update(Request $request, $id)
    {
        $resena = Resena::find($id);

        if (!$resena) {
            return response()->json([
                'success' => false,
                'message' => 'Reseña no encontrada'
            ], 404);
        }

        // Verificar que sea el dueño de la reseña o admin
        if ($resena->usuario_id !== $request->user()->id && !$request->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'No tienes permiso para editar esta reseña'
            ], 403);
        }

        $validator = Validator::make($request->all(), [
            'calificacion' => 'sometimes|integer|min:1|max:5',
            'comentario' => 'sometimes|string|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $resena->update($request->only(['calificacion', 'comentario']));
        $resena->load('usuario');

        return response()->json([
            'success' => true,
            'message' => 'Reseña actualizada exitosamente',
            'data' => $resena
        ]);
    }

    /**
     * Eliminar reseña (admin o dueño)
     * DELETE /api/resenas/{id}
     */
    public function destroy(Request $request, $id)
    {
        $resena = Resena::find($id);

        if (!$resena) {
            return response()->json([
                'success' => false,
                'message' => 'Reseña no encontrada'
            ], 404);
        }

        // Verificar que sea el dueño de la reseña o admin
        if ($resena->usuario_id !== $request->user()->id && !$request->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'No tienes permiso para eliminar esta reseña'
            ], 403);
        }

        $resena->delete();

        return response()->json([
            'success' => true,
            'message' => 'Reseña eliminada exitosamente'
        ]);
    }
}
