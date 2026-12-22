import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  test: {
    // Playwright owns *.spec.ts under tests/e2e.
    include: ['tests/**/*.test.{ts,tsx}'],
    coverage: {
      include: ['lib/**', 'components/**', 'content/**'],
      reporter: ['text-summary', 'text'],
    },
  },
});
