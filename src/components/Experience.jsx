import { motion } from 'framer-motion'
import { skills, workExperience } from '../data/resume'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

function SkillCard({ title, items }) {
  return (
    <motion.div
      variants={item}
      className="p-6 rounded-2xl border border-gray-200 bg-white flex-1 min-w-[280px]"
    >
      <h2 className="text-gray-600 font-semibold text-lg mb-6">{title}</h2>
      <div className="flex flex-wrap gap-4">
        {items.map((s) => (
          <div key={s.name} className="flex items-center gap-2">
            <img src="/assets/checkmark.png" alt="" className="h-5 w-5 shrink-0" />
            <div>
              <h3 className="font-medium text-gray-900">{s.name}</h3>
              <p className="text-sm text-gray-500">{s.level}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const scrollToProjects = () =>
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="experience"
      className="relative pt-24 pb-20 px-6 md:px-24 scroll-mt-32 md:scroll-mt-40"
    >
      <motion.p
        className="text-center text-gray-600 font-medium"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Explore My
      </motion.p>
      <motion.h1
        className="text-center text-3xl md:text-4xl font-bold text-gray-900 mt-1 mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Experience
      </motion.h1>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="space-y-12 max-w-6xl mx-auto"
      >
        <div className="flex flex-col lg:flex-row gap-8">
          <SkillCard title="Frontend & UI" items={skills.frontend} />
          <SkillCard title="Backend & Tools" items={skills.backend} />
        </div>

        <div className="mt-[45px] pt-20">
          <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">Work Experience</h2>
          <div className="space-y-8">
            {workExperience.map((job, i) => (
              <motion.div
                key={job.company + job.period}
                variants={item}
                className="p-6 rounded-2xl border border-gray-200 bg-gray-50/50"
              >
                <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{job.role}</h3>
                  <span className="text-sm text-gray-500">{job.period}</span>
                </div>
                <p className="text-gray-600 font-medium">
                  {job.company} · {job.location}
                </p>
                <ul className="mt-4 space-y-2 list-disc list-inside text-gray-600 text-sm">
                  {job.points.map((point) => (
                    <li key={point.slice(0, 30)}>{point}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToProjects}
        className="absolute right-4 md:right-16 bottom-8 opacity-70 hover:opacity-100 transition-opacity hidden lg:block"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Scroll to Projects"
      >
        <img src="/assets/arrow.png" alt="Next section" className="h-10 w-10" />
      </motion.button>
    </section>
  )
}
