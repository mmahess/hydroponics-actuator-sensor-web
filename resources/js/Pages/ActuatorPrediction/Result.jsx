import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Result({ auth, predictionLog }) {
    // Helper untuk menentukan tema visual klaster K-Means
    const getClusterTheme = (cluster) => {
        switch (cluster) {
            case 0:
                return {
                    name: 'Cluster 0: Kondisi Optimal (Nutrisi Stabil)',
                    badge: 'bg-emerald-50/70 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 border-emerald-500/25',
                    border: 'border-emerald-200 dark:border-emerald-500/20',
                    bg: 'bg-emerald-500/5',
                };
            case 1:
                return {
                    name: 'Cluster 1: Nutrisi Rendah & Air Melimpah',
                    badge: 'bg-blue-50/70 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400 border-blue-500/25',
                    border: 'border-blue-200 dark:border-blue-500/20',
                    bg: 'bg-blue-500/5',
                };
            case 2:
                return {
                    name: 'Cluster 2: Nutrisi Pekat & Air Menyusut',
                    badge: 'bg-amber-50/70 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400 border-amber-500/25',
                    border: 'border-amber-200 dark:border-amber-500/20',
                    bg: 'bg-amber-500/5',
                };
            case 3:
                return {
                    name: 'Cluster 3: Kelebihan Nutrisi (TDS Sangat Tinggi)',
                    badge: 'bg-rose-50/70 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400 border-rose-500/25',
                    border: 'border-rose-200 dark:border-rose-500/20',
                    bg: 'bg-rose-500/5',
                };
            default:
                return {
                    name: 'Belum Terklasifikasi',
                    badge: 'bg-gray-50 text-gray-800 dark:bg-gray-500/10 dark:text-gray-400 border-gray-500/20',
                    border: 'border-gray-200 dark:border-gray-800',
                    bg: 'bg-gray-500/5',
                };
        }
    };

    // Helper untuk format ketinggian air skala 0-3
    const formatWaterLevel = (val) => {
        if (val === 3) return '99%';
        if (val === 2) return '66%';
        if (val === 1) return '33%';
        if (val === 0) return '0% (Kosong)';
        const pct = Math.round((val / 3) * 100);
        return `${pct}% (Lvl ${val})`;
    };

    // Daftar input sensor yang dimasukkan
    const inputSensors = [
        { name: 'pH Air', value: predictionLog.pH, unit: '', iconColor: 'text-indigo-500' },
        { name: 'Kepekatan Nutrisi (TDS)', value: predictionLog.TDS, unit: 'PPM', iconColor: 'text-amber-500' },
        { name: 'Ketinggian Air', value: formatWaterLevel(predictionLog.water_level), unit: '', iconColor: 'text-blue-500' },
        { name: 'Suhu Udara', value: predictionLog.DHT_temp, unit: '°C', iconColor: 'text-orange-500' },
        { name: 'Kelembapan Udara', value: predictionLog.DHT_humidity, unit: '%', iconColor: 'text-teal-500' },
        { name: 'Suhu Air', value: predictionLog.water_temp, unit: '°C', iconColor: 'text-cyan-500' },
    ];

    // Daftar status prediksi aktuator
    const actuators = [
        {
            key: 'add_water',
            name: 'Pompa Air Bersih',
            status: predictionLog.add_water,
            triggerDesc: 'Aktif bila Tinggi Air < 1.5 (50%) atau Suhu Air > 28 °C',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            )
        },
        {
            key: 'nutrients_adder',
            name: 'Pompa Nutrisi',
            status: predictionLog.nutrients_adder,
            triggerDesc: 'Aktif bila TDS < 800 PPM',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
            )
        },
        {
            key: 'pH_reducer',
            name: 'pH Reducer (Asam)',
            status: predictionLog.pH_reducer,
            triggerDesc: 'Aktif bila pH Air > 6.5 (Basa)',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
            )
        },
        {
            key: 'humidifier',
            name: 'Humidifier (Mister)',
            status: predictionLog.humidifier,
            triggerDesc: 'Aktif bila Suhu Udara > 32 °C atau Kelembapan < 50%',
            icon: (
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 12m-9 0a9 9 0 1 1 18 0a9 9 0 1 1 -18 0M12 8v4l3 3" />
                </svg>
            )
        }
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Hasil Prediksi Keputusan Aktuator
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Log ID #{predictionLog.id} • Dihitung pada {new Date(predictionLog.created_at).toLocaleString('id-ID', { hour12: false })}
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Hasil Prediksi Aktuator" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Alert Sukses */}
                    <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 rounded-2xl p-4 flex items-center gap-3">
                        <div className="rounded-full bg-emerald-500/20 p-1.5 text-emerald-600 dark:text-emerald-400">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-emerald-800 dark:text-emerald-400">Prediksi Berhasil Diproses!</p>
                            <p className="text-xs text-emerald-650 dark:text-emerald-500">Log ini berhasil dicatat di database riwayat prediksi oleh operator: <span className="font-semibold">{predictionLog.user ? predictionLog.user.name : 'Sistem'}</span>.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Kiri: Parameter Sensor Input */}
                        <div className="lg:col-span-1 space-y-6">
                            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Parameter Input Sensor</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                                    {inputSensors.map((sensor, idx) => (
                                        <div key={idx} className="flex items-center justify-between border border-gray-100 dark:border-gray-800/40 p-3.5 rounded-xl bg-gray-50/50 dark:bg-gray-800/10">
                                            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{sensor.name}</span>
                                            <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                                                {sensor.value} <span className="text-xs font-normal text-gray-500">{sensor.unit}</span>
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* K-Means Cluster Card */}
                            <div className={`bg-white dark:bg-gray-900 rounded-2xl border p-6 shadow-sm ${getClusterTheme(predictionLog.cluster).border}`}>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Analisis Profil K-Means</h3>
                                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getClusterTheme(predictionLog.cluster).badge}`}>
                                        Cluster {predictionLog.cluster}
                                    </span>
                                </div>
                                <div className="space-y-4">
                                    <div className={`p-4 rounded-xl border ${getClusterTheme(predictionLog.cluster).bg} ${getClusterTheme(predictionLog.cluster).border}`}>
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                                            {predictionLog.cluster_name}
                                        </h4>
                                        <p className="text-xs text-gray-650 dark:text-gray-400 leading-relaxed">
                                            {predictionLog.cluster_description}
                                        </p>
                                    </div>
                                    <p className="text-[10px] text-gray-400 leading-normal">
                                        *Catatan Akademis: Pengelompokan ini dihitung secara dinamis berdasarkan model centroid K-Means dari 50.572 baris data sensor IoT.*
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Kanan: Hasil Prediksi Aktuator */}
                        <div className="lg:col-span-2 space-y-6">
                            
                            {/* Card Deck Aktuator */}
                            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Keputusan Status Aktuator</h3>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {actuators.map((actuator) => (
                                        <div 
                                            key={actuator.key}
                                            className={`border rounded-2xl p-5 flex flex-col justify-between transition relative overflow-hidden shadow-sm ${
                                                actuator.status 
                                                    ? 'bg-emerald-500/5 border-emerald-300 dark:bg-emerald-500/5 dark:border-emerald-500/30' 
                                                    : 'bg-gray-50/50 border-gray-200 dark:bg-gray-800/10 dark:border-gray-800'
                                            }`}
                                        >
                                            {/* Efek Pulse Glow jika menyala */}
                                            {actuator.status && (
                                                <div className="absolute top-2 right-2 flex h-3 w-3">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                                </div>
                                            )}

                                            <div className="flex items-center gap-4 mb-4">
                                                <div className={`rounded-xl p-3 ${
                                                    actuator.status 
                                                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' 
                                                        : 'bg-gray-200/50 text-gray-400 dark:bg-gray-800 dark:text-gray-650'
                                                }`}>
                                                    {actuator.icon}
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{actuator.name}</h4>
                                                    <p className="text-[10px] text-gray-500">{actuator.triggerDesc}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center justify-between border-t border-gray-200/40 dark:border-gray-800/40 pt-3">
                                                <span className="text-xs text-gray-500">Status Keputusan:</span>
                                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold ${
                                                    actuator.status 
                                                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' 
                                                        : 'bg-gray-100 text-gray-800 dark:bg-gray-800/50 dark:text-gray-450'
                                                }`}>
                                                    {actuator.status ? 'MENYALA (ON)' : 'MATI (OFF)'}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Rekomendasi Tindakan Dinamis */}
                            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Analisis Lingkungan & Rekomendasi</h3>
                                
                                <div className="space-y-3.5 text-sm text-gray-600 dark:text-gray-350 leading-relaxed">
                                    {predictionLog.add_water && (
                                        <div className="flex gap-2.5 items-start">
                                            <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                            <p>
                                                <strong>Pompa Air Bersih Menyala:</strong> Ketinggian air bak penampung terdeteksi rendah (level {predictionLog.water_level}) atau suhu air larutan terlampau hangat ({predictionLog.water_temp} °C). Sistem menyalurkan air baku baru untuk menjaga sirkulasi dan mendinginkan suhu air.
                                            </p>
                                        </div>
                                    )}
                                    {predictionLog.nutrients_adder && (
                                        <div className="flex gap-2.5 items-start">
                                            <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                            <p>
                                                <strong>Pompa Nutrisi Menyala:</strong> Nilai TDS ({predictionLog.TDS} PPM) di bawah ambang batas minimum pertumbuhan optimal (800 PPM). Pompa menyuplai nutrisi pekat A & B secara bertahap agar larutan kembali subur.
                                            </p>
                                        </div>
                                    )}
                                    {predictionLog.pH_reducer && (
                                        <div className="flex gap-2.5 items-start">
                                            <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                            <p>
                                                <strong>pH Reducer Menyala:</strong> Derajat keasaman air terlalu tinggi ({predictionLog.pH}), cenderung basa. Sistem meneteskan larutan asam lemah untuk menetralkan pH air agar kembali ke batas aman tanaman (5.5 - 6.5).
                                            </p>
                                        </div>
                                    )}
                                    {predictionLog.humidifier && (
                                        <div className="flex gap-2.5 items-start">
                                            <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                            <p>
                                                <strong>Humidifier Menyala:</strong> Kondisi udara lingkungan terlalu kering (kelembapan {predictionLog.DHT_humidity}%) atau suhu udara terlalu panas ({predictionLog.DHT_temp} °C). Humidifier menyemburkan kabut uap air mendinginkan daun dan menaikkan kelembapan area sekitar.
                                            </p>
                                        </div>
                                    )}
                                    {!predictionLog.add_water && !predictionLog.nutrients_adder && !predictionLog.pH_reducer && !predictionLog.humidifier && (
                                        <div className="flex gap-2.5 items-start text-emerald-700 dark:text-emerald-400">
                                            <span className="mt-1 flex h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                                            <p>
                                                <strong>Kondisi Lingkungan Sempurna:</strong> Tidak ada aktuator yang perlu diaktifkan karena semua parameter (pH, TDS, Tinggi Air, Suhu, dan Kelembapan) berada dalam rentang ideal tanaman hidroponik. Sistem berjalan lancar.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Navigasi Aksi Akhir */}
                    <div className="flex justify-end gap-3">
                        <Link
                            href={route('actuator-prediction.index')}
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
                        >
                            Kembali ke Riwayat
                        </Link>
                        <Link
                            href={route('actuator-prediction.create')}
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow"
                        >
                            Lakukan Uji Coba Baru
                        </Link>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
