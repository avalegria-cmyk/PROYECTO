<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Transportista;
use App\Models\Viaje;
use App\Models\Resena;
use App\Models\Tarjeta;
use App\Models\Transaccion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class TransporteController extends Controller
{
    /**
     * RF11: Listar transportistas con búsqueda y filtros
     * GET /api/transportistas?search=&tipo=&disponible=
     */
    public function index(Request $request)
    {
        $query = Transportista::query();

        // Búsqueda por nombre
        if ($request->has('search')) {
            $search = $request->search;
            $query->where('nombre', 'like', "%{$search}%");
        }

        // Filtro por tipo de vehículo
        if ($request->has('tipo')) {
            $query->where('tipo_vehiculo', $request->tipo);
        }

        // Solo transportistas disponibles por defecto
        if ($request->has('disponible')) {
            $query->where('disponible', $request->disponible == 'true' || $request->disponible == '1');
        } else {
            $query->where('disponible', true);
        }

        $transportistas = $query->orderBy('valoracion', 'desc')->get();

        return response()->json([
            'success' => true,
            'data' => $transportistas
        ]);
    }

    /**
     * RF12: Ver perfil de transportista con descripción y valoración
     * GET /api/transportistas/{id}
     */
    public function show($id)
    {
        $transportista = Transportista::with('resenas.usuario')->find($id);

        if (!$transportista) {
            return response()->json([
                'success' => false,
                'message' => 'Transportista no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $transportista
        ]);
    }

    /**
     * RF13: Solicitar carrera
     * POST /api/viajes
     */
    public function solicitarCarrera(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'transportista_id' => 'required|exists:transportistas,id',
            'origen' => 'required|string|max:500',
            'destino' => 'required|string|max:500',
            'precio' => 'required|numeric|min:0.01',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $transportista = Transportista::find($request->transportista_id);

        if (!$transportista->disponible) {
            return response()->json([
                'success' => false,
                'message' => 'El transportista no está disponible'
            ], 409);
        }

        $viaje = Viaje::create([
            'usuario_id' => $request->user()->id,
            'transportista_id' => $request->transportista_id,
            'origen' => $request->origen,
            'destino' => $request->destino,
            'precio' => $request->precio,
            'metodo_pago' => 'efectivo', // Por defecto, se cambia al aceptar
            'estado' => 'pendiente',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Carrera solicitada exitosamente',
            'data' => $viaje->load('transportista')
        ], 201);
    }

    /**
     * RF14: Aceptar precio y seleccionar método de pago
     * POST /api/viajes/{id}/aceptar-precio
     */
    public function aceptarPrecio(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'metodo_pago' => 'required|in:efectivo,coins',
            'tarjeta_id' => 'required_if:metodo_pago,coins|exists:tarjetas,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $viaje = Viaje::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->where('estado', 'pendiente')
            ->first();

        if (!$viaje) {
            return response()->json([
                'success' => false,
                'message' => 'Viaje no encontrado o ya procesado'
            ], 404);
        }

        DB::beginTransaction();
        try {
            // Si paga con coins, verificar saldo
            if ($request->metodo_pago == 'coins') {
                $tarjeta = Tarjeta::where('id', $request->tarjeta_id)
                    ->where('usuario_id', $request->user()->id)
                    ->where('activa', true)
                    ->first();

                if (!$tarjeta) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => 'Tarjeta no válida'
                    ], 400);
                }

                if ($tarjeta->saldo_coins < $viaje->precio) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => 'Saldo insuficiente. Saldo actual: ' . $tarjeta->saldo_coins
                    ], 400);
                }

                // Descontar del saldo
                $tarjeta->saldo_coins -= $viaje->precio;
                $tarjeta->save();

                // Registrar transacción
                Transaccion::create([
                    'tarjeta_id' => $tarjeta->id,
                    'tipo' => 'pago',
                    'monto' => $viaje->precio,
                    'descripcion' => 'Pago de viaje #' . $viaje->id,
                    'fecha' => now(),
                ]);

                $viaje->tarjeta_id = $tarjeta->id;
            }

            $viaje->metodo_pago = $request->metodo_pago;
            $viaje->estado = 'aceptado';
            $viaje->save();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Precio aceptado y pago procesado',
                'data' => $viaje->load(['transportista', 'tarjeta'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error al procesar el pago: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * RF15: Actualizar estado del viaje (solo transportista en producción, aquí simplificado)
     * PUT /api/viajes/{id}/estado
     */
    public function actualizarEstado(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'estado' => 'required|in:en_camino,ya_llegue,completado,cancelado',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $viaje = Viaje::find($id);

        if (!$viaje) {
            return response()->json([
                'success' => false,
                'message' => 'Viaje no encontrado'
            ], 404);
        }

        $viaje->estado = $request->estado;
        $viaje->save();

        return response()->json([
            'success' => true,
            'message' => 'Estado actualizado',
            'data' => $viaje
        ]);
    }

    /**
     * RF15: Obtener estado actual del viaje
     * GET /api/viajes/{id}
     */
    public function verViaje($id)
    {
        $viaje = Viaje::with(['transportista', 'usuario'])->find($id);

        if (!$viaje) {
            return response()->json([
                'success' => false,
                'message' => 'Viaje no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $viaje
        ]);
    }

    /**
     * Obtener viajes del usuario
     * GET /api/mis-viajes
     */
    public function misViajes(Request $request)
    {
        $viajes = Viaje::where('usuario_id', $request->user()->id)
            ->with('transportista')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $viajes
        ]);
    }

    /**
     * Agregar reseña a transportista
     * POST /api/transportistas/{id}/resenas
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

        $transportista = Transportista::find($id);

        if (!$transportista) {
            return response()->json([
                'success' => false,
                'message' => 'Transportista no encontrado'
            ], 404);
        }

        $resena = Resena::create([
            'usuario_id' => $request->user()->id,
            'reviewable_id' => $id,
            'reviewable_type' => 'Transportista',
            'calificacion' => $request->calificacion,
            'comentario' => $request->comentario,
        ]);

        // Actualizar valoración promedio
        $promedioCalificacion = $transportista->resenas()->avg('calificacion');
        $transportista->valoracion = round($promedioCalificacion, 1);
        $transportista->save();

        return response()->json([
            'success' => true,
            'message' => 'Reseña agregada exitosamente',
            'data' => $resena->load('usuario')
        ], 201);
    }
}
