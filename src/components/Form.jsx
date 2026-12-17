import { useState } from 'react'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { wa } from '../data/school'

const check = (f, v) => {
  if (f.required && !v) return `Please enter ${f.label.toLowerCase()}.`
  if (v && f.type === 'tel' && !/^(\+?977[- ]?)?9\d{9}$/.test(v.replace(/[\s-]/g, ''))) return 'Enter a 10 digit mobile number starting with 9.'
  if (v && f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return 'Enter a valid email address.'
  return ''
}
// Frontend only. To connect Firebase later, save `data` inside submit().
export default function Form({ fields, button, heading, note }) {
  const [data, setData] = useState({}), [errors, setErrors] = useState({}), [state, setState] = useState('idle')
  const submit = (e) => {
    e.preventDefault()
    const err = {}; fields.forEach((f) => { const m = check(f, (data[f.name] || '').trim()); if (m) err[f.name] = m })
    setErrors(err)
    if (Object.keys(err).length) return document.getElementById('f-' + Object.keys(err)[0])?.focus()
    setState('busy'); setTimeout(() => setState('done'), 800)
  }
  const message = heading + '\n' + fields.filter((f) => data[f.name]).map((f) => `${f.label}: ${data[f.name]}`).join('\n')
  if (state === 'done') return (
    <div className="panel !border-maroon p-8" role="status">
      <CheckCircle2 className="mb-3 text-maroon" size={36} /><h3 className="text-2xl">Your details are ready</h3>
      <p className="mt-2 text-charcoal">{note} This demo does not send or store anything. To reach the school, send your message on WhatsApp.</p>
      <div className="mt-5 flex flex-wrap gap-3"><a className="btn-m" href={wa(message)} target="_blank" rel="noreferrer">Send on WhatsApp</a><button className="btn-o" onClick={() => { setData({}); setState('idle') }}>New enquiry</button></div>
    </div>
  )
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 panel p-6 sm:grid-cols-2">
      {fields.map((f) => {
        const p = { id: 'f-' + f.name, className: 'field', value: data[f.name] || '', 'aria-invalid': !!errors[f.name], onChange: (e) => setData({ ...data, [f.name]: e.target.value }) }
        return (
          <div key={f.name} className={f.type === 'textarea' ? 'sm:col-span-2' : ''}>
            <label htmlFor={p.id} className="text-sm font-semibold">{f.label}{f.required && <span className="text-maroon"> *</span>}</label>
            {f.type === 'textarea' ? <textarea rows={4} {...p} /> : f.type === 'select' ? <select {...p}><option value="">Select</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select> : <input type={f.type || 'text'} {...p} />}
            {errors[f.name] && <p className="mt-1 text-sm text-maroon" role="alert">{errors[f.name]}</p>}
          </div>
        )
      })}
      <button className="btn-m sm:col-span-2" disabled={state === 'busy'}>{state === 'busy' ? <><Loader2 className="animate-spin" size={18} /> Checking</> : button}</button>
    </form>
  )
}
