import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Loader from './components/Loader'
import Home from './pages/Home'
import { About, Academics, Admissions, Faculty, Facilities, StudentLife, GalleryPage, Contact } from './pages/Info'
import { News, Article, Notices, Calendar, Portal } from './pages/Updates'
import NotFound from './pages/NotFound'

const routes = { '/': Home, '/about': About, '/academics': Academics, '/admissions': Admissions, '/faculty': Faculty, '/facilities': Facilities, '/student-life': StudentLife, '/gallery': GalleryPage, '/news': News, '/news/:slug': Article, '/notices': Notices, '/calendar': Calendar, '/portal': Portal, '/contact': Contact, '*': NotFound }
export default function App() {
  return <><Loader /><Layout><Routes>{Object.entries(routes).map(([p, C]) => <Route key={p} path={p} element={<C />} />)}</Routes></Layout></>
}
