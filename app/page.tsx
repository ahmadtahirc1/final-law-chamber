import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { ServicesSection } from "@/components/home/services-section"
import { AIFeaturesSection } from "@/components/home/ai-features-section"
import { StatsSection } from "@/components/home/stats-section"
import { ClientsSection } from "@/components/home/clients-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <AIFeaturesSection />
      <StatsSection />
      <ClientsSection />
      <TestimonialsSection />
    </main>
  )
}
