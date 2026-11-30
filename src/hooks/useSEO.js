import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { absoluteUrl, SITE } from '../config/site'

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Per-page SEO: title, description, canonical, Open Graph, Twitter card,
 * robots and optional JSON-LD structured data. index.html holds the defaults
 * that crawlers which don't run JavaScript (most social previews) will see.
 *
 *   useSEO({ title: 'About Us', description: '…', jsonLd: {...} })
 */
export default function useSEO({ title, description = SITE.description, image = SITE.ogImage, type = 'website', noindex = false, jsonLd } = {}) {
  const { pathname } = useLocation()
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE.name}` : SITE.title
    const url = absoluteUrl(pathname)
    const imageUrl = absoluteUrl(image)

    document.title = fullTitle
    setMeta('name', 'description', description)
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')
    setLink('canonical', url)

    setMeta('property', 'og:type', type)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', imageUrl)
    setMeta('property', 'og:image:alt', title || SITE.name)

    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', imageUrl)

    let script = null
    if (jsonLdString) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.page = 'true'
      script.textContent = jsonLdString
      document.head.appendChild(script)
    }
    return () => script?.remove()
  }, [title, description, image, type, noindex, jsonLdString, pathname])
}
