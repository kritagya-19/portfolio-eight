import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MANIFESTO =
  'I turn complex brand ideas into structured visual identities and intuitive digital experiences that feel effortless from the first scroll. Every color, layout, and interaction is built with intention to hold attention and guide users toward action.'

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
          { y: 24 },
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

        const words = manifestoRef.current?.querySelectorAll('.manifesto-word')
        if (words?.length) {
          gsap.fromTo(
            words,
            { opacity: 0.18, y: 10 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.06,
              ease: 'none',
              scrollTrigger: {
                trigger: manifestoRef.current,
                start: 'top 84%',
                end: 'bottom 48%',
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
          {/* Left: Full-bleed Parallax Portrait Card */}
          <div className="lg:col-span-5">
            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0b0d] shadow-[0_24px_60px_rgba(0,0,0,0.6)] will-change-transform"
            >
              <img
                ref={portraitRef}
                src="/about.jpg"
                alt="Trishna portrait"
                loading="lazy"
                className="block w-full h-auto object-cover select-none"
                draggable={false}
              />
            </div>
          </div>

          {/* Right: Uncluttered Manifesto + Minimal Stats */}
          <div className="lg:col-span-7 space-y-10 sm:space-y-12">
            <p
              ref={manifestoRef}
              className="max-w-[680px] text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold leading-[1.26] tracking-[-0.015em] text-white"
            >
              {MANIFESTO.split(' ').map((word, idx) => (
                <span
                  key={idx}
                  className="manifesto-word inline-block mr-[0.26em] will-change-[opacity,transform]"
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
                  <div className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#F59E0B] leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs sm:text-sm text-white/55 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
