"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Hussain Law Chambers has been our trusted legal partner for over 5 years. Their expertise and AI-powered solutions have streamlined our legal processes significantly.",
    author: "Ahmed Khan",
    role: "CEO, Tech Solutions Ltd",
  },
  {
    quote:
      "The team's dedication and professionalism in handling my property dispute was exceptional. They achieved results beyond my expectations.",
    author: "Fatima Ali",
    role: "Property Owner",
  },
  {
    quote:
      "Their AI chatbot provided instant guidance when I needed it most. The combination of technology and legal expertise is truly impressive.",
    author: "Hassan Malik",
    role: "Business Owner",
  },
]

export function TestimonialsSection() {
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
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Client Testimonials</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            What our clients say about us
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="glass-card p-8 rounded-xl relative"
            >
              <Quote className="w-12 h-12 text-primary/20 absolute top-4 right-4" />
              <p className="text-muted-foreground mb-6 leading-relaxed relative z-10">"{testimonial.quote}"</p>
              <div>
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
