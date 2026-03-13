import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  build: {
    format: 'directory',
  },
  // pSEO 批量生成支持
  // 可通过动态路由生成 25,000+ 页面
  // 例如: src/pages/[city]/[service].astro
});
