/**
 * Image helpers. Paths in cars.json are served from /public and may contain
 * spaces, so they are URI-encoded. A generated SVG is used whenever an image
 * is missing or fails to load, so cards never show a broken image.
 */

export function resolveImage(src) {
  if (!src || typeof src !== 'string') return null
  if (/^(https?:|data:|blob:)/.test(src)) return src
  return encodeURI(src)
}

const PALETTES = [
  ['#0a1a3f', '#2f6bff'],
  ['#12275a', '#5b8cff'],
  ['#050c1f', '#1d55ee'],
  ['#1c3570', '#8eb0ff'],
]

export function fallbackImage(label = 'Revline') {
  const [from, to] = PALETTES[hash(label) % PALETTES.length]
  const safe = String(label).replace(/[<>&"']/g, '').slice(0, 32)
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="r" cx="0.5" cy="0.85" r="0.6">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.18"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <rect width="800" height="500" fill="url(#r)"/>
  <g fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(220 170)">
    <path d="M30 120 h-14 a12 12 0 0 1 -12 -12 v-30 a20 20 0 0 1 14 -19 l48 -15 l52 -40 a30 30 0 0 1 18 -6 h120 a30 30 0 0 1 22 10 l40 46 l50 10 a24 24 0 0 1 20 24 v20 a12 12 0 0 1 -12 12 h-14"/>
    <path d="M110 120 h140"/>
    <circle cx="70" cy="120" r="28"/><circle cx="290" cy="120" r="28"/>
    <path d="M118 44 l36 -28 h66 l30 34 z" stroke-opacity="0.5"/>
  </g>
  <text x="400" y="400" text-anchor="middle" font-family="Sora, Manrope, sans-serif" font-size="30" font-weight="600" fill="#ffffff" fill-opacity="0.9">${safe}</text>
  <text x="400" y="438" text-anchor="middle" font-family="Manrope, sans-serif" font-size="18" fill="#ffffff" fill-opacity="0.6">Photo coming soon</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}
