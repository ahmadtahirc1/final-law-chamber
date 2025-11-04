"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <Card className="glass-card p-8">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <Input placeholder="Enter your name" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <Input type="email" placeholder="your@gmail.com" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <Input type="tel" placeholder="+92 300 1234567" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Legal Service</label>
            <select className="w-full px-3 py-2 bg-background border border-input rounded-md">
              <option>Civil Litigation</option>
              <option>Corporate Law</option>
              <option>Property Law</option>
              <option>Family Law</option>
              <option>Criminal Defense</option>
              <option>Contract Law</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Message</label>
            <Textarea placeholder="Describe your legal matter..." rows={4} required />
          </div>

          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            Schedule Consultation
          </Button>
        </form>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12"
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-2">Thank You!</h3>
          <p className="text-muted-foreground">We'll contact you within 24 hours to schedule your consultation.</p>
        </motion.div>
      )}
    </Card>
  )
}
