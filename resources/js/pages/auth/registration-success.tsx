import { Head, Link } from '@inertiajs/react';
import { CheckCircle, Mail, Home, LogIn } from 'lucide-react';

export default function RegistrationSuccess() {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-gradient-to-br from-green-900 via-slate-900 to-slate-800 p-6 md:p-10">
            <Head title="Registro Exitoso - INGEOBRAS" />

            <div className="w-full max-w-md animate-in duration-700 zoom-in-95">
                <div className="rounded-3xl border-2 border-green-500/50 bg-gradient-to-br from-green-900/80 to-slate-900 p-8 text-center shadow-2xl">
                    {/* Success Icon */}
                    <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full bg-green-500/20 duration-1000"></div>
                        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-green-500/20">
                            <CheckCircle className="h-14 w-14 text-green-400" />
                        </div>
                    </div>

                    {/* Title */}
                    <h1 className="mb-2 animate-in text-3xl font-bold text-white duration-500 slide-in-from-bottom-4">
                        ¡Registro Exitoso!
                    </h1>

                    <p className="mb-6 animate-in text-lg text-green-400 duration-500 [animation-delay:100ms] slide-in-from-bottom-4">
                        Su solicitud ha sido recibida
                    </p>

                    {/* Description */}
                    <div className="mb-6 animate-in space-y-4 text-slate-300 duration-500 [animation-delay:200ms] slide-in-from-bottom-4">
                        <p className="rounded-lg bg-slate-800/50 p-4">
                            Su cuenta ha sido creada exitosamente. Ahora
                            <strong className="text-yellow-400">
                                {' '}
                                nuestro equipo de gerencia{' '}
                            </strong>
                            revisará su solicitud de acceso.
                        </p>

                        <div className="flex items-center justify-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 p-3">
                            <Mail className="h-5 w-5 text-green-400" />
                            <span className="text-green-300">
                                Nos comunicaremos con usted pronto
                            </span>
                        </div>

                        <p className="text-sm text-slate-400">
                            Una vez aprobado, podrá iniciar sesión y acceder a
                            todas las funcionalidades del portal.
                        </p>
                    </div>

                    {/* Logo */}
                    <div className="mx-auto mb-6 flex h-16 animate-in items-center justify-center duration-500 [animation-delay:300ms] zoom-in">
                        <img
                            src="/assets/img/Ingeobras_logo.png"
                            alt="INGEOBRAS"
                            className="h-full w-auto object-contain"
                        />
                    </div>

                    {/* Actions */}
                    <div className="animate-in space-y-3 duration-500 [animation-delay:400ms] slide-in-from-bottom-4">
                        <Link
                            href="/"
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-4 font-bold text-white transition-all hover:scale-105 hover:bg-green-500"
                        >
                            <Home className="h-5 w-5" />
                            Volver al Inicio
                        </Link>

                        <Link
                            href="/login"
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-green-500/50 bg-slate-800/50 px-6 py-3 font-medium text-green-300 transition-all hover:border-green-400 hover:bg-slate-800"
                        >
                            <LogIn className="h-5 w-5" />
                            Ir a Iniciar Sesión
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
