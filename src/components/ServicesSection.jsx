import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    id: 'design-strategy',
    number: '01',
    title: 'Design Strategy',
    scope: 'Research · Positioning',
    description:
      'Before a single pixel is placed, I map your audience, product goals, and market edge so every design decision is rooted in clarity.',
    deliverables: [
      'Product & Brand Audit',
      'User Journey & Flows',
      'Information Architecture',
    ],
  },
  {
    id: 'brand-identity',
    number: '02',
    title: 'Brand Identity',
    scope: 'Visual Systems · Craft',
    description:
      'Distinctive visual languages—typography, color systems, and art direction—built to make your brand unmistakable across every touchpoint.',
    deliverables: [
      'Logo & Mark System',
      'Typography & Color Palette',
      'Brand Guidelines',
    ],
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    scope: 'Interfaces · Systems',
    description:
      'High-craft interfaces and scalable component libraries designed for effortless usability, clear hierarchy, and tactile interaction.',
    deliverables: [
      'Wireframes & Prototyping',
      'Scalable Design Systems',
      'Interaction Design',
    ],
  },
  {
    id: 'digital-design',
    number: '04',
    title: 'Digital Design',
    scope: 'Web · Kinetic Motion',
    description:
      'Flagship websites and digital launches engineered with expressive typography, GSAP choreography, and responsive precision.',
    deliverables: [
      'Flagship Web Experiences',
      'GSAP & Motion Direction',
      'Launch Campaign Visuals',
    ],
  },
]

const TOOLS = [
  'Figma',
  'Photoshop',
  'Illustrator',
  'Framer',
  'GSAP',
  'React',
]

export default function ServicesSection() {
  const [openIndex, setOpenIndex] = useState(0)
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

        const rows = listRef.current?.querySelectorAll('.service-row')
        if (rows?.length) {
          gsap.fromTo(
            rows,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.09,
              duration: 0.7,
              ease: 'power3.out',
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
      className="relative w-full bg-[#050505] text-white py-20 sm:py-28 px-6 sm:px-10 md:px-16 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Top Editorial Heading */}
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
        >
          <h2 className="font-display font-black uppercase text-5xl sm:text-7xl lg:text-[5.25rem] leading-[0.9] tracking-[-0.02em]">
            What I help
            <br />
            you to <span className="text-[#F59E0B]">Shape.</span>
          </h2>

          <p className="text-sm sm:text-base text-white/55 max-w-xs leading-relaxed">
            Four focused disciplines to take a brand from raw idea to memorable
            digital flagship.
          </p>
        </div>

        {/* Architectural Typographic Accordion List */}
        <div ref={listRef} className="border-t border-white/15">
          {SERVICES.map((service, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={service.id}
                className={`service-row border-b transition-colors duration-300 ${
                  isOpen ? 'border-[#F59E0B]/50' : 'border-white/15'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="group w-full py-6 sm:py-8 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span
                      className={`font-display font-black text-xl sm:text-2xl tracking-wider transition-colors duration-300 ${
                        isOpen
                          ? 'text-[#F59E0B]'
                          : 'text-white/30 group-hover:text-[#F59E0B]/80'
                      }`}
                    >
                      {service.number}
                    </span>

                    <h3
                      className={`font-display font-black uppercase text-3xl sm:text-5xl lg:text-[4.25rem] leading-[0.92] tracking-[-0.02em] transition-all duration-300 group-hover:translate-x-2 ${
                        isOpen
                          ? 'text-[#F59E0B]'
                          : 'text-white group-hover:text-white'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-5 shrink-0">
                    <span className="hidden md:inline-block text-xs uppercase tracking-[0.18em] text-white/45 font-medium">
                      {service.scope}
                    </span>

                    <span
                      className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#F59E0B] border-[#F59E0B] text-[#050505]'
                          : 'border-white/20 text-white/70 group-hover:border-[#F59E0B] group-hover:text-[#F59E0B]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={2.2} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={2.2} />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 sm:pb-10 pl-0 sm:pl-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-end">
                        <p className="md:col-span-6 text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
                          {service.description}
                        </p>

                        <ul className="md:col-span-4 space-y-1.5 text-xs sm:text-sm text-white/80">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2.5">
                              <span className="h-px w-3 bg-[#F59E0B]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="md:col-span-2 flex md:justify-end">
                          <a
                            href="#contact"
                            className="group/cta inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#F59E0B] hover:text-[#FBBF24] transition-colors"
                          >
                            <span>Discuss</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Clean Architectural Tool Strip */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-white/40">
          <span>Tools I work with</span>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/65">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="hover:text-[#F59E0B] transition-colors select-none"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
