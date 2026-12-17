import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { img } from '../data/content'

// Shown once, on the first load only. Ends when the logo and hero are ready (0.8s to 2.5s).
export default function Loader() {
  const [show, setShow] = useState(true)
  useEffect(() => {
    let live = true
    const load = (src) => new Promise((done) => { const i = new Image(); i.onload = i.onerror = done; i.src = src })
    const wait = (ms) => new Promise((done) => setTimeout(done, ms))
    Promise.race([Promise.all([load(img.logo), load(img.hero), wait(800)]), wait(2500)]).then(() => live && setShow(false))
    return () => { live = false }
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div id="loader" exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-white" role="status" aria-label="Loading">
          <motion.img initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} src={img.logo} alt="" className="w-52" />
          <div className="mt-6 h-1 w-44 overflow-hidden rounded-full bg-mist"><motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 0.8, ease: 'easeInOut' }} className="h-full rounded-full bg-maroon" /></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
