import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const WORDMARK = 'MS. Trishna'

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Behance',
    href: 'https://behance.net',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8.8 11.4c.9-.5 1.4-1.3 1.4-2.3 0-1.9-1.4-3.1-3.8-3.1H2v12h4.7c2.5 0 4.1-1.2 4.1-3.4 0-1.5-.7-2.6-2-3.2zM4.4 8h2c1 0 1.6.5 1.6 1.3s-.6 1.3-1.6 1.3h-2V8zm2.2 8H4.4v-3.2h2.2c1.2 0 1.8.6 1.8 1.6S7.8 16 6.6 16zM15.4 7.5h4.8V9h-4.8V7.5zm2.4 2.5c-2.6 0-4.4 1.9-4.4 4.5s1.8 4.5 4.5 4.5c2 0 3.5-1 4.1-2.6h-2.1c-.4.6-1.1 1-2 1-1.3 0-2.2-.8-2.4-2.1h6.7c.1-.3.1-.6.1-.9 0-2.6-1.7-4.4-4.5-4.4zm-2.3 3.6c.2-1.2 1-1.9 2.3-1.9 1.2 0 2 .7 2.2 1.9h-4.5z" />
      </svg>
    ),
  },
  {
    label: 'Dribbble',
    href: 'https://dribbble.com',
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
        <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
        <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
      </svg>
    ),
  },
]

export default function Footer() {
  const footerRef = useRef(null)
  const wordmarkRef = useRef(null)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const letters = wordmarkRef.current?.querySelectorAll('.footer-letter')
        if (letters?.length) {
          gsap.fromTo(
            letters,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.04,
              duration: 0.9,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: wordmarkRef.current,
                start: 'top 95%',
                once: true,
              },
            },
          )
        }
      }, footerRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      aria-label="Footer"
      className="relative w-full bg-[#050505] text-white border-t border-white/10 pt-20 sm:pt-24 pb-4 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Bold CTA Headline + Book a Call */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <h2 className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-0.02em]">
            Have an idea?
            <br />
            <span className="text-[#F59E0B]">Let&apos;s shape it.</span>
          </h2>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-2 self-start lg:self-end rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-8 py-4 text-sm sm:text-base font-semibold text-[#050505] shadow-[0_0_30px_rgba(245,158,11,0.35)] transition-colors"
          >
            <span>Book a call</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Email & Social Icon Logos */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 sm:pb-10 border-b border-white/10">
          <a
            href="mailto:hello@trishna.design"
            className="group inline-flex items-center gap-2 text-lg sm:text-2xl font-semibold tracking-tight text-white hover:text-[#F59E0B] transition-colors"
          >
            <span>hello@trishna.design</span>
            <ArrowUpRight className="h-5 w-5 text-[#F59E0B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:bg-[#F59E0B] hover:border-[#F59E0B] hover:text-[#050505] transition-all duration-200"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Menu Links & Copyright below horizontal line */}
        <div className="pt-5 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-white/55">
          <nav aria-label="Footer Navigation" className="flex items-center gap-6">
            <a href="#work" className="hover:text-[#F59E0B] transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-[#F59E0B] transition-colors">
              Services
            </a>
          </nav>

          <p>@2025 Trishna</p>
        </div>

        {/* Giant Bold Wordmark with Staggered Incoming Animation */}
        <div className="pt-4 sm:pt-6 overflow-hidden">
          <div
            ref={wordmarkRef}
            aria-label={WORDMARK}
            className="font-display font-black uppercase text-[#F59E0B] text-[18.5vw] sm:text-[17.5vw] lg:text-[16.5vw] leading-[0.82] tracking-[-0.025em] text-center whitespace-nowrap select-none"
          >
            {WORDMARK.split('').map((char, idx) => (
              <span
                key={idx}
                className="footer-letter inline-block will-change-transform"
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
