import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import CarImage from '../common/CarImage'
import Modal from '../common/Modal'

/**
 * Main image + thumbnails + fullscreen lightbox. Accepts any number of images;
 * listings currently ship with one photo, so arrows/thumbnails appear only when needed.
 */
export default function ImageGallery({ images, alt, badges }) {
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const multiple = images.length > 1

  const go = useCallback((dir) => setIndex((i) => (i + dir + images.length) % images.length), [images.length])

  useEffect(() => {
    if (!lightbox || !multiple) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, multiple, go])

  return (
    <div>
      <div className="group relative overflow-hidden rounded-3xl bg-slate-100 shadow-card">
        <button onClick={() => setLightbox(true)} className="block w-full cursor-zoom-in" aria-label="Open fullscreen gallery">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              <CarImage
                src={images[index]}
                alt={`${alt} — photo ${index + 1}`}
                label={alt}
                eager
                className="aspect-[16/10]"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </AnimatePresence>
        </button>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
        {badges && <div className="absolute top-4 left-4 flex flex-wrap gap-2">{badges}</div>}
        <span className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 rounded-xl bg-navy-950/60 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
          <Expand className="h-3.5 w-3.5" /> {multiple ? `${index + 1} / ${images.length}` : 'View fullscreen'}
        </span>
        {multiple && (
          <>
            <ArrowButton side="left" onClick={() => go(-1)} />
            <ArrowButton side="right" onClick={() => go(1)} />
          </>
        )}
      </div>

      {multiple && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              className={`w-28 shrink-0 overflow-hidden rounded-xl ring-2 transition ${i === index ? 'ring-electric-500' : 'opacity-70 ring-transparent hover:opacity-100'}`}
            >
              <CarImage src={img} alt="" label={alt} className="aspect-[16/10]" />
            </button>
          ))}
        </div>
      )}

      <Modal open={lightbox} onClose={() => setLightbox(false)} title={alt} size="max-w-6xl" bare>
        <div className="relative">
          <CarImage src={images[index]} alt={alt} label={alt} eager className="aspect-[16/10] rounded-2xl" imgClassName="!object-contain bg-navy-950" />
          {multiple && (
            <>
              <ArrowButton side="left" onClick={() => go(-1)} always />
              <ArrowButton side="right" onClick={() => go(1)} always />
            </>
          )}
          <p className="mt-3 text-center text-sm text-slate-300">{alt}{multiple && ` · ${index + 1} of ${images.length}`}</p>
        </div>
      </Modal>
    </div>
  )
}

function ArrowButton({ side, onClick, always }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      onClick={onClick}
      aria-label={side === 'left' ? 'Previous photo' : 'Next photo'}
      className={`absolute top-1/2 ${side === 'left' ? 'left-4' : 'right-4'} flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-900 shadow-lg transition hover:scale-110 ${always ? '' : 'opacity-0 group-hover:opacity-100'}`}
    >
      <Icon className="h-5 w-5" />
    </button>
  )
}
