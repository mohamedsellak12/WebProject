<?php

namespace App\Http\Controllers;

use Stripe\Checkout\Session;
use Illuminate\Http\Request;
use Stripe\Stripe;

class PaiementController extends Controller
{
    public function createStripeSession(Request $request)
{
    Stripe::setApiKey(env('STRIPE_SECRET'));

    $lineItems = [];

    foreach ($request->billets as $billet) {
        $lineItems[] = [
            'price_data' => [
                'currency' => 'mad',
                'product_data' => [
                    'name' => $billet['libelle'],
                ],
                'unit_amount' => $billet['prix'] * 100, // en centimes
            ],
            'quantity' => $billet['quantite'],
        ];
    }

    $session = Session::create([
        'payment_method_types' => ['card'],
        'line_items' => $lineItems,
        'mode' => 'payment',
        'success_url' => env('APP_URL') . '/paiement/success?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url' => env('APP_URL') . '/paiement/annule',
    ]);

    return response()->json(['url' => $session->url]);
}
}
