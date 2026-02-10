import { motion } from 'framer-motion'
import { projects } from '../data/resume'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const card = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
}

export default function Projects() {
  const scrollToContact = () =>
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="projects"
      className="relative pt-24 pb-16 px-6 md:px-24 scroll-mt-27 md:scroll-mt-30"
    >
      <motion.p
        className="text-center text-gray-600 font-medium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Browse My Recent
      </motion.p>
      <motion.h1
        className="text-center text-3xl md:text-4xl font-bold text-gray-900 mt-1 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h1>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
      >
        {projects.map((proj) => (
          <motion.div
            key={proj.title}
            variants={card}
            className="rounded-2xl border border-gray-200 bg-gray-50/80 p-6 flex flex-col overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
          >
            <div className="rounded-xl overflow-hidden mb-4 bg-white">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-40 object-cover"
              />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-1">{proj.title}</h2>
            <p className="text-xs text-gray-500 mb-2">{proj.tech} · {proj.period}</p>
            <p className="text-gray-600 text-sm flex-1 mb-4 line-clamp-3">{proj.description}</p>
            <div className="flex gap-3">
              <motion.a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-full border-2 border-gray-300 text-center text-sm font-medium hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Github
              </motion.a>
              <motion.a
                href={proj.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 rounded-full border-2 border-gray-300 text-center text-sm font-medium hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-colors"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Live Demo
              </motion.a>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToContact}
        className="absolute right-4 md:right-16 bottom-8 opacity-70 hover:opacity-100 transition-opacity hidden lg:block"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to Contact"
      >
        <img src="/assets/arrow.png" alt="Next section" className="h-10 w-10" />
      </motion.button>
    </section>
  )
}
