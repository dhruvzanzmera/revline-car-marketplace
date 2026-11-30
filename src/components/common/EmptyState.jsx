import { motion } from 'framer-motion'

export default function EmptyState({ icon: Icon, title, message, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card flex flex-col items-center px-6 py-16 text-center"
    >
      <div className="relative mb-6">
        <div className="absolute inset-0 rounded-full bg-electric-200 blur-2xl" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-electric-50 to-white ring-1 ring-electric-100">
          {Icon && <Icon className="h-9 w-9 text-electric-500" strokeWidth={1.6} />}
        </div>
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      {message && <p className="mt-2 max-w-md text-slate-500">{message}</p>}
      {children && <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>}
    </motion.div>
  )
}
