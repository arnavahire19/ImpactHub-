"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Award,
  Download,
  Search,
  Calendar,
  CheckCircle,
  User,
  Plus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { organizations, allOpportunities, applications, certificates } from "@/services/mock-data"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function OrganizationCertificatesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [generateOpen, setGenerateOpen] = React.useState(false)

  const org = organizations[0]
  const orgOpportunities = allOpportunities.filter(
    (opp) => opp.organization_id === org.id
  )
  const orgCertificates = certificates.filter((cert) =>
    orgOpportunities.some((opp) => opp.id === cert.opportunity_id)
  )

  // Mock completed applicants who need certificates
  const completedApplications = applications.filter(
    (app) =>
      orgOpportunities.some((opp) => opp.id === app.opportunity_id) &&
      app.status === "completed"
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Certificates</h1>
          <p className="text-muted-foreground">
            Generate and manage certificates for completed volunteers.
          </p>
        </div>
        <Dialog open={generateOpen} onOpenChange={setGenerateOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Generate Certificate
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate Certificate</DialogTitle>
              <DialogDescription>
                Create a certificate for a volunteer who completed an opportunity.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Volunteer</label>
                <select className="w-full h-10 px-3 rounded-lg border border-input bg-background">
                  <option value="">Choose a volunteer...</option>
                  {completedApplications.map((app) => (
                    <option key={app.id} value={app.user_id}>
                      {app.profile?.first_name} {app.profile?.last_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Opportunity</label>
                <select className="w-full h-10 px-3 rounded-lg border border-input bg-background">
                  <option value="">Choose an opportunity...</option>
                  {orgOpportunities.map((opp) => (
                    <option key={opp.id} value={opp.id}>
                      {opp.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Hours Completed</label>
                <Input type="number" placeholder="Enter hours" />
              </div>
              <Button className="w-full">Generate Certificate</Button>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <Card className="bg-gradient-to-br from-purple-500/10 to-purple-500/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Issued</p>
                <p className="text-3xl font-bold">{orgCertificates.length}</p>
              </div>
              <Award className="h-10 w-10 text-purple-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-500/10 to-blue-500/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">This Month</p>
                <p className="text-3xl font-bold">12</p>
              </div>
              <Calendar className="h-10 w-10 text-blue-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-emerald-500/10 to-emerald-500/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-3xl font-bold">3</p>
              </div>
              <CheckCircle className="h-10 w-10 text-emerald-500/50" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Hours</p>
                <p className="text-3xl font-bold">1,250</p>
              </div>
              <User className="h-10 w-10 text-amber-500/50" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Certificates List */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
        <Card>
          <CardHeader>
            <CardTitle>Issued Certificates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {orgCertificates.slice(0, 6).map((cert) => (
                <div
                  key={cert.id}
                  className="p-4 rounded-lg border bg-gradient-to-br from-primary/5 to-primary/0 hover:bg-primary/10 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <Button size="icon" variant="ghost">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                  <h3 className="font-semibold mb-1">
                    {cert.opportunity?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {cert.profile?.first_name} {cert.profile?.last_name}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {new Date(cert.issued_at).toLocaleDateString()}
                    <span className="mx-1">•</span>
                    {cert.hours_completed} hours
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
