<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Organisateur;
use App\Models\User;
use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
     public function register(Request $request)
    {
        // 1. Validation des champs communs
    $commonRules = [
        'username' => 'required|unique:users',
        'email' => 'required|email|unique:users',
        'password' => 'required|min:6|confirmed',
        'role' => ['required', Rule::in(['admin', 'client', 'organisateur'])],
    ];

    // 2. Validation initiale
    $validated = $request->validate($commonRules);

    // 3. Ajouter validation conditionnelle selon le rôle
    $role = $request->role;

    if ($role === 'client') {
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'telephone' => 'required|string|max:20|unique:clients',
            'adresse' => 'required|string|max:255',
        ]);
    }

    if ($role === 'organisateur') {
        $request->validate([
            'entreprise' => 'required|string|max:255',
            'site_web' => 'nullable|max:255',
        ]);
    }

    // 4. Création de l'utilisateur
    $validated['password'] = Hash::make($validated['password']);
    $user = User::create($validated);

    // 5. Création du profil selon le rôle
    if ($role === 'client') {
        Client::create([
            'user_id' => $user->id,
            'nom' => $request->nom,
            'prenom' => $request->prenom,
            'telephone' => $request->telephone,
            'adresse' => $request->adresse,
        ]);
    }

    if ($role === 'organisateur') {
        Organisateur::create([
            'user_id' => $user->id,
            'entreprise' => $request->entreprise,
            'site_web' => $request->site_web,
        ]);
    }

    return response()->json([
        'token' => $user->createToken('api_token')->plainTextToken,
        'user'=>$user
    ], 201);
    }
    

     public function login(Request $request)
    {
        $user = User::where('email', $request->email)->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Les informations sont incorrectes.'],
            ]);
        }

        return response()->json(['token' => $user->createToken('api_token')->plainTextToken]);
    }

    public function me(Request $request)
    {
        $user=$request->user();
       
        return response()->json( $user->load(['client', 'organisateur']));
    }

    public function logout(Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnexion réussie']);
    }

    public function update(Request $request)
{
    $user =auth()->user();

    // Champs communs
    $validatedUser = $request->validate([
        'username' => 'required|string',
        'email' => 'required|email',
    ]);

    $user->update($validatedUser);

    // Cas client
    if ($user->isClient()) {
    $validatedClient = $request->validate([
        'client.nom' => 'required|string',
        'client.prenom' => 'required|string',
        'client.telephone' => 'nullable|string',
        'client.adresse' => 'nullable|string',
    ]);

    if ($user->client) {
        $user->client->update($validatedClient['client']);
    } else {
        $user->client()->create($validatedClient['client']);
    }
}

    // Cas organisateur
   if ($user->isOrganisateur()) {
    $validatedOrga = $request->validate([
        'organisateur.entreprise' => 'required|string',
        'organisateur.site_web' => 'nullable|url',
    ]);

    if ($user->organisateur) {
        $user->organisateur->update($validatedOrga['organisateur']);
    } else {
        $user->organisateur()->create($validatedOrga['organisateur']);
    }
}


    // admin : pas d'infos supplémentaires

    return response()->json([
        'message' => 'Profil mis à jour avec succès',
        'user' => $user->load(['client', 'organisateur']),
    ]);
}
public function updatePassword(Request $request){
    $user=auth()->user();

    $request->validate([
        'current_password'=>'required',
        'new_password'=>'required|confirmed|min:8'
    ]);

    if(!Hash::check($request->current_password,$user->password)){
         throw ValidationException::withMessages([
            'current_password' => ['Le mot de passe actuel est incorrect.'],
        ]);
    }
    $user->update([
        "password"=>Hash::make($request->new_password),
    ]);

    return response()->json([
        'message' => 'Mot de passe mis à jour avec succès.'
    ]);
}

}
