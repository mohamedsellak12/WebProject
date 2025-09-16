<?php

namespace App\Http\Controllers;

use App\Events\EvenementCree;
use App\Models\Evenement;
use Carbon\Carbon;
// use Illuminate\Container\Attributes\Storage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage ;

class EvenementController extends Controller
{
    public function index(Request $request){
       $query= Evenement::with(['organisateur', 'categorie','typesBillets'])->latest();
       if($request->filled('categorie_id')){
        $query->where('categorie_id',$request->categorie_id);
       }
      if ($request->filled('search')) {
        $search = strtolower($request->search);

        $query->where(function ($q) use ($search) {
            $q->whereRaw('LOWER(titre) LIKE ?', ["%$search%"])
              ->orWhereRaw('LOWER(description) LIKE ?', ["%$search%"])
              ->orWhereRaw('LOWER(lieu) LIKE ?', ["%$search%"]);
        });
    }
   if ($request->filled('date_range')) {
        $now = Carbon::now();

        if ($request->date_range === 'semaine') {
            $start = $now->copy()->startOfWeek();
            $end = $now->copy()->endOfWeek();

            $query->whereBetween('date_debut', [$start, $end]);

        } elseif ($request->date_range === 'mois') {
            $start = $now->copy()->startOfMonth();
            $end = $now->copy()->endOfMonth();
            $query->whereBetween('date_debut', [$start, $end]);
        }
    }
       
       $evenements=$query->where('status','valide')->get();
       return response()->json($evenements);
    }

    public function getEventsNoValide(){
        $query=Evenement::with(['organisateur','typesBillets','categorie']);
        $evenements=$query->orderBy('created_at','desc');
        return response()->json($evenements->where('status','en_attente')->get());
    }

