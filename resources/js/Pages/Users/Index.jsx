import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, users, filters, flash }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        router.get(route('users.index'), { search }, { preserveState: true });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus pengguna ini? Tindakan ini tidak dapat dibatalkan.')) {
            router.delete(route('users.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-800 dark:text-white">
                        Kelola Pengguna Sistem
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Manajemen peran (Admin/User) dan hak akses operator Smart Farming
                    </p>
                </div>
            }
        >
            <Head title="Kelola Pengguna" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Flash messages */}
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

                    {flash.error && (
                        <div className="bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/25 rounded-2xl p-4 flex items-center gap-3">
                            <div className="rounded-full bg-rose-500/20 p-1.5 text-rose-600 dark:text-rose-400">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                            </div>
                            <span className="text-sm font-bold text-rose-800 dark:text-rose-400">{flash.error}</span>
                        </div>
                    )}

                    {/* Search Form */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
                        <form onSubmit={handleSearchSubmit} className="flex gap-3">
                            <input
                                type="text"
                                placeholder="Cari nama, email, atau peran..."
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

                    {/* Table */}
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800 text-sm">
                                <thead className="bg-gray-50 dark:bg-gray-800/40">
                                    <tr>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-400">Nama</th>
                                        <th className="px-5 py-3.5 text-left font-semibold text-gray-500 dark:text-gray-400">Email</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Peran</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Tanggal Terdaftar</th>
                                        <th className="px-5 py-3.5 text-center font-semibold text-gray-500 dark:text-gray-400">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                                    {users.data && users.data.length > 0 ? (
                                        users.data.map((user) => (
                                            <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-900 dark:text-white font-bold">{user.name}</td>
                                                <td className="px-5 py-4 whitespace-nowrap text-gray-650 dark:text-gray-300">{user.email}</td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center">
                                                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                        user.role === 'admin'
                                                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400'
                                                            : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                                                    }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center text-gray-550">
                                                    {new Date(user.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap text-center space-x-2">
                                                    <Link
                                                        href={route('users.edit', user.id)}
                                                        className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-850 dark:hover:text-indigo-300 bg-indigo-500/5 hover:bg-indigo-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                    >
                                                        Edit Peran
                                                    </Link>
                                                    {user.id !== auth.user.id && (
                                                        <button
                                                            onClick={() => handleDelete(user.id)}
                                                            className="text-xs font-bold text-rose-600 dark:text-rose-455 hover:text-rose-800 dark:hover:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 px-2.5 py-1.5 rounded-lg transition inline-block"
                                                        >
                                                            Hapus
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="px-5 py-8 text-center text-gray-400 dark:text-gray-600">
                                                Tidak ditemukan pengguna yang cocok.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {users.links && users.links.length > 3 && (
                            <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/10 flex items-center justify-between">
                                <div className="text-xs text-gray-555 dark:text-gray-450">
                                    Menampilkan <span className="font-semibold text-gray-800 dark:text-white">{users.from || 0}</span> hingga <span className="font-semibold text-gray-800 dark:text-white">{users.to || 0}</span> dari <span className="font-semibold text-gray-800 dark:text-white">{users.total}</span> pengguna
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {users.links.map((link, index) => {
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
