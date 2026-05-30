import { copyFileSync, existsSync } from 'fs'
import { join } from 'path'

const indexPath = join('docs', 'index.html')
const notFoundPath = join('docs', '404.html')

if (!existsSync(indexPath)) {
  console.error('docs/index.html not found. Run npm run build first.')
  process.exit(1)
}

copyFileSync(indexPath, notFoundPath)
console.log('Created docs/404.html for GitHub Pages SPA routing.')
