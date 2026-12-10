import { motion } from 'motion/react'
import { ProjectDeck } from './ui/scroll-stacking-cards'

export default function ProjectsSection() {
  return (
    <section
      id="work"
      className="relative w-full bg-[#050505] pt-14 sm:pt-20 pb-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 mb-2 sm:mb-4"
      >
        <h2 className="font-display font-black uppercase text-[#F59E0B] text-5xl sm:text-7xl md:text-8xl tracking-[-0.02em] leading-none">
          PROJECTS
        </h2>
      </motion.div>

      <ProjectDeck ground="#050505" />
    </section>
  )
}
