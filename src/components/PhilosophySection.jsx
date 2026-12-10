import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO =
  'I turn complex brand ideas into structured visual identities and intuitive digital experiences that feel effortless from the first scroll.'

const STATS = [
  { value: '99+', label: 'Happy Clients' },
  { value: '40+', label: 'Brands Shaped' },
  { value: '5+ Yrs', label: 'Design Craft' },
]

export default function PhilosophySection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardRef = useRef(null)
  const portraitRef = useRef(null)
  const manifestoRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const words = manifestoRef.current?.querySelectorAll('.manifesto-word')
      if (words?.length) {
        gsap.set(words, { opacity: 1 })
      }
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          },
        )

        gsap.fromTo(
          cardRef.current,
          { y: 32 },
          {
            y: -16,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )

        gsap.fromTo(
          portraitRef.current,
          { y: 20, scale: 0.97 },
          {
            y: -20,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )

        const words = manifestoRef.current?.querySelectorAll('.manifesto-word')
        if (words?.length) {
          gsap.fromTo(
            words,
            { opacity: 0.22 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: 'none',
              scrollTrigger: {
                trigger: manifestoRef.current,
                start: 'top 82%',
                end: 'bottom 52%',
                scrub: 0.5,
              },
            },
          )
        }

        const statItems = statsRef.current?.querySelectorAll('.stat-item')
        if (statItems?.length) {
          gsap.fromTo(
            statItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.1,
              duration: 0.6,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: statsRef.current,
                start: 'top 86%',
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
      id="contact"
      ref={sectionRef}
      aria-label="About Trishna"
      className="relative w-full bg-[#050505] text-white py-20 sm:py-28 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto">
        <h2
          ref={headingRef}
          className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-[-0.02em] mb-12 sm:mb-14"
        >
          Designing experiences
          <br />
          <span className="text-[#F59E0B]">that make sense.</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Clean Amber Portrait Card */}
          <div className="lg:col-span-5">
            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-3xl bg-[#F59E0B] pt-10 px-6 shadow-[0_28px_80px_rgba(245,158,11,0.16)] will-change-transform"
            >
              <img
                ref={portraitRef}
                src="/hero.png"
                alt="Trishna portrait"
                loading="lazy"
                className="relative z-10 mx-auto w-[250px] sm:w-[310px] h-auto object-contain select-none will-change-transform"
                draggable={false}
              />
            </div>
          </div>

          {/* Right: Structured Manifesto, Stats & CTAs */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-10">
            <p
              ref={manifestoRef}
              className="text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold leading-[1.3] tracking-[-0.015em] text-white"
            >
              {MANIFESTO.split(' ').map((word, idx) => (
                <span
                  key={idx}
                  className="manifesto-word inline-block mr-[0.26em] will-change-[opacity]"
                >
                  {word}
                </span>
              ))}
            </p>

            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="stat-item">
                  <div className="font-display font-black text-3xl sm:text-5xl text-[#F59E0B] leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm text-white/60 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <motion.a
                href="mailto:hello@trishna.design"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-8 py-4 text-sm sm:text-base font-semibold text-[#050505] shadow-[0_0_28px_rgba(245,158,11,0.3)] transition-colors"
              >
                <span>Start a project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <motion.a
                href="#work"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full border border-white/15 hover:border-[#F59E0B]/50 bg-white/[0.03] px-7 py-4 text-sm sm:text-base font-medium text-white/85 hover:text-white transition-colors"
              >
                View selected work
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
