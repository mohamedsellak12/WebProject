<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Billet extends Model
{
    use HasFactory , SoftDeletes;

   protected $fillable=[
    'type_billet_id',
    'commande_id',
    'code',
    'statut'
   ];

 
    public function commande()
    {
        return $this->belongsTo(Commande::class);
    }

   
    public function typeBillet() {
         return $this->belongsTo(TypeBillet::class);
    }

}
