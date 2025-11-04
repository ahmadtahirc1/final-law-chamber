"use client"

import { motion } from "framer-motion"
import { Search, Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockCases = [
  {
    id: "LC-2025-001",
    title: "Property Dispute - Gulberg",
    status: "In Progress",
    nextHearing: "2025-01-15",
    progress: 60,
    statusColor: "bg-blue-500",
  },
  {
    id: "LC-2025-002",
    title: "Corporate Contract Review",
    status: "Under Review",
    nextHearing: "2025-01-20",
    progress: 40,
    statusColor: "bg-yellow-500",
  },
  {
    id: "LC-2024-089",
    title: "Family Court - Custody",
    status: "Completed",
    nextHearing: "N/A",
    progress: 100,
    statusColor: "bg-green-500",
  },
]

export function TrackerTab() {
  return (
    <div className="max-w-4xl mx-auto">
      <Card className="glass-card p-6 mb-8">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by case number or title..." className="pl-10" />
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {mockCases.map((caseItem, index) => (
          <motion.div
            key={caseItem.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="glass-card p-6 hover:border-primary/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-semibold">{caseItem.title}</h3>
                    <Badge variant="outline" className="border-primary text-primary">
                      {caseItem.id}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>Next: {caseItem.nextHearing}</span>
                    </div>
                  </div>
                </div>
                <div className={`w-3 h-3 rounded-full ${caseItem.statusColor}`} />
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{caseItem.progress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${caseItem.progress}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                {caseItem.status === "Completed" ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : caseItem.status === "In Progress" ? (
                  <Clock className="w-4 h-4 text-blue-500" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-yellow-500" />
                )}
                <span className="text-sm font-medium">{caseItem.status}</span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
