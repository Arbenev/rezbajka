import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { TechStack } from '@/components/TechStack'
import { Services } from '@/components/Services'
import { Process } from '@/components/Process'
import { Cases } from '@/components/Cases'
import { Testimonials } from '@/components/Testimonials'
import { Faq } from '@/components/Faq'
import { FinalCta } from '@/components/FinalCta'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#010101]">
      <Header />
      <main>
        <Hero />
        <TechStack />
        <Services />
        <Process />
        <Cases />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}

export default App
