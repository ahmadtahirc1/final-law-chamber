"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"

const team = [
  {
    name: "Advocate Ali Abbas Sheikh",
    role: "Senior Partner",
    experience: "25+ Years",
    image: "WhatsApp Image 2025-10-24 at 10.30.49_9504fb82.jpg",
  },
  {
    name: "Advocate Ahmad Zulfiqar",
    role: "Expert in Civil drafting and file preparation along with arguments in complex prepositions",
    experience: "15+ Years",
    image: "/Ahmad Zulfiqar Advocate.jpg",
  },
  {
    name: "Advocate Imran Khan",
    role: "Criminal Defense Expert",
    experience: "18+ Years",
    image: "/professional-pakistani-male-lawyer-in-suit.jpg",
  },
  {
    name: "Advocate Fatima Malik",
    role: "Family Law Expert",
    experience: "12+ Years",
    image: "/professional-pakistani-female-lawyer.jpg",
  },
  {
    name: "Advocate Hassan Raza",
    role: "Property & Real Estate Law",
    experience: "20+ Years",
    image: "/professional-pakistani-male-lawyer.jpg",
  },
  {
    name: "Advocate Ayesha Siddiqui",
    role: "Immigration & Labor Law",
    experience: "10+ Years",
    image: "/professional-pakistani-female-lawyer-in-office.jpg",
  },
    {
    name: "Advocate Ayesha Siddiqui",
    role: "Immigration & Labor Law",
    experience: "10+ Years",
    image: "/professional-pakistani-female-lawyer-in-office.jpg",
  },
]

export function TeamSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Expert Team</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Meet the legal professionals dedicated to your success
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-6 rounded-xl text-center hover:border-primary/50 transition-all"
            >
              <Image
                src={member.image || "/placeholder.svg"}
                alt={member.name}
                width={400}
                height={400}
                className="rounded-xl mb-6 w-full"
              />
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-primary mb-1">{member.role}</p>
              <p className="text-sm text-muted-foreground">{member.experience}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
