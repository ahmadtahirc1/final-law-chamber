"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, FileText, Download, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const documentTypes = [
  "Contract Agreement",
  "Power of Attorney",
  "Legal Notice",
  "Affidavit",
  "Rental Agreement",
  "Will & Testament",
]

export function DocumentTab() {
  const [selectedType, setSelectedType] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isGenerated, setIsGenerated] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setIsGenerated(true)
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <Card className="glass-card p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Upload Document</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Upload your legal document for AI-powered review and analysis
            </p>
          </div>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Choose File</Button>
        </Card>

        <Card className="glass-card p-8">
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Generate Document</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Create legal documents using our AI-powered templates
            </p>
          </div>
          <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent">
            Start Creating
          </Button>
        </Card>
      </div>

      <Card className="glass-card p-8">
        <h3 className="text-2xl font-semibold mb-6">Document Templates</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {documentTypes.map((type) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedType(type)}
              className={`p-4 rounded-lg border transition-all ${
                selectedType === type ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
              }`}
            >
              <FileText className="w-6 h-6 text-primary mb-2" />
              <p className="text-sm font-medium">{type}</p>
            </motion.button>
          ))}
        </div>

        {selectedType && !isGenerated && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            >
              {isGenerating ? "Generating..." : `Generate ${selectedType}`}
            </Button>
          </motion.div>
        )}

        {isGenerated && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-muted p-6 rounded-lg"
          >
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <h4 className="font-semibold">Document Generated Successfully</h4>
                <p className="text-sm text-muted-foreground">{selectedType}</p>
              </div>
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Download Document
            </Button>
          </motion.div>
        )}
      </Card>
    </div>
  )
}
