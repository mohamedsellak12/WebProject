<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Organisateur extends Model
{
    use SoftDeletes,HasFactory;
     protected $fillable=[
        'user_id',
        'entreprise',
        'site_web'
     ];

     public function user(){
        return $this->belongsTo(User::class,'user_id');
     }

     public function evenements(){
      $this->hasMany(Evenement::class);
     }

}
