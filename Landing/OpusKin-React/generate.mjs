import {build} from 'vite'
import {mkdtemp, readFile, writeFile, rm} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'

const settings = JSON.parse(await readFile('dist/site.json', 'utf8'))
const tmp = await mkdtemp(resolve('.opuskin-render-'))
try {
  await build({
    publicDir: false,
    build: {
      ssr: 'src/render.tsx',
      outDir: tmp,
      rollupOptions: {output: {entryFileNames: 'render.mjs'}}
    }
  })
  const {render} = await import(pathToFileURL(resolve(tmp,'render.mjs')).href)
  const html = await readFile('dist/index.html','utf8')
  const options = JSON.stringify(settings).replaceAll('<','\\u003c')
  let head = '<script id="local-options" type="application/json">' + options + '</script>'
  if (settings.url) {
    const url = new URL(settings.url)
    if (!['https:', 'http:'].includes(url.protocol)) throw new Error('В site.json нужен адрес сайта с https:// или http://')
    url.hash = ''
    url.search = ''
    if (!url.pathname.endsWith('/')) url.pathname += '/'
    const href = url.href.replaceAll('&','&amp;')
    head += '\n<link rel="canonical" href="' + href + '">\n<meta property="og:url" content="' + href + '">'
    await writeFile('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + href + '</loc></url></urlset>\n')
    await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap.xml',url).href + '\n')
  }
  const page = html
    .replace('</head>', () => head + '\n</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + render(settings) + '</div>')
  await writeFile('dist/index.html', page)
} finally {
  await rm(tmp, {recursive:true, force:true})
}
