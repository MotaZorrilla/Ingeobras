import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';

export default function Contacts() {
    const { contacts } = usePage<{ contacts: any[] }>().props;

    const getServiceLabel = (service: string) => {
        const labels: Record<string, string> = {
            civil: 'Ingeniería Civil & Remodelaciones',
            vialidad: 'Vialidad & Movimiento de Tierra',
            electromecanica: 'Ingeniería Electromecánica',
            otro: 'Otro',
        };
        return labels[service] || service;
    };

    return (
        <AppLayout
            breadcrumbs={[
                { title: 'Dashboard', href: dashboard().url },
                { title: 'Mensajes', href: '/dashboard/contacts' },
            ]}
        >
            <Head title="Mensajes de Contacto" />

            <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold">
                            Mensajes de Contacto
                        </h1>
                        <p className="text-sm text-gray-500">
                            {contacts.length} mensaje(s) recibido(s)
                        </p>
                    </div>
                    <Link
                        href={dashboard()}
                        className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-300"
                    >
                        Volver al Dashboard
                    </Link>
                </div>

                {contacts.length === 0 ? (
                    <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50 p-8">
                        <p className="text-gray-500">No hay mensajes aún.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-xl border bg-white">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Estado
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Fecha
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Nombre
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Email
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Empresa
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Servicio
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Mensaje
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                                        Acciones
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {contacts.map((contact: any) => (
                                    <tr
                                        key={contact.id}
                                        className={
                                            contact.read
                                                ? 'bg-gray-50'
                                                : 'bg-white'
                                        }
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {contact.read ? (
                                                <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                                                    Leído
                                                </span>
                                            ) : (
                                                <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                                                    Nuevo
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                            {new Date(
                                                contact.created_at,
                                            ).toLocaleDateString('es-VE', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium whitespace-nowrap text-gray-900">
                                            {contact.name}
                                        </td>
                                        <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                            <a
                                                href={`mailto:${contact.email}`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                {contact.email}
                                            </a>
                                        </td>
                                        <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                            {contact.company || '-'}
                                        </td>
                                        <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-500">
                                            {getServiceLabel(contact.service)}
                                        </td>
                                        <td className="max-w-xs truncate px-6 py-4 text-sm text-gray-500">
                                            {contact.message}
                                        </td>
                                        <td className="px-6 py-4 text-sm whitespace-nowrap">
                                            <div className="flex gap-2">
                                                {!contact.read && (
                                                    <Link
                                                        href={`/dashboard/contacts/${contact.id}/read`}
                                                        method="patch"
                                                        as="button"
                                                        className="rounded bg-green-100 px-2 py-1 text-xs font-medium text-green-800 hover:bg-green-200"
                                                    >
                                                        Marcar leído
                                                    </Link>
                                                )}
                                                <Link
                                                    href={`/dashboard/contacts/${contact.id}`}
                                                    method="delete"
                                                    as="button"
                                                    className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-red-800 hover:bg-red-200"
                                                    onClick={(e: any) => {
                                                        if (
                                                            !confirm(
                                                                '¿Eliminar este mensaje?',
                                                            )
                                                        ) {
                                                            e.preventDefault();
                                                        }
                                                    }}
                                                >
                                                    Eliminar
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
        </AppLayout>
    );
}
