import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';

export default function Dashboard() {
    const { auth, contactsCount, usersCount } = usePage().props as any;

    return (
        <AppLayout
            breadcrumbs={[{ title: 'Dashboard', href: dashboard().url }]}
        >
            <Head title="Dashboard - INGEOBRAS" />

            <div className="p-6">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Panel de Control
                    </h1>
                    <p className="mt-1 text-gray-500">
                        Bienvenido, {auth?.user?.name || 'Usuario'}
                    </p>
                </div>

                {/* Quick Stats */}
                <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                    <Link
                        href="/dashboard/contacts"
                        className="relative rounded-xl border border-red-200 bg-red-50 p-6 transition-all hover:shadow-lg dark:border-red-800 dark:bg-red-900/20"
                    >
                        {contactsCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white shadow-lg">
                                {contactsCount > 9 ? '9+' : contactsCount}
                            </span>
                        )}
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-800">
                                <svg
                                    className="h-6 w-6 text-red-600 dark:text-red-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Mensajes
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {contactsCount > 0
                                        ? `${contactsCount} mensaje${contactsCount > 1 ? 's' : ''} nuevo${contactsCount > 1 ? 's' : ''}`
                                        : 'Sin mensajes nuevos'}
                                </p>
                            </div>
                        </div>
                    </Link>

                    <Link
                        href="/dashboard/users"
                        className="relative rounded-xl border border-orange-200 bg-orange-50 p-6 transition-all hover:shadow-lg dark:border-orange-800 dark:bg-orange-900/20"
                    >
                        {usersCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white shadow-lg">
                                {usersCount > 9 ? '9+' : usersCount}
                            </span>
                        )}
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-800">
                                <svg
                                    className="h-6 w-6 text-orange-600 dark:text-orange-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Usuarios
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {usersCount > 0
                                        ? `${usersCount} pendiente${usersCount > 1 ? 's' : ''} de aprobación`
                                        : 'Sin usuarios pendientes'}
                                </p>
                            </div>
                        </div>
                    </Link>

                    <a
                        href="/"
                        target="_blank"
                        className="rounded-xl border border-green-200 bg-green-50 p-6 transition-all hover:shadow-lg dark:border-green-800 dark:bg-green-900/20"
                    >
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-800">
                                <svg
                                    className="h-6 w-6 text-green-600 dark:text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0 3-4.03 3-9s-1.343-9-3-9m-9 9a9 9 0 019-9"
                                    />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Ver Sitio
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Abrir landing page
                                </p>
                            </div>
                        </div>
                    </a>
                </div>

                {/* Quick Actions */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                    <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                        Acciones Rápidas
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/dashboard/contacts"
                            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
                        >
                            Ver Mensajes
                        </Link>
                        <Link
                            href="/dashboard/users"
                            className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-700"
                        >
                            Gestionar Usuarios
                        </Link>
                        <a
                            href="/"
                            target="_blank"
                            className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                        >
                            Ver Landing Page
                        </a>
                    </div>
                </div>

                {/* Info Card */}
                <div className="mt-6 rounded-xl border border-gray-200 bg-gradient-to-r from-red-50 to-orange-50 p-6 dark:border-gray-700 dark:from-red-900/20 dark:to-orange-900/20">
                    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                        INGEOBRAS - Panel de Administración
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        Gestiona los mensajes de contacto y usuarios de la
                        plataforma desde este panel.
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
