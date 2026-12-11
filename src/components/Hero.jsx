import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion } from 'motion/react'

const HERO_NAME = 'TRISHNA'

export default function Hero() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const characterWrapRef = useRef(null)
  const characterFloatRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 1.4 },
          0,
        )
      }

      // Character rises in at full opacity so background text never bleeds through
      if (characterWrapRef.current) {
        tl.fromTo(
          characterWrapRef.current,
          { y: 44, scale: 0.96 },
          { y: 0, scale: 1, duration: 1.15, ease: 'expo.out' },
          0,
        )
      }

      // Luxury curtain unfold from behind the character at full opacity
      if (textRef.current) {
        tl.fromTo(
          textRef.current,
          {
            clipPath: 'inset(0% 50% 0% 50%)',
            scale: 1.04,
          },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 1.25,
            ease: 'expo.out',
          },
          0.12,
        )
      }

      // Subtle continuous breathing float on the 3D character
      if (characterFloatRef.current) {
        gsap.to(characterFloatRef.current, {
          y: -8,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      // Smooth 2D mouse parallax for layered depth (keeps character strictly in front of text)
      const textX = gsap.quickTo(textRef.current, 'x', {
        duration: 0.75,
        ease: 'power3.out',
      })
      const textY = gsap.quickTo(textRef.current, 'y', {
        duration: 0.75,
        ease: 'power3.out',
      })
      const charX = gsap.quickTo(characterWrapRef.current, 'x', {
        duration: 0.6,
        ease: 'power3.out',
      })
      const charY = gsap.quickTo(characterWrapRef.current, 'y', {
        duration: 0.6,
        ease: 'power3.out',
      })

      const handlePointerMove = (e) => {
        const rect = sectionRef.current?.getBoundingClientRect()
        if (!rect) return
        const normX = (e.clientX - rect.left) / rect.width - 0.5
        const normY = (e.clientY - rect.top) / rect.height - 0.5

        textX(normX * -18)
        textY(normY * -10)
        charX(normX * 22)
        charY(normY * 14)
      }

      const handlePointerLeave = () => {
        textX(0)
        textY(0)
        charX(0)
        charY(0)
      }

      const section = sectionRef.current
      section?.addEventListener('pointermove', handlePointerMove)
      section?.addEventListener('pointerleave', handlePointerLeave)

      return () => {
        section?.removeEventListener('pointermove', handlePointerMove)
        section?.removeEventListener('pointerleave', handlePointerLeave)
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-16 pt-20 sm:pt-24 pb-8 sm:pb-12"
    >
      {/* Ambient amber radial glow behind character (fades cleanly to #050505 before bottom edge) */}
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{
          maskImage: 'linear-gradient(to bottom, black 68%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 68%, transparent 100%)',
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.22)_0%,rgba(245,158,11,0.06)_36%,transparent_66%)]"
      />

      {/* Center Stage: Giant "TRISHNA" just below navbar, behind 3D Character */}
      <div className="relative flex-1 grid place-items-start justify-items-center w-full pt-2 sm:pt-3">
        {/* Background Giant Typography (strictly behind character) */}
        <h1
          ref={textRef}
          aria-label="Trishna"
          className="col-start-1 row-start-1 relative z-0 font-display font-black uppercase text-[#F59E0B] text-[32vw] sm:text-[30vw] md:text-[28vw] lg:text-[27vw] leading-[0.86] tracking-[-0.02em] scale-y-[1.16] origin-top -mt-3 sm:-mt-5 select-none flex items-center justify-center whitespace-nowrap overflow-hidden will-change-transform"
        >
          {HERO_NAME}
        </h1>

        {/* Foreground 3D Character Cutout (strictly above TRISHNA text) */}
        <div
          ref={characterWrapRef}
          className="col-start-1 row-start-1 relative z-30 w-full flex items-center justify-center pointer-events-none will-change-transform mt-14 sm:mt-18 md:mt-24 lg:mt-28"
        >
          <div
            ref={characterFloatRef}
            className="relative w-[440px] sm:w-[580px] md:w-[700px] lg:w-[820px] xl:w-[900px]"
          >
            <img
              src="/hero.png"
              alt="Trishna 3D character portrait"
              className="w-full h-auto object-contain select-none"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* Bio left + Book a call CTA right (positioned higher, beside lower character) */}
      <div className="relative z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full max-w-[1400px] mx-auto -mt-6 sm:-mt-24 md:-mt-32 lg:-mt-44 pb-6 sm:pb-10">
        <div className="-translate-y-6 sm:-translate-y-10 md:-translate-y-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg sm:text-xl md:text-2xl text-white/90 leading-[1.45] max-w-[360px] font-normal tracking-[-0.01em]"
          >
            I help brands turn
            <br />
            ideas into structured,
            <br />
            meaningful experiences
          </motion.p>
        </div>

        <div className="-translate-y-4 sm:-translate-y-8 md:-translate-y-10">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-10 py-5 text-base sm:text-lg md:text-xl font-semibold text-[#050505] shadow-[0_0_32px_rgba(245,158,11,0.4)] transition-colors"
          >
            Book a call with me
          </motion.a>
        </div>
      </div>
    </section>
  )
}
