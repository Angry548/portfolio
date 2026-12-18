import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/portfolio/',
  publicDir: false,
  test: { environment: 'jsdom' },
});
