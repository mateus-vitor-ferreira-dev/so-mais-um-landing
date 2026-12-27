import { getGradeDePlanos } from '@/lib/planos'
import { getSports } from '@/lib/sports'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import PlayerSection from '@/components/landing/PlayerSection'
import ModalidadesSection from '@/components/landing/ModalidadesSection'
import OwnerSection from '@/components/landing/OwnerSection'
import FAQSection from '@/components/landing/FAQSection'
import CTASection from '@/components/landing/CTASection'
import Footer from '@/components/landing/Footer'

export default async function LandingPage() {
  const [grade, sports] = await Promise.all([getGradeDePlanos(), getSports()])

  return (
    <>
      <Navbar />
      <main id="topo">
        <HeroSection />
        <PlayerSection />
        <ModalidadesSection sports={sports} />
        <OwnerSection grade={grade} />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
