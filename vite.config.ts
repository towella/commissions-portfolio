import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  base: '/commissions-portfolio/',
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})

// https://cli.vuejs.org/guide/html-and-static-assets.html#the-public-folder
// https://cli.vuejs.org/guide/deployment.html#previewing-locally
export let publicPath = process.env.NODE_ENV === 'production' ? '/commissions-portfolio/' : '/';

module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/commissions-portfolio/'
    : '/'
}