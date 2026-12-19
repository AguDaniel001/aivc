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
  let template = await fs.readFile(indexPath, 'utf8')
  const rootTag = '<div id="root"></div>'

  if (!template.includes(rootTag)) {
    throw new Error('Could not find an empty #root element in dist/index.html')
  }

  template = template.replace(rootTag, `<div id="root">${appHtml}</div>`)

  // Inline the single stylesheet to remove the render-blocking CSS request.
  const cssLinkMatch = template.match(
    /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
  )
  if (cssLinkMatch) {
    const cssHref = cssLinkMatch[1]
    const cssPath = path.join(root, 'dist', cssHref.replace(/^\//, ''))
    const css = (await fs.readFile(cssPath, 'utf8')).replace(
      /<\/style/gi,
      '<\\/style',
    )
    template = template.replace(cssLinkMatch[0], `<style>${css}</style>`)
  }

  await fs.writeFile(indexPath, template)
  console.log('Prerendered app markup and inlined CSS into dist/index.html')
} finally {
  await server.close()
}
