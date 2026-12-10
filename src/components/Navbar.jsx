import { useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  const smoothScroll = useSpring(scrollY, {
    stiffness: 260,
    damping: 32,
    mass: 0.4,
  })

  const opacity = useTransform(smoothScroll, [140, 460], [1, 0])
  const y = useTransform(smoothScroll, [140, 460], [0, -48])
  const scale = useTransform(smoothScroll, [140, 460], [1, 0.94])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setHidden(latest > 440)
  })

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        opacity,
        y,
        scale,
        pointerEvents: hidden ? 'none' : 'auto',
      }}
      className="fixed top-5 sm:top-7 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,740px)] will-change-transform"
    >
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between rounded-full bg-[#131313]/85 backdrop-blur-md border border-white/10 px-2.5 sm:px-3 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2.5 pl-1 pr-2"
        >
          <span className="relative h-8 w-8 rounded-full overflow-hidden ring-1 ring-white/15 bg-[#1b1b1b] shrink-0">
            <img
              src="/hero.png"
              alt="Trishna avatar"
              className="h-full w-full object-cover object-top scale-110"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">
            Trishna
          </span>
        </motion.a>

        <div className="flex items-center gap-4 sm:gap-6">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              whileHover={{ y: -1 }}
              className="text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </motion.a>
          ))}

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className="rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-4 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#050505] shadow-[0_0_24px_rgba(245,158,11,0.35)] transition-colors"
          >
            Contact
          </motion.a>
        </div>
      </nav>
    </motion.header>
  )
}
