<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Carrito;
use App\Models\Pedido;
use App\Models\DetallePedido;
use App\Models\Producto;
use App\Models\Tarjeta;
use App\Models\Transaccion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;

class CarritoController extends Controller
{
    /**
     * RF21: Ver carrito del usuario
     * GET /api/carrito
     */
    public function index(Request $request)
    {
        $carrito = Carrito::where('usuario_id', $request->user()->id)
            ->with('producto.fotos')
            ->get();

        $total = $carrito->sum(function ($item) {
            return $item->producto->precio * $item->cantidad;
        });

        return response()->json([
            'success' => true,
            'data' => [
                'items' => $carrito,
                'total' => $total
            ]
        ]);
    }

    /**
     * RF21: Agregar producto al carrito
     * POST /api/carrito
     */
    public function agregar(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'producto_id' => 'required|exists:productos,id',
            'cantidad' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $producto = Producto::find($request->producto_id);

        if (!$producto->disponible) {
            return response()->json([
                'success' => false,
                'message' => 'Producto no disponible'
            ], 410);
        }

        if ($producto->stock < $request->cantidad) {
            return response()->json([
                'success' => false,
                'message' => 'Stock insuficiente. Disponible: ' . $producto->stock
            ], 400);
        }

        // Verificar si ya existe en el carrito
        $itemCarrito = Carrito::where('usuario_id', $request->user()->id)
            ->where('producto_id', $request->producto_id)
            ->first();

        if ($itemCarrito) {
            // Actualizar cantidad
            $itemCarrito->cantidad += $request->cantidad;

            if ($itemCarrito->cantidad > $producto->stock) {
                return response()->json([
                    'success' => false,
                    'message' => 'Stock insuficiente. Disponible: ' . $producto->stock
                ], 400);
            }

            $itemCarrito->save();
        } else {
            // Crear nuevo item
            $itemCarrito = Carrito::create([
                'usuario_id' => $request->user()->id,
                'producto_id' => $request->producto_id,
                'cantidad' => $request->cantidad,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Producto agregado al carrito',
            'data' => $itemCarrito->load('producto')
        ]);
    }

    /**
     * Actualizar cantidad de un item del carrito
     * PUT /api/carrito/{id}
     */
    public function actualizar(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'cantidad' => 'required|integer|min:1',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $itemCarrito = Carrito::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$itemCarrito) {
            return response()->json([
                'success' => false,
                'message' => 'Item no encontrado en el carrito'
            ], 404);
        }

        if ($itemCarrito->producto->stock < $request->cantidad) {
            return response()->json([
                'success' => false,
                'message' => 'Stock insuficiente'
            ], 400);
        }

        $itemCarrito->cantidad = $request->cantidad;
        $itemCarrito->save();

        return response()->json([
            'success' => true,
            'message' => 'Cantidad actualizada',
            'data' => $itemCarrito->load('producto')
        ]);
    }

    /**
     * Eliminar producto del carrito
     * DELETE /api/carrito/{id}
     */
    public function eliminar(Request $request, $id)
    {
        $itemCarrito = Carrito::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$itemCarrito) {
            return response()->json([
                'success' => false,
                'message' => 'Item no encontrado'
            ], 404);
        }

        $itemCarrito->delete();

