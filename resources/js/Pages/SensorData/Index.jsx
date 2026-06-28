import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, sensorDatas, filters, flash }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('sensor-data.index'), { search }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus data sensor ini?')) {
            router.delete(route('sensor-data.destroy', id));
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

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Kelola Data Sensor
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Dataset historis untuk data mining & pelatihan model Random Forest
                        </p>
                    </div>
                    <div>
                        <Link
                            href={route('sensor-data.create')}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 text-sm font-semibold shadow hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                        >
                            Tambah Data Baru
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Kelola Data Sensor" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Flash Message */}
                    {flash.success && (
                        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 rounded-2xl p-4 flex items-center gap-3">
                            <div className="rounded-full bg-emerald-500/20 p-1.5 text-emerald-600 dark:text-emerald-400">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-sm font-bold text-emerald-800 dark:text-emerald-400">{flash.success}</span>
                        </div>
                    )}

                    {/* Search Form */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                        <form onSubmit={handleSearchSubmit} className="flex gap-3">
                            <input
                                type="text"
                                placeholder="Cari nilai pH, TDS, atau parameter lainnya..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="block w-full rounded-xl text-sm border-gray-300 dark:border-gray-700 dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <button
                                type="submit"
                                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition shadow"
                            >
                                Cari
                            </button>
                        </form>
                    </div>

                    {/* Table View */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800/40">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-400">ID</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">pH</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">TDS (PPM)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Tinggi Air</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Suhu Udara (°C)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Kelembapan (%)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Suhu Air (°C)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Cluster</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                                    {sensorDatas.data && sensorDatas.data.length > 0 ? (
                                        sensorDatas.data.map((data) => (
                                            <tr key={data.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-500 font-medium">{data.id}</td>
                                                <td className="px-3 py-4 text-center font-bold text-gray-950 dark:text-white">{data.pH}</td>
                                                <td className="px-3 py-4 text-center text-gray-950 dark:text-white">{data.TDS}</td>
                                                <td className="px-3 py-4 text-center text-gray-950 dark:text-white">{formatWaterLevel(data.water_level)}</td>
                                                <td className="px-3 py-4 text-center text-gray-950 dark:text-white">{data.DHT_temp}</td>
                                                <td className="px-3 py-4 text-center text-gray-950 dark:text-white">{data.DHT_humidity}</td>
                                                <td className="px-3 py-4 text-center text-gray-950 dark:text-white">{data.water_temp}</td>
                                                <td className="px-3 py-4 text-center">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                        data.cluster === 0 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                                        data.cluster === 1 ? 'bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400' :
                                                        data.cluster === 2 ? 'bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400' :
                                                        'bg-rose-100 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400'
                                                    }`}>
                                                        Cluster {data.cluster ?? '-'}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center space-x-2">
                                                    <Link
                                                        href={route('sensor-data.edit', data.id)}
                                                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(data.id)}
                                                        className="text-xs font-bold text-rose-600 dark:text-rose-450 hover:text-rose-800 dark:hover:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                    >
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="9" className="px-5 py-8 text-center text-gray-400 dark:text-gray-600">
                                                Belum ada data sensor yang terdaftar.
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
