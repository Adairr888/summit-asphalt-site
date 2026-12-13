import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://summit-asphalt.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
