import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { PropertySlideshow } from "@/components/property-slideshow"
import { ServicesSection } from "@/components/services-section"
import { PortfolioSection } from "@/components/portfolio-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PropertySlideshow />
        <ServicesSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
