import { motion } from 'framer-motion'
import { profile } from '../data/resume'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-12 px-6 border-t border-gray-200"
    >
      <nav className="flex justify-center mb-6">
        <ul className="flex flex-wrap justify-center gap-6 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-600 hover:text-gray-900 hover:underline underline-offset-4 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-center text-gray-500 text-sm">
        Copyright © {year} {profile.name}. All Rights Reserved.
      </p>
    </motion.footer>
  )
}
