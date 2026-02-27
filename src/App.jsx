import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import AboutSection from './components/AboutSection'
import ImpactSection from './components/ImpactSection'
import PricingTable from './components/PricingTable'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSlider />
      <AboutSection />
      <ImpactSection />
      <PricingTable />
      <ContactSection />
      <Footer />
    </div>
  )
}
