<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Evenement extends Model
{
    use SoftDeletes ,HasFactory;

    protected $fillable = [
        'organisateur_id',
        'categorie_id',
        'titre',
        'description',
        'lieu',
        'date_debut',
        'date_fin',
        'image',
        'status',
    ];

    public function organisateur(){
        return $this->belongsTo(Organisateur::class,'organisateur_id');
    }
    public function categorie(){
        return $this->belongsTo(Categorie::class);
    }
    public function typesBillets()
{
    return $this->hasMany(TypeBillet::class);
}

public function aimesPar()
{
    return $this->belongsToMany(Client::class, 'favorites')->withTimestamps();
}




}
