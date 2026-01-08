import '@testing-library/jest-dom';
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import './i18nForTests';

// runs a clean after each test case (e.g. clearing jsdom)
afterEach(() => {
    cleanup();
})

