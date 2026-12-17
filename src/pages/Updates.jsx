import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import { img, notices, news, events, fmt } from '../data/content'
import { school } from '../data/school'
import { Page, Chips, NoticeRow, NewsCard } from '../components/ui'
import NotFound from './NotFound'

export function News() {
  const [c, setC] = useState('All')
  const list = news.filter((a) => c === 'All' || a.type === c), top = news.find((a) => a.featured)
  return (<Page title="News & Events" intro="Sample stories showing how school news will appear." image={img.assembly}>
    <section className="sec"><div className="wrap">
      <Link to={`/news/${top.slug}`} className="card mb-12 grid !p-0 md:grid-cols-2"><img src={top.image} alt="" className="h-full max-h-80 w-full object-cover" /><div className="self-center p-8"><span className="tag">Featured · Sample</span><h2 className="mt-3 text-3xl">{top.title}</h2><p className="mt-2 text-sm text-charcoal">{fmt(top.date)}</p></div></Link>
      <Chips items={['All', 'News', 'Event']} value={c} onChange={setC} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((a) => <NewsCard key={a.slug} a={a} />)}</div>
    </div></section>
  </Page>)
}
export function Article() {
  const a = news.find((n) => n.slug === useParams().slug)
  if (!a) return <NotFound />
  return (<Page title={a.title} intro={`${fmt(a.date)} · Sample ${a.type.toLowerCase()}`} image={a.image}>
    <article className="sec"><div className="wrap !max-w-3xl space-y-5 text-lg leading-relaxed"><img src={a.image} alt="" className="w-full rounded-3xl" />{a.body.map((p) => <p key={p}>{p}</p>)}<Link to="/news" className="btn-o">← All news and events</Link></div></article>
  </Page>)
}
export function Notices() {
  const [q, setQ] = useState(''), [c, setC] = useState('All')
  const list = notices.filter((n) => (c === 'All' || n.cat === c) && (n.title + n.text + n.cat).toLowerCase().includes(q.trim().toLowerCase()))
  return (<Page title="Notices" intro="Digital notice board. All notices here are DEMO samples.">
    <section className="sec"><div className="wrap">
      <label className="mb-5 block max-w-md text-sm font-semibold">Search notices<input type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. exam" /></label>
      <Chips items={['All', ...new Set(notices.map((n) => n.cat))]} value={c} onChange={setC} />
      <div className="space-y-3">{list.map((n) => <NoticeRow key={n.id} n={n} />)}{!list.length && <p className="panel p-6">No notices match your search.</p>}</div>
    </div></section>
  </Page>)
}
const colour = { Exam: 'bg-maroon text-white', Holiday: 'bg-[#1d6b45] text-white', Programme: 'bg-charcoal text-white', Academic: 'bg-mist text-ink' }
export function Calendar() {
  const now = new Date(), [m, setM] = useState(new Date(now.getFullYear(), now.getMonth(), 1))
  const y = m.getFullYear(), mo = m.getMonth(), key = `${y}-${String(mo + 1).padStart(2, '0')}`
  const month = events.filter((e) => e.date.startsWith(key))
  const cells = [...Array(m.getDay()).fill(null), ...Array.from({ length: new Date(y, mo + 1, 0).getDate() }, (_, i) => i + 1)]
  const go = (d) => setM(new Date(y, mo + d, 1))
  return (<Page title="Academic Calendar" intro="Sample dates only, until the official school calendar is supplied.">
    <section className="sec"><div className="wrap">
      <div className="mb-5 flex items-center justify-between gap-2"><button className="btn-o !px-3" onClick={() => go(-1)} aria-label="Previous month"><ChevronLeft /></button><h2 className="text-center text-2xl md:text-3xl" aria-live="polite">{m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</h2><button className="btn-o !px-3" onClick={() => go(1)} aria-label="Next month"><ChevronRight /></button></div>
      <div className="grid grid-cols-7 overflow-hidden rounded-3xl border-l border-t border-mist bg-white text-center shadow-soft text-sm">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d} className="border-b border-r border-mist bg-mist py-2 font-semibold">{d}</div>)}
        {cells.map((d, i) => { const list = d ? month.filter((e) => +e.date.slice(8) === d) : []; return (
          <div key={i} className="min-h-[56px] min-w-0 border-b border-r border-mist p-1 md:min-h-[96px]"><span className={i % 7 === 6 ? 'text-maroon' : ''}>{d}</span>
            {list.map((e) => <div key={e.title} title={e.title} className={`mt-1 px-1 py-0.5 text-xs ${colour[e.type]}`}><span className="hidden md:inline">{e.title}</span><span className="md:hidden">{e.type[0]}</span></div>)}</div>) })}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">{Object.entries(colour).map(([k, v]) => <span key={k} className={`px-2 py-1 text-xs ${v}`}>{k}</span>)}</div>
      <ul className="mt-8 space-y-2">{month.map((e) => <li key={e.title} className="flex flex-wrap gap-3 panel p-4"><b>{fmt(e.date)}</b><span>{e.title}</span><span className="tag">{e.type}</span></li>)}{!month.length && <li className="text-charcoal">No sample events this month.</li>}</ul>
    </div></section>
  </Page>)
}
const DEMO = { id: 'JPS-DEMO', pass: 'demo123' }
export function Portal() {
  const [f, setF] = useState({ id: '', pass: '' }), [err, setErr] = useState(''), [on, setOn] = useState(false)
  const login = (e) => {
    e.preventDefault()
    if (!f.id.trim() || !f.pass) return setErr('Enter both Student ID and password.')
    if (f.id.trim().toUpperCase() !== DEMO.id || f.pass !== DEMO.pass) return setErr('Incorrect demo credentials. Use the ones shown above.')
    setErr(''); setOn(true)
  }
  const Box = ({ title, children }) => <div className="panel p-5"><h2 className="mb-3 text-xl">{title}</h2>{children}</div>
  return (<Page title="Student Portal (DEMO)" intro="A demonstration screen. It is not a real student account system.">
    <section className="sec"><div className="wrap">
      {!on ? (
        <form onSubmit={login} noValidate className="mx-auto max-w-md space-y-4 panel p-7">
          <p className="border border-dashed border-maroon bg-warm p-3 text-sm">DEMO login — Student ID: <b>{DEMO.id}</b> · Password: <b>{DEMO.pass}</b><br />Do not enter any real password.</p>
          <label className="block text-sm font-semibold">Student ID<input className="field" autoComplete="off" value={f.id} onChange={(e) => setF({ ...f, id: e.target.value })} /></label>
          <label className="block text-sm font-semibold">Password<input type="password" className="field" autoComplete="off" value={f.pass} onChange={(e) => setF({ ...f, pass: e.target.value })} /></label>
          {err && <p role="alert" className="text-sm text-maroon">{err}</p>}
          <button className="btn-m w-full">Log in to demo</button>
        </form>
      ) : (<>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-3xl">Welcome, Sample Student</h2><button className="btn-o" onClick={() => { setOn(false); setF({ id: '', pass: '' }) }}><LogOut size={16} /> Log out</button></div>
        <div className="grid gap-5 md:grid-cols-2">
          <Box title="Student Profile"><p>Name: Sample Student<br />ID: {DEMO.id}<br />Class: Sample Class<br />School: {school.short}</p></Box>
          <Box title="Announcements"><p>Sample: Please check the notice board regularly.</p></Box>
          <Box title="Academic Calendar">{events.slice(0, 3).map((e) => <p key={e.title} className="text-sm">{fmt(e.date)} — {e.title}</p>)}</Box>
          <Box title="Notices">{notices.slice(0, 3).map((n) => <a key={n.id} href={n.file} download={`JPS-DEMO-notice-${n.id}.pdf`} className="block text-sm text-maroon underline">{n.title} (DEMO PDF)</a>)}</Box>
          <Box title="Quick Links"><div className="flex flex-wrap gap-2">{[['/calendar', 'Calendar'], ['/notices', 'Notices'], ['/gallery', 'Gallery'], ['/contact', 'Contact']].map(([to, l]) => <Link key={to} to={to} className="btn-o !py-2">{l}</Link>)}</div></Box>
        </div>
      </>)}
    </div></section>
  </Page>)
}
