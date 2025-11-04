"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Scale, Building2, Home, Heart, Shield, FileText, Briefcase, Globe } from "lucide-react"

const services = [
  {
    icon: Scale,
    title: "Civil Litigation",
    description:
      "Expert representation in civil matters including contract disputes, property disputes, and tort claims.",
    features: ["Contract Disputes", "Property Litigation", "Tort Claims", "Appeals"],
  },
  {
    icon: Building2,
    title: "Corporate Law",
    description: "Comprehensive corporate legal services for businesses of all sizes.",
    features: ["Company Formation", "Mergers & Acquisitions", "Corporate Governance", "Compliance"],
  },
  {
    icon: Home,
    title: "Property Law",
    description: "Complete real estate legal services from transactions to dispute resolution.",
    features: ["Property Transactions", "Title Verification", "Lease Agreements", "Dispute Resolution"],
  },
  {
    icon: Heart,
    title: "Family Law",
    description: "Sensitive handling of family matters with care and professionalism.",
    features: ["Divorce Proceedings", "Child Custody", "Maintenance", "Inheritance"],
  },
  {
    icon: Shield,
    title: "Criminal Defense",
    description: "Strong defense representation for all types of criminal cases.",
    features: ["Trial Defense", "Bail Applications", "Appeals", "Legal Consultation"],
  },
  {
    icon: FileText,
    title: "Contract Law",
    description: "Expert contract drafting, review, and dispute resolution services.",
    features: ["Contract Drafting", "Review & Analysis", "Negotiation", "Dispute Resolution"],
  },
  {
    icon: Briefcase,
    title: "Employment Law",
    description: "Protecting rights of both employers and employees.",
    features: ["Employment Contracts", "Wrongful Termination", "Workplace Disputes", "Labor Law"],
  },
  {
    icon: Globe,
    title: "International Law",
    description: "Cross-border legal services and international transactions.",
    features: ["International Contracts", "Trade Law", "Immigration", "Foreign Investment"],
  },
]

export function ServicesGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-xl hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
              </div>
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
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