        return response()->json([
            'success' => true,
            'message' => 'Producto eliminado del carrito'
        ]);
    }

    /**
     * RF21, RF22: Crear pedido (checkout)
     * POST /api/pedidos
     */
    public function crearPedido(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'metodo_pago' => 'required|in:efectivo,coins,tarjeta',
            'tarjeta_id' => 'required_if:metodo_pago,coins,tarjeta|exists:tarjetas,id',
            'direccion_entrega' => 'required|string|max:500',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $carrito = Carrito::where('usuario_id', $request->user()->id)
            ->with('producto')
            ->get();

        if ($carrito->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'El carrito está vacío'
            ], 400);
        }

        // Calcular total
        $total = $carrito->sum(function ($item) {
            return $item->producto->precio * $item->cantidad;
        });

        DB::beginTransaction();
        try {
            // Si paga con tarjeta/coins, verificar saldo
            if (in_array($request->metodo_pago, ['coins', 'tarjeta'])) {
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

                if ($tarjeta->saldo_coins < $total) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => 'Saldo insuficiente. Saldo actual: ' . $tarjeta->saldo_coins
                    ], 400);
                }

                // Descontar del saldo
                $tarjeta->saldo_coins -= $total;
                $tarjeta->save();
            }

            // Crear pedido
            $pedido = Pedido::create([
                'usuario_id' => $request->user()->id,
                'total' => $total,
                'metodo_pago' => $request->metodo_pago,
                'tarjeta_id' => $request->metodo_pago != 'efectivo' ? $request->tarjeta_id : null,
                'estado' => 'en_preparacion',
                'direccion_entrega' => $request->direccion_entrega,
            ]);

            // Crear detalles del pedido y actualizar stock
            foreach ($carrito as $item) {
                DetallePedido::create([
                    'pedido_id' => $pedido->id,
                    'producto_id' => $item->producto_id,
                    'cantidad' => $item->cantidad,
                    'precio_unitario' => $item->producto->precio,
                ]);

                // Reducir stock
                $producto = Producto::find($item->producto_id);
                $producto->stock -= $item->cantidad;
                $producto->save();
            }

            // Registrar transacción si pagó con tarjeta
            if (in_array($request->metodo_pago, ['coins', 'tarjeta'])) {
                Transaccion::create([
                    'tarjeta_id' => $request->tarjeta_id,
                    'tipo' => 'pago',
                    'monto' => $total,
                    'descripcion' => 'Pago de pedido #' . $pedido->id,
                    'fecha' => now(),
                ]);
            }

            // Vaciar carrito
            Carrito::where('usuario_id', $request->user()->id)->delete();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Pedido creado exitosamente',
                'data' => $pedido->load('detalles.producto')
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error al procesar el pedido: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Ver detalle de un pedido
     * GET /api/pedidos/{id}
     */
    public function verPedido(Request $request, $id)
    {
        $pedido = Pedido::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->with(['detalles.producto.fotos', 'tarjeta'])
            ->first();

        if (!$pedido) {
            return response()->json([
                'success' => false,
                'message' => 'Pedido no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $pedido
        ]);
    }

    /**
     * RF23: Seguimiento de pedido (obtener estado)
     * GET /api/pedidos/{id}/estado
     */
    public function estadoPedido(Request $request, $id)
    {
        $pedido = Pedido::where('id', $id)
            ->where('usuario_id', $request->user()->id)
            ->first();

        if (!$pedido) {
            return response()->json([
                'success' => false,
                'message' => 'Pedido no encontrado'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => [
                'pedido_id' => $pedido->id,
                'estado' => $pedido->estado,
                'created_at' => $pedido->created_at,
                'updated_at' => $pedido->updated_at,
            ]
        ]);
    }

    /**
     * Listar pedidos del usuario
     * GET /api/mis-pedidos
     */
    public function misPedidos(Request $request)
    {
        $pedidos = Pedido::where('usuario_id', $request->user()->id)
            ->with('detalles.producto')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $pedidos
        ]);
    }

    /**
     * Actualizar estado del pedido (solo admin/negocio en producción)
     * PUT /api/pedidos/{id}/estado
     */
    public function actualizarEstado(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'estado' => 'required|in:en_preparacion,enviado,en_camino,entregado,cancelado',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'errors' => $validator->errors()
            ], 422);
        }

        $pedido = Pedido::find($id);

        if (!$pedido) {
            return response()->json([
                'success' => false,
                'message' => 'Pedido no encontrado'
            ], 404);
        }

        $pedido->estado = $request->estado;
        $pedido->save();

        return response()->json([
            'success' => true,
            'message' => 'Estado actualizado',
            'data' => $pedido
        ]);
    }
}
