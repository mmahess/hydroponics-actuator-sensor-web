<?php

namespace App\Http\Controllers;

use App\Models\SensorData;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EnvironmentalProfileController extends Controller
{
    /**
     * Tampilkan daftar data sensor beserta label cluster dan filternya.
     */
    public function index(Request $request)
    {
        $query = SensorData::query();

        // Fitur pencarian sederhana berdasarkan nilai sensor atau nama cluster
        if ($request->filled('search')) {
            $search = $request->input('search');

            // Coba petakan kata kunci pencarian ke ID cluster tertentu
            $clusterSearchId = null;
            $keywordsMap = [
                0 => ['optimal', 'stabil', 'ideal', 'normal'],
                1 => ['rendah', 'melimpah', 'encer', 'kurang'],
                2 => ['pekat', 'menyusut', 'panas', 'kering', 'basa'],
                3 => ['kelebihan', 'sangat tinggi', 'tinggi', 'basah'],
            ];

            foreach ($keywordsMap as $id => $keywords) {
                foreach ($keywords as $kw) {
                    if (stripos($search, $kw) !== false) {
                        $clusterSearchId = $id;
                        break 2;
                    }
                }
            }

            $query->where(function ($q) use ($search, $clusterSearchId) {
                $q->where('pH', 'like', "%{$search}%")
                  ->orWhere('TDS', 'like', "%{$search}%")
                  ->orWhere('water_level', 'like', "%{$search}%")
                  ->orWhere('DHT_temp', 'like', "%{$search}%")
                  ->orWhere('DHT_humidity', 'like', "%{$search}%")
                  ->orWhere('water_temp', 'like', "%{$search}%");

                if ($clusterSearchId !== null) {
                    $q->orWhere('cluster', $clusterSearchId);
                }
            });
        }

        // Urutkan dari data terbaru dan beri paginasi (10 data per halaman)
        $sensorDatas = $query->orderBy('created_at', 'desc')
                             ->paginate(10)
                             ->withQueryString();

        return Inertia::render('EnvironmentalProfile/Index', [
            'sensorDatas' => $sensorDatas,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Tampilkan detail karakteristik dan rekomendasi dari cluster tertentu.
     */
    public function showCluster($cluster)
    {
        $clusterId = (int) $cluster;
        if ($clusterId < 0 || $clusterId > 3) {
            abort(404, 'Cluster tidak ditemukan.');
        }

        // Definisi lengkap karakteristik dan rekomendasi tindakan tiap cluster berdasarkan rata-rata K-Means
        $clusterDetails = [
            0 => [
                'id' => 0,
                'name' => 'Cluster 0: Kondisi Optimal (Nutrisi Stabil)',
                'badge_color' => 'emerald',
                'averages' => [
                    'pH' => 5.63,
                    'TDS' => 996.05,
                    'water_level' => 1.00,
                    'DHT_temp' => 24.48,
                    'DHT_humidity' => 68.01,
                    'water_temp' => 21.55,
                ],
                'characteristics' => [
                    'Kondisi parameter kimia air (pH ~5.63 dan TDS ~996.05 PPM) berada dalam rentang ideal untuk pertumbuhan tanaman hidroponik.',
                    'Suhu lingkungan (~24.48 °C) dan kelembapan udara (~68.01%) sangat stabil, mendukung laju transpirasi tanaman yang sehat.',
                    'Tinggi air berada pada tingkat aman ~33% (Level 1.00), menjaga sirkulasi pompa nutrisi tetap lancar.'
                ],
                'recommendations' => [
                    'Pertahankan konfigurasi lingkungan saat ini karena tanaman berada dalam performa tumbuh terbaik.',
                    'Lakukan pemantauan berkala otomatis secara rutin tanpa perlu intervensi fisik pada nutrisi maupun pH air.',
                    'Pastikan suplai kelistrikan pompa nutrisi dan sensor tetap berjalan tanpa hambatan.'
                ]
            ],
            1 => [
                'id' => 1,
                'name' => 'Cluster 1: Nutrisi Rendah & Air Melimpah',
                'badge_color' => 'blue',
                'averages' => [
                    'pH' => 5.73,
                    'TDS' => 772.02,
                    'water_level' => 2.00,
                    'DHT_temp' => 23.24,
                    'DHT_humidity' => 74.06,
                    'water_temp' => 21.51,
                ],
                'characteristics' => [
                    'Kadar kepekatan nutrisi rata-rata rendah (~772.02 PPM), di bawah ambang batas optimal pertumbuhan tanaman (800 PPM).',
                    'Ketinggian air bak penampungan berada pada kapasitas cukup tinggi ~66% (Level 2.00), menunjukkan air yang melimpah.',
                    'Kombinasi level air maksimum dengan TDS rendah menunjukkan terjadinya pengenceran nutrisi (kemungkinan setelah penambahan air baru).'
                ],
                'recommendations' => [
                    'Tambahkan cairan nutrisi pekat (Stok A dan Stok B) ke bak penampung secara bertahap.',
                    'Nyalakan sirkulator atau aduk air agar nutrisi baru terlarut dengan merata hingga TDS naik ke kisaran 900 - 1000 PPM.',
                    'Periksa katup pengisian air otomatis (float valve) untuk mengantisipasi jika terjadi kebocoran pasokan air luar.'
                ]
            ],
            2 => [
                'id' => 2,
                'name' => 'Cluster 2: Nutrisi Pekat & Air Menyusut',
                'badge_color' => 'amber',
                'averages' => [
                    'pH' => 6.79,
                    'TDS' => 1265.10,
                    'water_level' => 0.94,
                    'DHT_temp' => 25.24,
                    'DHT_humidity' => 65.63,
                    'water_temp' => 21.40,
                ],
                'characteristics' => [
                    'Tingkat keasaman (pH) cenderung naik mendekati basa (~6.79), melebihi batas kenyamanan penyerapan akar (~6.5).',
                    'Konsentrasi nutrisi (TDS) mengalami pemekatan (~1265.10 PPM) seiring menyusutnya volume air ke titik rendah ~31% (Level 0.94).',
                    'Suhu udara lingkungan cenderung lebih hangat (~25.24 °C) dengan kelembapan relatif kering (~65.63%), meningkatkan penguapan air.'
                ],
                'recommendations' => [
                    'Tambahkan air bersih (air baku tanpa nutrisi) ke dalam bak penampungan untuk mengencerkan TDS dan menaikkan level air.',
                    'Tambahkan larutan pH Down (asam) secukupnya untuk menurunkan pH air kembali ke rentang optimal (5.5 - 6.5).',
                    'Aktifkan humidifier/mist sprayer jika tersedia untuk menurunkan suhu udara dan menjaga kelembapan agar daun tidak layu.'
                ]
            ],
            3 => [
                'id' => 3,
                'name' => 'Cluster 3: Kelebihan Nutrisi (TDS Sangat Tinggi)',
                'badge_color' => 'rose',
                'averages' => [
                    'pH' => 5.73,
                    'TDS' => 1318.30,
                    'water_level' => 1.44,
                    'DHT_temp' => 23.83,
                    'DHT_humidity' => 77.98,
                    'water_temp' => 21.53,
                ],
                'characteristics' => [
                    'Nilai TDS rata-rata berada pada tingkat sangat tinggi (~1318.30 PPM), melebihi ambang batas toleransi kebanyakan tanaman sayur.',
                    'Nilai pH air (~5.73) dan ketinggian air (~48% atau Level 1.44) berada dalam kondisi normal, sehingga over-konsentrasi murni dari garam mineral.',
                    'Kelembapan udara di sekitar area tanam juga cukup tinggi (~77.98%), yang membatasi penguapan sehat pada tanaman.'
                ],
                'recommendations' => [
                    'Lakukan pengenceran larutan dengan membuang sebagian kecil air nutrisi lalu menambahkan air baku bersih non-nutrisi.',
                    'Pantau tingkat kepekatan TDS secara berkala agar turun mendekati kisaran normal (800 - 1100 PPM).',
                    'Periksa kondisi ujung daun tanaman untuk memastikan tidak terjadi gejala terbakar ujung (tip burn) akibat kelebihan pupuk.'
                ]
            ]
        ];

        return Inertia::render('EnvironmentalProfile/ClusterDetails', [
            'clusterInfo' => $clusterDetails[$clusterId]
        ]);
    }
}
