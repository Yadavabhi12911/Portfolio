import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Profile from './components/Profile'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export default function App() {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      className="min-h-screen bg-white"
    >
      <Navbar />
      <main>
        <Profile />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </motion.div>
  )
}
