<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Negocio extends Model
{
    use HasFactory;

    protected $table = 'negocios';

    protected $fillable = [
        'nombre',
        'descripcion',
        'foto_perfil',
        'categoria',
        'telefono',
        'email',
        'direccion',
    ];

    /**
     * Relación: Un negocio tiene muchos productos
     */
    public function productos()
    {
        return $this->hasMany(Producto::class, 'negocio_id');
    }

    /**
     * Obtener productos destacados del negocio
     */
    public function productosDestacados()
    {
        return $this->hasMany(Producto::class, 'negocio_id')->where('destacado', true);
    }
}
