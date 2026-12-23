import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import useSmoothScroll from './components/useSmoothScroll.js'
import Loader from './components/Loader.jsx'
import Cursor from './components/Cursor.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Expertise from './components/Expertise.jsx'
import Recognition from './components/Recognition.jsx'
import Beyond from './components/Beyond.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { marquee } from './data/content.js'

const INTRO_KEY = 'intro-seen'

export default function App() {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem(INTRO_KEY))
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  useSmoothScroll()

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', loading)
    if (loading) window.__lenis?.stop()
    else window.__lenis?.start()
  }, [loading])

  const finish = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, '1')
    setLoading(false)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader key="loader" onDone={finish} />}</AnimatePresence>
      <Cursor />
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee items={marquee} />
        <About />
        <Experience />
        <Projects />
        <Expertise />
        <Recognition />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
