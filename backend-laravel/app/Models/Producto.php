<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Producto extends Model
{
    use HasFactory;

    protected $table = 'productos';

    protected $fillable = [
        'negocio_id',
        'nombre',
        'descripcion',
        'precio',
        'categoria',
        'stock',
        'valoracion',
        'destacado',
        'disponible',
    ];

    protected $casts = [
        'precio' => 'decimal:2',
        'valoracion' => 'decimal:1',
        'destacado' => 'boolean',
        'disponible' => 'boolean',
    ];

    /**
     * Relación: Un producto pertenece a un negocio
     */
    public function negocio()
    {
        return $this->belongsTo(Negocio::class, 'negocio_id');
    }

    /**
     * Relación: Un producto tiene muchas fotos
     */
    public function fotos()
    {
        return $this->hasMany(FotoProducto::class, 'producto_id')->orderBy('orden');
    }

    /**
     * Relación polimórfica: Un producto tiene muchas reseñas
     */
    public function resenas()
    {
        return $this->morphMany(Resena::class, 'reviewable');
    }

    /**
     * Relación polimórfica: Un producto puede estar en favoritos
     */
    public function favoritos()
    {
        return $this->morphMany(Favorito::class, 'favoritable');
    }
}
