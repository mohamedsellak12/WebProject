<?php

namespace App\Http\Controllers;

use App\Models\Categorie;
use Illuminate\Http\Request;

class CategorieController extends Controller
{
    public function index(Request $request){
       $query = Categorie::query();

    if ($request->has('search')) {
        $search = $request->input('search');
        $query->where('nom', 'like', "%{$search}%");
    }

    $categories = $query->get();

    return response()->json($categories);
    }
    public function store(Request $request){
        $validations=$request->validate([
            'nom'=>'required|min:3|string',
            'description'=>'nullable |string '
        ]);

        $categorie=Categorie::create($validations);

        return response()->json([
            'message'=>'Categorie '.$categorie->nom.' créé avec succès ',
            'categorie'=>$categorie,
        ]);
    }
    public function update(Request $request ,$id){
        $categorie=Categorie::findOrFail($id);
        $validated = $request->validate([
        'nom' => 'required|string|min:4',
        'description' => 'nullable|string',
    ]);
    $categorie->update($validated);
    return response()->json([
        'message'=>'Categorie '.$categorie->nom.' modifiee avec succès',
         'categorie'=>$categorie
    ]);

    }
   public function destroy($id)
{
    $categorie = Categorie::find($id);
    
    if (!$categorie) {
        return response()->json(['message' => 'Catégorie introuvable'], 404);
    }

    $categorie->delete();

    return response()->json(['message' => 'Catégorie supprimée avec succès']);
}
}
