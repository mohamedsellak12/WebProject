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
        Schema::create('evenements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('organisateur_id')->constrained('organisateurs')->onDelete('cascade');
             $table->foreignId('categorie_id')
                ->nullable() 
                ->constrained('categories')
                ->nullOnDelete();
            $table->string('titre');
            $table->text('description');
            $table->string('lieu');
            $table->dateTime('date_debut');
            $table->dateTime('date_fin')->nullable();
            $table->string('image')->nullable();
            $table->enum('status', ['en_attente', 'valide', 'annule'])->default('en_attente');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('evenements');
    }
};
