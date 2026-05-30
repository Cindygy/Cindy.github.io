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

export default defineConfig({
  // 用户站点 https://cindygy.github.io/（仓库名 Cindy.github.io）
  base: '/',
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
