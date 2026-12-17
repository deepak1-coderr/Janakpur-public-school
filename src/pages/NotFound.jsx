import { Link } from 'react-router-dom'
import { useSeo } from '../components/ui'
export default function NotFound() {
  useSeo('Page not found')
  return <section className="wrap grid min-h-[80vh] place-content-center pt-20 text-center"><p className="font-serif text-8xl text-maroon">404</p><h1 className="mt-2 text-3xl">Page not found</h1><p className="mt-2 text-charcoal">The page you are looking for does not exist.</p><Link to="/" className="btn-m mx-auto mt-6">Back to Home</Link></section>
}
