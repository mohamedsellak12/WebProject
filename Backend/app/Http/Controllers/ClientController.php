<?php

namespace App\Http\Controllers;

use App\Models\Client;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(){
        $clients=Client::all();
        return response()->json(["clients"=>$clients]);
    }

    public function show($id){
        $client=Client::where('id',$id)->first();
        return response()->json(['client'=>$client]);
    }
    public function Favorits(){
        $user=auth()->user();
          if (!$user || !$user->client) {
            return response()->json(['error' => 'Client non authentifié'], 401);
        }

        $favoris = $user->client->favoris()->latest()->get();

      
        return response()->json($favoris);
    }
}
