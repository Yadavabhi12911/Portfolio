import { motion } from 'framer-motion'
import { profile } from '../data/resume'

export default function Contact() {
  return (
    <section
      id="contact"
      className="pt-24 pb-16 px-6 md:px-24 min-h-[70vh] flex flex-col justify-center items-center scroll-mt-32 md:scroll-mt-40"
    >
      <motion.p
        className="text-center text-gray-600 font-medium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Get in Touch
      </motion.p>
      <motion.h1
        className="text-center text-3xl md:text-4xl font-bold text-gray-900 mt-1 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h1>

      <motion.div
        className="flex flex-wrap justify-center gap-8 md:gap-12 p-6 rounded-2xl border border-gray-200 bg-gray-50/80 max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <motion.a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-3 text-gray-800 hover:text-gray-600 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/assets/email.png"
            alt="Email"
            className="h-10 w-10 opacity-80"
          />
          <span className="text-lg font-medium">{profile.email}</span>
        </motion.a>
        <motion.a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-gray-800 hover:text-gray-600 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="/assets/linkedin.png"
            alt="LinkedIn"
            className="h-8 w-8 opacity-80"
          />
          <span className="text-lg font-medium">LinkedIn</span>
        </motion.a>
        <motion.a
          href={`tel:${profile.phone}`}
          className="flex items-center gap-3 text-gray-800 hover:text-gray-600 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          <span className="text-lg font-medium">{profile.phone}</span>
        </motion.a>
      </motion.div>
    </section>
  )
}
