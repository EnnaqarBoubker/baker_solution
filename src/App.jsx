import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CursorProvider } from './context/CursorContext'
import CustomCursor from './components/cursor/CustomCursor'
import CursorTrail from './components/cursor/CursorTrail'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home     from './pages/Home'
import About    from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import GestionCarLanding from './pages/solutions/GestionCarLanding'
import SmartGetLanding from './pages/solutions/SmartGetLanding'
import GetSnookerLanding from './pages/solutions/GetSnookerLanding'
import Contact from './pages/Contact'
import './App.css'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -12, transition: { duration: 0.25, ease: 'easeIn' } },
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/"         element={<Home />}     />
          <Route path="/about"    element={<About />}    />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/solutions/gestioncar" element={<GestionCarLanding />} />
          <Route path="/solutions/smartget" element={<SmartGetLanding />} />
          <Route path="/solutions/getsnooker" element={<GetSnookerLanding />} />
          <Route path="/contact"  element={<Contact />}  />
          <Route path="*"         element={<Home />}     />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <CursorProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <CursorTrail />
        <div className="min-h-screen bg-brand-dark text-white font-montserrat flex flex-col cursor-none">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CursorProvider>
  )
}
