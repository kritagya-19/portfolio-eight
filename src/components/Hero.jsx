import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion } from 'motion/react'
import ClientTrustMarquee from './ClientTrustMarquee'

const HERO_NAME = 'TRISHNA'

export default function Hero() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const characterWrapRef = useRef(null)
  const characterFloatRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const letters = textRef.current?.querySelectorAll('.hero-letter')

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      if (glowRef.current) {
        tl.fromTo(
          glowRef.current,
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 1.2 },
          0,
        )
      }

      if (letters?.length) {
        tl.fromTo(
          letters,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.045,
          },
          0.1,
        )
      }

      if (characterWrapRef.current) {
        tl.fromTo(
          characterWrapRef.current,
          { y: 60, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 1.05, ease: 'power3.out' },
          0.25,
        )
      }

      // Subtle continuous breathing float on the 3D character
      if (characterFloatRef.current) {
        gsap.to(characterFloatRef.current, {
          y: -10,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }

      // Mouse parallax for layered depth between background text and foreground character
      const textX = gsap.quickTo(textRef.current, 'x', {
        duration: 0.65,
        ease: 'power3.out',
      })
      const textY = gsap.quickTo(textRef.current, 'y', {
        duration: 0.65,
        ease: 'power3.out',
      })
      const charX = gsap.quickTo(characterWrapRef.current, 'x', {
        duration: 0.55,
        ease: 'power3.out',
      })
      const charY = gsap.quickTo(characterWrapRef.current, 'y', {
        duration: 0.55,
        ease: 'power3.out',
      })
      const charRotY = gsap.quickTo(characterWrapRef.current, 'rotationY', {
        duration: 0.65,
        ease: 'power3.out',
      })
      const charRotX = gsap.quickTo(characterWrapRef.current, 'rotationX', {
        duration: 0.65,
        ease: 'power3.out',
      })

      const handlePointerMove = (e) => {
        const rect = sectionRef.current?.getBoundingClientRect()
        if (!rect) return
        const normX = (e.clientX - rect.left) / rect.width - 0.5
        const normY = (e.clientY - rect.top) / rect.height - 0.5

        textX(normX * -22)
        textY(normY * -12)
        charX(normX * 26)
        charY(normY * 16)
        charRotY(normX * 8)
        charRotX(normY * -6)
      }

      const handlePointerLeave = () => {
        textX(0)
        textY(0)
        charX(0)
        charY(0)
        charRotY(0)
        charRotX(0)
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
      style={{ perspective: 1200 }}
      className="relative min-h-screen w-full bg-[#050505] overflow-hidden flex flex-col justify-between px-6 sm:px-10 md:px-16 pt-20 sm:pt-24 pb-8 sm:pb-12"
    >
      {/* Ambient crimson radial glow behind character */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(245,158,11,0.22)_0%,rgba(245,158,11,0.06)_36%,transparent_66%)]"
      />

      {/* Center Stage: Giant "TRISHNA" just below navbar, behind 3D Character */}
      <div className="relative flex-1 grid place-items-start justify-items-center w-full pt-2 sm:pt-3">
        {/* Background Giant Typography */}
        <h1
          ref={textRef}
          aria-label="Trishna"
          className="col-start-1 row-start-1 relative z-10 font-display font-black uppercase text-[#F59E0B] text-[32vw] sm:text-[30vw] md:text-[28vw] lg:text-[27vw] leading-[0.86] tracking-[-0.02em] scale-y-[1.16] origin-top -mt-3 sm:-mt-5 select-none flex items-center justify-center whitespace-nowrap overflow-hidden"
        >
          {HERO_NAME.split('').map((char, index) => (
            <span
              key={index}
              className="hero-letter inline-block will-change-transform"
            >
              {char}
            </span>
          ))}
        </h1>

        {/* Foreground 3D Character Cutout */}
        <div
          ref={characterWrapRef}
          className="col-start-1 row-start-1 relative z-20 w-full flex items-center justify-center pointer-events-none will-change-transform mt-10 sm:mt-14 md:mt-16 lg:mt-20"
        >
          <div
            ref={characterFloatRef}
            className="relative w-[420px] sm:w-[550px] md:w-[670px] lg:w-[780px] xl:w-[860px]"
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
            className="text-base sm:text-lg md:text-xl text-white/90 leading-[1.45] max-w-[320px] font-normal tracking-[-0.01em]"
          >
            I help brands turn
            <br />
            ideas into structured,
            <br />
            meaningful experiences
          </motion.p>
        </div>

        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center justify-center rounded-full bg-[#F59E0B] hover:bg-[#FBBF24] px-8 py-4 text-sm sm:text-base md:text-lg font-semibold text-[#050505] shadow-[0_0_32px_rgba(245,158,11,0.4)] transition-colors"
        >
          Book a call with me
        </motion.a>
      </div>

      {/* Integrated Client Trust & Infinite Logo Marquee */}
      <ClientTrustMarquee />
    </section>
  )
}
