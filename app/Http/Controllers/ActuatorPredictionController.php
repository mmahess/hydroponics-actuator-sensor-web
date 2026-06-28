<?php

namespace App\Http\Controllers;

use App\Models\PredictionHistory;
use App\Services\PredictionService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ActuatorPredictionController extends Controller
{
    /**
     * Tampilkan riwayat log prediksi.
     */
    public function index(Request $request)
    {
        $query = PredictionHistory::with('user');

        // Paginasi log riwayat prediksi, 10 data per halaman, urutkan dari yang terbaru
        $history = $query->orderBy('created_at', 'desc')
                         ->paginate(10)
                         ->withQueryString();

        return Inertia::render('ActuatorPrediction/Index', [
            'history' => $history,
        ]);
    }

    /**
     * Tampilkan halaman form input data sensor untuk melakukan prediksi baru.
     */
    public function create()
    {
        return Inertia::render('ActuatorPrediction/Create');
    }

    /**
     * Validasi input, jalankan kalkulasi prediksi, dan simpan log riwayat ke database.
     */
    public function store(Request $request, PredictionService $predictionService)
    {
        // 1. Validasi input sensor
        $validated = $request->validate([
            'pH' => 'required|numeric|between:0,14',
            'TDS' => 'required|integer|between:0,5000',
            'water_level' => 'required|numeric|between:0,3', // Skala 0-3
            'DHT_temp' => 'required|numeric|between:-10,60',
            'DHT_humidity' => 'required|numeric|between:0,100',
            'water_temp' => 'required|numeric|between:0,50',
        ]);

        // 2. Lakukan kalkulasi prediksi status aktuator melalui PredictionService
        $prediction = $predictionService->predict($validated);

        // 3. Gabungkan data input dan output prediksi beserta user_id
        $logData = array_merge($validated, [
            'user_id' => Auth::id(), // Pengguna terotentikasi yang memicu prediksi
            'add_water' => $prediction['add_water'],
            'nutrients_adder' => $prediction['nutrients_adder'],
            'pH_reducer' => $prediction['pH_reducer'],
            'humidifier' => $prediction['humidifier'],
        ]);

        // 4. Simpan ke database
        $historyLog = PredictionHistory::create($logData);

        // 5. Alihkan ke halaman hasil prediksi spesifik
        return redirect()->route('actuator-prediction.show', $historyLog->id)
                         ->with('success', 'Prediksi aktuator berhasil diproses dan dicatat.');
    }

    /**
     * Tampilkan hasil detail prediksi berdasarkan ID log riwayat.
     */
    public function show($id)
    {
        $log = PredictionHistory::with('user')->findOrFail($id);

        return Inertia::render('ActuatorPrediction/Result', [
            'predictionLog' => $log,
        ]);
    }

    /**
     * Hapus log riwayat prediksi dari database (opsi untuk admin).
     */
    public function destroy($id)
    {
        // Pastikan hanya admin yang bisa menghapus log
        if (Auth::user()->role !== 'admin') {
            abort(403, 'Aksi ini hanya diperbolehkan untuk Admin.');
        }

        $log = PredictionHistory::findOrFail($id);
        $log->delete();

        return redirect()->route('actuator-prediction.index')
                         ->with('success', 'Log riwayat prediksi berhasil dihapus.');
    }
}
