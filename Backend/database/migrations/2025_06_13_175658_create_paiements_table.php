<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('paiements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('commande_id')
              ->constrained('commandes')
               ->onDelete('cascade');
            $table->string('mode_paiement'); // carte, paypal, etc.
            $table->decimal('montant', 10, 2);
            $table->dateTime('date_paiement');
            $table->enum('statut', ['réussi', 'échoué', 'en_attente'])->default('en_attente');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('paiements');
    }
};
