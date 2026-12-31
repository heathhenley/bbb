import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://heathhenley.github.io',
  base: process.env.NODE_ENV === 'production' ? '/bbb' : '/',
  devToolbar: { enabled: false },
});
