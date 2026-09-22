import type { OilGasProject } from '@/types/projects';

export const oilGasProjects: OilGasProject[] = [
    {
        client: 'Laboratorios PlusAndex',
        desc: 'Planta de agua helada y climatización farmacéutica',
        img: '/assets/img/projects/plusandex/plusandex-fachada.webp',
        modal: {
            title: 'LABORATORIOS PLUSANDEX',
            subtitle: 'Climatización Farmacéutica & Chillers',
            services: [
                'Sistemas de agua helada (Chillers)',
                'Climatización para salas limpias',
                'Tableros de control y fuerza ABB',
                'Aislamiento térmico elastomérico',
                'Manifolds y bombas centrífugas',
            ],
            description: 'Montaje de sistema central de agua helada y adecuación ambiental para la planta farmacéutica PlusAndex en El Vigía, Mérida.',
        },
    },
    {
        client: 'CVG Refractarios',
        desc: 'Tableros de variadores VFD 95 kW y pruebas a motores',
        img: '/assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
        modal: {
            title: 'CVG REFRACTARIOS',
            subtitle: 'Variación de Frecuencia y Potencia Industrial',
            services: [
                'Tableros VFD de 95 kW',
                'Pruebas de megado y aislamiento',
                'Cableado de motores pesados',
                'Protecciones de potencia',
                'Comisionamiento y arranque',
            ],
            description: 'Ingeniería y montaje de tableros de variadores de frecuencia de 95 kW y protocolos de aislamiento estático para motores de procesos continuos.',
        },
    },
    {
        client: 'CVG Ferrominera',
        desc: 'Protecciones 13.8kV/4.16kV y tolvas Hardox 500',
        img: '/assets/img/projects/plusandex/plusandex-equipos.webp',
        modal: {
            title: 'CVG FERROMINERA ORINOCO',
            subtitle: 'Planta de Pellas - Protecciones & Desgaste',
            services: [
                'Relés Siemens Siprotec 7SJ80',
                'Estudio de selectividad y coordinación',
                'Planchas antidesgaste Hardox 500',
                'Metalmecánica pesada para tolvas',
                'Celdas de media tensión',
            ],
            description: 'Ajuste de coordinación de protecciones eléctricas en 13.8 kV / 4.16 kV y suministro de piezas antidesgaste en acero especial para la Planta de Pellas.',
        },
    },
    {
        client: 'PDVSA - CTR',
        desc: 'Subestación 34.5 kV y Centros de Control (CCM)',
        img: '/assets/img/pdvsa.jpg',
        modal: {
            title: 'PDVSA - CENTRO DE TRANSFERENCIA',
            subtitle: 'Facilidades Eléctricas de Potencia',
            services: [
                'Subestación eléctrica de 34.5 kV',
                'Centros de Control de Motores (CCM 480V)',
                'Acometidas de media tensión',
                'Mallas de puesta a tierra',
                'Alumbrado industrial a prueba de explosión',
            ],
            description: 'Construcción e integración de facilidades eléctricas de alta y media tensión para el manejo de crudo y operaciones petroleras.',
        },
    },
    {
        client: 'RELANSA',
        desc: 'Sistema VFD 150 HP y automatización de procesos',
        img: '/assets/img/projects/plusandex/plusandex-tablero.webp',
        modal: {
            title: 'RELANSA',
            subtitle: 'Automatización y Fuerza Motriz',
            services: [
                'Variador de frecuencia VFD 150 HP',
                'Automatización de procesos',
                'Tableros de maniobra y control',
                'Optimización energética',
                'Supervisión y control',
            ],
            description: 'Modernización del sistema de accionamiento con variador de frecuencia de 150 HP para procesos continuos de recuperación.',
        },
    },
    {
        client: 'Hotel Roraima Inn',
        desc: 'Remodelación integral y adecuación electromecánica',
        img: '/assets/img/roraima in.jpg',
        modal: {
            title: 'RORAIMA INN',
            subtitle: 'Proyecto Hotelero Integral',
            services: [
                'Acabados arquitectónicos y Drywall',
                'Instalaciones electromecánicas',
                'Climatización central',
                'Iluminación especializada',
                'Sistemas hidroneumáticos y sanitarios',
            ],
            description: 'Rehabilitación y acondicionamiento integral de instalaciones hoteleras con estándares de alto confort y confiabilidad.',
        },
    },
];
