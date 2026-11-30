import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle } from 'lucide-react'
import { cloneElement, useId } from 'react'

/** Label + control + animated error message. The child control receives id/aria props. */
export default function FormField({ label, error, hint, required, children, className = '' }) {
  const id = useId()
  const errorId = `${id}-error`
  const control = cloneElement(children, {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    className: `${children.props.className ?? 'input'} ${error ? 'input-error' : ''}`,
  })
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-0.5 text-electric-500">*</span>}
      </label>
      {control}
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            key="err"
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-600"
          >
            <AlertCircle className="h-3.5 w-3.5" /> {error}
          </motion.p>
        ) : (
          hint && <p className="mt-1.5 text-xs text-slate-400">{hint}</p>
        )}
      </AnimatePresence>
    </div>
  )
}
