import type { EmblematicProject, OilGasProject } from '@/types/projects';
import type { Service } from '@/types/services';
import { contactInfoEs, contactInfoEn } from './contact';
import { hseEs, hseEn, oilMetricsEs, oilMetricsEn } from './hse';
import { legalEs, legalEn } from './legal';
import { oilGasProjects } from './oilgas';
import { emblematicProjects } from './projects';
import { services } from './services';
import { staff } from './staff';

export interface NavItem {
    id: string;
    es: string;
    en: string;
}

export const navItems: NavItem[] = [
    { id: 'servicios', es: 'Servicios', en: 'Services' },
    { id: 'proyectos', es: 'Proyectos', en: 'Projects' },
    { id: 'nosotros', es: 'Nosotros', en: 'About Us' },
    { id: 'contacto', es: 'Contacto', en: 'Contact' },
];

export const flyerImages = [
    'assets/img/Ingeobras-1.png',
    'assets/img/Ingeobras-4.png',
    'assets/img/Ingeobras-5.png',
    'assets/img/Ingeobras-8.png',
];

export interface Valor {
    title: string;
    desc: string;
}

export interface NosotrosData {
    nosotros_label: string;
    mision_title: string;
    mision_content: string;
    vision_title: string;
    vision_content: string;
    valores_title: string;
    valores_list: Valor[];
}

export interface TranslationContent {
    hero_title: string;
    hero_subtitle: string;
    cta_primary: string;
    cta_primary_link: string;
    cta_secondary: string;
    cta_secondary_link: string;
    oil_metrics_title: string;
    oil_metrics: typeof oilMetricsEs;
    services_title: string;
    services: Service[];
    modal_close: string;
    modal_cta: string;
    staff_title: string;
    staff: typeof staff;
    projects_title: string;
    projects: EmblematicProject[];
    projects_oilgas_title: string;
    projects_oilgas_subtitle: string;
    projects_oilgas: OilGasProject[];
    hse: typeof hseEs;
    legal: typeof legalEs;
    nosotros: NosotrosData;
    contact_info: typeof contactInfoEs;
}

export const translationsEs: TranslationContent = {
    hero_title: 'Ingeniería de Vanguardia para la Reactivación Energética',
    hero_subtitle: 'Líderes en soluciones civiles y mecánicas. 13 años construyendo el progreso de Venezuela con solidez y compromiso total.',
    cta_primary: 'Ver Portafolio Técnico',
    cta_primary_link: '#proyectos',
    cta_secondary: 'Descargar Brochure PDF',
    cta_secondary_link: 'Ingeobras_Brochure.pdf',
    oil_metrics_title: 'Presencia en la Industria Petrolera',
    oil_metrics: oilMetricsEs,
    services_title: 'Nuestras Especialidades',
    services: services,
    modal_close: 'Cerrar y Volver al Inicio',
    modal_cta: 'Consultar Disponibilidad Técnica',
    staff_title: 'Ingeniería Responsable',
    staff: staff,
    projects_title: 'Proyectos Emblemáticos',
    projects: emblematicProjects,
    projects_oilgas_title: 'Confianza de Líderes del Sector Energético',
    projects_oilgas_subtitle: 'Proveedores certificados de las principales empresas del Oil & Gas',
    projects_oilgas: oilGasProjects,
    hse: hseEs,
    legal: legalEs,
    nosotros: {
        nosotros_label: 'Sobre Nosotros',
        mision_title: 'Misión',
        mision_content: 'Proporcionar soluciones integrales de ingeniería civil y electromecánica con los más altos estándares de calidad, seguridad y eficiencia, contribuyendo al desarrollo productivo de Venezuela.',
        vision_title: 'Visión',
        vision_content: 'Ser la empresa de referencia en ingeniería y construcción para el sector energético e industrial venezolano, destacada por la excelencia técnica, la innovación y el compromiso con sus clientes.',
        valores_title: 'Valores',
        valores_list: [
            { title: 'Compromiso con la Calidad', desc: 'Ejecutamos cada proyecto con los más altos estándares técnicos y de acabados.' },
            { title: 'Seguridad Industrial', desc: 'Cero accidentes laborales es nuestra meta en cada obra.' },
            { title: 'Responsabilidad Social', desc: 'Contribuimos al desarrollo de las comunidades donde operamos.' },
            { title: 'Eficiencia Operativa', desc: 'Optimizamos recursos y tiempos sin comprometer la calidad.' },
            { title: 'Cumplimiento Normativo', desc: 'Operamos bajo las normativas COVENIN, NFPA, ISO y LOPCYMAT.' },
        ],
    },
    contact_info: contactInfoEs,
};

export const translationsEn: TranslationContent = {
    hero_title: 'Leading Engineering for Energy Reactivation',
    hero_subtitle: "Leaders in civil and mechanical solutions. 13 years building Venezuela's progress with solidity and total commitment.",
    cta_primary: 'Technical Portfolio',
    cta_primary_link: '#proyectos',
    cta_secondary: 'Download Brochure PDF',
    cta_secondary_link: 'Ingeobras_Brochure.pdf',
    oil_metrics_title: 'Presence in the Oil Industry',
    oil_metrics: oilMetricsEn,
    services_title: 'Our Specialties',
    services: services,
    modal_close: 'Close and Return',
    modal_cta: 'Request Technical Consultation',
    staff_title: 'Engineering Staff',
    staff: staff,
    projects_title: 'Flagship Projects',
    projects: emblematicProjects,
    projects_oilgas_title: 'Trusted by Energy Sector Leaders',
    projects_oilgas_subtitle: 'Certified providers for major Oil & Gas companies',
    projects_oilgas: oilGasProjects,
    hse: hseEn,
    legal: legalEn,
    nosotros: {
        nosotros_label: 'About Us',
        mision_title: 'Mission',
        mision_content: 'Provide comprehensive civil and electromechanical engineering solutions with the highest standards of quality, safety, and efficiency, contributing to the productive development of Venezuela.',
        vision_title: 'Vision',
        vision_content: 'To be the reference company in engineering and construction for the Venezuelan energy and industrial sector, distinguished by technical excellence, innovation, and commitment to our clients.',
        valores_title: 'Values',
        valores_list: [
            { title: 'Commitment to Quality', desc: 'We execute each project with the highest technical and finish standards.' },
            { title: 'Industrial Safety', desc: 'Zero workplace accidents is our goal in every project.' },
            { title: 'Social Responsibility', desc: 'We contribute to the development of the communities where we operate.' },
            { title: 'Operational Efficiency', desc: 'We optimize resources and times without compromising quality.' },
            { title: 'Regulatory Compliance', desc: 'We operate under COVENIN, NFPA, ISO and LOPCYMAT standards.' },
        ],
    },
    contact_info: contactInfoEn,
};
