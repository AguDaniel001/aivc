import fs from 'node:fs/promises'
import path from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const root = process.cwd()
const server = await createServer({
  root,
  configFile: path.join(root, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const appHtml = renderToStaticMarkup(createElement(App))
  const indexPath = path.join(root, 'dist', 'index.html')
  const template = await fs.readFile(indexPath, 'utf8')
  const rootTag = '<div id="root"></div>'

  if (!template.includes(rootTag)) {
    throw new Error('Could not find an empty #root element in dist/index.html')
  }

  await fs.writeFile(
    indexPath,
    template.replace(rootTag, `<div id="root">${appHtml}</div>`),
  )
  console.log('Prerendered app markup into dist/index.html')
} finally {
  await server.close()
}
