import { Link } from 'react-router-dom'
import { useState } from 'react'
import { UserRound } from 'lucide-react'
import { img, programmes, facilities, activities, faqs } from '../data/content'
import { school } from '../data/school'
import { Page, Head, Reveal, Pic, Photo, Principal, Chips } from '../components/ui'
import Form from '../components/Form'
import Gallery from '../components/Gallery'

const Cards = ({ items }) => <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(([t, d]) => <Reveal key={t}><div className="card h-full"><h3 className="text-xl text-maroon">{t}</h3><p className="mt-2 text-charcoal">{d}</p></div></Reveal>)}</div>

export function About() {
  return (<Page title="About JPS" intro="Who we are and what we stand for." image={img.entrance}>
    <section className="sec"><div className="wrap grid gap-10 md:grid-cols-2">
      <div><Head title="School Introduction">{school.name} is located at Bishwakarma Chowk, Janakpurdham-4, and offers classes from {school.grades}.</Head>
      <Head title="History and Background">The school was established in {school.est}. A fuller history will be added from information provided by the school.</Head></div>
      <Pic src={img.staff} alt="Staff group at the school entrance" className="aspect-[4/3]" />
    </div></section>
    <section className="sec bg-white"><div className="wrap"><p className="mb-6 text-sm text-charcoal"><span className="tag">DRAFT</span> Proposed wording for the school to review.</p>
      <Cards items={[['Vision', 'To nurture capable, honest and confident learners who contribute to their community.'], ['Mission', 'To provide disciplined, caring and engaging education that helps every student progress.'], ['Educational Philosophy', 'Children learn best when they understand, practise, ask questions and take part.']]} />
      <h2 className="mb-6 mt-14 text-3xl">Core Values</h2>
      <Cards items={[['Discipline', 'Good habits and responsibility.'], ['Respect', 'For teachers, classmates and culture.'], ['Excellence', 'Steady effort and improvement.']]} />
    </div></section>
    <Principal />
    <section className="sec"><div className="wrap"><Head title="School Leadership">Names and roles will be added after confirmation.</Head><Cards items={[['Principal', school.principalName], ['Management Committee', '[Names to be provided]'], ['Academic Coordinator', '[Name to be provided]']]} /></div></section>
  </Page>)
}
export function Academics() {
  return (<Page title="Academics" intro={`Learning from ${school.grades}.`} image={img.teachers}>
    <section className="sec"><div className="wrap"><Head title="Programmes and Grade Levels">{school.gradesShort}. {school.plusTwo}</Head>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{programmes.map((p) => <div key={p.title} className="card border-t-4 border-t-maroon"><span className="tag">{p.level}</span><h3 className="mt-3 text-2xl">{p.title}</h3><p className="mt-2 text-charcoal">{p.text}</p></div>)}</div>
    </div></section>
    <section className="sec bg-white"><div className="wrap"><p className="mb-6 text-sm text-charcoal">The details below are general and await the school's confirmation.</p>
      <Cards items={[['Subjects', 'Typically English, Nepali, Mathematics, Science, Social Studies and Computer. The official subject list is to be confirmed.'], ['Teaching Methodology', 'Explanation, discussion, practice and practical work.'], ['Examination System', 'Official terms, grading and schedule to be provided by the school.'], ['Learning Approach', 'Understanding first, with regular revision and feedback.'], ['Academic Achievements', 'Verified results and awards will be published here.']]} />
      <Link to="/calendar" className="btn-m mt-8">View Academic Calendar</Link>
    </div></section>
  </Page>)
}
export function Admissions() {
  return (<Page title="Admissions" intro="Start your child's journey at JPS with a simple enquiry." image={img.assembly}>
    <section className="sec"><div className="wrap"><Head title="Join the JPS family">Admissions enquiries are welcome from {school.grades}. Please confirm seats, fees and dates with the school office.</Head>
      <button className="btn-m mb-12" onClick={() => document.getElementById('apply').parentElement.scrollIntoView({ behavior: 'smooth' })}>Apply for Admission</button>
      <h2 className="mb-6 text-3xl">Admission Process</h2>
      <Cards items={[['1. Enquire', 'Call, message or visit the school.'], ['2. Visit', 'Meet the office and see the campus.'], ['3. Apply', 'Submit the official form and documents at school.'], ['4. Assessment', 'Any entrance assessment will be explained by the school.'], ['5. Confirmation', 'Complete admission as directed by the office.']]} />
      <p className="mt-4 text-sm text-charcoal">Proposed steps, to be confirmed.</p>
      <div className="mt-14 grid gap-5 md:grid-cols-3">{[['Eligibility', 'Age and previous class requirements to be confirmed.'], ['Required Documents', 'Commonly requested: birth certificate, previous mark sheet, transfer certificate and photographs. Confirm the final list.'], ['Important Dates', 'Admission dates will be announced by the school.']].map(([t, d]) => <div key={t} className="card"><h3 className="text-xl text-maroon">{t}</h3><p className="mt-2 text-charcoal">{d}</p></div>)}</div>
    </div></section>
    <section className="sec bg-white"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div><h2 className="mb-6 text-3xl">Frequently Asked Questions</h2>{faqs.map(([q, a]) => <details key={q} className="border-b border-mist py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-charcoal">{a}</p></details>)}</div>
      <div className="scroll-mt-28"><h2 className="mb-2 text-3xl">Admission Enquiry</h2><p className="mb-5 text-sm text-charcoal">This is an enquiry, not an official admission application.</p>
        <span id="apply" /><Form heading="Admission enquiry for JPS" note="This is not an admission application." button="Prepare Enquiry" fields={[{ name: 'student', label: 'Student Name', required: true }, { name: 'parent', label: 'Parent/Guardian Name', required: true }, { name: 'phone', label: 'Contact Number', type: 'tel', required: true }, { name: 'grade', label: 'Applying Grade', type: 'select', required: true, options: ['Play Group', 'Nursery', 'LKG', 'UKG', ...Array.from({ length: 10 }, (_, i) => `Class ${i + 1}`), 'Class 11 or 12 (coming soon, interest only)'] }, { name: 'email', label: 'Email', type: 'email' }, { name: 'message', label: 'Message', type: 'textarea' }]} /></div>
    </div></section>
  </Page>)
}
export function Faculty() {
  const [d, setD] = useState('All')
  const list = [['Administration', 'Principal', school.principalName, img.principal], ['Early Years', 'Teacher'], ['Primary', 'Teacher'], ['Lower Secondary', 'Teacher'], ['Secondary', 'Teacher'], ['Administration', 'Office Staff']]
  return (<Page title="Faculty & Staff" intro="The people who make the school work." image={img.staff}>
    <section className="sec"><div className="wrap"><Pic src={img.staff} alt="JPS staff group photo" className="mx-auto mb-12 max-w-3xl rounded-3xl shadow-soft" />
      <p className="mb-5 text-sm text-charcoal">Profiles are placeholders until verified, authorised staff details are supplied.</p>
      <Chips items={['All', ...new Set(list.map((x) => x[0]))]} value={d} onChange={setD} />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.filter((x) => d === 'All' || x[0] === d).map(([dep, role, name, photo], i) => <article key={dep + role + i} className="card text-center">
        {photo ? <img src={photo} alt="Principal" className="aspect-square w-full rounded-2xl object-cover" /> : <div className="grid aspect-square place-items-center rounded-2xl bg-mist"><UserRound size={64} className="text-charcoal/40" /></div>}
        <h3 className="mt-4 text-xl">{name || '[Name]'}</h3><p className="font-semibold text-maroon">{role}</p><p className="text-sm text-charcoal">{dep}</p><p className="mt-2 text-sm text-charcoal">[Short biography]</p></article>)}</div>
    </div></section>
  </Page>)
}
export function Facilities() {
  return (<Page title="Facilities" intro="Spaces that support learning, play and daily school life." image={img.entrance}>
    <section className="sec"><div className="wrap space-y-7">{facilities.map((f, i) => <Reveal key={f.title}><div className="panel group grid overflow-hidden md:grid-cols-2">
      {f.image ? <Photo f={f} className={`h-64 md:h-72 ${i % 2 ? 'md:order-2' : ''}`} /> : <div className={`grid h-40 place-items-center bg-mist text-sm text-charcoal md:h-72 ${i % 2 ? 'md:order-2' : ''}`}>Photo to be added</div>}
      <div className="self-center p-8">{f.pending && <span className="tag">To be confirmed</span>}<h2 className="rule text-3xl">{f.title}</h2><p className="mt-3 text-charcoal">{f.text}</p></div></div></Reveal>)}
      <p className="text-sm text-charcoal">Facility details are based on initial information and should be verified by the school.</p></div></section>
  </Page>)
}
export function StudentLife() {
  return (<Page title="Student Life" intro="Learning continues on the court, on the stage and in the community." image={img.basketball}>
    <section className="sec"><div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{activities.map(([t, d, s]) => <Reveal key={t}><article className="card h-full !p-0"><Pic src={s} alt="" className="h-52" /><div className="p-5"><h2 className="text-2xl">{t}</h2><p className="mt-2 text-charcoal">{d}</p></div></article></Reveal>)}</div>
    <div className="wrap mt-10"><Link to="/gallery" className="btn-m">See the Gallery</Link></div></section>
  </Page>)
}
export function GalleryPage() {
  return (<Page title="Gallery" intro="Photographs from the school." image={img.assembly}><section className="sec"><div className="wrap"><Gallery /></div></section></Page>)
}
export function Contact() {
  return (<Page title="Contact Us" intro="Call, message or visit the school.">
    <section className="sec"><div className="wrap grid gap-12 lg:grid-cols-2">
      <div className="space-y-4">
        <p><b className="block">Address</b>{school.address}</p>
        <p><b className="block">Phone</b>{school.phones.map((p, i) => <a key={p} className="mr-4 text-maroon underline" href={`tel:+977${p}`}>{p}{i === 0 ? ' (WhatsApp)' : ''}</a>)}</p>
        <p><b className="block">Email</b><a className="break-all text-maroon underline" href={`mailto:${school.email}`}>{school.email}</a></p>
        <p><b className="block">Office Hours</b>{school.officeHours}</p>
        <div className="flex flex-wrap gap-3"><a className="btn-m" target="_blank" rel="noreferrer" href={`https://wa.me/${school.whatsapp}`}>WhatsApp Enquiry</a><a className="btn-o" target="_blank" rel="noreferrer" href={school.mapLink}>Open in Google Maps</a></div>
        <iframe title="Map showing Janakpur Public School (JPS)" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="h-80 w-full border border-mist bg-mist" src={school.mapEmbed} />
        <p className="text-xs text-charcoal">If the map does not appear here, use "Open in Google Maps".</p>
      </div>
      <Form heading="Message for JPS" note="Thank you." button="Prepare Message" fields={[{ name: 'name', label: 'Your Name', required: true }, { name: 'phone', label: 'Contact Number', type: 'tel', required: true }, { name: 'email', label: 'Email', type: 'email' }, { name: 'subject', label: 'Subject' }, { name: 'message', label: 'Message', type: 'textarea', required: true }]} />
    </div></section>
  </Page>)
}
