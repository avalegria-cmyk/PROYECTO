<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Arriendo extends Model
{
    use HasFactory;

    protected $table = 'arriendos';

    protected $fillable = [
        'titulo',
        'descripcion',
        'precio_mensual',
        'capacidad',
        'categoria',
        'direccion',
        'sector',
        'latitud',
        'longitud',
        'servicios_basicos',
        'wifi',
        'caracteristicas',
        'valoracion',
        'destacado',
        'contacto_nombre',
        'contacto_telefono',
        'contacto_email',
    ];

    protected $casts = [
        'precio_mensual' => 'decimal:2',
        'servicios_basicos' => 'boolean',
        'wifi' => 'boolean',
        'caracteristicas' => 'array',
        'valoracion' => 'decimal:1',
        'destacado' => 'boolean',
        'latitud' => 'decimal:7',
        'longitud' => 'decimal:7',
    ];

    /**
     * Relación: Un arriendo tiene muchas fotos
     */
    public function fotos()
    {
        return $this->hasMany(FotoArriendo::class, 'arriendo_id')->orderBy('orden');
    }

    /**
     * Relación polimórfica: Un arriendo tiene muchas reseñas
     */
    public function resenas()
    {
        return $this->morphMany(Resena::class, 'reviewable');
    }

    /**
     * Relación polimórfica: Un arriendo puede estar en favoritos
     */
    public function favoritos()
    {
        return $this->morphMany(Favorito::class, 'favoritable');
    }
}
