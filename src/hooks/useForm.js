import { useState } from 'react'
import { validate } from '../utils/validation'

/**
 * Minimal form state: values, errors shown after first submit or on blur,
 * live re-validation once a field has been touched.
 */
export default function useForm(initialValues, rules) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const setField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    if (touched[name] && rules[name]) {
      setErrors((e) => ({ ...e, [name]: rules[name](value, { ...values, [name]: value }) || undefined }))
    }
  }

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (e) => setField(name, e.target.value),
    onBlur: () => {
      setTouched((t) => ({ ...t, [name]: true }))
      if (rules[name]) setErrors((e) => ({ ...e, [name]: validate(values, { [name]: rules[name] })[name] }))
    },
  })

  /** Returns true when valid; otherwise marks every field touched and focuses the first error. */
  const check = () => {
    const errs = validate(values, rules)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(rules).map((k) => [k, true])))
    const first = Object.keys(rules).find((k) => errs[k])
    if (first) document.querySelector(`[name="${first}"]`)?.focus()
    return !first
  }

  const reset = () => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }

  return { values, errors, bind, setField, check, reset, submitting, setSubmitting }
}
