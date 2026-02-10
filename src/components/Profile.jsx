import { motion } from 'framer-motion'
import { profile } from '../data/resume'

export default function Profile() {
  const openResume = () => window.open(profile.resumePdf, '_blank')
  const openContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="profile"
      className="min-h-[80vh] flex flex-col md:flex-row justify-center items-center gap-12 md:gap-20 pt-32 md:pt-44 px-6 md:px-24"
    >
      <motion.div
        className="flex justify-center items-center w-64 h-64 md:w-[400px] md:h-[400px] shrink-0 rounded-full overflow-hidden shadow-xl"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <img
          src="/assets/profile-pic.png"
          alt={`${profile.name} profile`}
          className="w-full h-full object-cover object-center"
        />
      </motion.div>
      <div className="text-center md:text-left max-w-xl">
        <motion.p
          className="text-gray-600 font-medium mb-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hello, I'm
        </motion.p>
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {profile.name}
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl text-gray-600 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {profile.tagline}
        </motion.p>
        <motion.div
          className="flex flex-wrap justify-center md:justify-start gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <motion.button
            type="button"
            onClick={openResume}
            className="px-6 py-3 rounded-full border-2 border-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Download CV
          </motion.button>
          <motion.button
            type="button"
            onClick={openContact}
            className="px-6 py-3 rounded-full border-2 border-gray-800 font-semibold bg-gray-800 text-white hover:bg-black transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Contact Info
          </motion.button>
        </motion.div>
        <motion.div
          className="flex justify-center md:justify-start gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-opacity"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src="/assets/linkedin.png" alt="LinkedIn" className="h-8 w-8" />
          </motion.a>
          <motion.a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-80 hover:opacity-100 transition-opacity"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
          >
            <img src="/assets/github.png" alt="GitHub" className="h-8 w-8" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
