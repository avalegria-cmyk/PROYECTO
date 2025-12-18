<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Tarjeta extends Model
{
    use HasFactory;

    protected $table = 'tarjetas';

    protected $fillable = [
        'usuario_id',
        'numero_tarjeta',
        'nombre_tarjeta',
        'saldo_coins',
        'activa',
    ];

    protected $casts = [
        'saldo_coins' => 'decimal:2',
        'activa' => 'boolean',
    ];

    /**
     * Relación: Una tarjeta pertenece a un usuario
     */
    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }

    /**
     * Relación: Una tarjeta tiene muchas transacciones
     */
    public function transacciones()
    {
        return $this->hasMany(Transaccion::class, 'tarjeta_id');
    }
}
