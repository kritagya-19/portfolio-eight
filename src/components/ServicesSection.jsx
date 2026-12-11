import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: 'design-strategy',
    number: '01',
    title: 'Design Strategy',
    scope: 'Research · Positioning',
    summary:
      'Mapping audience, positioning, and user flows before a single pixel is placed.',
  },
  {
    id: 'brand-identity',
    number: '02',
    title: 'Brand Identity',
    scope: 'Visual Systems · Craft',
    summary:
      'Distinctive logos, typography, and color systems built to stay unforgettable.',
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    scope: 'Interfaces · Systems',
    summary:
      'Intuitive interfaces and scalable component systems focused on clarity and usability.',
  },
  {
    id: 'digital-design',
    number: '04',
    title: 'Digital Design',
    scope: 'Web · Kinetic Motion',
    summary:
      'Flagship websites and launches engineered with expressive motion and precision.',
  },
]

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          headingRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          },
        )

        const lines = listRef.current?.querySelectorAll('.service-line')
        const titles = listRef.current?.querySelectorAll('.service-title-inner')

        if (lines?.length) {
          gsap.fromTo(
            lines,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              stagger: 0.08,
              duration: 0.85,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: listRef.current,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }

        if (titles?.length) {
          gsap.fromTo(
            titles,
            { yPercent: 105 },
            {
              yPercent: 0,
              stagger: 0.08,
              duration: 0.8,
              ease: 'expo.out',
              scrollTrigger: {
                trigger: listRef.current,
                start: 'top 82%',
                once: true,
              },
            },
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Services"
      className="relative w-full bg-[#050505] text-white py-20 sm:py-24 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        <h2
          ref={headingRef}
          className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-[-0.02em] mb-10 sm:mb-14"
        >
          What I help
          <br />
          you to <span className="text-[#F59E0B]">Shape.</span>
        </h2>

        <div ref={listRef} className="relative">
          <div className="service-line h-px w-full bg-white/15" />

          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx
            return (
              <div
                key={service.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className="relative"
              >
                {/* Sliding amber wash behind active row */}
                {isActive && (
                  <motion.div
                    layoutId="service-active-wash"
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 32,
                    }}
                    className="pointer-events-none absolute inset-0 bg-[#F59E0B]/[0.06]"
                  />
                )}

                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isActive}
                  className="relative z-10 w-full py-5 sm:py-7 px-2 sm:px-4 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span
                      className={`font-display font-black text-xl sm:text-2xl tracking-wider transition-colors duration-300 ${
                        isActive ? 'text-[#F59E0B]' : 'text-white/30'
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="overflow-hidden">
                      <motion.h3
                        animate={{ x: isActive ? 10 : 0 }}
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 28,
                        }}
                        className={`service-title-inner font-display font-black uppercase text-3xl sm:text-5xl lg:text-[4.25rem] leading-[0.94] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive ? 'text-[#F59E0B]' : 'text-white'
                        }`}
                      >
                        {service.title}
                      </motion.h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <span
                      className={`hidden md:inline-block text-xs uppercase tracking-[0.18em] font-medium transition-colors duration-300 ${
                        isActive ? 'text-white/80' : 'text-white/40'
                      }`}
                    >
                      {service.scope}
                    </span>

                    <motion.span
                      animate={{
                        rotate: isActive ? 45 : 0,
                        scale: isActive ? 1.05 : 1,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 24,
                      }}
                      className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isActive
                          ? 'bg-[#F59E0B] border-[#F59E0B] text-[#050505]'
                          : 'border-white/20 text-white/65'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </motion.span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="pb-6 sm:pb-8 px-2 sm:px-4 sm:pl-16 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-sm sm:text-base text-white/75 max-w-xl">
                          {service.summary}
                        </p>

                        <a
                          href="#contact"
                          className="group/cta inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F59E0B] hover:text-[#FBBF24] shrink-0 transition-colors"
                        >
                          <span>Book a call</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div
                  className={`service-line h-px w-full transition-colors duration-300 ${
                    isActive ? 'bg-[#F59E0B]/45' : 'bg-white/15'
                  }`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
