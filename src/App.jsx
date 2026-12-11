import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ClientTrustMarquee from './components/ClientTrustMarquee'
import ProjectsSection from './components/ProjectsSection'
import ServicesSection from './components/ServicesSection'
import PhilosophySection from './components/PhilosophySection'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <Navbar />
      <Hero />
      <ClientTrustMarquee />
      <ProjectsSection />
      <ServicesSection />
      <PhilosophySection />
      <Footer />
    </main>
  )
}
