"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Search,
  Calendar,
  Clock,
  MapPin,
  Filter,
  CheckCircle,
  XCircle,
  Clock3,
  Check,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { currentUser, applications } from "@/services/mock-data"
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
    icon: Clock3,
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
    icon: Clock3,
  },
  completed: {
    label: "Completed",
    color: "text-purple-500 bg-purple-500/10",
    icon: Check,
  },
}

export default function ApplicationsPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [activeTab, setActiveTab] = React.useState("all")

  const userApplications = applications.filter(
    (app) => app.user_id === currentUser.id
  )

  const filteredApplications = userApplications.filter((app) => {
    if (activeTab !== "all" && app.status !== activeTab) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        app.opportunity?.title.toLowerCase().includes(query) ||
        app.opportunity?.organization?.name.toLowerCase().includes(query)
      )
    }
    return true
  })

  const applicationsByStatus = {
    all: userApplications.length,
    pending: userApplications.filter((a) => a.status === "pending").length,
    accepted: userApplications.filter((a) => a.status === "accepted").length,
    rejected: userApplications.filter((a) => a.status === "rejected").length,
    completed: userApplications.filter((a) => a.status === "completed").length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">My Applications</h1>
        <p className="text-muted-foreground">
          Track and manage your volunteer applications.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { label: "Total", value: applicationsByStatus.all, color: "text-primary" },
          { label: "Pending", value: applicationsByStatus.pending, color: "text-yellow-500" },
          { label: "Accepted", value: applicationsByStatus.accepted, color: "text-emerald-500" },
          { label: "Completed", value: applicationsByStatus.completed, color: "text-purple-500" },
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 text-center">
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Search and Filters */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Search applications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="h-4 w-4" />}
            className="flex-1"
          />
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">
              All ({applicationsByStatus.all})
            </TabsTrigger>
            <TabsTrigger value="pending">
              Pending ({applicationsByStatus.pending})
            </TabsTrigger>
            <TabsTrigger value="accepted">
              Accepted ({applicationsByStatus.accepted})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({applicationsByStatus.completed})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredApplications.length > 0 ? (
              <div className="space-y-4">
                {filteredApplications.map((app, index) => {
                  const status = statusConfig[app.status as keyof typeof statusConfig]
                  const StatusIcon = status.icon

                  return (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      <Card className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col md:flex-row md:items-center gap-4">
                            {/* Image */}
                            <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden shrink-0">
                              <img
                                src={app.opportunity?.image_url}
                                alt={app.opportunity?.title}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-4 mb-2">
                                <div>
                                  <h3 className="font-semibold text-lg mb-1">
                                    {app.opportunity?.title}
                                  </h3>
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Avatar className="h-5 w-5">
                                      <AvatarImage src={app.opportunity?.organization?.logo_url} />
                                      <AvatarFallback>ORG</AvatarFallback>
                                    </Avatar>
                                    <span>{app.opportunity?.organization?.name}</span>
                                  </div>
                                </div>
                                <Badge
                                  variant="secondary"
                                  className={cn("capitalize", status.color)}
                                >
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {status.label}
                                </Badge>
                              </div>

                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                                <div className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  <span>
                                    Applied {new Date(app.applied_at).toLocaleDateString()}
                                  </span>
                                </div>
                                {app.opportunity?.start_date && (
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    <span>
                                      {new Date(app.opportunity.start_date).toLocaleDateString()}
                                    </span>
                                  </div>
                                )}
                                <div className="flex items-center gap-1">
                                  <MapPin className="h-4 w-4" />
                                  <span>{app.opportunity?.location.split(",")[0]}</span>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <Button size="sm" asChild>
                                  <Link href={`/student/opportunities/${app.opportunity_id}`}>
                                    View Opportunity
                                  </Link>
                                </Button>
                                {app.status === "completed" && (
                                  <Button size="sm" variant="outline" asChild>
                                    <Link href="/student/certificates">
                                      View Certificate
                                    </Link>
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">No applications found</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery
                    ? "Try adjusting your search terms"
                    : "You haven't applied to any opportunities yet"}
                </p>
                <Button asChild>
                  <Link href="/student/browse">Browse Opportunities</Link>
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  )
}
