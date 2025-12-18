<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class Resena extends Model
{
    use HasFactory;

    protected $table = 'resenas';

    protected $fillable = [
        'usuario_id',
        'reviewable_id',
        'reviewable_type',
        'calificacion',
        'comentario',
    ];

    /**
     * Relación polimórfica: Una reseña puede ser de Arriendo, Producto o Transportista
     */
    public function reviewable(): MorphTo
    {
        return $this->morphTo();
    }

    public function usuario()
    {
        return $this->belongsTo(Usuario::class, 'usuario_id');
    }
}
