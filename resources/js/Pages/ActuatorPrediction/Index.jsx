import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, history }) {
    const isAdmin = auth.user.role === 'admin';

    // Helper untuk format ketinggian air skala 0-3
    const formatWaterLevel = (val) => {
        if (val === 3) return '99%';
        if (val === 2) return '66%';
        if (val === 1) return '33%';
        if (val === 0) return '0% (Kosong)';
        const pct = Math.round((val / 3) * 100);
        return `${pct}% (Lvl ${val})`;
    };

    // Fungsi menghapus log prediksi (Khusus Admin)
    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus log prediksi ini dari database?')) {
            router.delete(route('actuator-prediction.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                            Riwayat Prediksi Aktuator
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            Log Keputusan & Kontrol Pompa Berbasis Kecerdasan Buatan (Machine Learning)
                        </p>
                    </div>
                    <div>
                        <Link
                            href={route('actuator-prediction.create')}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2.5 text-sm font-semibold shadow hover:bg-gray-800 dark:hover:bg-gray-100 transition"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                            </svg>
                            Mulai Prediksi Baru
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Riwayat Prediksi Aktuator" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Ringkasan Modul Prediksi */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="space-y-1">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Simulasi Prediksi Aktuator</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-3xl">
                                Halaman ini mencatat setiap input uji coba sensor secara manual oleh operator untuk memicu sirkuit pompa. Service kami saat ini menggunakan rule-based cerdas dan siap diaktifkan ke model Random Forest ML jika integrasi script Python dihubungkan.
                            </p>
                        </div>
                    </div>

                    {/* Tabel Log Riwayat */}
                    <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Log Pengujian Sistem</h3>
                            <p className="text-xs text-gray-500">
                                Menampilkan riwayat input sensor dan hasil prediksi saklar pompa yang disimpan di database.
                            </p>
                        </div>

                        {/* Responsive Table */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800/40">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-450">Waktu</th>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-455">Operator</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">pH</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">TDS (PPM)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Air</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Suhu (°C)</th>
                                        <th className="px-3 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Humid (%)</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Hasil Prediksi Aktuator</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-455">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                                    {history.data && history.data.length > 0 ? (
                                        history.data.map((log) => (
                                            <tr key={log.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-600 dark:text-gray-300 font-medium">
                                                    {new Date(log.created_at).toLocaleString('id-ID', { hour12: false })}
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-900 dark:text-white font-medium">
                                                    {log.user ? log.user.name : 'Sistem'}
                                                </td>
                                                <td className="px-3 py-4 text-center font-semibold text-gray-900 dark:text-white">{log.pH}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{log.TDS}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white font-medium">{formatWaterLevel(log.water_level)}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{log.DHT_temp}</td>
                                                <td className="px-3 py-4 text-center text-gray-900 dark:text-white">{log.DHT_humidity}</td>
                                                <td className="px-5 py-4">
                                                    <div className="flex flex-wrap justify-center gap-1.5 max-w-xs mx-auto">
                                                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border ${log.add_water ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 'bg-gray-50 text-gray-400 border-gray-200 dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700'}`}>
                                                            Pompa Air
                                                        </span>
                                                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border ${log.nutrients_adder ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 'bg-gray-50 text-gray-400 border-gray-200 dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700'}`}>
                                                            Pompa Nutr
                                                        </span>
                                                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border ${log.pH_reducer ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 'bg-gray-50 text-gray-400 border-gray-200 dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700'}`}>
                                                            pH Reducer
                                                        </span>
                                                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border ${log.humidifier ? 'bg-emerald-50 text-emerald-700 border-emerald-250 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' : 'bg-gray-50 text-gray-400 border-gray-200 dark:bg-gray-800 dark:text-gray-600 dark:border-gray-700'}`}>
                                                            Humidifier
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center space-x-1.5">
                                                    <Link
                                                        href={route('actuator-prediction.show', log.id)}
                                                        className="text-xs font-bold text-indigo-650 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                    >
                                                        Hasil
                                                    </Link>
                                                    {isAdmin && (
                                                        <button
                                                            onClick={() => handleDelete(log.id)}
                                                            className="text-xs font-bold text-rose-650 dark:text-rose-450 hover:text-rose-800 dark:hover:text-rose-400 bg-rose-500/5 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                        >
                                                            Hapus
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="9" className="px-5 py-8 text-center text-gray-400 dark:text-gray-600">
                                                Belum ada data pengujian prediksi aktuator yang tersimpan.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination Bar */}
                        {history.links && history.links.length > 3 && (
                            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/10 flex items-center justify-between">
                                <div className="text-xs text-gray-500 dark:text-gray-450">
                                    Menampilkan <span className="font-semibold text-gray-800 dark:text-white">{history.from || 0}</span> hingga <span className="font-semibold text-gray-800 dark:text-white">{history.to || 0}</span> dari <span className="font-semibold text-gray-800 dark:text-white">{history.total}</span> baris data
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {history.links.map((link, index) => {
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
