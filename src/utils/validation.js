export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// Indian mobile: optional +91 / 0 prefix, then 10 digits starting 6-9.
export const PHONE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/

export const isEmail = (v) => EMAIL_RE.test(String(v).trim())
export const isPhone = (v) => PHONE_RE.test(String(v).replace(/[\s-]/g, ''))

/**
 * Run a rules map against values. Each rule returns an error string or nothing.
 *   validate(values, { name: (v) => !v.trim() && 'Name is required' })
 */
export function validate(values, rules) {
  const errors = {}
  for (const [field, rule] of Object.entries(rules)) {
    const message = rule(values[field] ?? '', values)
    if (message) errors[field] = message
  }
  return errors
}

export const required = (label) => (v) => (!String(v).trim() ? `${label} is required` : undefined)
