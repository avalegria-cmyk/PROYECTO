<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FotoArriendo extends Model
{
    use HasFactory;

    protected $table = 'fotos_arriendos';

    protected $fillable = [
        'arriendo_id',
        'url',
        'orden',
    ];

    /**
     * Relación: Una foto pertenece a un arriendo
     */
    public function arriendo()
    {
        return $this->belongsTo(Arriendo::class, 'arriendo_id');
    }
}
