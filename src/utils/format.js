const inr = new Intl.NumberFormat('en-IN')

/** ₹11.5 Lakh / ₹1.2 Crore / ₹85,000 */
export function formatPrice(value) {
  if (value == null || Number.isNaN(Number(value))) return '—'
  const n = Number(value)
  if (n >= 1e7) return `₹${trim(n / 1e7)} Crore`
  if (n >= 1e5) return `₹${trim(n / 1e5)} Lakh`
  return `₹${inr.format(n)}`
}

/** ₹11,50,000 */
export function formatFullPrice(value) {
  return `₹${inr.format(Number(value) || 0)}`
}

export function formatKm(value) {
  return `${inr.format(Number(value) || 0)} km`
}

/** 32,000 → "32k km" */
export function formatKmShort(value) {
  const n = Number(value) || 0
  return n >= 1000 ? `${trim(n / 1000)}k km` : `${n} km`
}

function trim(n) {
  return Number(n.toFixed(2)).toString()
}

/**
 * Indicative monthly EMI. Assumes 20% down payment, 9.5% p.a., 60 months.
 */
export function estimateEmi(price, { downPct = 0.2, rate = 9.5, months = 60 } = {}) {
  const principal = price * (1 - downPct)
  const r = rate / 12 / 100
  const emi = (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1)
  return Math.round(emi / 100) * 100
}

export function cityOf(location = '') {
  return location.split(',')[0].trim()
}
