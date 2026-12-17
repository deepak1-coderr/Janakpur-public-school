import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { img, fmt } from '../data/content'
import { school } from '../data/school'
import { Download, ImageOff } from 'lucide-react'

export function useSeo(title, desc) {
  useEffect(() => {
    document.title = title ? `${title} | ${school.name}` : `${school.name} (${school.short}) | ${school.tagline}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc || `${school.name}, Janakpurdham. ${school.tagline}.`)
  }, [title, desc])
}
export const Reveal = ({ children, className = '', delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay }}>{children}</motion.div>
)
export const Head = ({ kicker, title, children, center }) => (
  <Reveal className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
    {kicker && <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-maroon">{kicker}</p>}
    <h2 className={`rule text-3xl md:text-4xl ${center ? 'after:mx-auto' : ''}`}>{title}</h2>
    {children && <p className="mt-4 leading-relaxed text-charcoal">{children}</p>}
  </Reveal>
)
export function Page({ title, intro, image = img.campus, children }) {
  useSeo(title, intro)
  return (<>
    <header className="relative mx-3 mt-[92px] overflow-hidden rounded-[2rem] bg-charcoal text-white md:mx-6 md:mt-[108px]">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="wrap relative py-14 md:py-24">
        <h1 className="text-4xl md:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-xl text-white/90">{intro}</p>}
      </div>
    </header>
    {children}
  </>)
}
export const Pic = ({ src, alt, className = '' }) => (
  <div className={`overflow-hidden ${className}`}><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" /></div>
)
export function Photo({ f, className = '' }) {
  const [bad, setBad] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {bad ? <div className="grid h-full w-full place-content-center justify-items-center gap-2 text-sm text-charcoal"><ImageOff /> Sample photo needs internet</div>
        : <img src={f.image} alt={f.sample ? `Sample photo: ${f.title}` : f.title} loading="lazy" onError={() => setBad(true)} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />}
      {f.sample && <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs text-white">Sample photo · Unsplash / {f.sample}</span>}
    </div>
  )
}
export const Chips = ({ items, value, onChange }) => (
  <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter">
    {items.map((c) => <button key={c} onClick={() => onChange(c)} aria-pressed={value === c} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${value === c ? 'border-maroon bg-maroon text-white' : 'border-mist bg-white hover:border-maroon'}`}>{c}</button>)}
  </div>
)
export const NoticeRow = ({ n }) => (
  <article className={`flex flex-col gap-4 rounded-3xl border bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between ${n.important ? 'border-l-4 border-maroon' : 'border-mist'}`}>
    <div>
      <p className="mb-1 flex flex-wrap items-center gap-2 text-sm text-charcoal">{fmt(n.date)} <span className="tag">{n.cat}</span>{n.important && <span className="tag !bg-maroon !text-white">Important</span>}<span className="tag">DEMO</span></p>
      <h3 className="text-xl">{n.title}</h3><p className="text-sm text-charcoal">{n.text}</p>
    </div>
    <a className="btn-o shrink-0" href={n.file} download={`JPS-DEMO-notice-${n.id}.pdf`}><Download size={16} /> Download PDF</a>
  </article>
)
export const NewsCard = ({ a }) => (
  <Link to={`/news/${a.slug}`} className="card group !p-0">
    <Pic src={a.image} alt="" className="h-48" />
    <div className="p-5"><p className="mb-2 text-sm text-charcoal">{fmt(a.date)} <span className="tag ml-1">{a.type} · Sample</span></p><h3 className="text-xl group-hover:text-maroon">{a.title}</h3></div>
  </Link>
)
export function Principal() {
  return (
    <section className="sec relative bg-gradient-to-b from-white to-warm">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[320px_1fr]">
        <Reveal className="relative mx-auto w-64 lg:w-full">
          <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-3xl bg-maroon" aria-hidden="true" />
          <img src={img.principal} alt={`${school.principalName}, Principal`} loading="lazy" className="relative aspect-square w-full rounded-3xl border-4 border-white object-cover shadow-soft" />
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2rem] border border-mist bg-white p-7 shadow-soft md:p-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-maroon">Principal's Message</p>
          <h2 className="text-3xl md:text-4xl">A word from the Principal</h2>
          <span className="tag mt-4">Proposed draft · awaiting the Principal's approval</span>
          <div className="mt-6 space-y-4 border-l-2 border-maroon pl-5 leading-relaxed text-charcoal md:pl-7">{school.principalMessage.map((t) => <p key={t}>{t}</p>)}</div>
          <p className="mt-8 font-serif text-2xl text-maroon">{school.principalName}</p>
          <p className="text-sm text-charcoal">Principal, {school.name}</p>
        </Reveal>
      </div>
    </section>
  )
}
