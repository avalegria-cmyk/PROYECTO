<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Usuario extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * La tabla asociada con el modelo.
     *
     * @var string
     */
    protected $table = 'usuarios';

    /**
     * Los atributos que son asignables en masa.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'nombre',
        'email',
        'password',
        'google_id',
        'foto_perfil',
        'telefono',
        'rol', // Agregado para sistema de roles
    ];

    /**
     * Los atributos que deben estar ocultos para la serialización.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Los atributos que deben ser convertidos.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Verificar si el usuario es administrador
     */
    public function isAdmin(): bool
    {
        return $this->rol === 'admin';
    }

    /**
     * Relación: Un usuario tiene muchas tarjetas
     */
    public function tarjetas()
    {
        return $this->hasMany(Tarjeta::class, 'usuario_id');
    }

    /**
     * Relación: Un usuario tiene muchos favoritos (polimórfica)
     */
    public function favoritos()
    {
        return $this->hasMany(Favorito::class, 'usuario_id');
    }

    /**
     * Relación: Un usuario tiene muchas reseñas
     */
    public function resenas()
    {
        return $this->hasMany(Resena::class, 'usuario_id');
    }

    /**
     * Relación: Un usuario tiene muchos viajes
     */
    public function viajes()
    {
        return $this->hasMany(Viaje::class, 'usuario_id');
    }

    /**
     * Relación: Un usuario tiene muchos pedidos
     */
    public function pedidos()
    {
        return $this->hasMany(Pedido::class, 'usuario_id');
    }

    /**
     * Relación: Un usuario tiene un carrito (items del carrito)
     */
    public function carrito()
    {
        return $this->hasMany(Carrito::class, 'usuario_id');
    }
}
