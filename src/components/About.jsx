import { motion } from 'framer-motion'
import { about } from '../data/resume'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function About() {
  const scrollToExperience = () =>
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="about"
      className="relative pt-24 pb-16 px-6 md:px-24 min-h-[80vh] scroll-mt-32 md:scroll-mt-28"
    >
      <motion.p
        className="text-center text-gray-600 font-medium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Get To Know More
      </motion.p>
      <motion.h1
        className="text-center text-3xl md:text-4xl font-bold text-gray-900 mt-1 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h1>

      <motion.div
        className="flex flex-col md:flex-row gap-12 md:gap-16 items-center justify-center max-w-6xl mx-auto"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
      >
        <motion.div variants={item} className="shrink-0">
          <img
            src="/assets/banner.png"
            alt="About"
            className="w-64 h-64 md:w-[400px] md:h-[400px] object-cover rounded-3xl shadow-lg"
          />
        </motion.div>
        <div className="flex flex-col gap-8 flex-1">
          <div className="flex flex-col sm:flex-row gap-6">
            <motion.div
              variants={item}
              className="flex-1 p-6 rounded-2xl border border-gray-200 bg-white text-center shadow-sm"
            >
              <img
                src="/assets/experience.png"
                alt="Experience"
                className="h-8 w-8 mx-auto mb-2 opacity-80"
              />
              <h3 className="font-semibold text-gray-900 mb-1">Experience</h3>
              <p className="text-gray-600 text-sm">
                {about.experienceYears} <br /> {about.experienceLabel}
              </p>
            </motion.div>
            <motion.div
              variants={item}
              className="flex-1 p-6 rounded-2xl border border-gray-200 bg-white text-center shadow-sm"
            >
              <img
                src="/assets/education.png"
                alt="Education"
                className="h-8 w-8 mx-auto mb-2 opacity-80"
              />
              <h3 className="font-semibold text-gray-900 mb-1">Education</h3>
              <p className="text-gray-600 text-sm">
                {about.education}
                <br />
                {about.educationOrg}
                <br />
                <span className="text-xs">{about.educationPeriod}</span>
              </p>
            </motion.div>
          </div>
          <motion.div variants={item} className="text-gray-600 leading-relaxed">
            <p>{about.intro}</p>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToExperience}
        className="absolute right-4 md:right-16 bottom-8 opacity-70 hover:opacity-100 transition-opacity hidden lg:block"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to Experience"
      >
        <img src="/assets/arrow.png" alt="Next section" className="h-10 w-10" />
      </motion.button>
    </section>
  )
}
