<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tarjeta;
use App\Models\Transaccion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class TarjetaController extends Controller
{
    /**
     * RF05: Listar todas las tarjetas del usuario autenticado
     * GET /api/tarjetas
     */
    public function index(Request $request)
    {
        $tarjetas = $request->user()->tarjetas;

        return response()->json([
            'success' => true,
            'data' => $tarjetas
        ]);
    }

    /**
     * RF05: Agregar nueva tarjeta
     * POST /api/tarjetas
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nombre_tarjeta' => 'required|string|max:100',
            'numero_tarjeta' => 'required|string|size:19|unique:tarjetas', // Formato: 1234-5678-9012-3456
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $tarjeta = Tarjeta::create([
            'usuario_id' => $request->user()->id,
            'numero_tarjeta' => $request->numero_tarjeta,
            'nombre_tarjeta' => $request->nombre_tarjeta,
            'saldo_coins' => 0,
            'activa' => true,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Tarjeta agregada exitosamente',
            'data' => $tarjeta
        ], 201);
    }

    /**
     * RF05: Ver detalle de una tarjeta específica
     * GET /api/tarjetas/{id}
     */
    public function show(Request $request, $id)
    {
        $tarjeta = Tarjeta::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$tarjeta) {
            return response()->json([
                'success' => false,
                'message' => 'Tarjeta no encontrada'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $tarjeta
        ]);
    }

    /**
     * RF05: Recargar coins en una tarjeta
     * POST /api/tarjetas/{id}/recargar
     */
    public function recargar(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'monto' => 'required|numeric|min:1|max:1000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $tarjeta = Tarjeta::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$tarjeta) {
            return response()->json([
                'success' => false,
                'message' => 'Tarjeta no encontrada'
            ], 404);
        }

        if (!$tarjeta->activa) {
            return response()->json([
                'success' => false,
                'message' => 'La tarjeta está desactivada'
            ], 403);
        }

        DB::beginTransaction();
        try {
            // Actualizar saldo
            $tarjeta->saldo_coins += $request->monto;
            $tarjeta->save();

            // Registrar transacción
            $transaccion = Transaccion::create([
                'tarjeta_id' => $tarjeta->id,
                'tipo' => 'recarga',
                'monto' => $request->monto,
                'descripcion' => 'Recarga de coins',
                'fecha' => now(),
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Recarga exitosa',
                'data' => [
                    'tarjeta' => $tarjeta,
                    'transaccion' => $transaccion
                ]
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error al procesar la recarga: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * RF06: Historial de transacciones de todas las tarjetas del usuario
     * GET /api/transacciones?fecha_inicio=&fecha_fin=
     */
    public function transacciones(Request $request)
    {
        $query = Transaccion::whereHas('tarjeta', function ($q) use ($request) {
            $q->where('usuario_id', $request->user()->id);
        })->with('tarjeta');

        // RF06: Filtro por rango de fechas
        if ($request->has('fecha_inicio') && $request->has('fecha_fin')) {
            $query->whereBetween('fecha', [$request->fecha_inicio, $request->fecha_fin]);
        }

        $transacciones = $query->orderBy('fecha', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $transacciones
        ]);
    }

    /**
     * Desactivar/Activar tarjeta
     * PUT /api/tarjetas/{id}/toggle
     */
    public function toggle(Request $request, $id)
    {
        $tarjeta = Tarjeta::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$tarjeta) {
            return response()->json([
                'success' => false,
                'message' => 'Tarjeta no encontrada'
            ], 404);
        }

        $tarjeta->activa = !$tarjeta->activa;
        $tarjeta->save();

        return response()->json([
            'success' => true,
            'message' => 'Estado de tarjeta actualizado',
            'data' => $tarjeta
        ]);
    }
}
