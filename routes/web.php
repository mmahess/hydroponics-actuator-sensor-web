<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

use App\Http\Controllers\DashboardController;

Route::get('/dashboard', [DashboardController::class, 'index'])->middleware(['auth', 'verified'])->name('dashboard');

use App\Http\Controllers\SensorDataController;

use App\Http\Controllers\EnvironmentalProfileController;
use App\Http\Controllers\ActuatorPredictionController;
use App\Http\Controllers\UserController;

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Modul Profil Lingkungan / Hasil Clustering
    Route::get('/environmental-profile', [EnvironmentalProfileController::class, 'index'])->name('environmental-profile.index');
    Route::get('/environmental-profile/cluster/{cluster}', [EnvironmentalProfileController::class, 'showCluster'])->name('environmental-profile.show-cluster');

    // Modul Prediksi Aktuator ML
    Route::get('/actuator-prediction', [ActuatorPredictionController::class, 'index'])->name('actuator-prediction.index');
    Route::get('/actuator-prediction/new', [ActuatorPredictionController::class, 'create'])->name('actuator-prediction.create');
    Route::post('/actuator-prediction', [ActuatorPredictionController::class, 'store'])->name('actuator-prediction.store');
    Route::get('/actuator-prediction/result/{id}', [ActuatorPredictionController::class, 'show'])->name('actuator-prediction.show');
    Route::delete('/actuator-prediction/{id}', [ActuatorPredictionController::class, 'destroy'])->name('actuator-prediction.destroy');

    // Halaman Informasi Akademik (Tahap 7)
    Route::get('/about', function () {
        return Inertia::render('About');
    })->name('about');

    Route::get('/documentation', function () {
        return Inertia::render('Documentation');
    })->name('documentation');
});

Route::middleware(['auth', 'admin'])->group(function () {
    Route::resource('sensor-data', SensorDataController::class);
    Route::resource('users', UserController::class);
});

require __DIR__.'/auth.php';
