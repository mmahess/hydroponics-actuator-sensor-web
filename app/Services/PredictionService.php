<?php

namespace App\Services;

use App\Models\SensorData;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class PredictionService
{
    /**
     * Prediksi status 4 aktuator berdasarkan data sensor menggunakan model keputusan.
     *
     * @param array|SensorData|null $sensorData
     * @return array
     */
    public function predict($sensorData): array
    {
        // Jika data kosong, matikan semua aktuator
        if (!$sensorData) {
            return $this->defaultStatus();
        }

        // Konversi model ke array jika berupa instance dari SensorData
        $data = $sensorData instanceof SensorData ? $sensorData->toArray() : $sensorData;

        // Switcher untuk penggunaan model Machine Learning (Random Forest)
        $useML = true;

        if ($useML) {
            try {
                return $this->predictWithRandomForest($data);
            } catch (\Exception $e) {
                // Log warning dan gunakan fallback rule-based agar sistem tidak crash jika server python mati
                Log::warning("Gagal terhubung ke Server Python ML, menggunakan fallback Rule-Based. Error: " . $e->getMessage());
                return $this->predictWithRuleBased($data);
            }
        }

        return $this->predictWithRuleBased($data);
    }

    /**
     * Prediksi berbasis aturan (Rule-based) sebagai simulasi dan fallback.
     * Menyesuaikan dengan skala water_level 0-3.
     */
    private function predictWithRuleBased(array $data): array
    {
        return [
            // Nyalakan pompa air bersih jika level air di bawah 1.5 (terisi < 50%) atau suhu air terlalu panas (> 28 °C)
            'add_water' => isset($data['water_level']) ? ($data['water_level'] < 1.5 || ($data['water_temp'] ?? 0) > 28) : false,
            
            // Nyalakan pompa nutrisi jika TDS berada di bawah batas minimum optimal (< 800 PPM)
            'nutrients_adder' => isset($data['TDS']) ? ($data['TDS'] < 800) : false,
            
            // Nyalakan pompa penurun pH jika pH larutan naik mendekati basa (> 6.5)
            'pH_reducer' => isset($data['pH']) ? ($data['pH'] > 6.5) : false,
            
            // Nyalakan humidifier jika udara terlalu panas (> 32 °C) atau kelembapan udara terlalu rendah (< 50%)
            'humidifier' => isset($data['DHT_temp']) ? (($data['DHT_temp'] ?? 0) > 32 || ($data['DHT_humidity'] ?? 0) < 50) : false,
        ];
    }

    /**
     * Prediksi berbasis Machine Learning (Random Forest).
     * Terhubung dengan Server API Flask Python.
     */
    private function predictWithRandomForest(array $data): array
    {
        // Mengirim data input sensor via POST ke Flask Server di port 5000
        // Diberi timeout 2 detik agar request tidak menggantung jika server mati
        $response = Http::timeout(2)->post('http://127.0.0.1:5000/predict', [
            'pH' => $data['pH'],
            'TDS' => $data['TDS'],
            'water_level' => $data['water_level'],
            'DHT_temp' => $data['DHT_temp'],
            'DHT_humidity' => $data['DHT_humidity'],
            'water_temp' => $data['water_temp'],
        ]);

        if ($response->successful()) {
            return $response->json();
        }

        throw new \Exception("Server Python ML mengembalikan kode status: " . $response->status());
    }

    /**
     * Mengembalikan status awal/default di mana semua aktuator mati.
     */
    private function defaultStatus(): array
    {
        return [
            'add_water' => false,
            'nutrients_adder' => false,
            'pH_reducer' => false,
            'humidifier' => false,
        ];
    }
}
