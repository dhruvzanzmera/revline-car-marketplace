export default function Spinner({ className = '' }) {
  return <span className={`h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white ${className}`} aria-hidden="true" />
}
