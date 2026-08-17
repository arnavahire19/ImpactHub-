"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Award,
  Download,
  ExternalLink,
  Calendar,
  Clock,
  Search,
  Filter,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { currentUser, certificates } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function CertificatesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")

  const userCertificates = certificates.filter(
    (cert) => cert.user_id === currentUser.id
  )

  const totalHours = userCertificates.reduce(
    (sum, cert) => sum + cert.hours_completed,
    0
  )

  const filteredCertificates = userCertificates.filter((cert) => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return (
      cert.opportunity?.title.toLowerCase().includes(query) ||
      cert.organization?.name.toLowerCase().includes(query)
    )
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">My Certificates</h1>
        <p className="text-muted-foreground">
          View and download your earned certificates.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-3 gap-4"
      >
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-6 text-center">
            <Award className="h-8 w-8 mx-auto mb-2 text-primary" />
            <p className="text-3xl font-bold">{userCertificates.length}</p>
            <p className="text-sm text-muted-foreground">Certificates Earned</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-accent/10 to-accent/5">
          <CardContent className="p-6 text-center">
            <Clock className="h-8 w-8 mx-auto mb-2 text-accent" />
            <p className="text-3xl font-bold">{totalHours}</p>
            <p className="text-sm text-muted-foreground">Total Hours</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-amber-500/10 to-amber-500/5">
          <CardContent className="p-6 text-center">
            <Shield className="h-8 w-8 mx-auto mb-2 text-amber-500" />
            <p className="text-3xl font-bold">{userCertificates.length}</p>
            <p className="text-sm text-muted-foreground">Verified Certificates</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Search */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
        <Input
          placeholder="Search certificates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search className="h-4 w-4" />}
          className="max-w-md"
        />
      </motion.div>

      {/* Certificates Grid */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.3 }}
      >
        {filteredCertificates.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredCertificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  {/* Certificate Preview */}
                  <div className="relative bg-gradient-to-br from-primary/5 via-primary/10 to-accent/5 p-6">
                    <div className="absolute top-4 right-4">
                      <Badge variant="success" className="gap-1">
                        <Shield className="h-3 w-3" />
                        Verified
                      </Badge>
                    </div>

                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-bold text-lg mb-1">
                        Certificate of Completion
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {cert.organization?.name}
                      </p>

                      <div className="flex justify-center gap-6 text-sm">
                        <div>
                          <p className="text-muted-foreground">Hours</p>
                          <p className="font-semibold">{cert.hours_completed}h</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-semibold">
                            {new Date(cert.issued_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">{cert.opportunity?.title}</h4>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <Avatar className="h-5 w-5">
                        <AvatarImage src={cert.organization?.logo_url} />
                        <AvatarFallback>ORG</AvatarFallback>
                      </Avatar>
                      <span>{cert.organization?.name}</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg text-xs text-muted-foreground mb-4">
                      <Shield className="h-3 w-3" />
                      <span className="font-mono">{cert.verification_code}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button className="flex-1" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Award className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">No certificates yet</h3>
            <p className="text-muted-foreground mb-6">
              Complete volunteer opportunities to earn certificates.
            </p>
            <Button asChild>
              <Link href="/student/browse">Browse Opportunities</Link>
            </Button>
          </div>
        )}
      </motion.div>
    </div>
  )
}
