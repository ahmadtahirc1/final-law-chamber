"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check } from "lucide-react"

const clientCategories = [
  {
    title: "Corporate Clients",
    clients: [
      "Leading Manufacturing Companies",
      "Financial Institutions",
      "Real Estate Developers",
      "Technology Startups",
      "Import/Export Businesses",
    ],
  },
  {
    title: "Individual Clients",
    clients: [
      "Property Owners",
      "Business Professionals",
      "Government Officials",
      "International Clients",
      "Local Families",
    ],
  },
  {
    title: "Legal Areas",
    clients: [
      "High Court Litigation",
      "Corporate Mergers & Acquisitions",
      "Property Disputes",
      "Family Court Matters",
      "Criminal Defense Cases",
    ],
  },
]

export function ClientsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Valued Clients</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Trusted by leading businesses and individuals across Pakistan
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {clientCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-8 rounded-xl"
            >
              <h3 className="text-2xl font-semibold mb-6 gradient-text">{category.title}</h3>
              <ul className="space-y-3">
                {category.clients.map((client, clientIndex) => (
                  <li key={clientIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{client}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
