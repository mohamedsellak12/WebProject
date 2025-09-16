<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Categorie extends Model
{
    use HasFactory;

    protected $fillable=[
        'nom',
        'description'
    ];
    public function evenements(){
        $this->hasMany(Evenement::class);
    }
}
