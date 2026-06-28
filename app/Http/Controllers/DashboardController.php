<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\User;
use App\Models\SensorData;
use Inertia\Inertia;

use App\Services\PredictionService;

class DashboardController extends Controller
{
    public function index(PredictionService $predictionService)
    {
        // 1. Ambil data sensor paling terbaru untuk monitoring real-time
        $latestRecord = SensorData::orderBy('created_at', 'desc')->first();

        if ($latestRecord) {
            $latestSensorData = [
                'pH' => round($latestRecord->pH, 2),
                'TDS' => $latestRecord->TDS,
                'water_level' => round($latestRecord->water_level, 1),
                'DHT_temp' => round($latestRecord->DHT_temp, 1),
                'DHT_humidity' => round($latestRecord->DHT_humidity, 1),
                'water_temp' => round($latestRecord->water_temp, 1),
                'updated_at' => $latestRecord->created_at->diffForHumans(), // format waktu dinamis
            ];
        } else {
            // Nilai default jika database kosong
            $latestSensorData = [
                'pH' => 0.0,
                'TDS' => 0,
                'water_level' => 0.0,
                'DHT_temp' => 0.0,
                'DHT_humidity' => 0.0,
                'water_temp' => 0.0,
                'updated_at' => 'Belum ada data sensor masuk',
            ];
        }

        // 2. Gunakan PredictionService (siap diintegrasikan dengan modul ML Random Forest)
        $aktuatorStatus = $predictionService->predict($latestRecord);

        // 3. Hitung Statistik Ringkasan (Summary Stats) dari seluruh riwayat sensor
        $stats = [
            'total_users' => User::count(),
            'total_sensor_data' => SensorData::count(),
            'avg_pH' => round(SensorData::avg('pH') ?? 0, 2),
            'avg_TDS' => round(SensorData::avg('TDS') ?? 0, 0),
            'avg_humidity' => round(SensorData::avg('DHT_humidity') ?? 0, 1),
            'avg_water_temp' => round(SensorData::avg('water_temp') ?? 0, 1),
            'system_status' => SensorData::count() > 0 ? 'Optimal' : 'Menunggu Data',
        ];

        // 4. Ambil 10 data terakhir untuk riwayat tabel & grafik (diurutkan dari lama ke baru)
        $recentData = SensorData::orderBy('created_at', 'desc')
                                ->take(10)
                                ->get()
                                ->reverse()
                                ->values();

        // 5. Cek apakah server Python Flask (Random Forest ML) sedang aktif
        $mlServerOnline = false;
        try {
            $connection = @fsockopen('127.0.0.1', 5000, $errno, $errstr, 0.2);
            if ($connection) {
                $mlServerOnline = true;
                fclose($connection);
            }
        } catch (\Exception $e) {
            $mlServerOnline = false;
        }

        return Inertia::render('Dashboard', [
            'latestSensorData' => $latestSensorData,
            'aktuatorStatus' => $aktuatorStatus,
            'stats' => $stats,
            'recentData' => $recentData,
            'mlServerOnline' => $mlServerOnline,
        ]);
    }
}
