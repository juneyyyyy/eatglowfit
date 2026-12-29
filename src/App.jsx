import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

const routes = {
  '/': Hero,
  '/about': About,
  '/transformations': Testimonials,
  '/packages': Services,
  '/contact': Contact,
}

function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const [path, setPath] = useState(currentPath)
  const Page = routes[path] || Hero

  const navigate = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    const nextPath = event.currentTarget.pathname
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onPopState = () => setPath(currentPath())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <>
      <Navbar currentPath={path} onNavigate={navigate} />
      <main className="page-main">
        <Page onNavigate={navigate} />
      </main>
      <Footer />
    </>
  )
}

export default App
