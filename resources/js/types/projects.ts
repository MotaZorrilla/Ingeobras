export type EmblematicProjectModal = {
    title: string;
    subtitle: string;
    description: string;
    services: string[];
    scope: string;
    duration: string;
    gallery?: { src: string; label: string }[];
};

export type EmblematicProject = {
    client: string;
    title: string;
    desc: string;
    logo: string;
    image?: string;
    modal: EmblematicProjectModal;
};

export type OilGasProjectModal = {
    title: string;
    subtitle: string;
    services: string[];
    description: string;
};

export type OilGasProject = {
    client: string;
    desc: string;
    img: string;
    modal: OilGasProjectModal;
};
