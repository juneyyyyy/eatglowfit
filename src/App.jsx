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

function App() {
  const [path, setPath] = useState(window.location.pathname)
  const Page = routes[path] || Hero

  const navigate = (nextPath) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }

    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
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
