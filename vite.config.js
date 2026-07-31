import { defineConfig } from 'vite';
import { createVuePlugin } from 'vite-plugin-vue2';
import path from 'path';

export default defineConfig({
  plugins: [createVuePlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      vue: 'vue/dist/vue.esm.js'
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    // 允许 Cloudflare / localtunnel 等外网预览域名访问
    allowedHosts: true,
    strictPort: true
  }
});
