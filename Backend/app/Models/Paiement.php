<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Paiement extends Model
{
    use HasFactory ,SoftDeletes ;
    protected $fillable=[
        'commande_id',
        'mode_paiement',
        'montant',
        'date_paiement',
        'statut',
    ];


    public function commande(){
        return $this->belongsTo(Commande::class);
    }



}
