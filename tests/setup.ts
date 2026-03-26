import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
    cleanup();
});

const mockScrollIntoView = function () {
    this.scrollTop = 0;
};
Object.defineProperty(HTMLDivElement.prototype, 'scrollIntoView', {
    writable: true,
    value: mockScrollIntoView,
});

Object.defineProperty(window, 'scrollTo', {
    writable: true,
    value: () => {},
});

Object.defineProperty(document.body, 'style', {
    writable: true,
    value: {
        set: () => {},
        get: () => ({}),
    },
});
