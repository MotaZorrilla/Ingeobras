import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';

export default function Users() {
    const { users } = usePage<{ users: any[] }>().props;

    const pendingUsers = users.filter((u: any) => !u.is_approved);
    const approvedUsers = users.filter((u: any) => u.is_approved);

    const getRoleLabel = (role: string) => {
        return role === 'gerente' ? 'Gerente' : 'Usuario';
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Dashboard', href: dashboard().url },
                { title: 'Usuarios', href: '/dashboard/users' },
            ]}
        >
            <Head title="Gestión de Usuarios" />

            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Gestión de Usuarios
                        </h1>
                        <p className="text-sm text-gray-500">
                            {users.length} usuario(s) registrado(s)
                        </p>
                    </div>
                    <Link
                        href={dashboard()}
                        className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-300"
                    >
                        Volver al Dashboard
                    </Link>
                </div>

                {/* Pending Users */}
                <div className="mb-6">
                    <h2 className="mb-4 text-lg font-semibold text-red-600">
                        Usuarios Pendientes de Aprobación ({pendingUsers.length}
                        )
                    </h2>
                    {pendingUsers.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                            <p className="text-gray-500">
                                No hay usuarios pendientes.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-xl border bg-white">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Nombre
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Email
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Fecha de Registro
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Acciones
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {pendingUsers.map((user: any) => (
                                        <tr key={user.id} className="bg-red-50">
                                            <td className="px-6 py-4 text-sm font-medium whitespace-nowrap text-gray-900">
                                                {user.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                                <a
                                                    href={`mailto:${user.email}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    {user.email}
                                                </a>
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                                {new Date(
                                                    user.created_at,
                                                ).toLocaleDateString('es-VE', {
                                                    day: '2-digit',
                                                    month: '2-digit',
                                                    year: 'numeric',
                                                })}
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap">
                                                <div className="flex gap-2">
                                                    <Link
                                                        href={`/dashboard/users/${user.id}/approve`}
                                                        method="patch"
                                                        as="button"
                                                        className="rounded bg-green-100 px-3 py-1 text-xs font-medium text-green-800 hover:bg-green-200"
                                                    >
                                                        Aprobar
                                                    </Link>
                                                    <Link
                                                        href={`/dashboard/users/${user.id}/reject`}
                                                        method="delete"
                                                        as="button"
                                                        className="rounded bg-red-100 px-3 py-1 text-xs font-medium text-red-800 hover:bg-red-200"
                                                        onClick={(e: any) => {
                                                            if (
                                                                !confirm(
                                                                    '¿Rechazar y eliminar este usuario?',
                                                                )
                                                            ) {
                                                                e.preventDefault();
                                                            }
                                                        }}
                                                    >
                                                        Rechazar
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Approved Users */}
                <div>
                    <h2 className="mb-4 text-lg font-semibold text-green-600">
                        Usuarios Aprobados ({approvedUsers.length})
                    </h2>
                    {approvedUsers.length === 0 ? (
                        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                            <p className="text-gray-500">
                                No hay usuarios aprobados.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto rounded-xl border bg-white">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Nombre
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Email
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Rol
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Fecha de Registro
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                            Estado
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {approvedUsers.map((user: any) => (
                                        <tr key={user.id}>
                                            <td className="px-6 py-4 text-sm font-medium whitespace-nowrap text-gray-900">
                                                {user.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                                <a
                                                    href={`mailto:${user.email}`}
                                                    className="text-blue-600 hover:underline"
                                                >
                                                    {user.email}
                                                </a>
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap">
                                                <span
                                                    className={`rounded px-2 py-1 text-xs font-medium ${
                                                        user.role === 'gerente'
                                                            ? 'bg-purple-100 text-purple-800'
                                                            : 'bg-blue-100 text-blue-800'
                                                    }`}
                                                >
                                                    {getRoleLabel(user.role)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                                {new Date(
                                                    user.created_at,
                                                ).toLocaleDateString('es-VE', {
                                                    day: '2-digit',
                                                    month: '2-digit',
                                                    year: 'numeric',
                                                })}
                                            </td>
                                            <td className="px-6 py-4 text-sm whitespace-nowrap">
                                                <span className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                                                    Aprobado
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
