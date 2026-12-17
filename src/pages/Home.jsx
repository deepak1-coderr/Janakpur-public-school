import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, GraduationCap, Building2, Trophy, Youtube, Megaphone, Phone } from 'lucide-react'
import { img, programmes, facilities, activities, notices, news } from '../data/content'
import { school } from '../data/school'
import { Head, Reveal, Pic, Photo, Principal, NoticeRow, NewsCard, useSeo } from '../components/ui'
import Gallery from '../components/Gallery'

const Wave = ({ fill, bg }) => <svg className="wave" style={{ background: bg }} viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path fill={fill} d="M0 30C240 0 480 0 720 22s480 26 720 0v26H0Z" /></svg>

export default function Home() {
  useSeo()
  return (<>
    <section className="px-3 pt-[88px] md:px-6 md:pt-[108px]">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-ink text-white shadow-soft md:rounded-[2.75rem]">
        <div className="aspect-video w-full overflow-hidden lg:aspect-auto lg:absolute lg:inset-0">
          <motion.img initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease: 'easeOut' }} src={img.hero} alt="Students assembled in front of Janakpur Public School" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 hidden bg-gradient-to-r from-black/85 via-black/55 to-black/5 lg:block" />
        <motion.div initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } } }} className="relative flex flex-col justify-center px-6 py-10 sm:px-10 lg:min-h-[min(720px,calc(100svh-132px))] lg:px-16">
          {[<p key="k" className="mb-4 text-xs font-semibold uppercase tracking-[.2em] sm:text-sm">{school.name} · Estd. {school.est}</p>,
            <h1 key="h" className="max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">Building Bright Futures Through Education.</h1>,
            <p key="p" className="mt-6 max-w-lg text-lg text-white/90">Empowering young minds with knowledge, values and opportunities to shape tomorrow.</p>,
            <div key="b" className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/about" className="btn-m">Explore Our School <ArrowRight size={16} /></Link><Link to="/admissions" className="btn-w">Explore Admissions</Link></div>,
          ].map((el) => <motion.div key={el.key} variants={{ h: { opacity: 0, y: 26 }, s: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}>{el}</motion.div>)}
        </motion.div>
      </div>
    </section>

    <div className="wrap mt-6">
      <Reveal className="flex flex-col items-center gap-4 rounded-3xl bg-maroon px-6 py-5 text-center text-white shadow-lift md:flex-row md:text-left">
        <Megaphone className="shrink-0" /><p className="flex-1 font-serif text-lg md:text-xl">{school.plusTwo}</p>
        <Link to="/admissions" className="btn-w shrink-0">Enquire</Link>
      </Reveal>
    </div>

    <section id="welcome" className="sec"><div className="wrap grid items-center gap-10 md:grid-cols-2">
      <div><Head kicker="Our School" title="Welcome to Janakpur Public School">Janakpur Public School is a school in Janakpurdham offering classes from {school.grades}, with Classes 11 and 12 coming soon. We believe good education joins sound academics with discipline, confidence and character, so that every child can grow at school and beyond it.</Head><Link to="/about" className="btn-o">About JPS</Link></div>
      <Reveal><Pic src={img.campus} alt="JPS building and court" className="aspect-[4/3] rounded-[2rem] shadow-soft" /></Reveal>
    </div></section>

    <Wave fill="#fff" bg="#FAF9F6" />
    <section className="bg-white pb-16 pt-6"><div className="wrap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[[GraduationCap, `Since ${school.est}`, 'Our educational journey'], [BookOpen, school.gradesShort, 'Classes 11 & 12 coming soon'], [Building2, 'Labs and Library', 'Learning facilities'], [Trophy, 'Sports and Arts', 'Student activities']].map(([I, t, s]) => <div key={t} className="card text-center"><span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-maroon/10 text-maroon"><I /></span><h3 className="text-xl">{t}</h3><p className="text-sm text-charcoal">{s}</p></div>)}
    </div></section>

    <section className="sec"><div className="wrap"><Head center kicker="Academics" title="Academic Excellence">A clear path from the early years to the secondary level.</Head>
      <div className="grid gap-5 md:grid-cols-3">{programmes.slice(1, 4).map((p, i) => <Reveal key={p.title} delay={i * 0.1}><div className="card h-full"><h3 className="text-2xl">{p.title}</h3><p className="mt-3 text-charcoal">{p.text}</p><Link to="/academics" className="mt-4 inline-block text-sm font-semibold text-maroon">Learn more →</Link></div></Reveal>)}</div>
    </div></section>

    <section className="sec bg-white"><div className="wrap"><Head kicker="Campus" title="Facilities Showcase" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{facilities.slice(0, 6).map((f) => <Link to="/facilities" key={f.title} className="card group flex flex-col !p-0">
        {f.image ? <Photo f={f} className="h-48" /> : <div className="grid h-48 place-items-center bg-mist text-sm">Photo to be added</div>}
        <div className="p-6"><h3 className="text-2xl">{f.title}</h3><p className="mt-1 text-sm text-charcoal">{f.text}</p></div></Link>)}</div>
    </div></section>

    <Principal />

    <section className="sec"><div className="wrap"><Head center kicker="Beyond the classroom" title="Student Life" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{activities.slice(0, 6).map(([t, d, s]) => <Link to="/student-life" key={t} className="card !p-0"><Pic src={s} alt="" className="h-40" /><div className="p-5"><h3 className="text-xl">{t}</h3><p className="text-sm text-charcoal">{d}</p></div></Link>)}</div>
    </div></section>

    <section className="sec bg-white"><div className="wrap"><Head kicker="Moments" title="Gallery Preview" /><Gallery limit={6} /><Link to="/gallery" className="btn-o mt-8">View Full Gallery</Link></div></section>

    <section className="sec"><div className="wrap"><Head kicker="Updates" title="Latest News and Notices" />
      <div className="grid gap-5 md:grid-cols-3">{news.slice(0, 3).map((a) => <NewsCard key={a.slug} a={a} />)}</div>
      <div className="mt-8 space-y-3">{notices.slice(0, 3).map((n) => <NoticeRow key={n.id} n={n} />)}</div>
      <Link to="/notices" className="btn-m mt-8">View All Notices</Link>
    </div></section>

    <section className="sec bg-white"><div className="wrap"><Reveal className="grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-ink p-8 text-white md:grid-cols-[1fr_auto] md:p-14">
      <div><p className="mb-2 text-sm font-semibold uppercase tracking-widest text-white/60">School videos</p><h2 className="text-3xl md:text-4xl">Watch JPS on YouTube</h2><p className="mt-3 max-w-lg text-white/75">Visit the school's official channel to see its videos.</p></div>
      <a href={school.youtube} target="_blank" rel="noreferrer" className="btn-m"><Youtube size={20} /> Open the Channel</a>
    </Reveal></div></section>

    <section className="mx-3 rounded-[2.5rem] bg-maroon py-16 text-center text-white md:mx-6"><div className="wrap"><h2 className="text-3xl md:text-5xl">Give Your Child a Brighter Tomorrow.</h2><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/admissions" className="btn-w">Enquire About Admissions</Link><Link to="/contact" className="btn-w"><Phone size={16} /> Contact Us</Link></div></div></section>

    <section className="sec"><div className="wrap"><Head center kicker="Sample testimonials" title="What families may say">These are fictional samples, not real reviews. Genuine, authorised testimonials will replace them.</Head>
      <div className="grid gap-5 md:grid-cols-3">{[['Parent', 'My child looks forward to school every morning.'], ['Student', 'Sports and class activities have made me more confident.'], ['Guardian', 'We value the attention given to discipline and study.']].map(([w, q]) => <figure key={w} className="card"><span className="tag">SAMPLE</span><blockquote className="mt-4 font-serif text-xl">“{q}”</blockquote><figcaption className="mt-4 text-sm text-charcoal">Sample {w.toLowerCase()}</figcaption></figure>)}</div>
    </div></section>
  </>)
}
