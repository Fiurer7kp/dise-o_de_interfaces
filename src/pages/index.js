import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MenuSection from '@/components/MenuSection'
import AboutSection from '@/components/AboutSection'
import EnjoySection from '@/components/EnjoySection'
import CommunitySection from '@/components/CommunitySection'
import BottomStrip from '@/components/BottomStrip'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <MenuSection />
      <AboutSection />
      <EnjoySection />
      <CommunitySection />
      <BottomStrip />
      <Footer />
    </>
  )
}