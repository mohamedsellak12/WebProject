<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\Paiement;
use Illuminate\Http\Request;

class StripeWebhookController extends Controller
{
    public function handle(Request $request)
{
    $payload = $request->getContent();
    $event = json_decode($payload);

    if ($event->type === 'checkout.session.completed') {
        $session = $event->data->object;
        $commandeId = $session->client_reference_id;

        $commande = Commande::find($commandeId);

        if ($commande && $commande->statut !== 'payée') {
            Paiement::create([
                'commande_id' => $commande->id,
                'montant' => $commande->montant_total,
                'date_paiement' => now(),
                'statut' => 'réussi',
                'mode_paiement' => 'stripe'
            ]);

            $commande->update(['statut' => 'payée']);
        }
    }

    return response()->json(['status' => 'ok']);
}
}
