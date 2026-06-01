import { defineConfig, transformWithEsbuild } from 'vite'
import react from '@vitejs/plugin-react'

function splashCursorJsxPlugin() {
  return {
    name: 'splash-cursor-jsx',
    async transform(code, id) {
      const normalized = id.replace(/\\/g, '/')
      if (!normalized.endsWith('/Splash_Cursor')) return null

      return transformWithEsbuild(code, id, {
        loader: 'jsx',
        jsx: 'automatic',
      })
    },
  }
}

// GitHub Pages：仓库 Cindygy.github.io → https://cindygy.github.io/
// 项目页仓库 Cindy.github.io 可设置 VITE_BASE_PATH=/Cindy.github.io/
const basePath = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  base: basePath,
  plugins: [splashCursorJsxPlugin(), react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: true,
  },
})
