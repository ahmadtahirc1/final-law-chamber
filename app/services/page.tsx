import { ServicesHero } from "@/components/services/services-hero"
import { ServicesGrid } from "@/components/services/services-grid"
import { ProcessSection } from "@/components/services/process-section"

export default function ServicesPage() {
  return (
    <main className="pt-20">
      <ServicesHero />
      <ServicesGrid />
      <ProcessSection />
    </main>
  )
}
