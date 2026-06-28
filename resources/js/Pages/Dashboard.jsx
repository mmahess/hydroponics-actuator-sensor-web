import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth, latestSensorData, aktuatorStatus, stats, recentData, mlServerOnline }) {
    const isAdmin = auth.user.role === 'admin';

    const formatWaterLevel = (val) => {
        if (val === 3) return '99%';
        if (val === 2) return '66%';
        if (val === 1) return '33%';
        if (val === 0) return '0% (Kosong)';
        // Mencegah error jika bernilai desimal desimal dari K-Means
        const pct = Math.round((val / 3) * 100);
        return `${pct}% (Lvl ${val})`;
    };

    // Helper untuk menentukan status sensor
    const getSensorStatus = (type, value) => {
        switch (type) {
            case 'pH':
                if (value >= 5.5 && value <= 6.5) return { label: 'Normal', color: 'emerald' };
                if (value >= 5.0 && value <= 7.0) return { label: 'Warning', color: 'amber' };
                return { label: 'Bahaya', color: 'rose' };
            case 'TDS':
                if (value >= 800 && value <= 1200) return { label: 'Normal', color: 'emerald' };
                if (value >= 600 && value <= 1400) return { label: 'Warning', color: 'amber' };
                return { label: 'Bahaya', color: 'rose' };
            case 'water_level':
                if (value >= 1.5) return { label: 'Aman', color: 'emerald' };
                if (value >= 0.5) return { label: 'Rendah', color: 'amber' };
                return { label: 'Kritis', color: 'rose' };
            case 'DHT_temp':
                if (value >= 22 && value <= 32) return { label: 'Normal', color: 'emerald' };
                return { label: 'Ekstrim', color: 'amber' };
            case 'DHT_humidity':
                if (value >= 50 && value <= 70) return { label: 'Optimal', color: 'emerald' };
                return { label: 'Kurang Kondusif', color: 'amber' };
            case 'water_temp':
                if (value >= 20 && value <= 26) return { label: 'Optimal', color: 'emerald' };
                return { label: 'Warning', color: 'amber' };
            default:
                return { label: 'Aktif', color: 'emerald' };
        }
    };

    const sensors = [
        {
            key: 'pH',
            name: 'Derajat Keasaman (pH)',
            value: latestSensorData.pH,
            unit: '',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
                </svg>
            )
        },
        {
            key: 'TDS',
            name: 'Kepekatan Nutrisi (TDS)',
            value: latestSensorData.TDS,
            unit: 'PPM',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        },
        {
            key: 'water_level',
            name: 'Ketinggian Air',
            value: formatWaterLevel(latestSensorData.water_level),
            unit: '',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
                </svg>
            )
        },
        {
            key: 'DHT_temp',
            name: 'Suhu Udara',
            value: latestSensorData.DHT_temp,
            unit: '°C',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        },
        {
            key: 'DHT_humidity',
            name: 'Kelembapan Udara',
            value: latestSensorData.DHT_humidity,
            unit: '%',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
            )
        },
        {
            key: 'water_temp',
            name: 'Suhu Air',
            value: latestSensorData.water_temp,
            unit: '°C',
            icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        }
    ];

    const getStatusClasses = (color) => {
        switch (color) {
            case 'emerald':
                return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
            case 'amber':
                return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20';
            case 'rose':
                return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
            default:
                return 'bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20';
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Dashboard Smart Farming
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Monitoring Hidroponik & Pendukung Keputusan Berbasis Data Mining
                        </p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-1">
                        {mlServerOnline ? (
                            <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-800 dark:text-emerald-400 ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-500/20">
                                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                Random Forest ML (ONLINE)
                            </span>
                        ) : (
                            <span className="inline-flex items-center rounded-full bg-yellow-50 dark:bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-850 dark:text-yellow-450 ring-1 ring-inset ring-yellow-600/20 dark:ring-yellow-500/20">
                                <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                                Fallback Rule-Based (OFFLINE)
                            </span>
                        )}
                        <p className="text-xs text-gray-500">Update terakhir: {latestSensorData.updated_at}</p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Ringkasan Status Sistem untuk Admin */}
                    {isAdmin && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-lg bg-blue-500/10 p-3 text-blue-500">
                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Total Pengguna</p>
                                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_users} Akun</h4>
                                    </div>
                                </div>
                            </div>
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-lg bg-violet-500/10 p-3 text-violet-500">
                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364.364l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h0a2 2 0 01-2-2v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Total Entri Sensor</p>
                                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total_sensor_data} Data</h4>
                                    </div>
                                </div>
                            </div>
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-4">
                                    <div className="rounded-lg bg-emerald-500/10 p-3 text-emerald-500">
                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-500">Status Sistem</p>
                                        <h4 className="text-2xl font-bold text-gray-900 dark:text-white">{stats.system_status}</h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Ringkasan Statistik Kumulatif Sensor (Summary Cards) */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Rata-rata Kondisi Hidroponik (Kumulatif)</h3>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                            {/* Card 1: Total Data */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Record</p>
                                        <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{stats.total_sensor_data} entri</h4>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Card 2: Rerata pH */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-500">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Rerata pH</p>
                                        <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{stats.avg_pH}</h4>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3: Rerata TDS */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-amber-500/10 p-2 text-amber-500">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Rerata TDS</p>
                                        <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{stats.avg_TDS} <span className="text-xs font-normal text-gray-500">PPM</span></h4>
                                    </div>
                                </div>
                            </div>

                            {/* Card 4: Rerata Kelembapan */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-teal-500/10 p-2 text-teal-500">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Rerata Humid</p>
                                        <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{stats.avg_humidity} <span className="text-xs font-normal text-gray-500">%</span></h4>
                                    </div>
                                </div>
                            </div>

                            {/* Card 5: Rerata Suhu Air */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-500">
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Rerata Suhu Air</p>
                                        <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{stats.avg_water_temp} <span className="text-xs font-normal text-gray-500">°C</span></h4>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Grid Sensor */}
                    <div>
                        <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Pemantauan Sensor Real-time</h3>
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {sensors.map((sensor) => {
                                const status = getSensorStatus(sensor.key, sensor.value);
                                return (
                                    <div
                                        key={sensor.key}
                                        className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-gray-800 dark:bg-gray-900"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                                                {sensor.name}
                                            </span>
                                            <span className="rounded-lg bg-gray-100 p-2 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                                                {sensor.icon}
                                            </span>
                                        </div>
                                        <div className="mt-4 flex items-baseline gap-2">
                                            <span className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                                                {sensor.value}
                                            </span>
                                            <span className="text-lg font-semibold text-gray-500">
                                                {sensor.unit}
                                            </span>
                                        </div>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getStatusClasses(status.color)}`}>
                                                {status.label}
                                            </span>
                                            <span className="text-xs text-gray-400">Ambang batas aman aktif</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Status Aktuator & Aksi Cepat */}
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                        {/* Status Aktuator (Hasil Keputusan Data Mining) */}
                        <div className="lg:col-span-2 overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Status Aktuator Terkini</h3>
                            <p className="mb-6 text-sm text-gray-500">
                                Aktuator akan menyala secara dinamis berdasarkan prediksi model keputusan data mining.
                            </p>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div className="flex items-center gap-3">
                                        <div className={`rounded-full p-2.5 ${aktuatorStatus.add_water ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200/50 text-gray-400 dark:bg-gray-800 dark:text-gray-600'}`}>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Pompa Air Bersih</h4>
                                            <p className="text-xs text-gray-500">add_water</p>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${aktuatorStatus.add_water ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'}`}>
                                        {aktuatorStatus.add_water ? 'Menyala' : 'Mati'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div className="flex items-center gap-3">
                                        <div className={`rounded-full p-2.5 ${aktuatorStatus.nutrients_adder ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200/50 text-gray-400 dark:bg-gray-800 dark:text-gray-600'}`}>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Pompa Nutrisi</h4>
                                            <p className="text-xs text-gray-500">nutrients_adder</p>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${aktuatorStatus.nutrients_adder ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'}`}>
                                        {aktuatorStatus.nutrients_adder ? 'Menyala' : 'Mati'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div className="flex items-center gap-3">
                                        <div className={`rounded-full p-2.5 ${aktuatorStatus.pH_reducer ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200/50 text-gray-400 dark:bg-gray-800 dark:text-gray-600'}`}>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">pH Reducer (Asam)</h4>
                                            <p className="text-xs text-gray-500">pH_reducer</p>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${aktuatorStatus.pH_reducer ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'}`}>
                                        {aktuatorStatus.pH_reducer ? 'Menyala' : 'Mati'}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-800/40">
                                    <div className="flex items-center gap-3">
                                        <div className={`rounded-full p-2.5 ${aktuatorStatus.humidifier ? 'bg-emerald-500/10 text-emerald-500' : 'bg-gray-200/50 text-gray-400 dark:bg-gray-800 dark:text-gray-600'}`}>
                                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12m-9 0a9 9 0 1 1 18 0a9 9 0 1 1 -18 0M12 8v4l3 3" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Humidifier</h4>
                                            <p className="text-xs text-gray-500">humidifier</p>
                                        </div>
                                    </div>
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${aktuatorStatus.humidifier ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400'}`}>
                                        {aktuatorStatus.humidifier ? 'Menyala' : 'Mati'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Navigasi / Aksi Cepat berdasarkan Role */}
                        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                            <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Aksi Cepat</h3>
                            <div className="flex flex-col gap-3">
                                <Link
                                    href={route('actuator-prediction.create')}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                                >
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                    </svg>
                                    Mulai Prediksi Aktuator
                                </Link>

                                {isAdmin ? (
                                    <>
                                        <Link
                                            href={route('sensor-data.index')}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                        >
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                                            </svg>
                                            Kelola Data Sensor
                                        </Link>
                                        <Link
                                            href={route('users.index')}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                        >
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                                            </svg>
                                            Kelola Pengguna
                                        </Link>
                                    </>
                                ) : (
                                    <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/40 text-xs text-gray-500">
                                        <p className="font-semibold mb-1 text-gray-700 dark:text-gray-300">Catatan Penggunaan:</p>
                                        Sebagai operator, Anda dapat memantau grafik sensor dan melakukan simulasi prediksi aktuator secara real-time. Jika Anda mendeteksi kegagalan sensor fisik, segera laporkan ke Admin sistem.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Riwayat Data Sensor Terbaru */}
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Riwayat Data Sensor Terkini</h3>
                                <p className="text-xs text-gray-500">Menampilkan hingga 10 rekaman sensor terakhir yang tercatat di database.</p>
                            </div>
                            {isAdmin && (
                                <Link
                                    href={route('sensor-data.index')}
                                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                                >
                                    Kelola Semua Data →
                                </Link>
                            )}
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800/50">
                                    <tr>
                                        <th className="px-4 py-3 text-left font-semibold text-gray-500 dark:text-gray-400">Waktu</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400 font-bold text-gray-900 dark:text-white">pH</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400">TDS (PPM)</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400">Tinggi Air</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400">Suhu Udara (°C)</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400">Kelembapan (%)</th>
                                        <th className="px-4 py-3 text-center font-semibold text-gray-500 dark:text-gray-400 font-bold text-indigo-500">Suhu Air (°C)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-150 dark:divide-gray-800">
                                    {recentData && recentData.length > 0 ? (
                                        [...recentData].reverse().map((data) => (
                                            <tr key={data.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30">
                                                <td className="px-4 py-3 whitespace-nowrap text-gray-600 dark:text-gray-300 font-medium">
                                                    {new Date(data.created_at).toLocaleString('id-ID', { hour12: false })}
                                                </td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white font-semibold">{data.pH}</td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white">{data.TDS}</td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white font-medium">{formatWaterLevel(data.water_level)}</td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white">{data.DHT_temp}</td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white">{data.DHT_humidity}</td>
                                                <td className="px-4 py-3 text-center text-gray-900 dark:text-white">{data.water_temp}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-6 text-center text-gray-400 dark:text-gray-600">
                                                Belum ada data sensor yang tersimpan di database.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
