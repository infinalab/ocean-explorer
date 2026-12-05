import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the build portable to any static host / sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
} as never);
