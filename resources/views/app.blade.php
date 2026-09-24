<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <base href="{{ rtrim(url('/'), '/') }}/">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';

                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        <title inertia>{{ config('app.name', 'Ingeobras | Ingeniería Civil y Mecánica') }}</title>

        {{-- Open Graph Meta Tags for Social Media --}}
        <meta property="og:title" content="Ingeobras | Ingeniería Civil y Mecánica">
        <meta property="og:description" content="Líderes en soluciones civiles y electromecánicas en Venezuela. 13 años construyendo el progreso con solidez y compromiso total.">
        <meta property="og:image" content="{{ asset('assets/img/Ingeobras-icon.png') }}">
        <meta property="og:url" content="{{ url('/') }}">
        <meta property="og:type" content="website">
        <meta property="og:locale" content="es_VE">
        <meta property="og:site_name" content="Ingeobras">

        {{-- Twitter Card Tags --}}
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="Ingeobras | Ingeniería Civil y Mecánica">
        <meta name="twitter:description" content="Líderes en soluciones civiles y electromecánicas en Venezuela.">
        <meta name="twitter:image" content="{{ asset('assets/img/Ingeobras-icon.png') }}">

        {{-- SEO --}}
        <meta name="description" content="INGEOBRAS - Ingeniería Civil y Mecánica. Soluciones integrales de ingeniería con los más altos estándares de calidad, seguridad y eficiencia en Venezuela.">
        <meta name="keywords" content="ingeniería civil, electromecánica, Venezuela, petróleo, construcción, viales, movimiento de tierra">
        <meta name="author" content="Ingeobras">
        <link rel="canonical" href="{{ url('/') }}">
        <link rel="sitemap" type="application/xml" href="{{ asset('sitemap.xml') }}">

        <link rel="icon" href="{{ asset('assets/img/ingeobras-icon.png') }}" type="image/png">
        <link rel="apple-touch-icon" href="{{ asset('assets/img/ingeobras-icon.png') }}">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap" rel="stylesheet">

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
