import { useState } from 'react'
import { fallbackImage, resolveImage } from '../../utils/carImage'

/** Car photo with lazy loading, skeleton shimmer and a branded fallback. */
export default function CarImage({ src, alt, label, className = '', imgClassName = '', eager = false }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const resolved = resolveImage(src)
  const finalSrc = failed || !resolved ? fallbackImage(label || alt) : resolved

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-100 to-slate-200" />}
      <img
        src={finalSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true)
          setLoaded(true)
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
      />
    </div>
  )
}