    public function store(Request $request)
{
    $validated = $request->validate([
        'titre' => 'required|string|max:255',
        'description' => 'required|string',
        'date_debut' => 'required|date',
        'date_fin' => 'required|date|after_or_equal:date_debut',
        'lieu' => 'required|string|max:255',
        'categorie_id' => 'nullable|exists:categories,id',
        'image'=>'nullable|image|max:2048',
        'types_billets' => 'required|array|min:1',
        'types_billets.*.libelle' => 'required|string',
        'types_billets.*.prix' => 'required|numeric|min:0',
        'types_billets.*.nombre_places' => 'required|integer|min:1',
    ]);

     
   

    $user=Auth::user();
    if (!$user->organisateur) {
    return response()->json(['error' => 'Cet utilisateur n\'est pas un organisateur.'], 403);
        }
    if ($request->hasFile('image')) {
        $imagePath = $request->file('image')->store('evenements', 'public');
        $validated['image'] = $imagePath;
    }
    $evenement = Evenement::create([
        'organisateur_id' => $user->organisateur->id,
        'titre' => $validated['titre'],
        'description' => $validated['description'],
        'date_debut' => $validated['date_debut'],
        'date_fin' => $validated['date_fin'],
        'lieu' => $validated['lieu'],
        'categorie_id' => $validated['categorie_id'] ?? null,
        'image'=>$validated['image']??null
    ]);

    foreach ($validated['types_billets'] as $billet) {
        $evenement->typesBillets()->create($billet);
    }
    // event(new EvenementCree($evenement));

    return response()->json([
        'message' => 'Événement créé avec succès avec ses types de billets.',
        'evenement' => $evenement->load('typesBillets'),
    ]);
}

public function update(Request $request, $id)
{
    $validated = $request->validate([
        'titre' => 'required|string|max:255',
        'description' => 'required|string',
        'date_debut' => 'required|date',
        'date_fin' => 'required|date|after_or_equal:date_debut',
        'lieu' => 'required|string|max:255',
        'categorie_id' => 'nullable|exists:categories,id',
        'image' => 'nullable|image|max:2048',
        'current_image' => 'nullable|string',
        'types_billets' => 'required|array|min:1',
        'types_billets.*.libelle' => 'required|string',
        'types_billets.*.prix' => 'required|numeric|min:0',
        'types_billets.*.nombre_places' => 'required|integer|min:1',
    ]);

    $evenement = Evenement::find($id);
    if(!$evenement){
        return response()->json(['message'=>'evenement non trouvee']);
    }

    if ($request->hasFile('image')) {
        $imagePath = $request->file('image')->store('evenements', 'public');
        $validated['image'] = $imagePath;
        
         if ($evenement->image && Storage::disk('public')->exists($evenement->image)) {
            Storage::disk('public')->delete($evenement->image);
        }
    } else if ($request->filled('current_image')) {
        // Si pas de nouveau fichier, garder l'image actuelle
        $validated['image'] = $request->input('current_image');
    } else {
        // Pas d'image fournie, possible action selon ta logique
        $validated['image'] = null; // ou laisse comme avant
    }


    $evenement->update([
        'titre' => $validated['titre'],
        'description' => $validated['description'],
        'date_debut' => $validated['date_debut'],
        'date_fin' => $validated['date_fin'],
        'lieu' => $validated['lieu'],
        'categorie_id' => $validated['categorie_id'] ?? null,
        'image' => $validated['image'] ?? $evenement->image,
    ]);

    // Suppression des anciens billets
    $evenement->typesBillets()->delete();

    // Ajout des nouveaux billets
    foreach ($validated['types_billets'] as $billet) {
        $evenement->typesBillets()->create($billet);
    }

    return response()->json([
        'message' => 'Événement mis à jour avec succès.',
        'evenement' => $evenement->load('typesBillets'),
    ]);
}
public function show($id){
    $evenement = Evenement::with('typesBillets', 'organisateur')->findOrFail($id);
    $client = Auth::user()?->client;

    $isLiked = false;

    if ($client) {
        $isLiked = $client->favoris()->where('evenement_id', $evenement->id)->exists();
    }

    return response()->json([
        ...$evenement->toArray(),
        'isLiked' => $isLiked
    ]);
}

public function organisateurShow($id){
    $evenement=Evenement::find($id);
    if(!$evenement){
        return response()->json(['message'=>'evenement non trouvee']);

    }
    return response()->json($evenement->load(['typesBillets','categorie','organisateur']));
}

public function getOrganisateurEvenements(){

    $user=auth()->user();
    $query=Evenement::with(['typesBillets','categorie']);
    $events=$query->where('organisateur_id',$user->organisateur->id)
    ->orderBy('created_at','desc')
    ->get();
    return response()->json($events);

}



public function destroy($id){

    $event=Evenement::find($id);
    if(!$event){
         return response()->json(['message' => 'Événement introuvable.'], 404);
    }

    $event->delete();
    return response()->json(['message' => 'Événement supprimé avec succès.'], 200);
}


public function valider($id){
    $evenement=Evenement::find($id);
    if(!$evenement){
        return response()->json(['message'=>'Événement introuvable.'],404);
    }
    $evenement->status='valide';
    $evenement->save();
    return response()->json(['message'=>'Événement validé avec succès']);
}

public function refuser($id){
    $evenement=Evenement::find($id);
    if(!$evenement){
        return response()->json(['message'=>'Événement introuvable.'],404);
    }
    $evenement->status='annule';
    $evenement->save();
    return response()->json(['message'=>'Événement annulé avec succès']);
}
public function countEnAttente()
{
    $count = Evenement::where('status', 'en_attente')->count();

    return response()->json(['count' => $count]);
}
public function countValider()
{
    $count = Evenement::where('status', 'valide')->count();
    return response()->json(['count' => $count]);
}

public function countEventsDisponible(){
    $maintenant=Carbon::now();
   $nombre = Evenement::with('typesBillets.billets','categorie')
        ->get()
        ->filter(function ($evenement) use ($maintenant){
            if($evenement->status!="valide"){
                return false ;
            }
            if ($evenement->date_fin < $maintenant) {
                return false;
            }
            $quantiteTotale = $evenement->typesBillets->sum('nombre_places');
            $billetsVendus = $evenement->typesBillets->sum(function ($typeBillet) {
                return $typeBillet->billets->count();
            });
            return $billetsVendus < $quantiteTotale;
        })
        ->count();

    return response()->json(['evenements_disponibles' => $nombre]);
}

public function evenementsRecents()
{
    $evenements = Evenement::orderBy('created_at', 'desc')
        ->take(5) // par exemple, les 5 derniers
        ->get();

    return response()->json($evenements);
}
public function getNumberOfAllEvents(){
    $nbEvents=Evenement::all();

    return response()->json([
        'count'=>$nbEvents->count()
    ]);

}

public function toggleFavori(Request $request, $evenementId)
{
    $user = auth()->user();

    if (!$user || !$user->client) {
        return response()->json(['error' => 'Client non authentifié.'], 401);
    }

    $client = $user->client;
    $evenement = Evenement::findOrFail($evenementId);

    if ($client->favoris()->where('evenement_id', $evenementId)->exists()) {
        // Déjà aimé → on retire
        $client->favoris()->detach($evenementId);

        return response()->json([
            'message' => 'Événement retiré des favoris.',
            'liked' => false
        ]);
    } else {
        // Pas encore aimé → on ajoute
        $client->favoris()->attach($evenementId);

        return response()->json([
            'message' => 'Événement ajouté aux favoris.',
            'liked' => true
        ]);
    }
}




}
