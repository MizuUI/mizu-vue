import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],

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
})
