import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { getAsset } from '@/lib/utils';

export default function Welcome() {
    const [lang, setLang] = useState('es');
    const [showBackToTop, setShowBackToTop] = useState(false);
    const scrollPositionRef = useRef(0);
    const [activeServiceModal, setActiveServiceModal] = useState(null); // 'civil', 'vialidad', 'electromechanical' or null
    const [activeOilGasModal, setActiveOilGasModal] = useState(null); // index of active Oil & Gas project or null
    const [activeLegalModal, setActiveLegalModal] = useState(null); // 'privacidad' or 'terminos'
    const [activeNosotrosModal, setActiveNosotrosModal] = useState(null); // 'mision', 'vision', 'valores'
    const [activeProjectModal, setActiveProjectModal] = useState(null); // index of emblematic project
    const [currentFlyer, setCurrentFlyer] = useState(0); // Carrusel de flyers
    const [isPaused, setIsPaused] = useState(false); // Pausar carrusel
    const [hseVisible, setHseVisible] = useState(false); // HSE section visibility
    const [countersAnimated, setCountersAnimated] = useState(false); // HSE counter animation done
    const [showContactSuccess, setShowContactSuccess] = useState(false); // Contact form success modal
    const [counters, setCounters] = useState({
        accidents: 0,
        compliance: 0,
        brigade: 0,
        hours: 0,
    });
    const flyerImages = [
        'assets/img/Ingeobras-1.png',
        'assets/img/Ingeobras-4.png',
        'assets/img/Ingeobras-5.png',
        'assets/img/Ingeobras-8.png',
    ];

    const navItems = [
        { id: 'servicios', es: 'Servicios', en: 'Services' },
        { id: 'proyectos', es: 'Proyectos', en: 'Projects' },
        { id: 'nosotros', es: 'Nosotros', en: 'About Us' },
        { id: 'contacto', es: 'Contacto', en: 'Contact' },
    ];

    const t = {
        es: {
            hero_title:
                'Ingeniería de Vanguardia para la Reactivación Energética',
            hero_subtitle:
                'Líderes en soluciones civiles y mecánicas. 13 años construyendo el progreso de Venezuela con solidez y compromiso total.',
            cta_primary: 'Ver Portafolio Técnico',
            cta_secondary: 'Descargar Brochure PDF',
            oil_metrics_title: 'Presencia en la Industria Petrolera',
            oil_metrics: [
                {
                    label: 'Pozos Intervenidos',
                    value: '+120',
                    unit: 'workovers',
                    icon: '🛢️',
                },
                {
                    label: 'Tubería Instalada',
                    value: '+45',
                    unit: 'km (8" - 24")',
                    icon: '📏',
                },
                {
                    label: 'Eficiencia Operativa',
                    value: '98.5',
                    unit: 'uptime',
                    icon: '⚡',
                },
                {
                    label: 'Días Sin Accidentes',
                    value: '180,000+',
                    unit: 'horas',
                    icon: '📅',
                },
            ],
            services_title: 'Nuestras Especialidades',
            services: [
                {
                    id: 'civil',
                    title: 'Ingeniería Civil & Remodelaciones Industriales',
                    desc: 'Remodelación integral, infraestructura comercial, industrial y habitacional. Sistemas contra incendios bajo normativa NFPA, redes sanitarias y adecuación de plantas.',
                    modal: {
                        title: 'INGENIERÍA CIVIL & ARQUITECTURA',
                        subtitle: 'Infraestructura y Acabados de Alto Nivel',
                        tagline:
                            'Transformamos espacios críticos en entornos funcionales y estéticos bajo normativas internacionales.',
                        gallery: [
                            {
                                src: 'assets/img/roraima in.jpg',
                                label: 'Remodelación Corporativa y Hotelera',
                            },
                            {
                                src: 'assets/img/pdvsa.jpg',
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
                        tagline:
                            'Solidez desde la base: Preparación de terrenos para el desarrollo energético nacional.',
                        gallery: [
                            {
                                src: 'assets/img/pdvsa.jpg',
                                label: 'Desarrollo de Terrazas Industriales',
                            },
                            {
                                src: 'assets/img/Ingeobras-5.png',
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
                        subtitle:
                            'INGEOBRAS C.A. - División de Proyectos Críticos & Energía',
                        tagline:
                            'Excelencia en Ingeniería de Potencia, Automatización y Climatización de Precisión.',
                        gallery: [
                            {
                                src: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                                label: 'Sistemas de Agua Helada & Chillers',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-tablero.webp',
                                label: 'Tableros y Control Electromecánico ABB',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                                label: 'Variadores de Frecuencia VFD 95 kW',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-laboratorio.webp',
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
            ],
            modal_close: 'Cerrar y Volver al Inicio',
            modal_cta: 'Consultar Disponibilidad Técnica',
            staff_title: 'Ingeniería Responsable',
            staff: [
                { name: 'Ing. Jose Alfredo Boada', role: 'Dirección Técnica' },
                {
                    name: 'Ing. Nestor Albornos',
                    role: 'Ingeniería de Sistemas',
                },
                { name: 'Lic. Angel Linares', role: 'Gestión de Proyectos' },
                {
                    name: 'Ing. Eduardo Uzcategui',
                    role: 'Especialista Eléctrico',
                },
                {
                    name: 'Ing. Denny Gutierrez',
                    role: 'Control y Automatización',
                },
            ],
            projects_title: 'Proyectos Emblemáticos',
            projects: [
                {
                    client: 'Laboratorios PlusAndex',
                    title: 'Climatización Crítica & Planta de Agua Helada',
                    desc: 'Ingeniería y montaje de sistema central de agua helada (Chillers), loops de distribución aislados, manifold de bombeo y climatización para salas limpias de control de calidad farmacéutico en El Vigía, Mérida.',
                    logo: 'assets/img/projects/plusandex/plusandex-fachada.webp',
                    image: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                    modal: {
                        title: 'LABORATORIOS PLUSANDEX',
                        subtitle:
                            'Ingeniería Farmacéutica & Climatización Crítica',
                        description:
                            'Desarrollo e instalación integral de la planta de agua helada y distribución térmica para laboratorios y áreas de producción de Laboratorios PlusAndex en El Vigía, estado Mérida. El proyecto contempló el tendido de líneas matrices de agua helada con aislamiento elastomérico, manifold con bombas centrífugas de alta presión, instrumentación psicrométrica y tableros electromecánicos con protecciones ABB.',
                        services: [
                            'Ingeniería y montaje de loop de agua helada (Chillers)',
                            'Manifold de bombeo de alta presión con manómetros de glicerina',
                            'Aislamiento térmico elastomérico para tuberías de climatización',
                            'Adecuación de Laboratorio Fisicoquímico & Salas Limpias (GMP)',
                            'Tablero de fuerza y control con protecciones termomagnéticas ABB',
                            'Pruebas hidrostáticas y balanceo de caudales',
                        ],
                        scope: 'El Vigía, Edo. Mérida',
                        duration: 'Agosto 2026',
                        gallery: [
                            {
                                src: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                                label: 'Tuberías de Agua Helada & Aislamiento',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-laboratorio.webp',
                                label: 'Laboratorio Fisicoquímico & Calidad',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-tablero.webp',
                                label: 'Tablero de Control y Fuerza ABB',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-bombeo.webp',
                                label: 'Manifold de Bombeo e Instrumentación',
                            },
                        ],
                    },
                },
                {
                    client: 'CVG Ferrominera & Refractarios',
                    title: 'Protecciones de MT & Variadores VFD 95 kW',
                    desc: 'Estudios de selectividad de protecciones eléctricas 13.8kV/4.16kV en Planta de Pellas, tolvas en acero Hardox 500 y montaje de tableros con variadores de frecuencia de 95 kW en CVG Refractarios.',
                    logo: 'assets/img/cvg.png',
                    image: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                    modal: {
                        title: 'CVG FERROMINERA & REFRACTARIOS',
                        subtitle:
                            'Potencia Industrial & Metalmecánica Pesada',
                        description:
                            'Ejecución de proyectos de alta exigencia para las industrias básicas de Guayana: coordinación de protecciones con relés Siemens Siprotec 7SJ80 en celdas de 13.8 kV / 4.16 kV en Planta de Pellas, diseño y montaje de tolvas antidesgaste en planchas Hardox 500, e ingeniería de tableros de potencia con variadores de frecuencia (VFD 95 kW) y pruebas estáticas de aislamiento para CVG Refractarios.',
                        services: [
                            'Coordinación de protecciones eléctricas en 13.8 kV y 4.16 kV',
                            'Parametrización y pruebas de relés Siemens Siprotec 7SJ80',
                            'Fabricación de tolvas de desgaste con planchas Hardox 500',
                            'Ingeniería, montaje y cableado de tableros VFD de 95 kW',
                            'Protocolo de pruebas estáticas y megado de motores',
                        ],
                        scope: 'Puerto Ordaz, Edo. Bolívar',
                        duration: '2025 - 2026',
                        gallery: [
                            {
                                src: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                                label: 'Tableros VFD de 95 kW',
                            },
                            {
                                src: 'assets/img/projects/ferrominera/ferrominera-pellas.webp',
                                label: 'Planta de Pellas - Inspección Técnica',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-motores.webp',
                                label: 'Conexión y Cableado de Motores',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-megado.webp',
                                label: 'Pruebas Estáticas de Aislamiento',
                            },
                        ],
                    },
                },
                {
                    client: 'PDVSA',
                    title: 'Subestación 34.5 kV & Terrazas Industriales',
                    desc: 'Facilidades eléctricas en el Centro de Transferencia (CTR) con subestación 34.5 kV, CCM 480V, deforestación técnica y desarrollo de terrazas industriales en Puerto Ordaz.',
                    logo: 'assets/img/pdvsa.jpg',
                    image: 'assets/img/pdvsa.jpg',
                    modal: {
                        title: 'PDVSA',
                        subtitle: 'Infraestructura Petrolera & Subestaciones',
                        description:
                            'Desarrollo integral de facilidades eléctricas de alta y media tensión en el Centro de Transferencia (CTR), incluyendo subestación de 34.5 kV, Centros de Control de Motores (CCM 480V), transformadores de potencia, así como deforestación y conformación de terrazas masivas para instalaciones petroleras.',
                        services: [
                            'Subestación eléctrica de 34.5 kV y transformadores de potencia',
                            'Centros de Control de Motores (CCM 480V)',
                            'Deforestación técnica y movimiento masivo de tierra',
                            'Nivelación y compactación de terrazas de alta carga',
                            'Mallas de puesta a tierra y sistemas de protección',
                        ],
                        scope: 'Faja Petrolífera / Puerto Ordaz',
                        duration: 'Proyecto Continuo',
                    },
                },
                {
                    client: 'CANTV',
                    title: 'Mantenimiento de Redes & Respaldo Eléctrico',
                    desc: 'Mantenimiento mayor programado e imprevisto de redes de transmisión, sistemas de alimentación ininterrumpida (UPS y grupos electrógenos) y despliegue de infraestructura a nivel nacional.',
                    logo: 'assets/img/Cantv_logo.png',
                    modal: {
                        title: 'CANTV',
                        subtitle: 'Telecomunicaciones & Potencia Crítica',
                        description:
                            'Mantenimiento mayor y adecuación eléctrica de centrales telefónicas a nivel nacional, incluyendo acometidas de fuerza, sistemas de alimentación ininterrumpida (UPS y grupos electrógenos) y despliegue de redes.',
                        services: [
                            'Acometidas eléctricas para centrales telefónicas',
                            'Sistemas de respaldo ininterrumpido (UPS y Plantas)',
                            'Instalaciones de distribución y tableros de transferencia',
                            'Mantenimiento mayor de redes de transmisión',
                            'Despliegue y canalización de fibra óptica',
                        ],
                        scope: 'Nacional',
                        duration: 'Desde 2011',
                    },
                },
            ],
            projects_oilgas_title: 'Proyectos Industriales y Energéticos',
            projects_oilgas_subtitle:
                'Capacidad técnica comprobada en plantas farmacéuticas, siderúrgicas, mineras y petroleras',
            projects_oilgas: [
                {
                    client: 'Laboratorios PlusAndex',
                    desc: 'Planta de agua helada y climatización farmacéutica',
                    img: 'assets/img/projects/plusandex/plusandex-fachada.webp',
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
                        description:
                            'Montaje de sistema central de agua helada y adecuación ambiental para la planta farmacéutica PlusAndex en El Vigía, Mérida.',
                    },
                },
                {
                    client: 'CVG Refractarios',
                    desc: 'Tableros de variadores VFD 95 kW y pruebas a motores',
                    img: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                    modal: {
                        title: 'CVG REFRACTARIOS',
                        subtitle:
                            'Variación de Frecuencia y Potencia Industrial',
                        services: [
                            'Tableros VFD de 95 kW',
                            'Pruebas de megado y aislamiento',
                            'Cableado de motores pesados',
                            'Protecciones de potencia',
                            'Comisionamiento y arranque',
                        ],
                        description:
                            'Ingeniería y montaje de tableros de variadores de frecuencia de 95 kW y protocolos de aislamiento estático para motores de procesos continuos.',
                    },
                },
                {
                    client: 'CVG Ferrominera',
                    desc: 'Protecciones 13.8kV/4.16kV y tolvas Hardox 500',
                    img: 'assets/img/projects/ferrominera/ferrominera-pellas.webp',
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
                        description:
                            'Ajuste de coordinación de protecciones eléctricas en 13.8 kV / 4.16 kV y suministro de piezas antidesgaste en acero especial para la Planta de Pellas.',
                    },
                },
                {
                    client: 'PDVSA - CTR',
                    desc: 'Subestación 34.5 kV y Centros de Control (CCM)',
                    img: 'assets/img/pdvsa.jpg',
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
                        description:
                            'Construcción e integración de facilidades eléctricas de alta y media tensión para el manejo de crudo y operaciones petroleras.',
                    },
                },
                {
                    client: 'RELANSA',
                    desc: 'Acometidas de fuerza e integración VFD en molinos',
                    img: 'assets/img/projects/relansa/relansa-vfd.webp',
                    modal: {
                        title: 'RELANSA',
                        subtitle: 'Acometidas de Fuerza & Variadores VFD',
                        services: [
                            'Integración VFD molino de bolas',
                            'Adecuación para molinos vibratorios 1 y 2',
                            'Acometidas eléctricas de fuerza',
                            'Seccionadores ABB OT250E03P',
                            'Canalizaciones en tubería conduit',
                        ],
                        description:
                            'Adecuación, tendido de acometidas eléctricas de fuerza e integración de variadores de frecuencia (VFD) para molino de bolas y molinos vibratorios.',
                    },
                },
                {
                    client: 'Hotel Roraima Inn',
                    desc: 'Remodelación integral y adecuación electromecánica',
                    img: 'assets/img/roraima in.jpg',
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
                        description:
                            'Rehabilitación y acondicionamiento integral de instalaciones hoteleras con estándares de alto confort y confiabilidad.',
                    },
                },
            ],
            hse_title: 'Seguridad y Medio Ambiente (HSE)',
            hse_desc:
                'En Ingeobras, la vida y el entorno son prioridad. Operamos bajo estándares internacionales para garantizar proyectos con cero accidentes.',
            hse_items: [
                'Cero Accidentes Laborales',
                'Protección del Entorno Natural',
                'Cumplimiento NFPA 70E',
                'Normativas LOPCYMAT',
            ],
            legal: {
                privacidad_title: 'Políticas de Privacidad',
                privacidad_content: [
                    'En INGEOBRAS, C.A. respetamos su privacidad y nos comprometemos a proteger sus datos personales.',
                    'Colección de Información: Recopilamos información solo cuando es necesaria para prestar nuestros servicios de ingeniería civil y electromecánica.',
                    'Uso de la Información: Sus datos serán utilizados exclusivamente para comunicaciones relacionadas con nuestros servicios.',
                    'Protección de Datos: Implementamos medidas de seguridad apropiadas para proteger su información.',
                    'Compartición de Datos: No vendemos ni transferimos su información personal a terceros sin su consentimiento.',
                    'Cookies: Nuestro sitio web puede utilizar cookies para mejorar la experiencia del usuario.',
                    'Sus Derechos: Usted tiene derecho a acceder, corregir o eliminar sus datos personales.',
                    'Contacto: Para consultas sobre privacidad, comuníquese a gerencia@ingeobras.net.',
                ],
                terminos_title: 'Términos y Condiciones',
                terminos_content: [
                    'Al acceder y utilizar el sitio web de INGEOBRAS, C.A., usted acepta estar sujeto a estos términos y condiciones.',
                    'Propiedad Intelectual: Todo el contenido del sitio es propiedad de INGEOBRAS, C.A. y está protegido por leyes venezolanas.',
                    'Uso del Sitio: El sitio web está destinado a proporcionar información sobre nuestros servicios de ingeniería.',
                    'Servicios: La información presentada no constituye una oferta contractual. Los servicios serán confirmados mediante acuerdos separados.',
                    'Limitación de Responsabilidad: INGEOBRAS, C.A. no será responsable por daños derivados del uso del sitio o servicios.',
                    'Enlaces a Terceros: No somos responsables del contenido de sitios de terceros.',
                    'Modificaciones: Nos reservamos el derecho de modificar estos términos en cualquier momento.',
                    'Ley Aplicable: Estos términos se rigen por las leyes de Venezuela.',
                    'Contacto: Para consultas, contáctenos a gerencia@ingeobras.net.',
                ],
            },
            nosotros: {
                nosotros_label: 'Sobre Nosotros',
                mision_title: 'Misión',
                mision_content:
                    'Proporcionar soluciones integrales de ingeniería civil y electromecánica con los más altos estándares de calidad, seguridad y eficiencia, contribuyendo al desarrollo productivo de Venezuela.',
                vision_title: 'Visión',
                vision_content:
                    'Ser la empresa de referencia en ingeniería y construcción para el sector energético e industrial venezolano, destacada por la excelencia técnica, la innovación y el compromiso con sus clientes.',
                valores_title: 'Valores',
                valores_list: [
                    {
                        title: 'Compromiso con la Calidad',
                        desc: 'Ejecutamos cada proyecto con los más altos estándares técnicos y de acabados.',
                    },
                    {
                        title: 'Seguridad Industrial',
                        desc: 'Cero accidentes laborales es nuestra meta en cada obra.',
                    },
                    {
                        title: 'Responsabilidad Social',
                        desc: 'Contribuimos al desarrollo de las comunidades donde operamos.',
                    },
                    {
                        title: 'Eficiencia Operativa',
                        desc: 'Optimizamos recursos y tiempos sin comprometer la calidad.',
                    },
                    {
                        title: 'Cumplimiento Normativo',
                        desc: 'Operamos bajo las normativas COVENIN, NFPA, ISO y LOPCYMAT.',
                    },
                ],
            },
            contact_info: {
                address: 'Sector Castillito, Puerto Ordaz, Edo. Bolívar',
                phone: '+58 414 8920404',
                email: 'ingeobras2000@gmail.com',
            },
        },
        en: {
            hero_title: 'Leading Engineering for Energy Reactivation',
            hero_subtitle:
                "Leaders in civil and mechanical solutions. 13 years building Venezuela's progress with solidity and total commitment.",
            cta_primary: 'Technical Portfolio',
            cta_secondary: 'Download Brochure PDF',
            services_title: 'Our Specialties',
            services: [
                {
                    id: 'civil',
                    title: 'Civil Engineering & Industrial Remodeling',
                    desc: 'Comprehensive remodeling, commercial, industrial and residential infrastructure. NFPA-compliant fire protection, sanitary networks, and plant revamping.',
                    modal: {
                        title: 'CIVIL ENGINEERING & ARCHITECTURE',
                        subtitle: 'High-Level Infrastructure & Finishes',
                        tagline:
                            'We transform critical spaces into functional and aesthetic environments under international standards.',
                        gallery: [
                            {
                                src: 'assets/img/roraima in.jpg',
                                label: 'Corporate & Hospitality Remodeling',
                            },
                            {
                                src: 'assets/img/pdvsa.jpg',
                                label: 'Industrial Infrastructure',
                            },
                        ],
                        sections: [
                            {
                                title: 'Industrial Facility Remodeling',
                                items: [
                                    'Comprehensive remodeling of industrial, commercial, and corporate facilities',
                                    'Sanitary and cleanroom infrastructure for high-hygiene requirements',
                                    'Construction and revamp of industrial operating bases for the oil sector',
                                    'Structural masonry, technical drywall, and heavy-duty floor finishes',
                                    'Sanitary networks, storm drainage, and architectural lighting',
                                ],
                            },
                            {
                                title: 'Project Management & Supervision',
                                items: [
                                    'Conceptual, basic, and detailed engineering design',
                                    'Precision quantity surveying and estimated budgets for tenders',
                                    'On-site resident engineering with rigorous QA/QC and HSE enforcement',
                                    'Strict compliance with COVENIN and ISO 9001:2015 standards',
                                ],
                            },
                            {
                                title: 'Specialized Installations',
                                items: [
                                    'Industrial fluid networks (cold/hot water, industrial effluent drainage)',
                                    'Passive and active fire protection systems (NFPA compliance)',
                                    'Acoustic ceilings, drywalls, and high-traffic epoxy flooring',
                                    'Industrial LED illumination and emergency power lighting',
                                ],
                            },
                        ],
                    },
                },
                {
                    id: 'vialidad',
                    title: 'Roads & Earthworks',
                    desc: 'Site preparation, terrace construction for energy complexes, technical deforestation, and major industrial road maintenance.',
                    modal: {
                        title: 'ROADS & EARTHWORKS',
                        subtitle: 'Logistics and Heavy Machinery',
                        tagline:
                            'Solidity from the ground up: Land preparation for national energy development.',
                        gallery: [
                            {
                                src: 'assets/img/pdvsa.jpg',
                                label: 'Industrial Terraces Development',
                            },
                            {
                                src: 'assets/img/Ingeobras-5.png',
                                label: 'Heavy Machinery & Earthmoving',
                            },
                        ],
                        sections: [
                            {
                                title: 'Specialized Earthmoving',
                                items: [
                                    'Technical land clearing and deforestation for industrial sites',
                                    'Terrace grading and leveling for operational facilities (PDVSA Case)',
                                    'Soil compaction, stabilization, and high-load foundation grading',
                                    'Mass excavations, slope protection, and aggregate hauling logistics',
                                ],
                            },
                            {
                                title: 'Road Infrastructure & Drainage',
                                items: [
                                    'Construction and rehabilitation of industrial and oilfield access roads',
                                    'Major asphalt maintenance, grading, and pothole repair on strategic routes',
                                    'Reinforced concrete pedestrian pathways and viewpoints (Cachamay Park Case)',
                                    'Pluvial runoff canalization, box culverts, and hydraulic drainage works',
                                ],
                            },
                        ],
                    },
                },
                {
                    id: 'electromechanical',
                    title: 'Electromechanics, Power & Critical HVAC',
                    desc: 'Chilled water plants (Chillers) for pharmaceutical industry and cleanrooms. Substations up to 34.5 kV, Motor Control Centers (MCC), variable frequency drives (VFD) and automation.',
                    modal: {
                        title: 'ELECTROMECHANICAL & CLIMATE ENGINEERING',
                        subtitle:
                            'INGEOBRAS C.A. - Critical Projects & Energy Division',
                        tagline:
                            'Excellence in Power Systems, Automation, and Precision Climate Control.',
                        gallery: [
                            {
                                src: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                                label: 'Chilled Water Systems & Chillers',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-tablero.webp',
                                label: 'ABB Control & Power Switchgear',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                                label: '95 kW Variable Frequency Drives (VFD)',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-laboratorio.webp',
                                label: 'Cleanrooms & Quality Control Labs',
                            },
                        ],
                        sections: [
                            {
                                title: 'Industrial HVAC & Cleanrooms',
                                items: [
                                    'Chilled water generation and distribution loops (Chillers) with pumping manifolds',
                                    'Precision climate control for cleanrooms and physicochemical quality laboratories (GMP)',
                                    'Elastomeric thermal insulation for chilled water piping and psychrometric balancing',
                                    'High-efficiency HEPA air filtration and differential pressure management',
                                ],
                            },
                            {
                                title: 'Power Systems, Substations & Distribution',
                                items: [
                                    'Design and erection of electrical substations up to 34.5 kV (CTR PDVSA Case)',
                                    'Motor Control Centers (MCC 480V) and motive power distribution',
                                    'Electrical protection coordination and calibration in MV (Siemens 7SJ80 Relays - Pellet Plant)',
                                    'Static insulation and megger testing for heavy industrial motors',
                                ],
                            },
                            {
                                title: 'Industrial Automation & Variable Speed Drives',
                                items: [
                                    'Integration of high-power variable frequency drives (VFD 95 kW Refractarios / 150 HP Relansa)',
                                    'Autonomous control systems with programmable logic controllers (PLC) and SCADA supervision',
                                    'Industrial control panels with ABB thermal-magnetic protection and magnetic contactors',
                                    'Grounding grids (SPT), lightning protection, and certified industrial lighting',
                                ],
                            },
                        ],
                    },
                },
            ],
            modal_close: 'Close and Return',
            modal_cta: 'Request Technical Consultation',
            staff_title: 'Engineering Staff',
            staff: [
                {
                    name: 'Eng. Jose Alfredo Boada',
                    role: 'Technical Direction',
                },
                { name: 'Eng. Nestor Albornos', role: 'Systems Engineering' },
                { name: 'Lic. Angel Linares', role: 'Project Management' },
                {
                    name: 'Eng. Eduardo Uzcategui',
                    role: 'Electrical Specialist',
                },
                { name: 'Eng. Denny Gutierrez', role: 'Control & Automation' },
            ],
            projects_title: 'Flagship Projects',
            projects: [
                {
                    client: 'Laboratorios PlusAndex',
                    title: 'Critical HVAC & Chilled Water Plant',
                    desc: 'Engineering and assembly of centralized chilled water system (Chillers), insulated distribution loops, pumping manifold, and precision climate control for pharmaceutical cleanrooms in El Vigía, Mérida.',
                    logo: 'assets/img/projects/plusandex/plusandex-fachada.webp',
                    image: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                    modal: {
                        title: 'LABORATORIOS PLUSANDEX',
                        subtitle:
                            'Pharmaceutical Engineering & Critical HVAC',
                        description:
                            'Comprehensive engineering and installation of the central chilled water plant and thermal distribution system for laboratories and production areas at Laboratorios PlusAndex in El Vigía, Mérida State. The scope included main chilled water headers with elastomeric thermal insulation, high-pressure centrifugal pumping manifold, psychrometric instrumentation, and dedicated ABB motor control switchgear.',
                        services: [
                            'Engineering and assembly of chilled water loop (Chillers)',
                            'High-pressure pumping manifold with glycerin gauges',
                            'Elastomeric thermal insulation for HVAC piping networks',
                            'Upgrading of Physicochemical Quality Labs & Cleanrooms (GMP)',
                            'ABB motor control and power distribution panelboards',
                            'Hydrostatic pressure testing and psychrometric flow balancing',
                        ],
                        scope: 'El Vigía, Merida State',
                        duration: 'August 2026',
                        gallery: [
                            {
                                src: 'assets/img/projects/plusandex/plusandex-chiller.webp',
                                label: 'Chilled Water Loops & Insulation',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-laboratorio.webp',
                                label: 'Physicochemical Cleanroom & QA Lab',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-tablero.webp',
                                label: 'ABB Power & Control Switchgear',
                            },
                            {
                                src: 'assets/img/projects/plusandex/plusandex-bombeo.webp',
                                label: 'Pumping Manifold & Instrumentation',
                            },
                        ],
                    },
                },
                {
                    client: 'CVG Ferrominera & Refractarios',
                    title: 'MV Protections & 95 kW VFD Drives',
                    desc: 'Electrical protection selectivity studies for 13.8kV/4.16kV at Pellet Plant, Hardox 500 wear plates chutes, and 95 kW VFD drive panels at CVG Refractarios.',
                    logo: 'assets/img/cvg.png',
                    image: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                    modal: {
                        title: 'CVG FERROMINERA & REFRACTARIOS',
                        subtitle:
                            'Heavy Industrial Power & Mechanical Engineering',
                        description:
                            'Execution of mission-critical projects for Guayana heavy industry: protection coordination with Siemens Siprotec 7SJ80 relays in 13.8 kV / 4.16 kV switchgears at Pellet Plant, fabrication of wear-resistant chutes with Hardox 500 steel plates, and power drive panels engineering with 95 kW VFDs and static motor insulation tests for CVG Refractarios.',
                        services: [
                            'Electrical protection coordination in 13.8 kV and 4.16 kV',
                            'Parameterization and testing of Siemens Siprotec 7SJ80 relays',
                            'Fabrication of wear transfer chutes with Hardox 500 steel',
                            'Engineering, assembly, and wiring of 95 kW VFD switchboards',
                            'Static insulation and megger testing protocol for motors',
                        ],
                        scope: 'Puerto Ordaz, Bolivar State',
                        duration: '2025 - 2026',
                        gallery: [
                            {
                                src: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                                label: '95 kW VFD Panels Assembly',
                            },
                            {
                                src: 'assets/img/projects/ferrominera/ferrominera-pellas.webp',
                                label: 'Pellet Plant - Technical Field Inspection',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-motores.webp',
                                label: 'Heavy Motor Power Wiring',
                            },
                            {
                                src: 'assets/img/projects/refractarios/refractarios-megado.webp',
                                label: 'Static Insulation & Megger Tests',
                            },
                        ],
                    },
                },
                {
                    client: 'PDVSA',
                    title: '34.5 kV Substation & Industrial Terraces',
                    desc: 'Electrical facilities at the Solids Transfer Center (CTR) with 34.5 kV substation, 480V MCCs, technical deforestation, and large-scale industrial terraces.',
                    logo: 'assets/img/pdvsa.jpg',
                    image: 'assets/img/pdvsa.jpg',
                    modal: {
                        title: 'PDVSA',
                        subtitle: 'Oil Infrastructure & Substations',
                        description:
                            'Comprehensive development of high and medium voltage electrical infrastructure at the Transfer Center (CTR), including 34.5 kV substation, 480V Motor Control Centers (MCC), power transformers, as well as large-scale land clearing and terrace grading for oil facilities.',
                        services: [
                            '34.5 kV electrical substation and power transformers',
                            'Motor Control Centers (MCC 480V)',
                            'Technical deforestation and large-scale earthworks',
                            'Leveling and compaction of high-load terraces',
                            'Grounding grids (SPT) and surge protection systems',
                        ],
                        scope: 'Orinoco Oil Belt / Puerto Ordaz',
                        duration: 'Ongoing Project',
                    },
                },
                {
                    client: 'CANTV',
                    title: 'Network Maintenance & Power Backup',
                    desc: 'Scheduled and unscheduled major maintenance of transmission networks, uninterruptible power systems (UPS and diesel generators), and national infrastructure.',
                    logo: 'assets/img/Cantv_logo.png',
                    modal: {
                        title: 'CANTV',
                        subtitle: 'Telecommunications & Critical Power',
                        description:
                            'Major maintenance and electrical retrofitting of telecom central offices nationwide, including power feeders, uninterruptible power supply systems (UPS and generator sets), and transmission networks deployment.',
                        services: [
                            'Electrical power feeders for telecom central offices',
                            'Uninterruptible backup systems (UPS & Generator Sets)',
                            'Power distribution panels and automatic transfer switches',
                            'Transmission networks major overhaul',
                            'Fiber optic trenching and conduit deployment',
                        ],
                        scope: 'National',
                        duration: 'Since 2011',
                    },
                },
            ],
            projects_oilgas_title: 'Industrial & Energy Projects',
            projects_oilgas_subtitle:
                'Proven track record across pharmaceutical, steel, mining, and oil & gas facilities',
            projects_oilgas: [
                {
                    client: 'Laboratorios PlusAndex',
                    desc: 'Chilled water plant and pharmaceutical HVAC',
                    img: 'assets/img/projects/plusandex/plusandex-fachada.webp',
                    modal: {
                        title: 'LABORATORIOS PLUSANDEX',
                        subtitle: 'Pharmaceutical HVAC & Chillers',
                        services: [
                            'Chilled water systems (Chillers)',
                            'Cleanrooms climate conditioning',
                            'ABB power and control switchgear',
                            'Elastomeric insulation networks',
                            'Pumping manifolds and centrifugal pumps',
                        ],
                        description:
                            'Assembly of central chilled water system and environmental control for PlusAndex pharmaceutical plant in El Vigía, Mérida.',
                    },
                },
                {
                    client: 'CVG Refractarios',
                    desc: '95 kW VFD drive panels and motor testing',
                    img: 'assets/img/projects/refractarios/refractarios-vfd-tablero.webp',
                    modal: {
                        title: 'CVG REFRACTARIOS',
                        subtitle:
                            'Variable Frequency Drives & Industrial Power',
                        services: [
                            '95 kW VFD drive panels',
                            'Static insulation & megger tests',
                            'Heavy motor power wiring',
                            'Power protection coordination',
                            'Commissioning and startup',
                        ],
                        description:
                            'Engineering and assembly of 95 kW variable frequency drive panels and static insulation protocols for process motors.',
                    },
                },
                {
                    client: 'CVG Ferrominera',
                    desc: '13.8kV/4.16kV protections and Hardox 500 chutes',
                    img: 'assets/img/projects/ferrominera/ferrominera-pellas.webp',
                    modal: {
                        title: 'CVG FERROMINERA ORINOCO',
                        subtitle: 'Pellet Plant - Protections & Wear Resistance',
                        services: [
                            'Siemens Siprotec 7SJ80 relays',
                            'Protection coordination & selectivity',
                            'Hardox 500 wear plates',
                            'Heavy mechanical chute fabrication',
                            'Medium voltage switchgear cubicles',
                        ],
                        description:
                            'Protection coordination calibration in 13.8 kV / 4.16 kV and wear-resistant steel components fabrication for the Pelletizing Plant.',
                    },
                },
                {
                    client: 'PDVSA - CTR',
                    desc: '34.5 kV substation and Motor Control Centers (MCC)',
                    img: 'assets/img/pdvsa.jpg',
                    modal: {
                        title: 'PDVSA - SOLIDS TRANSFER CENTER',
                        subtitle: 'High & Medium Voltage Facilities',
                        services: [
                            '34.5 kV electrical substation',
                            'Motor Control Centers (MCC 480V)',
                            'Medium voltage feeder lines',
                            'Grounding grid networks',
                            'Explosion-proof industrial illumination',
                        ],
                        description:
                            'Construction and integration of high and medium voltage electrical infrastructure for crude oil transfer operations.',
                    },
                },
                {
                    client: 'RELANSA',
                    desc: 'Motive power feeders and VFD drive integration for mills',
                    img: 'assets/img/projects/relansa/relansa-vfd.webp',
                    modal: {
                        title: 'RELANSA',
                        subtitle: 'Power Feeders & Variable Frequency Drives',
                        services: [
                            'VFD integration for ball mills',
                            'Vibrating mills 1 and 2 upgrades',
                            'Heavy power feeders',
                            'ABB OT250E03P disconnect switches',
                            'Heavy-duty conduit cabling',
                        ],
                        description:
                            'Power feeders laying, disconnect switchgear installation, and variable frequency drive (VFD) integration for industrial ball mills and vibrating mills.',
                    },
                },
                {
                    client: 'Hotel Roraima Inn',
                    desc: 'Comprehensive remodeling and electromechanical upgrade',
                    img: 'assets/img/roraima in.jpg',
                    modal: {
                        title: 'RORAIMA INN',
                        subtitle: 'Comprehensive Hospitality Project',
                        services: [
                            'Architectural finishes & Drywall',
                            'Electromechanical installations',
                            'Central air conditioning systems',
                            'Specialized lighting design',
                            'Hydropneumatic and sanitary loops',
                        ],
                        description:
                            'Turnkey rehabilitation and conditioning of hospitality facilities under rigorous comfort and reliability standards.',
                    },
                },
            ],
            hse_title: 'Health, Safety & Environment (HSE)',
            hse_desc:
                'At Ingeobras, life and environment are priorities. We operate under international standards to ensure zero-accident projects.',
            hse_items: [
                'Zero Workplace Accidents',
                'Environmental Protection',
                'NFPA 70E Compliance',
                'LOPCYMAT Standards',
            ],
            legal: {
                privacidad_title: 'Privacy Policy',
                privacidad_content: [
                    'At INGEOBRAS, C.A. we respect your privacy and are committed to protecting your personal data.',
                    'Information Collection: We collect information only when necessary to provide our civil and electromechanical engineering services. This includes contact data, project information, and technical documents.',
                    'Use of Information: Your data will be used exclusively for communications related to our services, quotes, and project follow-up.',
                    'Data Protection: We implement appropriate security measures to protect your information against unauthorized access, alteration, disclosure, or destruction.',
                    'Data Sharing: We do not sell, exchange, or transfer your personal information to third parties without your consent, except when required by law.',
                    'Cookies: Our website may use cookies to improve user experience. You can configure your browser to reject cookies if you prefer.',
                    'Your Rights: You have the right to access, correct, or delete your personal data. To exercise these rights, contact us through our official channels.',
                    'Contact: For any questions about our privacy policy, you can reach us at gerencia@ingeobras.net.',
                ],
                terminos_title: 'Terms and Conditions',
                terminos_content: [
                    'By accessing and using the INGEOBRAS, C.A. website, you agree to be bound by these terms and conditions.',
                    'Intellectual Property: All site content, including texts, graphics, logos, and images, is property of INGEOBRAS, C.A. and is protected by Venezuelan intellectual property laws.',
                    'Site Use: The website is intended to provide information about our engineering services. It should not be used for illegal or unauthorized purposes.',
                    'Services: Information presented on the site does not constitute a contractual offer. Services will be confirmed through separate agreements.',
                    'Limitation of Liability: INGEOBRAS, C.A. shall not be liable for direct, indirect, or consequential damages arising from site use or services.',
                    'Third-Party Links: Our site may contain links to third-party websites. We are not responsible for the content or privacy practices of these sites.',
                    'Modifications: We reserve the right to modify these terms at any time. Changes will take effect upon publication on the site.',
                    'Applicable Law: These terms are governed by the laws of the Bolivarian Republic of Venezuela.',
                    'Contact: For questions about these terms, contact us at gerencia@ingeobras.net.',
                ],
            },
            nosotros: {
                nosotros_label: 'About Us',
                mision_title: 'Mission',
                mision_content:
                    'Provide comprehensive civil and electromechanical engineering solutions with the highest standards of quality, safety, and efficiency, contributing to the productive development of Venezuela.',
                vision_title: 'Vision',
                vision_content:
                    'To be the reference company in engineering and construction for the Venezuelan energy and industrial sector, distinguished by technical excellence, innovation, and commitment to our clients.',
                valores_title: 'Values',
                valores_list: [
                    {
                        title: 'Commitment to Quality',
                        desc: 'We execute each project with the highest technical and finish standards.',
                    },
                    {
                        title: 'Industrial Safety',
                        desc: 'Zero workplace accidents is our goal in every project.',
                    },
                    {
                        title: 'Social Responsibility',
                        desc: 'We contribute to the development of the communities where we operate.',
                    },
                    {
                        title: 'Operational Efficiency',
                        desc: 'We optimize resources and times without compromising quality.',
                    },
                    {
                        title: 'Regulatory Compliance',
                        desc: 'We operate under COVENIN, NFPA, ISO and LOPCYMAT standards.',
                    },
                ],
            },
            contact_info: {
                address: 'Castillito Sector, Puerto Ordaz, Bolivar State',
                phone: '+58 414 8920404',
                email: 'ingeobras2000@gmail.com',
            },
        },
    }[lang];

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 400);
            const reveals = document.querySelectorAll('.reveal');
            reveals.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 50)
                    el.classList.add('active');
            });
            // HSE counters animation trigger
            const hseSection = document.getElementById('hse-section');
            if (hseSection && !countersAnimated) {
                const rect = hseSection.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    setHseVisible(true);
                    setCountersAnimated(true);
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [countersAnimated]);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    // Contact form
    const {
        data: contactData,
        setData: setContactData,
        post,
        processing,
        recentlySuccessful,
    } = useForm({
        name: '',
        email: '',
        company: '',
        service: '',
        message: '',
    });

    // Find the active service object
    const activeService = t.services.find((s) => s.id === activeServiceModal);

    // Find the active Oil & Gas project
    const activeOilGasProject =
        activeOilGasModal !== null
            ? t.projects_oilgas[activeOilGasModal]
            : null;

    // Find the active emblematic project
    const activeProject =
        activeProjectModal !== null ? t.projects[activeProjectModal] : null;

    // Scroll-based flyer rotation
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Calculate rotation based on scroll position (0 to 3 degrees, decreasing as you scroll)
    const flyerRotation = Math.max(0, 3 - (scrollY / 500) * 3);

    // Check if any modal is open
    const isAnyModalOpen =
        activeServiceModal ||
        activeOilGasModal ||
        activeProjectModal ||
        activeLegalModal ||
        activeNosotrosModal;

    // Save and restore scroll position when modal opens/closes
    useEffect(() => {
        if (isAnyModalOpen) {
            document.body.style.overflow = 'hidden';
            scrollPositionRef.current = window.scrollY;
        } else {
            const savedPosition = scrollPositionRef.current;
            document.body.style.overflow = '';
            setTimeout(() => {
                window.scrollTo(0, savedPosition);
            }, 10);
        }
    }, [isAnyModalOpen]);

    // Auto-rotate flyer carousel every 4 seconds
    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(() => {
            setCurrentFlyer((prev) => (prev + 1) % flyerImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [isPaused]);

    // HSE Counters Animation
    useEffect(() => {
        if (hseVisible && countersAnimated) {
            const duration = 2000;
            const frames = 60;
            const interval = duration / frames;
            let frame = 0;

            const animate = () => {
                frame++;
                const progress = frame / frames;
                const easeOut = 1 - Math.pow(1 - progress, 3);

                setCounters({
                    accidents: Math.round(0 + (0 - 0) * easeOut),
                    compliance: Math.round(0 + (100 - 0) * easeOut),
                    brigade: Math.round(0 + (24 - 0) * easeOut),
                    hours: Math.round(0 + (180 - 0) * easeOut),
                });

                if (frame < frames) {
                    setTimeout(animate, interval);
                }
            };
            animate();
        }
    }, [hseVisible, countersAnimated]);

    return (
        <div className="min-h-screen overflow-x-hidden scroll-smooth bg-[#fcfcfc] font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
            <Head title="Ingeobras | Ingeniería Civil y Mecánica" />

            <style>{`
                html { scroll-behavior: smooth; }
                .reveal { opacity: 0; transform: translateY(25px); transition: all 0.6s cubic-bezier(0.17, 0.55, 0.55, 1); }
                .reveal.active { opacity: 1; transform: translateY(0); }
                .glass-nav { background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(15px); border-bottom: 1px solid rgba(0, 0, 0, 0.05); }
                .hero-pattern { background-image: radial-gradient(#cbd5e1 0.5px, transparent 0.5px); background-size: 24px 24px; }
                .text-gradient { background: linear-gradient(135deg, #1e293b 0%, #334155 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
                .portal-btn { background: linear-gradient(90deg, #1e3a8a 0%, #3b82f6 100%); transition: all 0.3s ease; }
                .portal-btn:hover { box-shadow: 0 10px 20px -5px rgba(59, 130, 246, 0.4); transform: translateY(-2px); }
                .modal-blur { backdrop-filter: blur(20px); background: rgba(15, 23, 42, 0.95); }
                .custom-scrollbar::-webkit-scrollbar { width: 6px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e3a8a; border-radius: 10px; }
                .oil-metric-card { background: linear-gradient(135deg, rgba(220, 38, 38, 0.08) 0%, rgba(153, 27, 27, 0.02) 100%); }
                .oil-metric-card:hover { background: linear-gradient(135deg, rgba(220, 38, 38, 0.12) 0%, rgba(153, 27, 27, 0.04) 100%); }
            `}</style>

            {/* SERVICE MODAL */}
            {activeServiceModal && activeService && (
                <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                    <div className="relative w-full max-w-7xl overflow-hidden rounded-[2rem] border border-white/20 bg-white shadow-2xl">
                        {/* Header Modal */}
                        <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white md:p-12">
                            <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                            <div className="relative z-10">
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                    <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                        {activeService.modal.subtitle}
                                    </span>
                                </div>
                                <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                    {activeService.modal.title}
                                </h2>
                                <p className="mt-2 max-w-2xl text-sm font-medium text-blue-200 italic">
                                    {activeService.modal.tagline}
                                </p>
                            </div>
                            <button
                                onClick={() => setActiveServiceModal(null)}
                                className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2.5"
                                        d="M6 18L18 6M6 6l12 12"
                                    ></path>
                                </svg>
                            </button>
                        </div>

                        {/* Content Modal */}
                        <div className="custom-scrollbar max-h-[70vh] overflow-y-auto p-8 md:p-12">
                            {/* Staff Section */}
                            <div className="mb-24">
                                <h3 className="mb-10 flex items-center gap-6 text-[10px] font-black tracking-[0.4em] text-blue-600 uppercase">
                                    {t.staff_title}{' '}
                                    <div className="h-px flex-grow bg-blue-100/50"></div>
                                </h3>
                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                                    {t.staff.map((person, i) => (
                                        <div
                                            key={i}
                                            className="rounded-[2rem] border border-slate-100 bg-white p-6 shadow-sm"
                                        >
                                            <div className="mb-2 text-[13px] leading-tight font-black text-slate-900">
                                                {person.name}
                                            </div>
                                            <div className="border-t border-slate-50 pt-2 text-[9px] font-bold tracking-widest text-slate-400 uppercase">
                                                {person.role}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-24 lg:grid-cols-2">
                                <div className="space-y-20">
                                    {activeService.modal.sections.map(
                                        (section, idx) => (
                                            <div
                                                key={idx}
                                                className="space-y-8"
                                            >
                                                <h3 className="flex items-center gap-4 text-2xl font-black tracking-tight text-blue-950 uppercase">
                                                    <span className="text-blue-200">
                                                        0{idx + 1}
                                                    </span>{' '}
                                                    {section.title}
                                                </h3>
                                                <ul className="grid grid-cols-1 gap-4">
                                                    {section.items.map(
                                                        (item, i) => (
                                                            <li
                                                                key={i}
                                                                className="group flex items-start gap-4 rounded-2xl border border-slate-50 bg-white p-4 shadow-sm transition-colors hover:border-blue-100"
                                                            >
                                                                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-blue-50 transition-colors group-hover:bg-blue-600">
                                                                    <svg
                                                                        className="h-3.5 w-3.5 text-blue-600 group-hover:text-white"
                                                                        fill="none"
                                                                        stroke="currentColor"
                                                                        viewBox="0 0 24 24"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            strokeWidth="3"
                                                                            d="M5 13l4 4L19 7"
                                                                        ></path>
                                                                    </svg>
                                                                </div>
                                                                <span className="text-sm leading-relaxed font-bold text-slate-600 transition-colors group-hover:text-slate-900">
                                                                    {item}
                                                                </span>
                                                            </li>
                                                        ),
                                                    )}
                                                </ul>
                                            </div>
                                        ),
                                    )}
                                </div>

                                <div className="space-y-12">
                                    <div className="grid grid-cols-1 gap-6">
                                        {activeService.modal.gallery.map(
                                            (img, i) => (
                                                <div
                                                    key={i}
                                                    className="group relative aspect-[16/9] overflow-hidden rounded-[2.5rem] border-4 border-white bg-slate-200 shadow-xl"
                                                >
                                                    <img
                                                        src={getAsset(img.src)}
                                                        alt={img.label}
                                                        className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                                    />
                                                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-900/80 via-transparent to-transparent p-8 opacity-0 transition-opacity group-hover:opacity-100">
                                                        <span className="text-[11px] font-black tracking-[0.2em] text-white uppercase">
                                                            {img.label}
                                                        </span>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <div className="relative overflow-hidden rounded-[3.5rem] bg-blue-900 p-12 text-white shadow-2xl">
                                        <div className="absolute top-0 right-0 h-64 w-64 translate-x-32 -translate-y-32 rounded-full bg-blue-500/10"></div>
                                        <div className="relative z-10">
                                            <div className="mb-4 text-[10px] font-black tracking-[0.3em] text-blue-300 uppercase">
                                                {lang === 'es'
                                                    ? 'Certificación de Calidad'
                                                    : 'Quality Certification'}
                                            </div>
                                            <p className="mb-8 text-lg leading-relaxed font-medium italic">
                                                {lang === 'es'
                                                    ? '"Nuestra ejecución se basa en la precisión técnica y la seguridad industrial. Cada proyecto es supervisado por ingenieros de alto nivel para garantizar la longevidad de sus activos."'
                                                    : '"Our execution is based on technical precision and industrial safety. Each project is supervised by high-level engineers to guarantee the longevity of your assets."'}
                                            </p>
                                            <div className="flex items-center gap-4">
                                                <div className="h-1 w-10 rounded-full bg-blue-500"></div>
                                                <span className="text-[10px] font-black tracking-widest text-white/50 uppercase">
                                                    {lang === 'es'
                                                        ? 'Gerencia Técnica Ingeobras'
                                                        : 'INGEOBRAS Technical Management'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Modal */}
                        <div className="flex flex-shrink-0 flex-col items-center justify-between gap-8 border-t border-slate-100 bg-white p-6 md:flex-row">
                            <button
                                onClick={() => setActiveServiceModal(null)}
                                className="flex items-center gap-3 text-[10px] font-black tracking-[0.3em] text-slate-400 uppercase transition-colors hover:text-blue-700"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                    ></path>
                                </svg>
                                {t.modal_close}
                            </button>
                            <a
                                href="https://wa.me/584148920404"
                                target="_blank"
                                className="flex items-center gap-3 rounded-2xl bg-blue-700 px-12 py-4 text-xs font-black tracking-widest text-white uppercase shadow-xl shadow-blue-200 transition-all hover:bg-blue-800"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82l.303.18c1.397.83 3.007 1.27 4.654 1.27 4.892 0 8.873-3.98 8.875-8.877.001-2.373-.923-4.603-2.603-6.283-1.68-1.681-3.912-2.605-6.285-2.605-4.887 0-8.87 3.981-8.873 8.878-.001 1.583.412 3.13 1.193 4.488l.198.344-1.037 3.784 3.875-1.017z"></path>
                                </svg>
                                {t.modal_cta}
                            </a>
                        </div>
                    </div>
                </div>
            )}

            {/* OIL & GAS PROJECT MODAL */}
            {activeOilGasModal !== null &&
                activeOilGasProject &&
                !activeServiceModal &&
                !activeProjectModal &&
                !activeLegalModal &&
                !activeNosotrosModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-red-500/20 bg-white shadow-2xl">
                            {/* Header */}
                            <div className="relative bg-gradient-to-r from-red-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-red-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-red-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-red-400 uppercase">
                                            {lang === 'es'
                                                ? 'Sector Oil & Gas'
                                                : 'Oil & Gas Sector'}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {activeOilGasProject.modal.title}
                                    </h2>
                                    <p className="mt-2 text-sm font-medium text-red-200">
                                        {activeOilGasProject.modal.subtitle}
                                    </p>
                                </div>
                                <button
                                    onClick={() => setActiveOilGasModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>

                            {/* Content */}
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                {/* Image */}
                                <div className="mb-6 overflow-hidden rounded-2xl">
                                    <img
                                        src={getAsset(activeOilGasProject.img)}
                                        alt={activeOilGasProject.client}
                                        className="h-64 w-full object-cover"
                                    />
                                </div>

                                {/* Description */}
                                <p className="mb-6 leading-relaxed text-slate-600">
                                    {activeOilGasProject.modal.description}
                                </p>

                                {/* Services */}
                                <div>
                                    <h3 className="mb-4 text-sm font-black tracking-widest text-slate-900 uppercase">
                                        {lang === 'es'
                                            ? 'Servicios Proveídos'
                                            : 'Services Provided'}
                                    </h3>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {activeOilGasProject.modal.services.map(
                                            (service, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                                                >
                                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100">
                                                        <svg
                                                            className="h-3 w-3 text-red-600"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="3"
                                                                d="M5 13l4 4L19 7"
                                                            ></path>
                                                        </svg>
                                                    </div>
                                                    <span className="text-sm font-medium text-slate-700">
                                                        {service}
                                                    </span>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 bg-slate-50 p-6 sm:flex-row">
                                <button
                                    onClick={() => setActiveOilGasModal(null)}
                                    className="flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                        ></path>
                                    </svg>
                                    {t.modal_close}
                                </button>
                                <a
                                    href="https://wa.me/584148920404"
                                    target="_blank"
                                    className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-green-700"
                                >
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82l.303.18c1.397.83 3.007 1.27 4.654 1.27 4.892 0 8.873-3.98 8.875-8.877.001-2.373-.923-4.603-2.603-6.283-1.68-1.681-3.912-2.605-6.285-2.605-4.887 0-8.87 3.981-8.873 8.878-.001 1.583.412 3.13 1.193 4.488l.198.344-1.037 3.784 3.875-1.017z"></path>
                                    </svg>
                                    {t.modal_cta}
                                </a>
                            </div>
                        </div>
                    </div>
                )}

            {/* EMBLEMATIC PROJECT MODAL */}
            {activeProjectModal !== null &&
                activeProject &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeLegalModal &&
                !activeNosotrosModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            {/* Header */}
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            {activeProject.modal.subtitle}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {activeProject.modal.title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveProjectModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>

                            {/* Content */}
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                {/* Description */}
                                <p className="mb-6 leading-relaxed text-slate-600">
                                    {activeProject.modal.description}
                                </p>

                                {/* Scope and Duration */}
                                <div className="mb-6 grid grid-cols-2 gap-4">
                                    <div className="rounded-xl bg-blue-50 p-4 text-center">
                                        <div className="mb-1 text-[10px] font-bold tracking-wider text-blue-500 uppercase">
                                            {lang === 'es'
                                                ? 'Alcance'
                                                : 'Scope'}
                                        </div>
                                        <div className="font-bold text-blue-900">
                                            {activeProject.modal.scope}
                                        </div>
                                    </div>
                                    <div className="rounded-xl bg-blue-50 p-4 text-center">
                                        <div className="mb-1 text-[10px] font-bold tracking-wider text-blue-500 uppercase">
                                            {lang === 'es'
                                                ? 'Duración'
                                                : 'Duration'}
                                        </div>
                                        <div className="font-bold text-blue-900">
                                            {activeProject.modal.duration}
                                        </div>
                                    </div>
                                </div>

                                {/* Services */}
                                <div>
                                    <h3 className="mb-4 text-sm font-black tracking-widest text-slate-900 uppercase">
                                        {lang === 'es'
                                            ? 'Servicios Ejecutados'
                                            : 'Services Provided'}
                                    </h3>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        {activeProject.modal.services.map(
                                            (service, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"
                                                >
                                                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                                        <svg
                                                            className="h-3 w-3 text-blue-600"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth="3"
                                                                d="M5 13l4 4L19 7"
                                                            ></path>
                                                        </svg>
                                                    </div>
                                                    <span className="text-sm font-medium text-slate-700">
                                                        {service}
                                                    </span>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                </div>

                                {/* Field Gallery */}
                                {activeProject.modal.gallery &&
                                    activeProject.modal.gallery.length > 0 && (
                                        <div className="mt-8 border-t border-slate-100 pt-6">
                                            <h3 className="mb-4 text-sm font-black tracking-widest text-slate-900 uppercase">
                                                {lang === 'es'
                                                    ? 'Evidencia Fotográfica de Obra'
                                                    : 'Field Photographic Evidence'}
                                            </h3>
                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                                {activeProject.modal.gallery.map(
                                                    (img, i) => (
                                                        <div
                                                            key={i}
                                                            className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm"
                                                        >
                                                            <img
                                                                src={getAsset(img.src)}
                                                                alt={img.label}
                                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                            />
                                                            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-4">
                                                                <span className="text-[10px] font-black tracking-widest text-white uppercase">
                                                                    {img.label}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    )}
                            </div>

                            {/* Footer */}
                            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 bg-slate-50 p-6 sm:flex-row">
                                <button
                                    onClick={() => setActiveProjectModal(null)}
                                    className="flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-slate-700"
                                >
                                    <svg
                                        className="h-4 w-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                                        ></path>
                                    </svg>
                                    {t.modal_close}
                                </button>
                                <a
                                    href="https://wa.me/584148920404"
                                    target="_blank"
                                    className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition-all hover:bg-green-700"
                                >
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82l.303.18c1.397.83 3.007 1.27 4.654 1.27 4.892 0 8.873-3.98 8.875-8.877.001-2.373-.923-4.603-2.603-6.283-1.68-1.681-3.912-2.605-6.285-2.605-4.887 0-8.87 3.981-8.873 8.878-.001 1.583.412 3.13 1.193 4.488l.198.344-1.037 3.784 3.875-1.017z"></path>
                                    </svg>
                                    {t.modal_cta}
                                </a>
                            </div>
                        </div>
                    </div>
                )}

            {/* LEGAL MODALS */}
            {activeLegalModal === 'privacidad' &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeProjectModal &&
                !activeNosotrosModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            {/* Header */}
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            Legal
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {t.legal.privacidad_title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveLegalModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>

                            {/* Content */}
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                <div className="space-y-6">
                                    {t.legal.privacidad_content.map(
                                        (paragraph, i) => (
                                            <p
                                                key={i}
                                                className="text-sm leading-relaxed text-slate-600"
                                            >
                                                {paragraph}
                                            </p>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex justify-center border-t border-slate-100 bg-slate-50 p-6">
                                <button
                                    onClick={() => setActiveLegalModal(null)}
                                    className="flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-800"
                                >
                                    {t.modal_close}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {activeLegalModal === 'terminos' &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeProjectModal &&
                !activeNosotrosModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            {/* Header */}
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            Legal
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {t.legal.terminos_title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveLegalModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>

                            {/* Content */}
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                <div className="space-y-6">
                                    {t.legal.terminos_content.map(
                                        (paragraph, i) => (
                                            <p
                                                key={i}
                                                className="text-sm leading-relaxed text-slate-600"
                                            >
                                                {paragraph}
                                            </p>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="flex justify-center border-t border-slate-100 bg-slate-50 p-6">
                                <button
                                    onClick={() => setActiveLegalModal(null)}
                                    className="flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-800"
                                >
                                    {t.modal_close}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {/* NOSOTROS MODALS */}
            {activeNosotrosModal === 'mision' &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeProjectModal &&
                !activeLegalModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            {t.nosotros.nosotros_label}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {t.nosotros.mision_title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                <p className="text-lg leading-relaxed text-slate-600 italic">
                                    "{t.nosotros.mision_content}"
                                </p>
                            </div>
                            <div className="flex justify-center border-t border-slate-100 bg-slate-50 p-6">
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-800"
                                >
                                    {t.modal_close}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {activeNosotrosModal === 'vision' &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeProjectModal &&
                !activeLegalModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            {t.nosotros.nosotros_label}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {t.nosotros.vision_title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                <p className="text-lg leading-relaxed text-slate-600 italic">
                                    "{t.nosotros.vision_content}"
                                </p>
                            </div>
                            <div className="flex justify-center border-t border-slate-100 bg-slate-50 p-6">
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-800"
                                >
                                    {t.modal_close}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {activeNosotrosModal === 'valores' &&
                !activeServiceModal &&
                !activeOilGasModal &&
                !activeProjectModal &&
                !activeLegalModal && (
                    <div className="modal-blur fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12">
                        <div className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-blue-500/20 bg-white shadow-2xl">
                            <div className="relative bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white">
                                <div className="absolute top-0 right-0 h-full w-1/2 translate-x-20 skew-x-12 bg-blue-600/10"></div>
                                <div className="relative z-10">
                                    <div className="mb-3 flex items-center gap-3">
                                        <div className="h-1 w-8 rounded-full bg-blue-500"></div>
                                        <span className="text-[10px] font-black tracking-[0.3em] text-blue-400 uppercase">
                                            {t.nosotros.nosotros_label}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-black tracking-tight uppercase md:text-4xl">
                                        {t.nosotros.valores_title}
                                    </h2>
                                </div>
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="absolute top-6 right-6 z-20 rounded-full bg-white/10 p-3 transition-all hover:bg-white/20"
                                >
                                    <svg
                                        className="h-6 w-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2.5"
                                            d="M6 18L18 6M6 6l12 12"
                                        ></path>
                                    </svg>
                                </button>
                            </div>
                            <div className="custom-scrollbar max-h-[60vh] overflow-y-auto p-8">
                                <div className="space-y-4">
                                    {t.nosotros.valores_list.map((valor, i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-4 rounded-xl bg-slate-50 p-4"
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                                                <span className="text-sm font-black text-blue-700">
                                                    {i + 1}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-slate-900">
                                                    {valor.title}
                                                </h3>
                                                <p className="text-sm text-slate-600">
                                                    {valor.desc}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex justify-center border-t border-slate-100 bg-slate-50 p-6">
                                <button
                                    onClick={() => setActiveNosotrosModal(null)}
                                    className="flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-sm font-bold text-white transition-all hover:bg-blue-800"
                                >
                                    {t.modal_close}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            {/* NAV BAR */}
            <nav className="glass-nav fixed top-0 z-50 flex w-full items-center justify-between px-6 py-3 transition-all md:px-12">
                <a href="#" className="flex items-center gap-3">
                    <img
                        src={getAsset('assets/img/Ingeobras_logo.png')}
                        alt="INGEOBRAS Logo"
                        className="h-12 w-auto object-contain"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling.style.display =
                                'flex';
                        }}
                    />
                    <div
                        className="hidden flex-col"
                        style={{ display: 'none' }}
                    >
                        <span className="text-2xl leading-none font-black tracking-tighter text-blue-800">
                            INGEOBRAS
                        </span>
                        <span className="text-[10px] font-bold tracking-[0.3em] text-slate-500 uppercase">
                            Ingeniería Civil y Mecánica
                        </span>
                    </div>
                </a>

                <div className="hidden gap-10 text-[11px] font-bold tracking-[0.2em] text-slate-600 uppercase lg:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className="transition-colors hover:text-blue-600"
                        >
                            {lang === 'es' ? item.es : item.en}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                        className="rounded-md border-2 border-slate-200 px-3 py-1.5 text-[10px] font-black uppercase transition-all hover:border-blue-600"
                    >
                        {lang === 'es' ? 'EN' : 'ES'}
                    </button>
                    <Link
                        href="/portal"
                        className="portal-btn flex items-center gap-2 rounded-lg px-5 py-2.5 text-[10px] font-black tracking-widest text-white uppercase"
                    >
                        {lang === 'es' ? 'Portal' : 'Portal'}
                        <svg
                            className="h-3 w-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="3"
                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                            ></path>
                        </svg>
                    </Link>
                </div>
            </nav>

            {/* HERO SECTION */}
            <section
                id="inicio"
                className="hero-pattern relative flex min-h-screen items-center justify-center bg-white pt-20"
            >
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
                    <div className="reveal active space-y-8">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-1 text-[10px] font-black tracking-widest text-red-700 uppercase">
                            {lang === 'es'
                                ? 'Sector Petrolero e Industrial'
                                : 'Oil & Industrial Sector'}
                        </div>
                        <h1 className="text-gradient text-5xl leading-[0.9] font-black tracking-tighter md:text-7xl">
                            {t.hero_title}
                        </h1>
                        <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                            {t.hero_subtitle}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#proyectos"
                                className="rounded-xl bg-blue-700 px-8 py-4 text-sm font-bold tracking-widest text-white uppercase shadow-lg shadow-red-900/10 transition-all hover:bg-blue-800"
                            >
                                {lang === 'es'
                                    ? 'Ver Portafolio Técnico'
                                    : 'View Technical Portfolio'}
                            </a>
                            <a
                                href="Ingeobras_Brochure.pdf"
                                target="_blank"
                                className="flex items-center gap-2 rounded-xl bg-slate-100 px-8 py-4 text-sm font-bold tracking-widest text-slate-800 uppercase transition-all hover:bg-slate-200"
                            >
                                <svg
                                    className="h-4 w-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    ></path>
                                </svg>
                                {t.cta_secondary}
                            </a>
                        </div>
                    </div>
                    <div
                        className="reveal active relative p-12"
                        style={{ transitionDelay: '300ms' }}
                    >
                        <div
                            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border-8 border-white bg-slate-200 shadow-2xl"
                            style={{
                                transform: `rotate(${flyerRotation}deg)`,
                                transition: 'transform 0.1s ease-out',
                            }}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                        >
                            {flyerImages.map((src, index) => (
                                <img
                                    key={index}
                                    src={getAsset(src)}
                                    alt={`Ingeobras Flyer ${index + 1}`}
                                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-1000 ${
                                        index === currentFlyer
                                            ? 'opacity-100'
                                            : 'opacity-0'
                                    }`}
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                            ))}
                            {/* Dots Navigation */}
                            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
                                {flyerImages.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setCurrentFlyer(index);
                                            setIsPaused(true);
                                            setTimeout(
                                                () => setIsPaused(false),
                                                8000,
                                            );
                                        }}
                                        className={`h-2 w-2 rounded-full transition-all ${
                                            index === currentFlyer
                                                ? 'w-6 bg-blue-600'
                                                : 'bg-white/50 hover:bg-white/80'
                                        }`}
                                        aria-label={`Flyer ${index + 1}`}
                                    />
                                ))}
                            </div>
                            {/* Pause/Play Indicator */}
                            <div className="absolute top-4 right-4 rounded-full bg-black/30 p-2 opacity-0 transition-opacity hover:opacity-100">
                                {isPaused ? (
                                    <svg
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                ) : (
                                    <svg
                                        className="h-4 w-4 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
                                    </svg>
                                )}
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -left-10 hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:block">
                            <div className="text-4xl font-black text-blue-700">
                                13+
                            </div>
                            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                                Años de Trayectoria
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROJECTS OIL & GAS - AFTER HERO */}
            <section className="bg-slate-900 py-24 text-white">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="reveal mb-16 text-center">
                        <div className="mb-4 flex items-center justify-center gap-3">
                            <div className="h-px w-12 bg-red-500"></div>
                            <span className="text-[10px] font-black tracking-[0.4em] text-red-400 uppercase">
                                Oil & Gas Sector
                            </span>
                            <div className="h-px w-12 bg-red-500"></div>
                        </div>
                        <h2 className="mb-4 text-3xl font-black tracking-tighter uppercase md:text-4xl">
                            {t.projects_oilgas_title}
                        </h2>
                        <p className="text-sm font-medium text-slate-400">
                            {t.projects_oilgas_subtitle}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {t.projects_oilgas.map((proj, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveOilGasModal(i)}
                                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-800/50 transition-all duration-500 hover:border-red-500/30 hover:bg-slate-800"
                            >
                                <div className="aspect-[4/3] overflow-hidden">
                                    <img
                                        src={getAsset(proj.img)}
                                        alt={proj.client}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                                </div>
                                <div className="absolute right-0 bottom-0 left-0 p-6">
                                    <div className="mb-1 text-[10px] font-black tracking-widest text-red-400 uppercase">
                                        {proj.client}
                                    </div>
                                    <p className="text-sm font-medium text-slate-300">
                                        {proj.desc}
                                    </p>
                                </div>
                                <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-red-500/20 opacity-0 transition-opacity group-hover:opacity-100">
                                    <svg
                                        className="h-4 w-4 text-red-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                                        ></path>
                                    </svg>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES - IMPROVED */}
            <section id="servicios" className="bg-white py-32">
                <div className="mx-auto max-w-7xl px-6">
                    {/* Header */}
                    <div className="mb-16 text-center">
                        <div className="mb-4 inline-flex items-center gap-3">
                            <div className="h-px w-12 bg-gradient-to-r from-transparent to-red-600"></div>
                            <span className="text-[10px] font-black tracking-[0.4em] text-red-600 uppercase">
                                {lang === 'es'
                                    ? 'Especialidades'
                                    : 'Specialties'}
                            </span>
                            <div className="h-px w-12 bg-gradient-to-l from-transparent to-red-600"></div>
                        </div>
                        <h2 className="mb-4 text-4xl font-black tracking-tighter uppercase md:text-5xl">
                            {t.services_title}
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg text-slate-500">
                            {lang === 'es'
                                ? 'Capacidad técnica certificada para proyectos de alta complejidad en entornos industriales críticos.'
                                : 'Certified technical capacity for high complexity projects in critical industrial environments.'}
                        </p>
                    </div>

                    {/* Service Cards */}
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        {t.services.map((svc, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveServiceModal(svc.id)}
                                className="reveal group cursor-pointer"
                            >
                                <div className="relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl">
                                    {/* Image */}
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={
                                                i === 0
                                                    ? getAsset('assets/img/roraima in.jpg')
                                                    : i === 1
                                                      ? getAsset('assets/img/Ingeobras-5.png')
                                                      : getAsset('assets/img/projects/plusandex/plusandex-chiller.webp')
                                            }
                                            alt={svc.title}
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                                        <div className="absolute right-0 bottom-0 left-0 p-6">
                                            <h3 className="text-xl font-black tracking-tight text-white uppercase">
                                                {svc.title}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <p className="mb-4 text-sm leading-relaxed text-slate-600">
                                            {svc.desc}
                                        </p>

                                        {/* CTA */}
                                        <div className="flex items-center gap-2 text-sm font-bold text-red-600">
                                            <span>
                                                {lang === 'es'
                                                    ? 'Ver detalles'
                                                    : 'View details'}
                                            </span>
                                            <svg
                                                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                ></path>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROJECTS - IMPROVED SECTION */}
            <section
                id="proyectos"
                className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-32"
            >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMDIiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkpIi8+PC9zdmc+')] opacity-50"></div>

                <div className="relative z-10 mx-auto max-w-7xl px-6">
                    {/* Header */}
                    <div className="reveal mb-16 text-center">
                        <div className="mb-4 inline-flex items-center gap-3">
                            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blue-600"></div>
                            <span className="text-[10px] font-black tracking-[0.4em] text-blue-600 uppercase">
                                Portfolio
                            </span>
                            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blue-600"></div>
                        </div>
                        <h2 className="mb-4 text-4xl font-black tracking-tighter text-white uppercase md:text-5xl">
                            {t.projects_title}
                        </h2>
                        <p className="mx-auto max-w-xl text-sm font-medium text-white/70">
                            {lang === 'es'
                                ? 'Proyectos que reflejan nuestra capacidad técnica y compromiso con la excelencia en ingeniería civil y electromecánica.'
                                : 'Projects that reflect our technical capacity and commitment to excellence in civil and electromechanical engineering.'}
                        </p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {t.projects.map((proj, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveProjectModal(i)}
                                className="reveal group cursor-pointer"
                            >
                                {/* Card */}
                                <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                                    {/* Top Image or Logo Container */}
                                    {proj.image ? (
                                        <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                                            <img
                                                src={getAsset(proj.image)}
                                                alt={proj.client}
                                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>
                                            <div className="absolute top-4 left-4 z-10">
                                                <span className="rounded-full bg-blue-600/90 px-3 py-1 text-[9px] font-black tracking-widest text-white uppercase shadow-sm backdrop-blur-md">
                                                    {proj.client}
                                                </span>
                                            </div>
                                            {/* Hover Arrow */}
                                            <div className="absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2.5"
                                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                    ></path>
                                                </svg>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-6">
                                            <img
                                                src={getAsset(proj.logo)}
                                                alt={proj.client}
                                                className="max-h-24 max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-blue-600 opacity-0 transition-opacity duration-500 group-hover:opacity-5"></div>
                                            {/* Hover Arrow */}
                                            <div className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2.5"
                                                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                    ></path>
                                                </svg>
                                            </div>
                                        </div>
                                    )}

                                    {/* Content */}
                                    <div className="flex flex-1 flex-col justify-between p-6">
                                        <div>
                                            {!proj.image && (
                                                <div className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-[9px] font-black tracking-widest text-blue-600 uppercase">
                                                    {proj.client}
                                                </div>
                                            )}
                                            <h3 className="mb-2 line-clamp-2 text-base font-black tracking-tight uppercase">
                                                {proj.title}
                                            </h3>
                                            <p className="mb-6 line-clamp-3 text-xs leading-relaxed text-slate-500">
                                                {proj.desc}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-bold text-blue-600">
                                            <span>
                                                {lang === 'es'
                                                    ? 'Ver proyecto'
                                                    : 'View project'}
                                            </span>
                                            <svg
                                                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                ></path>
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Bottom Accent */}
                                    <div className="h-1 w-0 bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-500 group-hover:w-full"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HSE SECTION */}
            <section
                id="hse-section"
                className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 py-24 text-white"
            >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-10"></div>
                <div className="relative z-10 mx-auto max-w-7xl px-6">
                    {/* Header */}
                    <div className="mb-16 text-center">
                        <div className="mb-4 inline-flex items-center gap-3">
                            <div className="h-px w-16 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                            <span className="text-[10px] font-black tracking-[0.4em] text-green-400 uppercase">
                                {lang === 'es'
                                    ? 'Seguridad Primero'
                                    : 'Safety First'}
                            </span>
                            <div className="h-px w-16 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                        </div>
                        <h2 className="mb-4 text-4xl font-black tracking-tighter uppercase md:text-5xl">
                            {t.hse_title}
                        </h2>
                        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-blue-200">
                            {t.hse_desc}
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
                            <div className="mb-2 text-4xl font-black text-green-400">
                                {counters.accidents}
                            </div>
                            <div className="text-xs font-bold tracking-wider text-blue-200 uppercase">
                                {lang === 'es' ? 'Accidentes' : 'Accidents'}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
                            <div className="mb-2 text-4xl font-black text-green-400">
                                {counters.compliance}%
                            </div>
                            <div className="text-xs font-bold tracking-wider text-blue-200 uppercase">
                                {lang === 'es' ? 'Cumplimiento' : 'Compliance'}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
                            <div className="mb-2 text-4xl font-black text-green-400">
                                {counters.brigade}/7
                            </div>
                            <div className="text-xs font-bold tracking-wider text-blue-200 uppercase">
                                {lang === 'es'
                                    ? 'Brigada Activa'
                                    : 'Active Brigade'}
                            </div>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur">
                            <div className="mb-2 text-4xl font-black text-green-400">
                                {counters.hours}K+
                            </div>
                            <div className="text-xs font-bold tracking-wider text-blue-200 uppercase">
                                {lang === 'es'
                                    ? 'Horas Sin Incidentes'
                                    : 'Hours Without Incidents'}
                            </div>
                        </div>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {t.hse_items.map((item, i) => (
                            <div
                                key={i}
                                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-green-500/30 hover:bg-white/10"
                            >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20">
                                    <svg
                                        className="h-6 w-6 text-green-400"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                        ></path>
                                    </svg>
                                </div>
                                <h3 className="mb-2 font-bold tracking-wide uppercase">
                                    {item}
                                </h3>
                            </div>
                        ))}
                    </div>

                    {/* Certifications */}
                    <div className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8">
                        <h3 className="mb-6 text-center text-sm font-black tracking-widest text-blue-200 uppercase">
                            {lang === 'es'
                                ? 'Normativas y Certificaciones'
                                : 'Standards & Certifications'}
                        </h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            <span className="rounded-full border border-green-500/30 bg-green-500/20 px-4 py-2 text-xs font-bold text-green-300">
                                NFPA 70E
                            </span>
                            <span className="rounded-full border border-blue-500/30 bg-blue-500/20 px-4 py-2 text-xs font-bold text-blue-300">
                                LOPCYMAT
                            </span>
                            <span className="rounded-full border border-yellow-500/30 bg-yellow-500/20 px-4 py-2 text-xs font-bold text-yellow-300">
                                COVENIN
                            </span>
                            <span className="rounded-full border border-red-500/30 bg-red-500/20 px-4 py-2 text-xs font-bold text-red-300">
                                ISO 9001:2015
                            </span>
                            <span className="rounded-full border border-purple-500/30 bg-purple-500/20 px-4 py-2 text-xs font-bold text-purple-300">
                                NESC
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* NOSOTROS / MAPA */}
            <section
                id="nosotros"
                className="relative mx-4 my-8 overflow-hidden rounded-[4rem] bg-slate-900 py-32 text-white"
            >
                <div className="absolute top-0 right-0 h-full w-1/2 bg-blue-600/10 blur-[100px]"></div>
                <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-20 px-12 lg:grid-cols-2">
                    <div className="reveal space-y-8">
                        <h2 className="text-5xl leading-none font-black tracking-tighter uppercase">
                            {lang === 'es'
                                ? 'Ubicación Estratégica'
                                : 'Strategic Location'}
                        </h2>
                        <p className="text-lg leading-relaxed text-slate-400">
                            {lang === 'es'
                                ? 'Sede Central: Sector Castillito, Puerto Ordaz, Estado Bolívar. Capacidad de despliegue técnico en todo el territorio venezolano.'
                                : 'Headquarters: Castillito Sector, Puerto Ordaz, Bolivar State. Technical deployment capability throughout Venezuelan territory.'}
                        </p>
                        <div className="pt-4">
                            <a
                                href="Ingeobras_Brochure.pdf"
                                target="_blank"
                                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold tracking-widest text-white uppercase transition-all hover:bg-blue-500"
                            >
                                <svg
                                    className="h-5 w-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                    ></path>
                                </svg>
                                {lang === 'es'
                                    ? 'Descargar Brochure PDF'
                                    : 'Download Brochure PDF'}
                            </a>
                        </div>
                    </div>
                    <div className="reveal">
                        <div className="group relative flex aspect-video items-center justify-center overflow-hidden rounded-3xl border border-slate-700 bg-slate-800 p-8 text-center">
                            <img
                                src={getAsset('assets/img/Ingeobras 8.png')}
                                alt="Cobertura Nacional"
                                className="h-full w-full scale-95 object-contain opacity-70 transition-all group-hover:scale-100 group-hover:opacity-100"
                            />
                            <span className="absolute relative bottom-4 z-10 text-[9px] font-bold tracking-widest text-slate-500 uppercase">
                                {lang === 'es'
                                    ? 'Cobertura Nacional Estratégica'
                                    : 'Strategic National Coverage'}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section
                id="contacto"
                className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 py-24 text-white"
            >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLW9wYWNpdHk9IjAuMTEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkpIi8+PC9zdmc+')] opacity-30"></div>

                <div className="relative z-10 mx-auto max-w-7xl px-6">
                    {/* Header */}
                    <div className="mb-16 text-center">
                        <div className="mb-4 inline-flex items-center gap-3">
                            <div className="h-px w-12 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                            <span className="text-[10px] font-black tracking-[0.4em] text-green-400 uppercase">
                                {lang === 'es' ? 'Contacto' : 'Contact'}
                            </span>
                            <div className="h-px w-12 bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
                        </div>
                        <h2 className="mb-4 text-4xl font-black tracking-tighter uppercase md:text-5xl">
                            {lang === 'es'
                                ? '¿Listo para iniciar su proyecto?'
                                : 'Ready to start your project?'}
                        </h2>
                        <p className="mx-auto max-w-xl text-lg text-blue-200">
                            {lang === 'es'
                                ? 'Contáctenos y permítanos demostrarle nuestra capacidad técnica y compromiso con la excelencia.'
                                : 'Contact us and let us demonstrate our technical capacity and commitment to excellence.'}
                        </p>
                    </div>

                    {/* Contact Cards Grid */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {/* Phone */}
                        <a
                            href="tel:+584148920404"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-white/10"
                        >
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                                <svg
                                    className="h-7 w-7 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                    ></path>
                                </svg>
                            </div>
                            <div className="mb-2 text-[10px] font-bold tracking-wider text-green-400 uppercase">
                                {lang === 'es' ? 'Teléfono' : 'Phone'}
                            </div>
                            <div className="font-bold text-white">
                                +58 414 8920404
                            </div>
                        </a>

                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/584148920404"
                            target="_blank"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-white/10"
                        >
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                                <svg
                                    className="h-7 w-7 text-green-400"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82l.303.18c1.397.83 3.007 1.27 4.654 1.27 4.892 0 8.873-3.98 8.875-8.877.001-2.373-.923-4.603-2.603-6.283-1.68-1.681-3.912-2.605-6.285-2.605-4.887 0-8.87 3.981-8.873 8.878-.001 1.583.412 3.13 1.193 4.488l.198.344-1.037 3.784 3.875-1.017z"></path>
                                </svg>
                            </div>
                            <div className="mb-2 text-[10px] font-bold tracking-wider text-green-400 uppercase">
                                WhatsApp
                            </div>
                            <div className="font-bold text-white">
                                {lang === 'es'
                                    ? 'Enviar Mensaje'
                                    : 'Send Message'}
                            </div>
                        </a>

                        {/* Email Gerencia */}
                        <a
                            href="mailto:gerencia@ingeobras.net"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-white/10"
                        >
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                                <svg
                                    className="h-7 w-7 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                    ></path>
                                </svg>
                            </div>
                            <div className="mb-2 text-[10px] font-bold tracking-wider text-green-400 uppercase">
                                {lang === 'es' ? 'Gerencia' : 'Management'}
                            </div>
                            <div className="text-sm font-bold text-white">
                                gerencia@ingeobras.net
                            </div>
                        </a>

                        {/* Email Electromecánica */}
                        <a
                            href="mailto:electromecanica@ingeobras.net"
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-green-500/30 hover:bg-white/10"
                        >
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/20">
                                <svg
                                    className="h-7 w-7 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    ></path>
                                </svg>
                            </div>
                            <div className="mb-2 text-[10px] font-bold tracking-wider text-green-400 uppercase">
                                {lang === 'es'
                                    ? 'Electromecánica'
                                    : 'Electromechanical'}
                            </div>
                            <div className="text-sm font-bold text-white">
                                electromecanica@ingeobras.net
                            </div>
                        </a>
                    </div>

                    {/* Contact Form */}
                    <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8">
                        <h3 className="mb-6 text-center text-lg font-bold tracking-wide uppercase">
                            {lang === 'es'
                                ? 'Envíenos un mensaje'
                                : 'Send us a message'}
                        </h3>
                        <form
                            className="space-y-4"
                            onSubmit={(e) => {
                                e.preventDefault();
                                post('/contact', {
                                    onSuccess: () => {
                                        setContactData({
                                            name: '',
                                            email: '',
                                            company: '',
                                            service: '',
                                            message: '',
                                        });
                                        setShowContactSuccess(true);
                                    },
                                });
                            }}
                        >
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <input
                                    type="text"
                                    value={contactData.name}
                                    onChange={(e) =>
                                        setContactData('name', e.target.value)
                                    }
                                    placeholder={
                                        lang === 'es'
                                            ? 'Nombre completo'
                                            : 'Full name'
                                    }
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-green-500 focus:outline-none"
                                />
                                <input
                                    type="email"
                                    value={contactData.email}
                                    onChange={(e) =>
                                        setContactData('email', e.target.value)
                                    }
                                    placeholder="Email"
                                    required
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-green-500 focus:outline-none"
                                />
                            </div>
                            <input
                                type="text"
                                value={contactData.company}
                                onChange={(e) =>
                                    setContactData('company', e.target.value)
                                }
                                placeholder={
                                    lang === 'es'
                                        ? 'Empresa / Organización'
                                        : 'Company / Organization'
                                }
                                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-green-500 focus:outline-none"
                            />
                            <select
                                value={contactData.service}
                                onChange={(e) =>
                                    setContactData('service', e.target.value)
                                }
                                required
                                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-green-500 focus:outline-none [&>option]:bg-slate-800"
                            >
                                <option value="">
                                    {lang === 'es'
                                        ? 'Seleccione un servicio'
                                        : 'Select a service'}
                                </option>
                                <option value="civil">
                                    {lang === 'es'
                                        ? 'Ingeniería Civil & Remodelaciones'
                                        : 'Civil Engineering & Remodeling'}
                                </option>
                                <option value="vialidad">
                                    {lang === 'es'
                                        ? 'Vialidad & Movimiento de Tierra'
                                        : 'Roads & Earthworks'}
                                </option>
                                <option value="electromecanica">
                                    {lang === 'es'
                                        ? 'Ingeniería Electromecánica'
                                        : 'Electromechanical Engineering'}
                                </option>
                                <option value="otro">
                                    {lang === 'es' ? 'Otro' : 'Other'}
                                </option>
                            </select>
                            <textarea
                                value={contactData.message}
                                onChange={(e) =>
                                    setContactData('message', e.target.value)
                                }
                                placeholder={
                                    lang === 'es' ? 'Mensaje' : 'Message'
                                }
                                rows={4}
                                required
                                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-green-500 focus:outline-none"
                            ></textarea>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-xl bg-green-600 px-6 py-4 text-sm font-bold tracking-wider text-white uppercase transition-all hover:bg-green-500 disabled:opacity-50"
                            >
                                {processing
                                    ? lang === 'es'
                                        ? 'Enviando...'
                                        : 'Sending...'
                                    : lang === 'es'
                                      ? 'Enviar Mensaje'
                                      : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* CONTACT SUCCESS MODAL */}
            {showContactSuccess && (
                <div className="fixed inset-0 z-[200] flex animate-in items-center justify-center bg-black/60 backdrop-blur-sm duration-300 fade-in">
                    <div className="relative w-full max-w-md animate-in duration-300 zoom-in-95">
                        <div className="rounded-3xl border-2 border-green-500 bg-gradient-to-br from-green-900 to-slate-900 p-8 text-center shadow-2xl">
                            {/* Close button */}
                            <button
                                onClick={() => setShowContactSuccess(false)}
                                className="absolute top-4 right-4 rounded-full bg-white/10 p-2 transition-all hover:bg-white/20"
                            >
                                <svg
                                    className="h-6 w-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>

                            {/* Success Icon */}
                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
                                <svg
                                    className="h-10 w-10 text-green-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="3"
                                        d="M5 13l4 4L19 7"
                                    />
                                </svg>
                            </div>

                            {/* Title */}
                            <h3 className="mb-4 text-2xl font-bold text-white">
                                {lang === 'es'
                                    ? '¡Mensaje Enviado!'
                                    : 'Message Sent!'}
                            </h3>

                            {/* Description */}
                            <p className="mb-6 text-slate-300">
                                {lang === 'es'
                                    ? 'Su mensaje ha sido recibido exitosamente. Nuestro equipo se pondrá en contacto con usted pronto.'
                                    : 'Your message has been successfully received. Our team will contact you soon.'}
                            </p>

                            {/* Button */}
                            <button
                                onClick={() => setShowContactSuccess(false)}
                                className="w-full rounded-xl bg-green-600 px-6 py-3 font-bold text-white transition-all hover:bg-green-500"
                            >
                                {lang === 'es' ? 'Entendido' : 'Got it'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* FOOTER */}
            <footer
                id="contacto"
                className="relative overflow-hidden bg-black px-6 py-24 text-white"
            >
                <div className="relative z-10 mx-auto max-w-7xl">
                    <div className="mb-20 grid grid-cols-1 gap-12 text-center md:grid-cols-4 md:text-left">
                        {/* Column 1: NOSOTROS */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase">
                                {lang === 'es' ? 'Nosotros' : 'About Us'}
                            </h4>
                            <div className="space-y-3 text-xs text-slate-400">
                                <button
                                    onClick={() =>
                                        setActiveNosotrosModal('mision')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es' ? 'Misión' : 'Mission'}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveNosotrosModal('vision')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es' ? 'Visión' : 'Vision'}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveNosotrosModal('valores')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es' ? 'Valores' : 'Values'}
                                </button>
                            </div>
                            <div className="pt-4">
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black tracking-tighter text-blue-500 italic">
                                        INGEOBRAS
                                    </span>
                                    <span className="text-[9px] font-bold tracking-[0.3em] text-slate-500 uppercase">
                                        {lang === 'es'
                                            ? 'Ingeniería Civil y Mecánica'
                                            : 'Civil and Mechanical Engineering'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Column 2: SERVICIOS */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase">
                                {lang === 'es' ? 'Servicios' : 'Services'}
                            </h4>
                            <div className="space-y-3 text-xs text-slate-400">
                                <button
                                    onClick={() =>
                                        setActiveServiceModal('civil')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es'
                                        ? 'Ingeniería Civil & Remodelaciones'
                                        : 'Civil Engineering & Remodeling'}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveServiceModal('vialidad')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es'
                                        ? 'Vialidad & Movimiento de Tierra'
                                        : 'Roads & Earthworks'}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveServiceModal(
                                            'electromechanical',
                                        )
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es'
                                        ? 'Ingeniería Electromecánica'
                                        : 'Electromechanical Engineering'}
                                </button>
                            </div>
                        </div>

                        {/* Column 3: LEGAL */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase">
                                {lang === 'es' ? 'Legal' : 'Legal'}
                            </h4>
                            <div className="space-y-3 text-xs text-slate-400">
                                <button
                                    onClick={() =>
                                        setActiveLegalModal('privacidad')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es'
                                        ? 'Políticas de Privacidad'
                                        : 'Privacy Policies'}
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveLegalModal('terminos')
                                    }
                                    className="block text-left font-medium transition-colors hover:text-blue-400"
                                >
                                    {lang === 'es'
                                        ? 'Términos y Condiciones'
                                        : 'Terms and Conditions'}
                                </button>
                            </div>
                            <div className="pt-4">
                                <h4 className="mb-3 text-[10px] font-black tracking-[0.3em] text-white uppercase">
                                    {lang === 'es'
                                        ? 'Certificaciones'
                                        : 'Certifications'}
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    <span className="rounded-full bg-blue-900/50 px-3 py-1 text-[9px] font-bold text-blue-300">
                                        ISO 9001:2015
                                    </span>
                                    <span className="rounded-full bg-red-900/50 px-3 py-1 text-[9px] font-bold text-red-300">
                                        NFPA 70E
                                    </span>
                                    <span className="rounded-full bg-slate-800 px-3 py-1 text-[9px] font-bold text-slate-300">
                                        COVENIN
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Column 4: CONTACTO */}
                        <div className="space-y-6">
                            <h4 className="text-[10px] font-black tracking-[0.3em] text-white uppercase">
                                {lang === 'es' ? 'Contacto' : 'Contact'}
                            </h4>
                            <div className="space-y-4 text-xs text-slate-400">
                                <p className="font-medium">
                                    {lang === 'es'
                                        ? 'Sector Castillito, Puerto Ordaz\nEstado Bolívar, Venezuela'
                                        : 'Castillito Sector, Puerto Ordaz\nBolivar State, Venezuela'}
                                </p>
                                <div className="space-y-2">
                                    <p className="font-bold">+58 414 8920404</p>
                                </div>
                                <div className="space-y-2 border-t border-slate-800 pt-2">
                                    <p className="text-[10px] tracking-wider text-slate-500 uppercase">
                                        {lang === 'es'
                                            ? 'Gerencia'
                                            : 'Management'}
                                    </p>
                                    <a
                                        href="mailto:gerencia@ingeobras.net"
                                        className="block font-medium transition-colors hover:text-blue-400"
                                    >
                                        gerencia@ingeobras.net
                                    </a>
                                </div>
                                <div className="space-y-2 border-t border-slate-800 pt-2">
                                    <p className="text-[10px] tracking-wider text-slate-500 uppercase">
                                        {lang === 'es'
                                            ? 'Electromecánica'
                                            : 'Electromechanical'}
                                    </p>
                                    <a
                                        href="mailto:electromecanica@ingeobras.net"
                                        className="block font-medium transition-colors hover:text-blue-400"
                                    >
                                        electromecanica@ingeobras.net
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-6 border-t border-slate-900 pt-12 md:flex-row">
                        <div className="text-[10px] font-bold tracking-[0.3em] text-slate-700 uppercase">
                            &copy; 2026 INGEOBRAS, C.A. - RIF: J-317560531.
                        </div>
                        <div className="flex items-center gap-6 text-[10px] text-slate-600">
                            <span>
                                {lang === 'es'
                                    ? 'Desarrollado por'
                                    : 'Developed by'}
                            </span>
                            <a
                                href="https://neobranding.cl"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-blue-400 transition-colors hover:text-blue-300"
                            >
                                NeoBranding
                            </a>
                            <span>&</span>
                            <a
                                href="https://motazorrilla.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-blue-400 transition-colors hover:text-blue-300"
                            >
                                @motazorrilla
                            </a>
                        </div>
                    </div>
                </div>
            </footer>

            {/* FLOATING ACTIONS */}
            <div className="fixed right-10 bottom-10 z-50 flex flex-col gap-5">
                <a
                    href="https://wa.me/584148920404"
                    target="_blank"
                    rel="noopener"
                    className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500 shadow-2xl transition-all hover:scale-110"
                >
                    <svg
                        className="h-8 w-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82l.303.18c1.397.83 3.007 1.27 4.654 1.27 4.892 0 8.873-3.98 8.875-8.877.001-2.373-.923-4.603-2.603-6.283-1.68-1.681-3.912-2.605-6.285-2.605-4.887 0-8.87 3.981-8.873 8.878-.001 1.583.412 3.13 1.193 4.488l.198.344-1.037 3.784 3.875-1.017z"></path>
                    </svg>
                </a>
                <button
                    onClick={scrollToTop}
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-xl transition-all duration-500 hover:bg-slate-50 ${showBackToTop ? 'translate-x-0 opacity-100' : 'translate-x-32 opacity-0'}`}
                >
                    <svg
                        className="h-6 w-6 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 10l7-7m0 0l7 7m-7-7v18"
                        ></path>
                    </svg>
                </button>
            </div>
        </div>
    );
}
