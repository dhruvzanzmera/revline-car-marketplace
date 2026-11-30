import { AnimatePresence, motion } from 'framer-motion'
import { ImagePlus, Star, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

const MAX_FILES = 8
const MAX_SIZE_MB = 5

/**
 * Drag-and-drop multi image picker with previews. `images` is an array of
 * { id, file, url } owned by the parent; object URLs are revoked on removal/unmount.
 */
export default function ImageUploader({ images, onChange, error, name = 'images' }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const latest = useRef(images)

  useEffect(() => {
    latest.current = images
  }, [images])
  // Revoke whatever previews remain when the uploader unmounts.
  useEffect(() => () => latest.current.forEach((img) => URL.revokeObjectURL(img.url)), [])

  const addFiles = (fileList) => {
    const files = Array.from(fileList)
    const valid = []
    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} isn’t an image`)
        continue
      }
      if (file.size > MAX_SIZE_MB * 1024 * 1024) {
        toast.error(`${file.name} is larger than ${MAX_SIZE_MB} MB`)
        continue
      }
      valid.push(file)
    }
    const room = MAX_FILES - images.length
    if (valid.length > room) toast.warn(`You can upload up to ${MAX_FILES} photos`)
    const added = valid.slice(0, Math.max(room, 0)).map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 7)}`,
      file,
      url: URL.createObjectURL(file),
    }))
    if (added.length) onChange([...images, ...added])
  }

  const remove = (id) => {
    const img = images.find((i) => i.id === id)
    if (img) URL.revokeObjectURL(img.url)
    onChange(images.filter((i) => i.id !== id))
  }

  const makeCover = (id) => {
    const img = images.find((i) => i.id === id)
    onChange([img, ...images.filter((i) => i.id !== id)])
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          addFiles(e.dataTransfer.files)
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
          dragging ? 'border-electric-500 bg-electric-50' : error ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 bg-slate-50/60 hover:border-electric-300'
        }`}
      >
        <motion.span
          animate={dragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-electric-500 shadow-card"
        >
          <ImagePlus className="h-6 w-6" />
        </motion.span>
        <p className="mt-4 font-semibold text-navy-900">Drag & drop photos here</p>
        <p className="mt-1 text-sm text-slate-500">
          or{' '}
          <button type="button" name={name} onClick={() => inputRef.current?.click()} className="font-semibold text-electric-600 underline-offset-4 hover:underline">
            browse your device
          </button>
        </p>
        <p className="mt-2 text-xs text-slate-400">JPG, PNG, WEBP or AVIF · up to {MAX_SIZE_MB} MB each · max {MAX_FILES} photos</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {images.length > 0 && (
        <motion.ul layout className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
          <AnimatePresence>
            {images.map((img, i) => (
              <motion.li
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="group relative aspect-square overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-200"
              >
                <img src={img.url} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
                {i === 0 ? (
                  <span className="absolute bottom-1.5 left-1.5 rounded-md bg-electric-500 px-1.5 py-0.5 text-[10px] font-bold text-white">Cover</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => makeCover(img.id)}
                    className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-navy-900 opacity-0 transition group-hover:opacity-100 focus:opacity-100"
                  >
                    <Star className="h-3 w-3" /> Set cover
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(img.id)}
                  aria-label={`Remove photo ${i + 1}`}
                  className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur transition hover:bg-rose-500"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  )
}
