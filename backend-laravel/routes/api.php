<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PerfilController;
use App\Http\Controllers\Api\TarjetaController;
use App\Http\Controllers\Api\ArriendoController;
use App\Http\Controllers\Api\ProductoController;
use App\Http\Controllers\Api\TransporteController;
use App\Http\Controllers\Api\CarritoController;



// ============================================
// AUTENTICACIÓN - RF01, RF02
// ============================================
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/login/google', [AuthController::class, 'loginGoogle']);
});

// ============================================
// RUTAS PROTEGIDAS (Requieren autenticación)
// ============================================
Route::middleware('auth:sanctum')->group(function () {

    // Autenticación
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // ============================================
    // PERFIL - RF03
    // ============================================
    Route::prefix('perfil')->group(function () {
        Route::get('/', [PerfilController::class, 'index']);
        Route::put('/', [PerfilController::class, 'update']);
        Route::get('/favoritos', [PerfilController::class, 'favoritos']);
        Route::post('/favoritos', [PerfilController::class, 'agregarFavorito']);
        Route::delete('/favoritos/{id}', [PerfilController::class, 'eliminarFavorito']);
        Route::get('/resenas', [PerfilController::class, 'resenas']);
    });

    // ============================================
    // TARJETAS Y TRANSACCIONES - RF05, RF06
    // ============================================
    Route::prefix('tarjetas')->group(function () {
        Route::get('/', [TarjetaController::class, 'index']);
        Route::post('/', [TarjetaController::class, 'store']);
        Route::get('/{id}', [TarjetaController::class, 'show']);
        Route::post('/{id}/recargar', [TarjetaController::class, 'recargar']);
        Route::put('/{id}/toggle', [TarjetaController::class, 'toggle']);
    });

    Route::get('/transacciones', [TarjetaController::class, 'transacciones']);

    // ============================================
    // ARRIENDOS - RF07, RF08, RF09, RF10  
    // ============================================
    // Rutas públicas (sin autenticación)
    Route::get('/arriendos/destacados', [ArriendoController::class, 'destacados']);
    Route::get('/arriendos/{id}/resenas', [\App\Http\Controllers\Api\ResenaController::class, 'getByArriendo']);
    Route::apiResource('arriendos', ArriendoController::class)->only(['index', 'show']);

    // Rutas que requieren autenticación para reseñas
    Route::post('/arriendos/{id}/resenas', [\App\Http\Controllers\Api\ResenaController::class, 'store']);
    Route::put('/resenas/{id}', [\App\Http\Controllers\Api\ResenaController::class, 'update']);
    Route::delete('/resenas/{id}', [\App\Http\Controllers\Api\ResenaController::class, 'destroy']);


    // ============================================
    // ADMINISTRACIÓN - Solo Admin
    // ============================================
    Route::middleware('admin')->prefix('admin')->group(function () {
        // CRUD de Arriendos
        Route::post('/arriendos', [ArriendoController::class, 'store']);
        Route::put('/arriendos/{id}', [ArriendoController::class, 'update']);
        Route::delete('/arriendos/{id}', [ArriendoController::class, 'destroy']);

        // Ver todas las reseñas
        Route::get('/resenas', [\App\Http\Controllers\Api\ResenaController::class, 'index']);
    });

    // ============================================
    // TRANSPORTE - RF11, RF12, RF13, RF14, RF15, RF16
    // ============================================
    Route::prefix('transportistas')->group(function () {
        Route::get('/', [TransporteController::class, 'index']);
        Route::get('/{id}', [TransporteController::class, 'show']);
        Route::post('/{id}/resenas', [TransporteController::class, 'agregarResena']);
    });

    Route::prefix('viajes')->group(function () {
        Route::post('/', [TransporteController::class, 'solicitarCarrera']);
        Route::get('/{id}', [TransporteController::class, 'verViaje']);
        Route::post('/{id}/aceptar-precio', [TransporteController::class, 'aceptarPrecio']);
        Route::put('/{id}/estado', [TransporteController::class, 'actualizarEstado']);
    });

    Route::get('/mis-viajes', [TransporteController::class, 'misViajes']);

    // ============================================
    // PRODUCTOS Y NEGOCIOS - RF04, RF17, RF18, RF19, RF20
    // ============================================
    Route::get('/productos/destacados', [ProductoController::class, 'destacados']);
    Route::get('/productos/{id}/resenas', [ProductoController::class, 'resenas']);
    Route::post('/productos/{id}/resenas', [ProductoController::class, 'agregarResena']);
    Route::apiResource('productos', ProductoController::class)->only(['index', 'show']);

    Route::get('/negocios/{id}', [ProductoController::class, 'verNegocio']);

    // ============================================
    // CARRITO Y PEDIDOS - RF21, RF22, RF23
    // ============================================
    Route::prefix('carrito')->group(function () {
        Route::get('/', [CarritoController::class, 'index']);
        Route::post('/', [CarritoController::class, 'agregar']);
        Route::put('/{id}', [CarritoController::class, 'actualizar']);
        Route::delete('/{id}', [CarritoController::class, 'eliminar']);
    });

    Route::prefix('pedidos')->group(function () {
        Route::post('/', [CarritoController::class, 'crearPedido']);
        Route::get('/{id}', [CarritoController::class, 'verPedido']);
        Route::get('/{id}/estado', [CarritoController::class, 'estadoPedido']);
        Route::put('/{id}/estado', [CarritoController::class, 'actualizarEstado']);
    });

    Route::get('/mis-pedidos', [CarritoController::class, 'misPedidos']);
});

// ============================================
// RUTA DE PRUEBA
// ============================================
Route::get('/ping', function () {
    return response()->json([
        'success' => true,
        'message' => 'Bacan City API is running!',
        'timestamp' => now(),
    ]);
});
