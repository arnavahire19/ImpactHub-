"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight,
  Mail,
  Calendar,
  Award,
  User,
  MoreHorizontal,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { organizations, allOpportunities, applications, students as profiles } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const statusConfig = {
  pending: {
    label: "Pending",
    color: "text-yellow-500 bg-yellow-500/10",
    icon: Clock,
  },
  accepted: {
    label: "Accepted",
    color: "text-emerald-500 bg-emerald-500/10",
    icon: CheckCircle,
  },
  rejected: {
    label: "Rejected",
    color: "text-red-500 bg-red-500/10",
    icon: XCircle,
  },
  waitlisted: {
    label: "Waitlisted",
    color: "text-blue-500 bg-blue-500/10",
    icon: Clock,
  },
  completed: {
    label: "Completed",
    color: "text-purple-500 bg-purple-500/10",
    icon: CheckCircle,
  },
}

export default function ApplicantsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedOpportunity, setSelectedOpportunity] = React.useState<string>("all")

  const org = organizations[0]
  const orgOpportunities = allOpportunities.filter(
    (opp) => opp.organization_id === org.id
  )

  const orgApplications = applications.filter((app) =>
    orgOpportunities.some((opp) => opp.id === app.opportunity_id)
  )

  const filteredApplications = orgApplications.filter((app) => {
    if (selectedOpportunity !== "all" && app.opportunity_id !== selectedOpportunity) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const profile = profiles.find((p) => p.user_id === app.user_id)
      const name = profile ? `${profile.first_name} ${profile.last_name}`.toLowerCase() : ""
      return name.includes(query)
    }
    return true
  })

  const pendingCount = filteredApplications.filter((a) => a.status === "pending").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Manage Applicants</h1>
        <p className="text-muted-foreground">
          Review and manage applications from volunteers.
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1">
          <Input
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </div>
        <Select value={selectedOpportunity} onValueChange={setSelectedOpportunity}>
          <SelectTrigger className="w-[250px]">
            <SelectValue placeholder="Filter by opportunity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Opportunities</SelectItem>
            {orgOpportunities.map((opp) => (
              <SelectItem key={opp.id} value={opp.id}>
                {opp.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {Object.entries(statusConfig).map(([key, config]) => {
          const count = filteredApplications.filter((a) => a.status === key).length
          const Icon = config.icon
          return (
            <Card key={key}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{config.label}</p>
                    <p className="text-2xl font-bold">{count}</p>
                  </div>
                  <div className={cn("p-2 rounded-lg", config.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </motion.div>

      {/* Tabs */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.2 }}
      >
        <Tabs defaultValue="pending" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pending">
              Pending ({pendingCount})
            </TabsTrigger>
            <TabsTrigger value="accepted">
              Accepted ({filteredApplications.filter((a) => a.status === "accepted").length})
            </TabsTrigger>
            <TabsTrigger value="all">
              All ({filteredApplications.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {filteredApplications
              .filter((a) => a.status === "pending")
              .map((app) => {
                const applicant = profiles.find((p) => p.user_id === app.user_id)
                if (!applicant) return null
                return (
                  <Card key={app.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={applicant.avatar_url} />
                            <AvatarFallback>
                              {applicant.first_name[0]}{applicant.last_name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">
                              {applicant.first_name} {applicant.last_name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Applied for {app.opportunity?.title}
                            </p>
                            <div className="flex items-center gap-4 mt-2">
                              <Badge variant="secondary" className="gap-1">
                                <Award className="h-3 w-3" />
                                {applicant.total_hours} hours
                              </Badge>
                              <Badge variant="secondary" className="gap-1">
                                <Calendar className="h-3 w-3" />
                                Impact Score: {applicant.impact_score}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Mail className="mr-2 h-4 w-4" />
                            Message
                          </Button>
                          <Button variant="destructive" size="sm">
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                          <Button size="sm">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Accept
                          </Button>
                        </div>
                      </div>
                      <Separator className="mt-4" />
                      <div className="mt-4">
                        <p className="text-sm font-medium mb-2">Application Message:</p>
                        <p className="text-sm text-muted-foreground">{app.message}</p>
                      </div>
                      <div className="mt-4">
                        <p className="text-sm font-medium mb-2">Skills:</p>
                        <div className="flex flex-wrap gap-2">
                          {applicant.skills.slice(0, 5).map((skill) => (
                            <Badge key={skill} variant="outline">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
          </TabsContent>

          <TabsContent value="accepted" className="space-y-4">
            {filteredApplications
              .filter((a) => a.status === "accepted")
              .map((app) => {
                const applicant = profiles.find((p) => p.user_id === app.user_id)
                if (!applicant) return null
                return (
                  <Card key={app.id} className="hover:shadow-md transition-shadow bg-emerald-500/5 border-emerald-500/20">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={applicant.avatar_url} />
                            <AvatarFallback>
                              {applicant.first_name[0]}{applicant.last_name[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h3 className="font-semibold">
                              {applicant.first_name} {applicant.last_name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {app.opportunity?.title}
                            </p>
                          </div>
                        </div>
                        <Badge className="gap-1 bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
                          <CheckCircle className="h-3 w-3" />
                          Accepted
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            {filteredApplications.map((app) => {
              const applicant = profiles.find((p) => p.user_id === app.user_id)
              if (!applicant) return null
              const StatusIcon = statusConfig[app.status].icon
              return (
                <Card key={app.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={applicant.avatar_url} />
                          <AvatarFallback>
                            {applicant.first_name[0]}{applicant.last_name[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold">
                            {applicant.first_name} {applicant.last_name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Applied for {app.opportunity?.title}
                          </p>
                        </div>
                      </div>
                      <Badge className={cn("gap-1", statusConfig[app.status].color)}>
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig[app.status].label}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
