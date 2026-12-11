import { motion } from 'motion/react'

const avatars = [
  {
    name: 'Client 1',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
  },
  {
    name: 'Client 2',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
  },
  {
    name: 'Client 3',
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
  },
  {
    name: 'Client 4',
    src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
  },
  {
    name: 'Client 5',
    src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=2&w=120&h=120&q=80',
  },
]

const brandLogos = [
  {
    name: 'Sense',
    render: (
      <span className="flex items-center gap-2.5 tracking-wide">
        <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12c1.5-3 6.5-3 8 0" />
        </svg>
        <span className="font-serif italic text-xl sm:text-2xl">Sense</span>
      </span>
    ),
  },
  {
    name: 'Shine',
    render: (
      <span className="flex items-center gap-2.5">
        <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
        </svg>
        <span className="font-display font-extrabold tracking-widest uppercase text-xl sm:text-2xl">
          Shine
        </span>
      </span>
    ),
  },
  {
    name: 'Hood Verde',
    render: (
      <span className="flex items-center gap-2.5">
        <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 3c4.5 3 6 7 6 11a6 6 0 11-12 0c0-4 1.5-8 6-11z" />
        </svg>
        <span className="font-display font-bold tracking-wider uppercase text-lg sm:text-xl">
          Hood Verde
        </span>
      </span>
    ),
  },
  {
    name: 'Nakalang',
    render: (
      <span className="flex items-center gap-2.5">
        <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M7 15l3-6 4 6 3-6" />
        </svg>
        <span className="text-base sm:text-lg font-semibold tracking-tight">Nakalang</span>
      </span>
    ),
  },
  {
    name: 'Influ',
    render: (
      <span className="flex items-center gap-2.5">
        <svg className="h-6 w-6 sm:h-7 sm:w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3l8 8-8 8-8-8 8-8z" />
        </svg>
        <span className="font-semibold tracking-widest uppercase text-lg sm:text-xl">
          Influ
        </span>
      </span>
    ),
  },
]

export default function ClientTrustMarquee() {
  return (
    <section
      aria-label="Trusted clients"
      className="relative z-30 w-full bg-[#050505] py-10 sm:py-14 px-6 sm:px-10 md:px-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12"
      >
        {/* Left: Client Avatars + 5-Star Rating + 99+ Happy clients */}
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex -space-x-2.5">
            {avatars.map((avatar) => (
              <img
                key={avatar.name}
                src={avatar.src}
                alt={avatar.name}
                loading="lazy"
                className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover ring-2 ring-[#050505] bg-zinc-800 shadow-md select-none"
              />
            ))}
          </div>

          <div className="flex flex-col">
            <div
              className="flex items-center gap-0.5 text-[#F59E0B]"
              aria-label="5 out of 5 stars"
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-current"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.173c.969 0 1.371 1.24.588 1.81l-3.376 2.454a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.376-2.454a1 1 0 00-1.175 0l-3.376 2.454c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.173a1 1 0 00.95-.69l1.288-3.967z" />
                </svg>
              ))}
            </div>
            <p className="text-xs sm:text-sm font-medium text-white/85 mt-0.5 tracking-tight">
              99+ Happy clients
            </p>
          </div>
        </div>

        {/* Right: Infinite Logo Marquee */}
        <div
          className="relative flex-1 w-full overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <motion.div
            className="flex w-max items-center gap-14 sm:gap-20 will-change-transform"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 24,
            }}
          >
            {[...brandLogos, ...brandLogos].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="text-white/45 hover:text-white/90 transition-colors duration-300 select-none shrink-0"
              >
                {logo.render}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
