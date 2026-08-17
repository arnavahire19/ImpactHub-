"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { QRCodeSVG } from 'qrcode.react'
import {
  QrCode,
  Download,
  Copy,
  Check,
  Users,
  Clock,
  Calendar,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { organizations, allOpportunities } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function AttendancePage() {
  const [selectedOpportunity, setSelectedOpportunity] = React.useState<string>("")
  const [qrCopied, setQrCopied] = React.useState(false)
  const [selectedTab, setSelectedTab] = React.useState("generate")

  const org = organizations[0]
  const orgOpportunities = allOpportunities.filter(
    (opp) => opp.organization_id === org.id && opp.status === "active"
  )

  // Mock attendance data
  const attendanceData = [
    { name: "Sarah Chen", email: "sarah.chen@university.edu", time: "9:00 AM", status: "present" },
    { name: "Marcus Johnson", email: "m.johnson@university.edu", time: "9:15 AM", status: "present" },
    { name: "Emily Rodriguez", email: "emily.r@university.edu", time: "9:30 AM", status: "present" },
    { name: "David Kim", email: "d.kim@university.edu", time: "-", status: "absent" },
    { name: "Lisa Wang", email: "lisa.w@university.edu", time: "9:05 AM", status: "present" },
  ]

  const qrUrl = `https://impacthub.app/attend/${selectedOpportunity || "demo"}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(qrUrl)
    setQrCopied(true)
    setTimeout(() => setQrCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Attendance Management</h1>
        <p className="text-muted-foreground">
          Generate QR codes and track volunteer attendance.
        </p>
      </motion.div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="generate">Generate QR</TabsTrigger>
          <TabsTrigger value="scan">Scan Attendance</TabsTrigger>
          <TabsTrigger value="records">Attendance Records</TabsTrigger>
        </TabsList>

        {/* Generate QR Tab */}
        <TabsContent value="generate" className="space-y-6">
          <motion.div {...fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Generate Attendance QR Code
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Opportunity</label>
                  <select
                    className="w-full h-10 px-3 rounded-lg border border-input bg-background"
                    value={selectedOpportunity}
                    onChange={(e) => setSelectedOpportunity(e.target.value)}
                  >
                    <option value="">Choose an opportunity...</option>
                    {orgOpportunities.map((opp) => (
                      <option key={opp.id} value={opp.id}>
                        {opp.title}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedOpportunity && (
                  <div className="flex flex-col items-center justify-center p-8 bg-white rounded-xl border">
                    <p className="text-sm text-muted-foreground mb-4">
                      Scan this QR code to mark attendance
                    </p>
                    <QRCodeSVG value={qrUrl} size={200} level="H" />
                    <p className="text-xs text-muted-foreground mt-4 max-w-xs text-center">
                      Volunteers can scan this code at the event location to check in automatically
                    </p>
                  </div>
                )}

                {selectedOpportunity && (
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={copyToClipboard}
                    >
                      {qrCopied ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Link
                        </>
                      )}
                    </Button>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Scan Tab */}
        <TabsContent value="scan" className="space-y-6">
          <motion.div {...fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Scan Attendance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col items-center justify-center p-12 bg-muted/50 rounded-xl border-2 border-dashed">
                  <QrCode className="h-16 w-16 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground text-center">
                    Camera access required for QR scanning
                  </p>
                  <Button className="mt-4">
                    Enable Camera
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  Or manually enter attendance by selecting an opportunity below
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Records Tab */}
        <TabsContent value="records" className="space-y-6">
          <motion.div {...fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle>Attendance Records</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {attendanceData.map((attendee, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg border bg-card"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {attendee.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{attendee.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {attendee.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">
                          {attendee.time}
                        </span>
                        <Badge
                          variant={attendee.status === "present" ? "success" : "destructive"}
                        >
                          {attendee.status === "present" ? "Present" : "Absent"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
