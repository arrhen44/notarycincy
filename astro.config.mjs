// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  build: {
    assets: 'assets',
    inlineStylesheets: 'always',
  },
});
