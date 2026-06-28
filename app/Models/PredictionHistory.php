<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\ObservedBy;

#[Fillable([
    'user_id',
    'pH',
    'TDS',
    'water_level',
    'DHT_temp',
    'DHT_humidity',
    'water_temp',
    'add_water',
    'nutrients_adder',
    'pH_reducer',
    'humidifier'
])]
class PredictionHistory extends Model
{
    protected $table = 'prediction_histories';

    // Otomatis lampirkan properti dinamis ini ketika model diubah menjadi JSON (Inertia React)
    protected $appends = ['cluster', 'cluster_name', 'cluster_description'];

    /**
     * Accessor untuk mendapatkan indeks cluster secara dinamis berbasis K-Means.
     */
    public function getClusterAttribute(): int
    {
        // Koordinat pusat klaster (Centroid) dari analisis K-Means
        $centroids = [
            0 => ['pH' => 5.63, 'TDS' => 996.05,  'water' => 1.00, 'temp' => 24.48, 'humid' => 68.01, 'wTemp' => 21.55],
            1 => ['pH' => 5.73, 'TDS' => 772.02,  'water' => 2.00, 'temp' => 23.24, 'humid' => 74.06, 'wTemp' => 21.51],
            2 => ['pH' => 6.79, 'TDS' => 1265.10, 'water' => 0.94, 'temp' => 25.24, 'humid' => 65.63, 'wTemp' => 21.40],
            3 => ['pH' => 5.73, 'TDS' => 1318.30, 'water' => 1.44, 'temp' => 23.83, 'humid' => 77.98, 'wTemp' => 21.53]
        ];

        $closestCluster = 0;
        $minDistance = INF;

        foreach ($centroids as $clusterId => $center) {
            // Hitung jarak Euclidean dengan normalisasi skala TDS (dibagi 500) agar seimbang
            $distance = sqrt(
                pow($this->pH - $center['pH'], 2) +
                pow(($this->TDS - $center['TDS']) / 500, 2) +
                pow($this->water_level - $center['water'], 2) +
                pow($this->DHT_temp - $center['temp'], 2) +
                pow($this->DHT_humidity - $center['humid'], 2) +
                pow($this->water_temp - $center['wTemp'], 2)
            );

            if ($distance < $minDistance) {
                $minDistance = $distance;
                $closestCluster = $clusterId;
            }
        }

        return $closestCluster;
    }

    /**
     * Accessor untuk mendapatkan nama profil/label cluster secara dinamis.
     */
    public function getClusterNameAttribute(): string
    {
        $names = [
            0 => 'Cluster 0: Kondisi Optimal (Nutrisi Stabil)',
            1 => 'Cluster 1: Nutrisi Rendah & Air Melimpah',
            2 => 'Cluster 2: Nutrisi Pekat & Air Menyusut',
            3 => 'Cluster 3: Kelebihan Nutrisi (TDS Sangat Tinggi)',
        ];

        return $names[$this->cluster] ?? 'Belum Terklasifikasi';
    }

    /**
     * Accessor untuk mendapatkan deskripsi karakteristik cluster secara dinamis.
     */
    public function getClusterDescriptionAttribute(): string
    {
        $descriptions = [
            0 => 'Kondisi lingkungan hidroponik sangat ideal. pH stabil dan TDS berada pada tingkat optimal dengan kelembapan udara terjaga baik. Pertumbuhan tanaman berjalan paling maksimal pada klaster ini.',
            1 => 'Kadar nutrisi (TDS) berada di bawah batas optimal dan level air tinggi. Hal ini mengindikasikan pengenceran larutan nutrisi, kemungkinan akibat penambahan air baru yang belum diimbangi cairan nutrisi.',
            2 => 'Konsentrasi nutrisi (TDS) cukup pekat, pH cenderung naik mendekati basa, dan volume air menyusut. Suhu udara juga cenderung lebih hangat dengan kelembapan relatif kering.',
            3 => 'Larutan nutrisi sangat pekat dengan TDS sangat tinggi, meskipun pH berada di tingkat optimal. Kelembapan udara juga tergolong cukup lembap. Perlu penyesuaian agar tidak terjadi pembakaran ujung daun (tip burn).',
        ];

        return $descriptions[$this->cluster] ?? '';
    }

    /**
     * Cast tipe data kolom secara eksplisit agar dikembalikan dengan tipe yang tepat.
     */
    protected $casts = [
        'pH' => 'double',
        'TDS' => 'integer',
        'water_level' => 'double',
        'DHT_temp' => 'double',
        'DHT_humidity' => 'double',
        'water_temp' => 'double',
        'add_water' => 'boolean',
        'nutrients_adder' => 'boolean',
        'pH_reducer' => 'boolean',
        'humidifier' => 'boolean',
    ];

    /**
     * Hubungan relasi ke model User (Siapa yang melakukan prediksi).
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
