<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function compterUtilisateursParRole()
{
    $nbClients = User::where('role', 'client')->count();
    $nbOrganisateurs = User::where('role', 'organisateur')->count();

    return response()->json([
        'clients' => $nbClients,
        'organisateurs' => $nbOrganisateurs,
    ]);
}
}
