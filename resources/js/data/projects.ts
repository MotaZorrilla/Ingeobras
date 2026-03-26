import type { EmblematicProject } from '@/types/projects';

export const emblematicProjects: EmblematicProject[] = [
    {
        client: 'CANTV',
        title: 'Mantenimiento de Redes',
        desc: 'Mantenimiento mayor programado e imprevisto de redes de cobre y despliegue de Fibra Óptica a nivel nacional, garantizando la conectividad del país.',
        logo: 'assets/img/Cantv_logo.png',
        modal: {
            title: 'CANTV',
            subtitle: 'Telecomunicaciones a Nivel Nacional',
            description: 'Mantenimiento mayor programado e imprevisto de redes de cobre y despliegue de Fibra Óptica a nivel nacional, garantizando la conectividad del país.',
            services: [
                'Acometidas eléctricas para centrales telefónicas',
                'Instalaciones de distribución',
                'Sistemas de alimentación ininterrumpida',
                'Mantenimiento de redes de cobre',
                'Despliegue de fibra óptica',
            ],
            scope: 'Nacional',
            duration: 'Desde 2011',
        },
    },
    {
        client: 'PDVSA',
        title: 'Desarrollo de Terrazas',
        desc: 'Deforestación, movimiento de tierra y construcción de terrazas para conjuntos residenciales industriales en Puerto Ordaz.',
        logo: 'assets/img/pdvsa.jpg',
        modal: {
            title: 'PDVSA',
            subtitle: 'Infraestructura Industrial',
            description: 'Desarrollo integral de terrazas industriales para conjuntos residenciales del sector petrolero, incluyendo movimiento de tierra, deforestación y preparación de suelos de alta carga.',
            services: [
                'Deforestación técnica de terrenos',
                'Movimiento de tierra a gran escala',
                'Construcción de terrazas industriales',
                'Nivelación y compactación de suelos',
                'Preparación de fundaciones para instalaciones pesadas',
            ],
            scope: 'Puerto Ordaz, Edo. Bolívar',
            duration: 'Proyecto continuo',
        },
    },
    {
        client: 'CVG',
        title: 'Infraestructura Urbana',
        desc: 'Construcción de miradores turísticos y caminerías de concreto en el emblemático Parque Cachamay.',
        logo: 'assets/img/cvg.png',
        modal: {
            title: 'CVG',
            subtitle: 'Infraestructura Pública',
            description: 'Construcción de miradores turísticos y caminerías de concreto en el emblemático Parque Cachamay, uno de los parques naturales más importantes de Venezuela.',
            services: [
                'Construcción de miradores turísticos',
                'Caminerías de concreto armado',
                'Instalaciones eléctricas para iluminación vial',
                'Sistemas de aguas pluviales',
                'Acabados arquitectónicos',
            ],
            scope: 'Parque Cachamay, Puerto Ordaz',
            duration: '2018',
        },
    },
];
