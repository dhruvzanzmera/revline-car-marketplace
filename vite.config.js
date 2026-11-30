import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { defineConfig, loadEnv } from 'vite'

const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/cars', priority: '0.9', changefreq: 'daily' },
  { path: '/sell-car', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.6', changefreq: 'monthly' },
]

/** Generates sitemap.xml (static pages + every car from cars.json) and robots.txt. */
function seoFiles(siteUrl) {
  const site = siteUrl.replace(/\/+$/, '')
  const build = () => {
    const cars = JSON.parse(readFileSync(new URL('./src/data/cars.json', import.meta.url), 'utf8'))
    const today = new Date().toISOString().slice(0, 10)
    const urls = [
      ...STATIC_ROUTES,
      ...cars.map((c) => ({ path: `/cars/${c.id}`, priority: '0.7', changefreq: 'weekly' })),
    ]
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${site}${u.path}</loc><lastmod>${today}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`
    const robots = `User-agent: *
Allow: /
Disallow: /wishlist

Sitemap: ${site}/sitemap.xml
`
    return { 'sitemap.xml': sitemap, 'robots.txt': robots }
  }

  return {
    name: 'seo-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = build()[req.url?.slice(1)]
        if (!file) return next()
        res.setHeader('Content-Type', req.url.endsWith('.xml') ? 'application/xml' : 'text/plain')
        res.end(file)
      })
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(build())) this.emitFile({ type: 'asset', fileName, source })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL || 'https://example.com')],
  }
})
