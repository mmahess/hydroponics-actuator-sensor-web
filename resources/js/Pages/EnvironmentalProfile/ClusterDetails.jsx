import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function ClusterDetails({ auth, clusterInfo }) {
    // Helper untuk format ketinggian air skala 0-3
    const formatWaterLevel = (val) => {
        if (val === 3) return '99%';
        if (val === 2) return '66%';
        if (val === 1) return '33%';
        if (val === 0) return '0% (Kosong)';
        const pct = Math.round((val / 3) * 100);
        return `${pct}% (Lvl ${val})`;
    };

    // Helper warna badge
    const getBadgeColor = (color) => {
        switch (color) {
            case 'emerald':
                return 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20';
            case 'blue':
                return 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20';
            case 'amber':
                return 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20';
            case 'rose':
                return 'bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20';
            default:
                return 'bg-gray-50 text-gray-800 border-gray-200 dark:bg-gray-500/10 dark:text-gray-400 dark:border-gray-500/20';
        }
    };

    // Sensor parameter definitions
    const sensorStats = [
        { name: 'pH Air', value: clusterInfo.averages.pH, unit: '', color: 'text-indigo-500' },
        { name: 'TDS (Nutrisi)', value: clusterInfo.averages.TDS, unit: 'PPM', color: 'text-amber-500' },
        { name: 'Ketinggian Air', value: formatWaterLevel(clusterInfo.averages.water_level), unit: '', color: 'text-blue-500' },
        { name: 'Suhu Udara', value: clusterInfo.averages.DHT_temp, unit: '°C', color: 'text-orange-500' },
        { name: 'Kelembapan Udara', value: clusterInfo.averages.DHT_humidity, unit: '%', color: 'text-teal-500' },
        { name: 'Suhu Air', value: clusterInfo.averages.water_temp, unit: '°C', color: 'text-cyan-500' },
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Detail Karakteristik Klaster
                        </h2>
                        <p className="text-sm text-gray-650 dark:text-gray-400">
                            Analisis Profil dan Solusi Rekomendasi K-Means Clustering
                        </p>
                    </div>
                    <div>
                        <Link
                            href={route('environmental-profile.index')}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2.5 text-sm font-semibold shadow-sm hover:bg-gray-50 dark:hover:bg-gray-755 transition"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali ke Profil
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Detail Cluster ${clusterInfo.id}`} />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Header Judul Klaster */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1">
                            <span className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-bold ${getBadgeColor(clusterInfo.badge_color)}`}>
                                Cluster {clusterInfo.id}
                             </span>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{clusterInfo.name}</h3>
                        </div>
                    </div>

                    {/* Centroid Rata-rata Parameter */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Nilai Rata-rata Parameter (Centroid Klaster)</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {sensorStats.map((stat, idx) => (
                                <div key={idx} className="border border-gray-100 dark:border-gray-850 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/10 text-center">
                                    <span className="block text-[10px] font-bold text-gray-500 dark:text-gray-400 mb-1">{stat.name}</span>
                                    <span className="text-sm font-extrabold text-gray-900 dark:text-white">
                                        {stat.value} <span className="text-[10px] font-normal text-gray-500">{stat.unit}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        
                        {/* Karakteristik */}
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-4">
                            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <span className="flex h-2 w-2 rounded-full bg-indigo-500" />
                                Analisis Karakteristik Lingkungan
                            </h3>
                            <ul className="space-y-3">
                                {clusterInfo.characteristics.map((char, idx) => (
                                    <li key={idx} className="flex gap-2.5 items-start text-sm text-gray-650 dark:text-gray-350 leading-relaxed">
                                        <svg className="w-4 h-4 text-indigo-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                        </svg>
                                        <p>{char}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Rekomendasi Solusi */}
                        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-4">
                            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                                Rekomendasi Tindakan Penanganan
                            </h3>
                            <ul className="space-y-3">
                                {clusterInfo.recommendations.map((rec, idx) => (
                                    <li key={idx} className="flex gap-2.5 items-start text-sm text-gray-655 dark:text-gray-350 leading-relaxed">
                                        <svg className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <p>{rec}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
