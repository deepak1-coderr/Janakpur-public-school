import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { gallery } from '../data/content'
import { Chips } from './ui'

export default function Gallery({ limit }) {
  const [cat, setCat] = useState('All'), [i, setI] = useState(null), close = useRef(null), last = useRef(null)
  const list = gallery.filter((g) => cat === 'All' || g.cat === cat).slice(0, limit)
  const move = (d) => setI((v) => (v + d + list.length) % list.length)
  const open = i !== null
  useEffect(() => {
    if (!open) return
    close.current?.focus(); document.body.style.overflow = 'hidden'
    const k = (e) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) }
    addEventListener('keydown', k)
    return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; last.current?.focus() }
  }, [open, list.length])
  return (<>
    <Chips items={['All', ...new Set(gallery.map((g) => g.cat))]} value={cat} onChange={setCat} />
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {list.map((g, n) => (
        <motion.button layout key={g.src.slice(-60) + g.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={(e) => { last.current = e.currentTarget; setI(n) }} className="group aspect-[4/3] overflow-hidden rounded-2xl shadow-soft" aria-label={`Open photo: ${g.alt}`}>
          <img src={g.src} alt={g.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        </motion.button>
      ))}
    </div>
    <AnimatePresence>
      {open && list[i] && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setI(null)}>
          <button ref={close} className="absolute right-4 top-4 p-3 text-white" onClick={() => setI(null)} aria-label="Close"><X /></button>
          <img src={list[i].src} alt={list[i].alt} className="max-h-[75vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <div className="mt-4 flex items-center gap-4 text-white" onClick={(e) => e.stopPropagation()}>
            <button className="border border-white/40 p-3" onClick={() => move(-1)} aria-label="Previous"><ChevronLeft /></button>
            <p className="text-center text-sm">{list[i].alt}<br />{i + 1} / {list.length}</p>
            <button className="border border-white/40 p-3" onClick={() => move(1)} aria-label="Next"><ChevronRight /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </>)
}
