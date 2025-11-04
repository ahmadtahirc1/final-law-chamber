"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function AboutHero() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">
              About <span className="gradient-text">Hussain Law Chambers</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Established with a vision to provide exceptional legal services, Hussain Law Chambers has grown to become
              one of Pakistan's most respected law firms.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our commitment to excellence, combined with cutting-edge AI technology, ensures that our clients receive
              the best possible legal representation and guidance.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <Image
              src="/modern-law-office-interior-with-books-and-scales.jpg"
              alt="Law Office"
              width={600}
              height={600}
              className="rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
