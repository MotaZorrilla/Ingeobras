export type HseData = {
    title: string;
    desc: string;
    items: string[];
};

export type OilMetric = {
    label: string;
    value: string;
    unit: string;
    icon: string;
};

export const hseEs: HseData = {
    title: 'Seguridad y Medio Ambiente (HSE)',
    desc: 'En Ingeobras, la vida y el entorno son prioridad. Operamos bajo estándares internacionales para garantizar proyectos con cero accidentes.',
    items: [
        'Cero Accidentes Laborales',
        'Protección del Entorno Natural',
        'Cumplimiento NFPA 70E',
        'Normativas LOPCYMAT',
    ],
};

export const hseEn: HseData = {
    title: 'Health, Safety & Environment (HSE)',
    desc: 'At Ingeobras, life and environment are priorities. We operate under international standards to ensure zero-accident projects.',
    items: [
        'Zero Workplace Accidents',
        'Environmental Protection',
        'NFPA 70E Compliance',
        'LOPCYMAT Standards',
    ],
};

export const oilMetricsEs: OilMetric[] = [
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
];

export const oilMetricsEn: OilMetric[] = [
    {
        label: 'Wells Intervened',
        value: '+120',
        unit: 'workovers',
        icon: '🛢️',
    },
    {
        label: 'Pipe Installed',
        value: '+45',
        unit: 'km (8" - 24")',
        icon: '📏',
    },
    {
        label: 'Operational Efficiency',
        value: '98.5',
        unit: 'uptime',
        icon: '⚡',
    },
    {
        label: 'Days Without Accidents',
        value: '180,000+',
        unit: 'hours',
        icon: '📅',
    },
];
