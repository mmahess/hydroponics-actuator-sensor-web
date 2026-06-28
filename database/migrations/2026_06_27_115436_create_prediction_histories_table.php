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
        Schema::create('prediction_histories', function (Blueprint $table) {
            $table->id();
            // User yang memicu prediksi (nullable jika dipicu secara otomatis/background task)
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('set null');
            
            // Input data sensor yang dimasukkan
            $table->double('pH');
            $table->integer('TDS');
            $table->double('water_level');
            $table->double('DHT_temp');
            $table->double('DHT_humidity');
            $table->double('water_temp');
            
            // Output status prediksi aktuator
            $table->boolean('add_water');
            $table->boolean('nutrients_adder');
            $table->boolean('pH_reducer');
            $table->boolean('humidifier');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('prediction_histories');
    }
};
