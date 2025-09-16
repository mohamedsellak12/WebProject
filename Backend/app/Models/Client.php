<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Client extends Model
{
    use SoftDeletes ,HasFactory;
     protected $fillable = [
        'nom',
        'prenom',
        'user_id', 
        'telephone',
        'adresse'

    ];
    public function user(){
        return $this->belongsTo(User::class,'user_id');
     }

     public function commandes()
    {
    return $this->hasMany(Commande::class);
    }
    public function favoris()
{
    return $this->belongsToMany(Evenement::class, 'favorites')->withTimestamps();
}

    
}
