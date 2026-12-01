import { lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import BackgroundDecor from './components/BackgroundDecor'
import BottomNav from './components/BottomNav'
import Footer from './components/Footer'
import Header from './components/Header'
import { Icon } from './components/Icon'
import ScrollToTop from './components/ScrollToTop'

const Home = lazy(() => import('./pages/Home'))
const Apology = lazy(() => import('./pages/Apology'))
const Compliments = lazy(() => import('./pages/Compliments'))
const Gratitude = lazy(() => import('./pages/Gratitude'))
const Memories = lazy(() => import('./pages/Memories'))

function PageFallback() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-blush text-rose-deep shadow-soft animate-breathe">
        <Icon name="sparkles" size={24} />
      </span>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <BackgroundDecor />
      <ScrollToTop />
      <Header />

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-6xl flex-1 px-4 pb-10 pt-6 md:pb-4 md:pt-8"
        >
          <Suspense fallback={<PageFallback />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/kechirim" element={<Apology />} />
              <Route path="/iltifot" element={<Compliments />} />
              <Route path="/rahmat" element={<Gratitude />} />
              <Route path="/xotiralar" element={<Memories />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.main>
      </AnimatePresence>

      <Footer />
      <BottomNav />
    </div>
  )
}
