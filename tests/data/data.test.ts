import { describe, it, expect } from 'vitest';
import { contactInfoEs, contactInfoEn } from '@/data/contact';
import { hseEs, hseEn, oilMetricsEs, oilMetricsEn } from '@/data/hse';
import { legalEs, legalEn } from '@/data/legal';
import { oilGasProjects } from '@/data/oilgas';
import { emblematicProjects } from '@/data/projects';
import { services } from '@/data/services';
import { staff } from '@/data/staff';

describe('services data', () => {
    it('should have 3 services', () => {
        expect(services).toHaveLength(3);
    });

    it('should have correct service ids', () => {
        expect(services[0].id).toBe('civil');
        expect(services[1].id).toBe('vialidad');
        expect(services[2].id).toBe('electromechanical');
    });

    it('should have modal data for each service', () => {
        services.forEach((service) => {
            expect(service.modal).toBeDefined();
            expect(service.modal.title).toBeDefined();
            expect(service.modal.sections).toBeDefined();
            expect(service.modal.gallery).toBeDefined();
        });
    });

    it('should have correct number of sections in civil service', () => {
        const civilService = services.find(s => s.id === 'civil');
        expect(civilService?.modal.sections).toHaveLength(3);
    });
});

describe('emblematic projects', () => {
    it('should have 4 projects', () => {
        expect(emblematicProjects).toHaveLength(4);
    });

    it('should have PlusAndex, CVG, PDVSA, CANTV as clients', () => {
        const clients = emblematicProjects.map(p => p.client);
        expect(clients).toContain('Laboratorios PlusAndex');
        expect(clients).toContain('CVG Ferrominera & Refractarios');
        expect(clients).toContain('PDVSA');
        expect(clients).toContain('CANTV');
    });
});

describe('industrial and energy projects', () => {
    it('should have 6 projects', () => {
        expect(oilGasProjects).toHaveLength(6);
    });

    it('should have major industrial and energy clients', () => {
        const clients = oilGasProjects.map(p => p.client);
        expect(clients).toContain('Laboratorios PlusAndex');
        expect(clients).toContain('CVG Refractarios');
        expect(clients).toContain('CVG Ferrominera');
        expect(clients).toContain('PDVSA - CTR');
    });
});

describe('staff', () => {
    it('should have 5 staff members', () => {
        expect(staff).toHaveLength(5);
    });

    it('should have director', () => {
        const director = staff.find(s => s.role.includes('Dirección'));
        expect(director).toBeDefined();
    });
});

describe('HSE data', () => {
    it('should have Spanish HSE data', () => {
        expect(hseEs.title).toBeDefined();
        expect(hseEs.items).toHaveLength(4);
    });

    it('should have English HSE data', () => {
        expect(hseEn.title).toBeDefined();
        expect(hseEn.items).toHaveLength(4);
    });

    it('should have oil metrics in both languages', () => {
        expect(oilMetricsEs).toHaveLength(4);
        expect(oilMetricsEn).toHaveLength(4);
    });
});

describe('legal data', () => {
    it('should have Spanish legal data', () => {
        expect(legalEs.privacidad_title).toBeDefined();
        expect(legalEs.terminos_title).toBeDefined();
    });

    it('should have English legal data', () => {
        expect(legalEn.privacidad_title).toBeDefined();
        expect(legalEn.terminos_title).toBeDefined();
    });
});

describe('contact info', () => {
    it('should have Spanish contact info', () => {
        expect(contactInfoEs.address).toBeDefined();
        expect(contactInfoEs.phone).toBeDefined();
        expect(contactInfoEs.email).toBeDefined();
    });

    it('should have English contact info', () => {
        expect(contactInfoEn.address).toBeDefined();
        expect(contactInfoEn.phone).toBeDefined();
        expect(contactInfoEn.email).toBeDefined();
    });

    it('should have correct phone number', () => {
        expect(contactInfoEs.phone).toBe('+58 414 8920404');
    });
});
