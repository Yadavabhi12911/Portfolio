import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/resume'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* Desktop Nav */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="hidden md:flex fixed top-0 left-0 right-0 z-50 justify-around items-center h-[17vh] bg-white/95 backdrop-blur border-b border-gray-100"
      >
        <motion.a
          href="#"
          className="text-2xl font-semibold text-gray-900 hover:text-gray-600 transition-colors"
          whileHover={{ scale: 1.02 }}
        >
          {profile.name.split(' ')[0]}
        </motion.a>
        <ul className="flex gap-8 list-none text-lg">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              <a
                href={link.href}
                className="text-gray-800 hover:text-gray-500 hover:underline underline-offset-4 transition-all"
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>
      </motion.nav>

      {/* Mobile Hamburger Nav */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="md:hidden fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-4 py-3 bg-white/95 backdrop-blur border-b border-gray-100"
      >
        <a href="#" className="text-xl font-semibold text-gray-900">
          {profile.name.split(' ')[0]}
        </a>
        <motion.button
          type="button"
          aria-label="Toggle menu"
          className="relative flex flex-col justify-between h-6 w-8 cursor-pointer"
          onClick={() => setMenuOpen((o) => !o)}
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            className="block w-full h-0.5 bg-gray-800 rounded origin-center"
            animate={{
              rotate: menuOpen ? 45 : 0,
              y: menuOpen ? 8 : 0,
            }}
          />
          <motion.span
            className="block w-full h-0.5 bg-gray-800 rounded"
            animate={{ opacity: menuOpen ? 0 : 1 }}
          />
          <motion.span
            className="block w-full h-0.5 bg-gray-800 rounded origin-center"
            animate={{
              rotate: menuOpen ? -45 : 0,
              y: menuOpen ? -8 : 0,
            }}
          />
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-[4.5rem] left-0 right-0 z-40 bg-white border-b border-gray-100 shadow-lg overflow-hidden"
          >
            <ul className="py-4 px-4 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-2 text-lg text-gray-800 hover:bg-gray-50 rounded px-3"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
