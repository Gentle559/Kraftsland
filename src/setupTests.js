import '@testing-library/jest-dom';
import { TextEncoder } from 'util';

global.TextEncoder ??= TextEncoder;

global.IntersectionObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}

    takeRecords() {
        return [];
    }
};