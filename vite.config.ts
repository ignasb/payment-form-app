import {defineConfig, type UserConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: './src/setupTests.ts',
        coverage: {
            provider: 'v8', // or 'istanbul'
            reporter: ['text', 'json', 'html'], // 'html' creates a nice interactive website
            exclude: [
                'node_modules/',
                'src/setupTests.ts',
                '**/*.test.tsx', // usually we don't cover the test files themselves
            ],
        }
    }
} as UserConfig)
