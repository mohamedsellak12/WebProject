<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Commande extends Model
{
    use HasFactory ,SoftDeletes;
    protected $fillable=[
        'client_id',
        'date_commande',
        'montant_total',
        'statut',
    ];



    public function paiement()
    {
        return $this->hasOne(Paiement::class);
    }

    public function billets(){
        return $this->hasMany(Billet::class);
    }

}
