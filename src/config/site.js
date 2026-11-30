// Site-wide SEO settings. Set VITE_SITE_URL in .env to your production domain.
export const SITE = {
  name: 'Revline',
  url: (import.meta.env.VITE_SITE_URL || 'https://example.com').replace(/\/+$/, ''),
  title: 'Revline — Buy & Sell Certified Pre-Owned Cars in Gujarat',
  description:
    'Find your perfect pre-owned car on Revline. Every used car is 200-point inspected, fairly priced and sold with verified paperwork. Buy or sell cars in Ahmedabad, Surat, Vadodara and across Gujarat.',
  ogImage: '/og-image.png',
  locale: 'en_IN',
}

export const absoluteUrl = (path = '/') => (/^https?:/.test(path) ? path : `${SITE.url}${path.startsWith('/') ? '' : '/'}${encodeURI(path)}`)
