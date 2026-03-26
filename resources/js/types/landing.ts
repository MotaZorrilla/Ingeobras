export type { Service, ServiceModal, ServiceModalGallery, ServiceModalSection } from './services';
export type { EmblematicProject, EmblematicProjectModal } from './projects';
export type { OilGasProject, OilGasProjectModal } from './projects';

export type StaffMember = {
    name: string;
    role: string;
};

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

export type LegalData = {
    privacidad_title: string;
    privacidad_content: string[];
    terminos_title: string;
    terminos_content: string[];
};

export type ContactInfo = {
    address: string;
    phone: string;
    email: string;
};

export type Valor = {
    title: string;
    desc: string;
};

export type NosotrosData = {
    nosotros_label: string;
    mision_title: string;
    mision_content: string;
    vision_title: string;
    vision_content: string;
    valores_title: string;
    valores_list: Valor[];
};

export type TranslationContent = {
    hero_title: string;
    hero_subtitle: string;
    cta_primary: string;
    cta_primary_link: string;
    cta_secondary: string;
    cta_secondary_link: string;
    oil_metrics_title: string;
    oil_metrics: OilMetric[];
    services_title: string;
    services: import('./services').Service[];
    modal_close: string;
    modal_cta: string;
    staff_title: string;
    staff: StaffMember[];
    projects_title: string;
    projects: import('./projects').EmblematicProject[];
    projects_oilgas_title: string;
    projects_oilgas_subtitle: string;
    projects_oilgas: import('./projects').OilGasProject[];
    hse: HseData;
    legal: LegalData;
    nosotros: NosotrosData;
    contact_info: ContactInfo;
};

export type LandingNavItem = {
    id: string;
    es: string;
    en: string;
};
