import type { Service } from '@/types/services';

export const services: Service[] = [
    {
        id: 'civil',
        title: 'Ingeniería Civil & Remodelaciones',
        desc: 'Remodelación integral, obra negra y blanca. Construcción comercial, industrial y habitacional. Instalaciones sanitarias, sistemas contra incendios y aire acondicionado.',
        modal: {
            title: 'INGENIERÍA CIVIL & ARQUITECTURA',
            subtitle: 'Infraestructura y Acabados de Alto Nivel',
            tagline: 'Transformamos espacios críticos en entornos funcionales y estéticos bajo normativas internacionales.',
            gallery: [
                {
                    src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
                    label: 'Construcción Industrial',
                },
                {
                    src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
                    label: 'Arquitectura Corporativa',
                },
            ],
            sections: [
                {
                    title: 'Construcción y Remodelación',
                    items: [
                        'Remodelación integral de centros comerciales y habitacionales',
                        'Ejecución de infraestructura para el sector salud (Clínicas y Hospitales)',
                        'Construcción de bases operativas industriales para el sector petrolero',
                        'Mampostería, Drywall y acabados de lujo para hotelería (Caso Roraima Inn)',
                        'Instalaciones sanitarias y sistemas de iluminación arquitectónica',
                    ],
                },
                {
                    title: 'Gestión de Proyectos',
                    items: [
                        'Diseño arquitectónico conceptual y de detalle',
                        'Cómputos métricos y presupuestos para licitaciones',
                        'Supervisión de obra con ingenieros residentes',
                        'Cumplimiento COVENIN e ISO 9001:2015',
                    ],
                },
                {
                    title: 'Instalaciones Especializadas',
                    items: [
                        'Sistemas sanitarios (agua fría, caliente y cloacas)',
                        'Sistemas contra incendios (NFPA)',
                        'Aire acondicionado (Voice, Split y Central)',
                        'Mampostería, Drywall y cielos falsos',
                        'Iluminación arquitectónica',
                    ],
                },
            ],
        },
    },
    {
        id: 'vialidad',
        title: 'Vialidad & Movimiento de Tierra',
        desc: 'Preparación de terrenos, construcción de terrazas, deforestación y mantenimiento mayor de vías industriales y petroleras.',
        modal: {
            title: 'VIALIDAD & MOVIMIENTO DE TIERRA',
            subtitle: 'Logística y Maquinaria Pesada',
            tagline: 'Solidez desde la base: Preparación de terrenos para el desarrollo energético nacional.',
            gallery: [
                {
                    src: 'https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?auto=format&fit=crop&q=80&w=800',
                    label: 'Desarrollo de Terrazas',
                },
                {
                    src: 'https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?auto=format&fit=crop&q=80&w=800',
                    label: 'Maquinaria Pesada',
                },
            ],
            sections: [
                {
                    title: 'Movimiento de Tierra Especializado',
                    items: [
                        'Deforestación y limpieza técnica de terrenos industriales',
                        'Construcción de terrazas para conjuntos residenciales industriales (Caso PDVSA)',
                        'Nivelación, compactación y preparación de suelos de alta carga',
                        'Excavaciones masivas y transporte de agregados',
                    ],
                },
                {
                    title: 'Infraestructura Vial',
                    items: [
                        'Construcción y rehabilitación de vías industriales y petroleras',
                        'Mantenimiento mayor de redes de vialidad estratégica',
                        'Construcción de caminerías de concreto y miradores (Caso Parque Cachamay)',
                        'Canalización de aguas pluviales y drenajes viales',
                    ],
                },
            ],
        },
    },
    {
        id: 'electromechanical',
        title: 'Ingeniería Electromecánica',
        desc: 'Acometidas AT/MT, subestaciones y CCMs. Automatización industrial con PLC y SCADA. Puesta a tierra, pararrayos e iluminación industrial certificada.',
        modal: {
            title: 'INGENIERÍA ELECTROMECÁNICA',
            subtitle: 'INGEOBRAS C.A. - División de Proyectos Críticos',
            tagline: 'Excelencia en Ingeniería, Procura y Construcción para el Sector Energético.',
            gallery: [
                {
                    src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
                    label: 'Sistemas de Potencia',
                },
                {
                    src: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800',
                    label: 'Transmisión Eléctrica',
                },
            ],
            sections: [
                {
                    title: 'Ingeniería y Procura',
                    items: [
                        'Diseño de Acometidas Eléctricas de Alta y Media Tensión',
                        'Sistemas HVAC Industriales y Centros de Carga (CCM)',
                        'Automatización, SCADA y Telemetría',
                        'Simulaciones ETAP (Cortocircuito y Selectividad)',
                        'Planos AutoCAD certificados y tablas de carga dinámicas',
                    ],
                },
                {
                    title: 'Seguridad y Estándares',
                    items: [
                        'Cumplimiento riguroso de la norma NFPA 70E',
                        'Alineación con el Código Eléctrico Nacional',
                        'Instalaciones de respaldo crítico (UPS y Generadores)',
                        'Auditorías Energéticas y Termografía',
                    ],
                },
                {
                    title: 'Automatización Industrial',
                    items: [
                        'Sistemas PLC y SCADA',
                        'Variadores de frecuencia',
                        'Main breakers, transfer y synchronization',
                        'CCMs (Centros de Control de Motores)',
                        'Puesta a tierra y pararrayos',
                        'Iluminación vial, industrial y arquitectónica',
                    ],
                },
            ],
        },
    },
];
