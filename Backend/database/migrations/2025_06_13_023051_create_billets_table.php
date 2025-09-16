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
        Schema::create('billets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('type_billet_id')
                 ->constrained('type_billets')
                 ->onDelete('cascade');

            $table->foreignId('commande_id')
              ->constrained('commandes')
                ->onDelete('cascade');

            $table->string('code')->unique();
            $table->enum('statut', ['valide', 'utilisé', 'annulé'])->default('valide');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('billets');
    }
};
