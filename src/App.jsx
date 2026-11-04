import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ClientLogos from './components/ClientLogos'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Feedback from './components/Feedback'
import FeedbackLinkBuilder from './components/FeedbackLinkBuilder'
import './index.css'

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  if (hash.startsWith('#/feedback')) return <Feedback />
  if (hash.startsWith('#/request')) return <FeedbackLinkBuilder />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ClientLogos />
        <Products />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
