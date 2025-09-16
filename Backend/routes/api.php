<?php

use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\BilletController;
use App\Http\Controllers\CategorieController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\CommandeController;
use App\Http\Controllers\EvenementController;
use App\Http\Controllers\PaiementController;
use App\Http\Controllers\StripeWebhookController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\Role;
use App\Models\Evenement;
use Illuminate\Support\Facades\Route;






Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/categories',[CategorieController::class,'index']);
Route::get('/allevenements',[EvenementController::class,'index']);

Route::post('/forgot-password', [PasswordResetController::class, 'sendResetLinkEmail']);
Route::post('/reset-password', [PasswordResetController::class, 'reset']);
Route::middleware('auth:sanctum')->get('/user', [AuthController::class, 'me']);
Route::middleware('auth:sanctum')->put('/user', [AuthController::class, 'update']);
Route::middleware('auth:sanctum')->put('/user/password', [AuthController::class, 'updatePassword']);

Route::middleware('auth:sanctum')->post('/logout', [AuthController::class, 'logout']);
Route::middleware(['auth:sanctum','role:organisateur'])->group(function(){
    Route::post('/evenement', [EvenementController::class, 'store']);
    Route::delete('/evenement/{id}', [EvenementController::class, 'destroy']);
    Route::put('/evenement/{id}', [EvenementController::class, 'update']);
   Route::get('/evenement/{id}/organisateur',[EvenementController::class ,'organisateurShow']);
   Route::get('/evenements',[EvenementController::class ,'getOrganisateurEvenements']);
   Route::get('/stats-billets', [BilletController::class, 'getStatsBilletsParMois']);

}
);
Route::middleware(['auth:sanctum','role:client'])->group(function(){
   Route::get('/evenement/{id}',[EvenementController::class ,'show']);
   Route::get('/favoris-events',[ClientController::class,'Favorits']);
   Route::post('/evenements/{id}/favori', [EvenementController::class, 'toggleFavori']);
   Route::post('/reserver',[CommandeController::class,'reserver']);
   Route::post('/annuler-reservation/{commandeId}',[CommandeController::class,'annulerReservation']);
   Route::get('/mesReservations',[CommandeController::class,'mesReservations']);
   Route::get('/mesReservationsRecent',[CommandeController::class,'mesReservationsRecent']);
   Route::get('/getValidatedCommandsCount',[CommandeController::class,'getValidatedCommandsCount']);
   Route::get('/reservation/{id}',[CommandeController::class,'show']);
   Route::post('/paiement/stripe', [PaiementController::class, 'createStripeSession']);
   Route::post('/webhook/stripe', [StripeWebhookController::class, 'handle']);


}
);

Route::middleware(['auth:sanctum','role:admin'])->group(function(){
   Route::post('/categorie',[CategorieController::class,'store']);
   Route::put('/categorie/{id}',[CategorieController::class,'update']);
   Route::delete('/categorie/{id}',[CategorieController::class,'destroy']);
   Route::delete('/evenements/{id}', [EvenementController::class, 'destroy']);
   Route::put('/evenement/{id}/valider',[EvenementController::class ,'valider']);
   Route::put('/evenement/{id}/refuser',[EvenementController::class ,'refuser']);
   Route::get('/evenementnovalid',[EvenementController::class ,'getEventsNoValide']);
   Route::get('/evenements/en-attente/count', [EvenementController::class, 'countEnAttente']);
   Route::get('/evenements/valide/count', [EvenementController::class, 'countValider']);
   Route::get('/evenements/Disponible/count', [EvenementController::class, 'countEventsDisponible']);
   Route::get('/evenements/Recents', [EvenementController::class, 'evenementsRecents']);
   Route::get('/evenements/count', [EvenementController::class, 'getNumberOfAllEvents']);
   Route::get('/utilisateurs/stats',[UserController::class,'compterUtilisateursParRole']);

}
);