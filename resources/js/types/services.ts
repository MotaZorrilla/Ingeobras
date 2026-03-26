export type ServiceModalGallery = {
    src: string;
    label: string;
};

export type ServiceModalSection = {
    title: string;
    items: string[];
};

export type ServiceModal = {
    title: string;
    subtitle: string;
    tagline: string;
    gallery: ServiceModalGallery[];
    sections: ServiceModalSection[];
};

export type Service = {
    id: string;
    title: string;
    desc: string;
    modal: ServiceModal;
};
