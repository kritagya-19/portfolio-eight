import { useRef } from 'react'
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../lib/utils'

export const DEFAULT_PROJECTS = [
  {
    name: 'Aura Studio',
    summary: 'Brand identity, motion system, and interactive showcase for a modern design studio.',
    url: 'https://aurastudio.design',
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1600&q=85',
    accent: '#F59E0B',
  },
  {
    name: 'Velora Commerce',
    summary: 'High-conversion headless storefront with tactile product storytelling and smooth transitions.',
    url: 'https://veloracommerce.com',
    image:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1600&q=85',
    accent: '#F59E0B',
  },
  {
    name: 'Nakalang Analytics',
    summary: 'Real-time product telemetry dashboard and structured design system for SaaS teams.',
    url: 'https://nakalang.io',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85',
    accent: '#F59E0B',
  },
  {
    name: 'Sense Editorial',
    summary: 'Digital flagship and editorial publishing platform crafted for visual storytellers.',
    url: 'https://senseeditorial.co',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1600&q=85',
    accent: '#F59E0B',
  },
]

const host = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')
const clamp01 = (v) => Math.min(1, Math.max(0, v))

export function ProjectDeck({
  projects = DEFAULT_PROJECTS,
  ground = '#050505',
  className,
  children,
}) {
  const deck = useRef(null)
  const reduce = useReducedMotion() ?? false
  const count = projects.length
  const { scrollYProgress } = useScroll({
    target: deck,
    offset: ['start start', 'end end'],
  })
  const progress = useSpring(scrollYProgress, {
    stiffness: 380,
    damping: 48,
    mass: 0.35,
  })

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={deck}
        className={cn('relative w-full', className)}
        style={{ height: `${Math.max(1, count) * 100}svh` }}
        aria-label="Projects"
      >
        <div className="sticky top-0 grid h-[100svh] place-items-center overflow-hidden px-5 [perspective:1800px] sm:px-10 lg:px-14">
          {projects.map((p, i) => (
            <Card
              key={p.url}
              p={p}
              i={i}
              count={count}
              progress={progress}
              still={reduce}
              ground={ground}
            />
          ))}
        </div>
      </section>
      {children}
    </MotionConfig>
  )
}

const easeOut = (t) => 1 - (1 - t) ** 3
const ENTER = 0.72

function arrived(j, v, count) {
  if (j <= 0) return 1
  const span = Math.max(1, count - 1)
  return easeOut(clamp01((v * span - (j - 1)) / ENTER))
}

function Card({ p, i, count, progress, still, ground }) {
  const above = (v) => {
    let n = 0
    for (let j = i + 1; j < count; j++) n += arrived(j, v, count)
    return Math.min(3, n)
  }

  const y = useTransform(
    progress,
    (v) => `${(1 - arrived(i, v, count)) * 108 - above(v) * 5}svh`,
  )
  const rotateX = useTransform(
    progress,
    (v) => -(1 - arrived(i, v, count)) * 30 + above(v) * 5,
  )
  const scale = useTransform(
    progress,
    (v) => 0.9 + 0.1 * arrived(i, v, count) - above(v) * 0.05,
  )
  const filter = useTransform(
    progress,
    (v) =>
      `blur(${(
        (1 - arrived(i, v, count)) ** 2 * 12 +
        above(v) * 1.1
      ).toFixed(2)}px)`,
  )
  const dim = useTransform(progress, (v) => above(v) * 0.18)
  const stillY = useTransform(progress, (v) =>
    arrived(i, v, count) >= 0.5 ? '0svh' : '110svh',
  )

  return (
    <motion.article
      aria-label={`${p.name}: ${p.summary}`}
      className="col-start-1 row-start-1 mt-[4svh] w-[min(100%,calc(84svh*16/9),1480px)] origin-[50%_25%] will-change-[transform,filter] max-sm:w-full"
      style={{
        zIndex: i + 1,
        ...(still ? { y: stillY } : { y, rotateX, scale, filter }),
      }}
    >
      <div
        className="relative overflow-hidden rounded-[24px] ring-1 ring-white/10 shadow-[0_50px_90px_-35px_rgba(0,0,0,0.85)]"
        style={{ background: ground }}
      >
        <img
          src={p.image}
          alt={`The ${host(p.url)} homepage`}
          loading={i < 2 ? 'eager' : 'lazy'}
          decoding="async"
          className="block aspect-[16/9] w-full object-cover object-top max-sm:aspect-[4/5]"
        />
        <Visit p={p} ground={ground} />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[#050505]"
          style={{ opacity: still ? 0 : dim }}
        />
      </div>
    </motion.article>
  )
}

function Visit({ p, ground }) {
  const R = 18
  const corner = (
    <svg aria-hidden width={R} height={R} viewBox={`0 0 ${R} ${R}`} className="block">
      <path d={`M${R} 0 V${R} H0 A${R} ${R} 0 0 0 ${R} 0 Z`} fill={ground} />
    </svg>
  )

  return (
    <div className="absolute right-0 bottom-0 z-10">
      <div className="absolute right-0 bottom-full">{corner}</div>
      <div className="absolute right-full bottom-0">{corner}</div>
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${p.name} at ${host(p.url)} (opens in a new tab)`}
        className="group flex items-center gap-4 rounded-tl-[20px] py-3 pr-1 pl-5 text-white outline-none sm:gap-5 sm:py-4 sm:pl-7"
        style={{ background: ground }}
      >
        <span className="flex flex-col leading-tight">
          <span className="text-[16px] font-semibold tracking-[-0.015em] sm:text-[19px]">
            {p.name}
          </span>
          <span className="text-[13px] text-white/60 underline-offset-4 group-hover:underline group-focus-visible:underline sm:text-[15px]">
            {p.display ?? host(p.url)}
          </span>
        </span>
        <span
          className="grid size-11 place-items-center rounded-full text-[#050505] transition-transform duration-200 ease-out group-hover:rotate-45 group-active:scale-90 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 sm:size-[52px]"
          style={{ background: p.accent, outlineColor: p.accent }}
        >
          <ArrowUpRight className="size-5 sm:size-6" strokeWidth={2.2} />
        </span>
      </a>
    </div>
  )
}
