import type { Service } from '@/types/services';

export const services: Service[] = [
    {
        id: 'civil',
        title: 'Ingeniería Civil & Remodelaciones Industriales',
        desc: 'Remodelación integral, infraestructura comercial, industrial y habitacional. Sistemas contra incendios bajo normativa NFPA, redes sanitarias y adecuación de plantas.',
        modal: {
            title: 'INGENIERÍA CIVIL & ARQUITECTURA',
            subtitle: 'Infraestructura y Acabados de Alto Nivel',
            tagline: 'Transformamos espacios críticos en entornos funcionales y estéticos bajo normativas internacionales.',
            gallery: [
                {
                    src: '/assets/img/roraima in.jpg',
                    label: 'Remodelación Corporativa y Hotelera',
                },
                {
                    src: '/assets/img/pdvsa.jpg',
                    label: 'Infraestructura Industrial',
                },
            ],
            sections: [
                {
                    title: 'Construcción y Adecuación de Plantas',
                    items: [
                        'Remodelación integral de centros industriales, comerciales y corporativos',
                        'Ejecución de infraestructura sanitaria y salas de alto requerimiento higiénico',
                        'Construcción y adecuación de bases operativas para el sector petrolero',
                        'Mampostería estructural, tabiquería técnica y acabados de alta resistencia',
                        'Instalaciones sanitarias, canalizaciones pluviales e iluminación arquitectónica',
                    ],
                },
                {
                    title: 'Gestión y Supervisión Técnica',
                    items: [
                        'Diseño conceptual, básico y de detalle',
                        'Cómputos métricos y presupuestos de alta precisión para licitaciones',
                        'Supervisión residente con estricto control de calidad y seguridad',
                        'Alineación rigurosa con normativas COVENIN e ISO 9001:2015',
                    ],
                },
                {
                    title: 'Instalaciones Especializadas',
                    items: [
                        'Redes de distribución hidrosanitarias industriales (agua fría, caliente y residuales)',
                        'Sistemas de protección pasiva y extinción contra incendios (NFPA)',
                        'Cielos falsos, tabiquería acústica y pisos de alto tránsito',
                        'Sistemas de iluminación LED industrial y de emergencia',
                    ],
                },
            ],
        },
    },
    {
        id: 'vialidad',
        title: 'Vialidad & Movimiento de Tierra',
        desc: 'Preparación de terrenos, construcción de terrazas para plantas energéticas, deforestación técnica y mantenimiento mayor de vialidad industrial y petrolera.',
        modal: {
            title: 'VIALIDAD & MOVIMIENTO DE TIERRA',
            subtitle: 'Logística y Maquinaria Pesada',
            tagline: 'Solidez desde la base: Preparación de terrenos para el desarrollo energético nacional.',
            gallery: [
                {
                    src: '/assets/img/pdvsa.jpg',
                    label: 'Desarrollo de Terrazas Industriales',
                },
                {
                    src: '/assets/img/Ingeobras-5.png',
                    label: 'Maquinaria y Movimiento de Tierra',
                },
            ],
            sections: [
                {
                    title: 'Movimiento de Tierra Especializado',
                    items: [
                        'Deforestación técnica y desmalezado de terrenos industriales',
                        'Construcción y perfilado de terrazas para campamentos e instalaciones (Caso PDVSA)',
                        'Nivelación, compactación y estabilización de suelos para cargas pesadas',
                        'Excavaciones masivas, conformación de taludes y transporte de agregados',
                    ],
                },
                {
                    title: 'Infraestructura Vial y Drenajes',
                    items: [
                        'Construcción y rehabilitación de vías de penetración industrial y petrolera',
                        'Mantenimiento mayor y bacheo de redes viales estratégicas',
                        'Construcción de caminerías de concreto armado y miradores (Caso Parque Cachamay)',
                        'Canalización técnica de aguas pluviales, cunetas y obras de arte viales',
                    ],
                },
            ],
        },
    },
    {
        id: 'electromechanical',
        title: 'Ingeniería Electromecánica, Potencia & Climatización Crítica',
        desc: 'Plantas de agua helada (Chillers) para industria farmacéutica y salas limpias. Subestaciones MT/AT hasta 34.5 kV, Centros de Control de Motores (CCM), variadores de frecuencia (VFD) y automatización.',
        modal: {
            title: 'INGENIERÍA ELECTROMECÁNICA Y CLIMATIZACIÓN',
            subtitle: 'INGEOBRAS C.A. - División de Proyectos Críticos & Energía',
            tagline: 'Excelencia en Ingeniería de Potencia, Automatización y Climatización de Precisión.',
            gallery: [
                {
                    src: '/assets/img/projects/plusandex/plusandex-chiller.webp',
                    label: 'Sistemas de Agua Helada & Chillers',
                },
                {
                    src: '/assets/img/projects/plusandex/plusandex-tablero.webp',
                    label: 'Tableros y Control Electromecánico ABB',
                },
                {
                    src: '/assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                    label: 'Variadores de Frecuencia VFD 95 kW',
                },
                {
                    src: '/assets/img/projects/plusandex/plusandex-laboratorio.webp',
                    label: 'Salas Limpias & Control Farmacéutico',
                },
            ],
            sections: [
                {
                    title: 'Climatización Industrial & Salas Limpias',
                    items: [
                        'Sistemas de generación y distribución de agua helada (Chillers) con manifolds y bombeo',
                        'Climatización de precisión para salas limpias y laboratorios fisicoquímicos (Normas GMP)',
                        'Aislamiento térmico elastomérico para tuberías de agua helada y balanceo psicrométrico',
                        'Filtración de aire de alta eficiencia (HEPA) y control de presiones diferenciales',
                    ],
                },
                {
                    title: 'Potencia, Subestaciones & Distribución',
                    items: [
                        'Diseño y montaje de subestaciones eléctricas hasta 34.5 kV (Caso CTR PDVSA)',
                        'Centros de Control de Motores (CCM 480V) y distribución de fuerza motriz',
                        'Coordinación y calibración de protecciones eléctricas en MT (Relés Siemens 7SJ80 - Pellas)',
                        'Pruebas estáticas de aislamiento y megado en motores industriales de gran potencia',
                    ],
                },
                {
                    title: 'Automatización & Variación de Frecuencia',
                    items: [
                        'Integración de variadores de frecuencia de gran potencia (VFD 95 kW Refractarios / 150 HP Relansa)',
                        'Sistemas de control autónomo con autómatas programables (PLC) y supervisión SCADA',
                        'Tableros de control con protecciones termomagnéticas ABB y contactores magnéticos',
                        'Sistemas de puesta a tierra (mallas SPT), pararrayos e iluminación industrial certificada',
                    ],
                },
            ],
        },
    },
];
