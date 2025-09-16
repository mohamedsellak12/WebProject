<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth as FacadesAuth;
use Illuminate\Support\Facades\DB;

class BilletController extends Controller
{

public function getStatsBilletsParMois(Request $request)
{
    $organisateurId = $request->user()->organisateur->id;
    $annee = $request->query('annee', now()->year);

    $data = DB::table('commandes')
        ->join('billets', 'commandes.id', '=', 'billets.commande_id')
        ->join('type_billets', 'billets.type_billet_id', '=', 'type_billets.id')
        ->join('evenements', 'type_billets.evenement_id', '=', 'evenements.id')
        ->where('evenements.organisateur_id', $organisateurId)
        ->whereYear('commandes.date_commande', $annee)
        ->selectRaw('MONTH(commandes.date_commande) as mois, COUNT(billets.id) as quantite')
        ->groupBy('mois')
        ->orderBy('mois')
        ->get();

    // Formatter les mois pour retour lisible
    $result = collect(range(1, 12))->map(function ($mois) use ($data) {
        $entry = $data->firstWhere('mois', $mois);
        return [
            'mois' => Carbon::create()->month($mois)->locale('fr_FR')->isoFormat('MMMM'),
            'quantite' => $entry ? $entry->quantite : 0
        ];
    });

    return response()->json($result);
}

}
