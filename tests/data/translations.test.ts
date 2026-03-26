import { describe, it, expect } from 'vitest';
import { translationsEs, translationsEn, navItems, flyerImages } from '@/data';
import { services } from '@/data/services';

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
        });
    });
});

describe('translations', () => {
    it('should have Spanish translations', () => {
        expect(translationsEs.hero_title).toBeDefined();
        expect(translationsEs.services_title).toBeDefined();
    });

    it('should have English translations', () => {
        expect(translationsEn.hero_title).toBeDefined();
        expect(translationsEn.services_title).toBeDefined();
    });

    it('should have nav items', () => {
        expect(navItems).toHaveLength(4);
        expect(navItems[0].es).toBe('Servicios');
    });

    it('should have flyer images', () => {
        expect(flyerImages).toHaveLength(4);
    });
});
