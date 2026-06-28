<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Admin Farming',
            'email' => 'admin@farming.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        User::factory()->create([
            'name' => 'User Farming',
            'email' => 'user@farming.com',
            'password' => bcrypt('password'),
            'role' => 'user',
        ]);

        // Seed data sensor dummy historis untuk simulasi grafik dan statistik dengan profil cluster realistis
        $now = now();
        for ($i = 49; $i >= 0; $i--) {
            // Pilih cluster secara acak (0-3)
            $cluster = rand(0, 3);
            
            // Tentukan nilai rata-rata berdasarkan cluster dengan deviasi acak kecil
            if ($cluster === 0) {
                $pH = round(5.63 + rand(-20, 20) / 100, 2);
                $TDS = round(996.05 + rand(-50, 50), 2);
                $water_level = round(1.00 + rand(-10, 10) / 100, 2);
                $DHT_temp = round(24.48 + rand(-10, 10) / 10, 2);
                $DHT_humidity = round(68.01 + rand(-20, 20) / 10, 2);
                $water_temp = round(21.55 + rand(-5, 5) / 10, 2);
            } elseif ($cluster === 1) {
                $pH = round(5.73 + rand(-20, 20) / 100, 2);
                $TDS = round(772.02 + rand(-40, 40), 2);
                $water_level = round(2.00 + rand(-15, 15) / 100, 2);
                $DHT_temp = round(23.24 + rand(-10, 10) / 10, 2);
                $DHT_humidity = round(74.06 + rand(-20, 20) / 10, 2);
                $water_temp = round(21.51 + rand(-5, 5) / 10, 2);
            } elseif ($cluster === 2) {
                $pH = round(6.79 + rand(-25, 20) / 100, 2);
                $TDS = round(1265.10 + rand(-60, 60), 2);
                $water_level = round(0.94 + rand(-8, 8) / 100, 2);
                $DHT_temp = round(25.24 + rand(-10, 10) / 10, 2);
                $DHT_humidity = round(65.63 + rand(-25, 25) / 10, 2);
                $water_temp = round(21.40 + rand(-5, 5) / 10, 2);
            } else { // Cluster 3
                $pH = round(5.73 + rand(-20, 20) / 100, 2);
                $TDS = round(1318.30 + rand(-60, 60), 2);
                $water_level = round(1.44 + rand(-10, 10) / 100, 2);
                $DHT_temp = round(23.83 + rand(-10, 10) / 10, 2);
                $DHT_humidity = round(77.98 + rand(-20, 20) / 10, 2);
                $water_temp = round(21.53 + rand(-5, 5) / 10, 2);
            }

            \App\Models\SensorData::create([
                'pH' => $pH,
                'TDS' => $TDS,
                'water_level' => $water_level,
                'DHT_temp' => $DHT_temp,
                'DHT_humidity' => $DHT_humidity,
                'water_temp' => $water_temp,
                'cluster' => $cluster,
                'created_at' => $now->copy()->subMinutes($i * 10),
                'updated_at' => $now->copy()->subMinutes($i * 10),
            ]);
        }
    }
}
