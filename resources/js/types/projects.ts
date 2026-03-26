export type EmblematicProjectModal = {
    title: string;
    subtitle: string;
    description: string;
    services: string[];
    scope: string;
    duration: string;
};

export type EmblematicProject = {
    client: string;
    title: string;
    desc: string;
    logo: string;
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
