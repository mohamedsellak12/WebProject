<?php

namespace App\Http\Controllers;

use App\Models\Billet;
use App\Models\Commande;
use App\Models\TypeBillet;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CommandeController extends Controller
{
    public function reserver(Request $request)
{
    $user=auth()->user();
    if (!$user) {
        return response()->json(['error' => 'Utilisateur non authentifié.'], 401);
    }
    $request->validate([
        'billets' => 'required|array',
        'billets.*.type_billet_id' => 'required|exists:type_billets,id',
        'billets.*.quantite' => 'required|integer|min:1'
    ]);

    DB::beginTransaction();

    try {
        $montantTotal = 0;

        // Préchargement des types de billets pour éviter les requêtes multiples
        $typesBillets = TypeBillet::whereIn('id', collect($request->billets)->pluck('type_billet_id'))->get()->keyBy('id');

        // Vérification des quantités disponibles et calcul du montant
        foreach ($request->billets as $item) {
            $typeBillet = $typesBillets[$item['type_billet_id']] ?? null;

            if (!$typeBillet) {
                throw new \Exception("Type de billet introuvable.");
            }

            if ($item['quantite'] > $typeBillet->nombre_places) {
                throw new \Exception("Il ne reste que {$typeBillet->nombre_places} places pour le type de billet : {$typeBillet->libelle}.");
            }

            $montantTotal += $typeBillet->prix * $item['quantite'];
        }

        // Création de la commande
        $commande = Commande::create([
            'client_id' => $user->client->id,
            'date_commande' => now(),
            'montant_total' => $montantTotal,
            'statut' => 'en_attente'
        ]);

        // Création des billets + mise à jour des quantités
        foreach ($request->billets as $item) {
            $typeBillet = $typesBillets[$item['type_billet_id']];

            // Décrémenter la quantité disponible
            $typeBillet->decrement('nombre_places', $item['quantite']);

            for ($i = 0; $i < $item['quantite']; $i++) {
                Billet::create([
                    'commande_id' => $commande->id,
                    'type_billet_id' => $typeBillet->id,
                    'code' => $this->generateUniqueCode(),
                    'statut' => 'valide'
                ]);
            }
        }

        DB::commit();

        return response()->json([
            'message' => 'Réservation effectuée avec succès.',
            'commande_id' => $commande->id
        ], 201);

    } catch (\Exception $e) {
        DB::rollBack();
        return response()->json([
            'error' => 'Erreur lors de la réservation.',
            'details' => $e->getMessage()
        ], 500);
    }
}
public function annulerReservation(Request $request, $commandeId)
{
    $user = auth()->user();
    if (!$user) {
        return response()->json(['error' => 'Utilisateur non authentifié.'], 401);
    }

    // Récupérer la commande du client
    $commande = Commande::where('id', $commandeId)
        ->where('client_id', $user->client->id)
        ->first();

    if (!$commande) {
        return response()->json(['error' => 'Commande non trouvée.'], 404);
    }

    // Vérifier si la commande est annulable (par exemple statut "en_attente" ou "validée")
    if ($commande->statut == 'annulee') {
        return response()->json(['message' => 'La commande est déjà annulée.'], 400);
    }

    DB::beginTransaction();

    try {
        // Récupérer tous les billets liés à cette commande
        $billets = Billet::where('commande_id', $commande->id)->get();

        // Pour chaque billet, on restitue les places aux types de billets
        foreach ($billets as $billet) {
            $typeBillet = TypeBillet::find($billet->type_billet_id);
            if ($typeBillet) {
                $typeBillet->increment('nombre_places', 1);
            }
            // Optionnel: changer le statut du billet ou le supprimer
            $billet->statut = 'annule';
            $billet->save();
        }

        // Modifier le statut de la commande en 'annulee'
        $commande->statut = 'annulee';
        $commande->save();

        DB::commit();

        return response()->json([
            'message' => 'Réservation annulée avec succès.',
            'commande_id' => $commande->id
        ]);

    } catch (\Exception $e) {
        DB::rollBack();
        return response()->json([
            'error' => 'Erreur lors de l\'annulation de la réservation.',
            'details' => $e->getMessage()
        ], 500);
    }
}


private function generateUniqueCode()
{
    do {
        $code = strtoupper(Str::random(10));
    } while (Billet::where('code', $code)->exists());

    return $code;
}


public function mesReservations(Request $request)
{
    $user = auth()->user();

    if (!$user->client) {
        return response()->json(['error' => 'Client non trouvé.'], 404);
    }

    $clientId = $user->client->id;

    $commandes = Commande::with(['billets.typeBillet.evenement'])
        ->where('client_id', $clientId)
        ->orderBy('date_commande', 'desc')
        ->get();

    // Transformer la réponse
    $reservations = $commandes->map(function ($commande) {
        $billet = $commande->billets->first();
        $evenement = $billet?->typeBillet?->evenement;

        return [
            'id' => $commande->id,
            'ref' => $billet?->code ?? 'N/A',
            'date' => $commande->date_commande,
            'evenement' => $evenement?->titre ?? 'Événement inconnu',
            'montant' => number_format($commande->montant_total, 2, ',', ' ') . ' MAD',
            'etat' => $commande->statut,
        ];
    });

    return response()->json($reservations);
}
public function mesReservationsRecent(Request $request)
{
    $user = auth()->user();

    if (!$user->client) {
        return response()->json(['error' => 'Client non trouvé.'], 404);
    }

    $clientId = $user->client->id;

    $commandes = Commande::with(['billets.typeBillet.evenement'])
        ->where('client_id', $clientId)
        ->orderBy('date_commande', 'desc')
        ->take(3)
        ->get();

    // Transformer la réponse
    $reservations = $commandes->map(function ($commande) {
        $billet = $commande->billets->first();
        $evenement = $billet?->typeBillet?->evenement;

        return [
            'id' => $commande->id,
            'ref' => $billet?->code ?? 'N/A',
            'date' => $commande->date_commande,
            'evenement' => $evenement?->titre ?? 'Événement inconnu',
            'montant' => number_format($commande->montant_total, 2, ',', ' ') . ' MAD',
            'etat' => $commande->statut,
        ];
    });

    return response()->json($reservations);
}

public function show($id)
{
    $user = auth()->user();
    $client = $user->client;

    // Vérifie si la commande appartient bien au client connecté
    $commande = Commande::with(['billets.typeBillet.evenement'])
        ->where('id', $id)
        ->where('client_id', $client->id)
        ->first();

    if (!$commande) {
        return response()->json(['error' => 'Commande introuvable'], 404);
    }

    // Regrouper les billets par type_billet
    $grouped = $commande->billets->groupBy('type_billet_id')->map(function ($group) {
        $type = $group->first()->typeBillet;
        return [
            'type_billet_id' => $type->id,
            'libelle' => $type->libelle,
            'prix' => $type->prix,
            'evenement' => $type->evenement->titre,
            'quantite' => $group->count(),
            'total' => $group->count() * $type->prix
        ];
    })->values();

    return response()->json([
        'commande_id' => $commande->id,
        'reference' => $commande->id."|".$commande->date_commande, // ou une autre réf
        'date_commande' => $commande->date_commande,
        'statut' => $commande->statut,
        'mode_paiement' => 'Carte bancaire', // à adapter
        'montant_total' => $commande->montant_total,
        'billets' => $grouped,
        'evenement' => $commande->billets->first()->typeBillet->evenement
    ]);
}

 public function getValidatedCommandsCount()
    {
        $clientId = Auth::id();

        $count = Commande::where('client_id', $clientId)
                        ->where('statut', 'payée')
                        ->count();

        return response()->json([
          
            'commandes_validees' => $count
        ]);
    }


}
