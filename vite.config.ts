import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  base: './', // works at a domain root and under /darkroom-simulator/
  plugins: [react()],
  resolve: { alias: { '@/lib/prefs': at('./src/prefs.ts'), 'next/font/google': at('./src/fonts.ts') } },
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
});
