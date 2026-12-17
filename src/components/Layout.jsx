import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUp, MessageCircle, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { img } from '../data/content'
import { school, wa } from '../data/school'

const nav = [['/', 'Home'], ['/about', 'About'], ['/academics', 'Academics'], ['/admissions', 'Admissions'], ['/student-life', 'Campus Life'], ['/notices', 'Notices'], ['/contact', 'Contact']]
const more = [['/faculty', 'Faculty & Staff'], ['/facilities', 'Facilities'], ['/gallery', 'Gallery'], ['/news', 'News & Events'], ['/calendar', 'Academic Calendar'], ['/portal', 'Student Portal (Demo)']]

const Brand = () => (
  <Link to="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
    <img src={img.logo} alt={`${school.name} logo`} className="h-14 w-auto xl:h-16" />
    <span className="font-serif leading-tight"><span className="block text-sm sm:text-lg">{school.name}</span><span className="block font-sans text-xs opacity-70">{school.tagline}</span></span>
  </Link>
)

export default function Layout({ children }) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [y, setY] = useState(0)
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  useEffect(() => {
    const s = () => setY(window.scrollY), k = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('scroll', s, { passive: true }); addEventListener('keydown', k)
    return () => { removeEventListener('scroll', s); removeEventListener('keydown', k) }
  }, [])
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e) => {
      const c = e.target.closest?.('.card'); if (!c) return
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', `${e.clientX - r.left}px`); c.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])
  return (<>
    <button onClick={() => document.getElementById('main').focus()} className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-white focus:p-3">Skip to content</button>
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6">
      <div className={`mx-auto max-w-7xl rounded-full border border-mist bg-white transition-shadow duration-300 ${y > 10 ? 'shadow-lg' : 'shadow-soft'}`}>
        <div className="flex h-[68px] items-center justify-between gap-3 pl-4 pr-2 xl:h-[76px] xl:pl-6 xl:pr-3">
          <Brand />
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
            {nav.map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'hover:bg-mist/60 hover:text-maroon'}`}>
              {({ isActive }) => <>{isActive && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-maroon" transition={{ type: 'tween', duration: 0.3 }} />}<span className="relative">{l}</span></>}
            </NavLink>)}
            <Link to="/portal" className="btn-o ml-2 !border-maroon !px-4 !py-2 !text-maroon">Student Portal</Link>
          </nav>
          <button className="rounded-full bg-maroon p-3 text-white xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} className="mx-auto mt-2 max-h-[calc(100svh-100px)] max-w-7xl overflow-y-auto rounded-3xl border border-mist bg-white p-3 shadow-lift xl:hidden" aria-label="Mobile">
            <div className="grid grid-cols-2 gap-2">
              {[...nav, ...more].map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-2xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-maroon text-white' : 'bg-warm'}`}>{l}</NavLink>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
    <main id="main" tabIndex={-1} className="outline-none"><motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>{children}</motion.div></main>
    <footer className="mt-16 rounded-t-[2.5rem] border-t-4 border-maroon bg-ink pb-24 pt-14 text-white/75 md:pb-10">
      <div className="wrap !max-w-7xl grid gap-10 lg:grid-cols-[1fr_1.4fr_320px]">
        <div>
          <Link to="/" className="inline-block rounded-3xl bg-white p-4"><img src={img.logo} alt={`${school.name} logo`} className="h-32 w-auto" /></Link>
          <h3 className="mt-5 text-2xl text-white">{school.name}</h3><p className="text-sm italic">{school.tagline}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed">A school in Janakpurdham, established {school.est}, offering Play Group to Class 10. Classes 11 and 12 are coming soon.</p>
        </div>
        <div className="grid gap-8 text-sm sm:grid-cols-2">
          {[['Quick links', nav], ['Important pages', more]].map(([h, list]) => <div key={h}><h3 className="mb-4 text-lg text-white">{h}</h3><ul className="space-y-2">{list.map(([to, l]) => <li key={to}><Link to={to} className="transition hover:pl-1 hover:text-white">{l}</Link></li>)}</ul></div>)}
          <div><h3 className="mb-3 text-lg text-white">Contact</h3>
            <p className="flex gap-2"><MapPin size={16} className="mt-1 shrink-0" />{school.address}</p>
            {school.phones.map((p, i) => <a key={p} href={`tel:+977${p}`} className="mt-2 flex gap-2 hover:text-white"><Phone size={16} />{p}{i === 0 && ' (WhatsApp)'}</a>)}
            <a href={`mailto:${school.email}`} className="mt-2 flex gap-2 break-all hover:text-white"><Mail size={16} className="shrink-0" />{school.email}</a></div>
          <div><h3 className="mb-3 text-lg text-white">Follow JPS</h3><div className="flex gap-3">
            {[[Youtube, school.youtube, 'YouTube'], [Facebook, school.facebook, 'Facebook'], [MessageCircle, wa(), 'WhatsApp']].map(([I, href, l]) => <a key={l} href={href} target="_blank" rel="noreferrer" aria-label={l} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-1 hover:bg-maroon"><I size={20} /></a>)}
          </div></div>
        </div>
        <div className="mx-auto w-full max-w-xs">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/15 bg-charcoal">
            <p className="absolute inset-0 grid place-content-center p-6 text-center text-sm">Open the school location in Google Maps</p>
            <iframe title="School location map" loading="lazy" tabIndex={-1} referrerPolicy="strict-origin-when-cross-origin" className="relative h-full w-full" src={school.mapEmbed} />
            <a href={school.mapLink} target="_blank" rel="noreferrer" className="absolute inset-0" aria-label="Open school location in Google Maps" />
          </div>
          <a href={school.mapLink} target="_blank" rel="noreferrer" className="btn-w mt-3 w-full"><MapPin size={16} /> Open in Google Maps</a>
        </div>
      </div>
      <div className="wrap !max-w-7xl mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {school.name}. Demonstration website.</p><p>Developed by Janakpur Web Studio.</p>
      </div>
    </footer>
    <a href={wa()} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp" className="fixed bottom-4 right-4 z-30 rounded-full bg-[#1f8f4e] p-4 text-white shadow-lg transition hover:-translate-y-1"><MessageCircle /></a>
    <AnimatePresence>{y > 500 && <motion.button initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} whileHover={{ scale: 1.08 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-20 right-4 z-30 rounded-full bg-maroon p-4 text-white shadow-lift"><ArrowUp /></motion.button>}</AnimatePresence>
  </>)
}
