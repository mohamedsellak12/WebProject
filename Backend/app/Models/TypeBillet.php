<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TypeBillet extends Model
{
    use HasFactory,SoftDeletes;

    protected $fillable=[
        'evenement_id',
        'libelle',
        'prix',
        'nombre_places'
    ];


    public function evenement()
{
    return $this->belongsTo(Evenement::class);
}


   public function billets(){
       return $this->hasMany(Billet::class);
    }

}
