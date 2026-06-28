import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, sensorDatas, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const formatWaterLevel = (val) => {
        if (val === 3) return '99%';
        if (val === 2) return '66%';
        if (val === 1) return '33%';
        if (val === 0) return '0% (Kosong)';
        // Mencegah error jika bernilai desimal desimal dari K-Means
        const pct = Math.round((val / 3) * 100);
        return `${pct}% (Lvl ${val})`;
    };

    // Fungsi handle pencarian
    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('environmental-profile.index'), { search }, {
            preserveState: true,
            replace: true
        });
    };

    // Fungsi menghapus filter pencarian
    const handleClear = () => {
        setSearch('');
        router.get(route('environmental-profile.index'), {}, {
            preserveState: true,
            replace: true
        });
    };

    // Helper untuk warna badge cluster
    const getClusterBadgeClasses = (cluster) => {
        switch (cluster) {
            case 0:
                return 'bg-emerald-50 text-emerald-800 ring-emerald-600/20 dark:bg-emerald-500/10 dark:text-emerald-400 dark:ring-emerald-500/20';
            case 1:
                return 'bg-blue-50 text-blue-800 ring-blue-600/20 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-500/20';
            case 2:
                return 'bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-500/10 dark:text-amber-400 dark:ring-amber-500/20';
            case 3:
                return 'bg-rose-50 text-rose-800 ring-rose-600/20 dark:bg-rose-500/10 dark:text-rose-400 dark:ring-rose-500/20';
            default:
                return 'bg-gray-50 text-gray-850 ring-gray-600/20 dark:bg-gray-500/10 dark:text-gray-400 dark:ring-gray-500/20';
        }
    };

    // Referensi 4 Cluster untuk Deck di Bagian Atas
    const clusterRefCards = [
        {
            id: 0,
            title: 'Cluster 0: Kondisi Optimal',
            desc: 'Lingkungan hidroponik sangat seimbang, seluruh parameter berada pada rentang ideal.',
            bgColor: 'hover:border-emerald-500/50 dark:hover:border-emerald-500/30',
            badgeBg: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
        },
        {
            id: 1,
            title: 'Cluster 1: Nutrisi Rendah',
            desc: 'Indikasi terjadinya pengenceran larutan nutrisi seiring tingginya kapasitas air.',
            bgColor: 'hover:border-blue-500/50 dark:hover:border-blue-500/30',
            badgeBg: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
        },
        {
            id: 2,
            title: 'Cluster 2: Nutrisi Pekat',
            desc: 'Volume air menyusut memicu pemekatan nutrisi dan kenaikan derajat keasaman (pH).',
            bgColor: 'hover:border-amber-500/50 dark:hover:border-amber-500/30',
            badgeBg: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
        },
        {
            id: 3,
            title: 'Cluster 3: Kelebihan Nutrisi',
            desc: 'Kepekatan garam mineral terlalu tinggi, rentan memicu gejala pembakaran daun (tip burn).',
            bgColor: 'hover:border-rose-500/50 dark:hover:border-rose-500/30',
            badgeBg: 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
        }
    ];

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Profil Lingkungan Hidroponik
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Analisis Profiling & Hasil Pengelompokkan K-Means Clustering (K = 4)
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Profil Lingkungan" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Ringkasan Model Clustering */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Model Klasterisasi Lingkungan</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                            Berdasarkan data historis dari project Data Mining sebelumnya, kondisi lingkungan hidroponik dikelompokkan menjadi 4 profil utama. Klik tombol detail pada kartu di bawah ini untuk melihat karakteristik rata-rata sensor dan rekomendasi tindakan penanganan sistem.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {clusterRefCards.map((card) => (
                                <div 
                                    key={card.id}
                                    className={`flex flex-col justify-between border border-gray-200 dark:border-gray-800 rounded-xl p-5 bg-gray-50/50 dark:bg-gray-800/10 shadow-sm transition duration-300 ${card.bgColor}`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${card.badgeBg}`}>
                                                Cluster {card.id}
                                            </span>
                                        </div>
                                        <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-1">{card.title}</h4>
                                        <p className="text-xs text-gray-550 dark:text-gray-450 leading-relaxed">{card.desc}</p>
                                    </div>
                                    <div className="mt-4 pt-3 border-t border-gray-200/60 dark:border-gray-800">
                                        <Link
                                            href={route('environmental-profile.show-cluster', card.id)}
                                            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                                        >
                                            Karakteristik & Solusi
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tabel Data Hasil Clustering & Sensor */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                        
                        {/* Pencarian dan Filter Header */}
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Riwayat Pengelompokkan Sensor</h3>
                                <p className="text-xs text-gray-500">
                                    Tabel di bawah menampilkan rekaman sensor beserta klasifikasi cluster dan interpretasinya.
                                </p>
                            </div>
                            
                            {/* Search Form */}
                            <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-md w-full md:w-80">
                                <div className="relative w-full">
                                    <input
                                        type="text"
                                        placeholder="Cari nilai sensor atau cluster..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full text-sm rounded-xl border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white pl-4 pr-10 focus:border-indigo-500 focus:ring-indigo-500 shadow-sm"
                                    />
                                    {search && (
                                        <button
                                            type="button"
                                            onClick={handleClear}
                                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                                        >
                                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </button>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-semibold rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow hover:bg-gray-850 transition"
                                >
                                    Cari
                                </button>
                            </form>
                        </div>

                        {/* Responsive Table */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800/40">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-455">Waktu</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">pH</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">TDS (PPM)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Tinggi Air</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Suhu Udara (°C)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Humid (%)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Suhu Air (°C)</th>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-455">Klasifikasi Cluster</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                                    {sensorDatas.data && sensorDatas.data.length > 0 ? (
                                        sensorDatas.data.map((data) => (
                                            <tr key={data.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300 font-medium">
                                                    {new Date(data.created_at).toLocaleString('id-ID', { hour12: false })}
                                                </td>
                                                <td className="px-3 py-4 text-center font-semibold text-gray-900 dark:text-white">{data.pH}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{data.TDS}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white font-medium">{formatWaterLevel(data.water_level)}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{data.DHT_temp}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{data.DHT_humidity}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{data.water_temp}</td>
                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getClusterBadgeClasses(data.cluster)}`}>
                                                        {data.cluster !== null ? data.cluster_name : 'Tidak Terklasifikasi'}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center">
                                                    {data.cluster !== null ? (
                                                        <Link
                                                            href={route('environmental-profile.show-cluster', data.cluster)}
                                                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 px-2.5 py-1.5 rounded-lg transition"
                                                        >
                                                            Info Klaster
                                                        </Link>
                                                    ) : (
                                                        <span className="text-xs text-gray-400">-</span>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="9" className="px-5 py-8 text-center text-gray-400 dark:text-gray-600">
                                                Tidak ditemukan data sensor yang cocok dengan pencarian Anda.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Bar */}
                        {sensorDatas.links && sensorDatas.links.length > 3 && (
                            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/10 flex items-center justify-between">
                                <div className="text-xs text-gray-500 dark:text-gray-450">
                                    Menampilkan <span className="font-semibold text-gray-800 dark:text-white">{sensorDatas.from || 0}</span> hingga <span className="font-semibold text-gray-800 dark:text-white">{sensorDatas.to || 0}</span> dari <span className="font-semibold text-gray-800 dark:text-white">{sensorDatas.total}</span> baris data
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {sensorDatas.links.map((link, index) => {
                                        if (link.url === null) {
                                            return (
                                                <span
                                                    key={index}
                                                    className="px-3 py-1.5 text-xs text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-not-allowed border border-gray-200 dark:border-gray-700"
                                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                                />
                                            );
                                        }
                                        return (
                                            <Link
                                                key={index}
                                                href={link.url}
                                                className={`px-3 py-1.5 text-xs rounded-lg border transition ${
                                                    link.active
                                                        ? 'bg-gray-900 border-gray-900 text-white dark:bg-white dark:border-white dark:text-gray-900 font-bold'
                                                        : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-650 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
