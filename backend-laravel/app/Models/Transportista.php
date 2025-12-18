<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transportista extends Model
{
    use HasFactory;

    protected $table = 'transportistas';

    protected $fillable = [
        'nombre',
        'telefono',
        'foto_perfil',
        'tipo_vehiculo',
        'placa',
        'descripcion_vehiculo',
        'valoracion',
        'disponible',
    ];

    protected $casts = [
        'valoracion' => 'decimal:1',
        'disponible' => 'boolean',
    ];

    public function viajes()
    {
        return $this->hasMany(Viaje::class, 'transportista_id');
    }

    public function resenas()
    {
        return $this->morphMany(Resena::class, 'reviewable');
    }
}
