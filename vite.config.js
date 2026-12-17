import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const resolve = {
  alias: {
    '@': fileURLToPath(new URL('./src', import.meta.url)),
  },
}

export default defineConfig(({ mode }) => {
  // Documentation site (GitHub Pages): npm run docs:build
  if (mode === 'docs') {
    return {
      plugins: [vue()],
      base: '/mizu-vue/',
      resolve,

      build: {
        outDir: 'docs-dist',
      },
    }
  }

  // Library build (npm run build) and local dev server (npm run dev)
  return {
    plugins: [vue()],
    resolve,

    build: {
      lib: {
        entry: fileURLToPath(new URL('./src/index.js', import.meta.url)),
        name: 'MizuUI',
        fileName: 'mizu-vue',
        formats: ['es'],
        cssFileName: 'mizu-vue',
      },

      rolldownOptions: {
        external: ['vue'],
      },
    },
  }
})