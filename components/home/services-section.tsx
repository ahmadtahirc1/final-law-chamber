"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Scale, Building2, Home, Heart, Shield, FileText } from "lucide-react"

const services = [
  {
    icon: Scale,
    title: "Civil Litigation",
    description: "Expert representation in civil matters with proven track record",
  },
  {
    icon: Building2,
    title: "Corporate Law",
    description: "Business legal services and corporate compliance solutions",
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Real estate transactions and property dispute resolution",
  },
  {
    icon: Heart,
    title: "Family Law",
    description: "Sensitive family matters handled with care and expertise",
  },
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Strong defense representation for criminal cases",
  },
  {
    icon: FileText,
    title: "Contract Law",
    description: "Contract drafting, review, and dispute resolution",
  },
]

export function ServicesSection() {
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
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Legal Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive legal solutions for all your needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="glass-card p-8 rounded-xl hover:border-primary/50 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
