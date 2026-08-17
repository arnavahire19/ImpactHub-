"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Users,
  Briefcase,
  FileCheck,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  Calendar,
  UserCheck,
  UserX,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { organizations, allOpportunities, applications } from "@/services/mock-data"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function OrganizationDashboardPage() {
  const org = organizations[0]
  const orgOpportunities = allOpportunities.filter(
    (opp) => opp.organization_id === org.id
  )
  const pendingApplications = applications.filter(
    (app) =>
      orgOpportunities.some((opp) => opp.id === app.opportunity_id) &&
      app.status === "pending"
  )
  const acceptedApplications = applications.filter(
    (app) =>
      orgOpportunities.some((opp) => opp.id === app.opportunity_id) &&
      app.status === "accepted"
  )

  const stats = [
    {
      label: "Total Opportunities",
      value: orgOpportunities.length,
      icon: Briefcase,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Active Volunteers",
      value: acceptedApplications.length,
      icon: UserCheck,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Pending Applications",
      value: pendingApplications.length,
      icon: Clock,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Total Hours",
      value: 245,
      icon: TrendingUp,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ]

  const recentApplicants = pendingApplications.slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        {...fadeInUp}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {org.name}!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s an overview of your volunteer programs.
          </p>
        </div>
        <Button asChild>
          <Link href="/organization/post">
            <Plus className="h-4 w-4 mr-2" />
            Post New Opportunity
          </Link>
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pending Applications */}
        <div className="lg:col-span-2">
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">
                  Pending Applications
                </CardTitle>
                <Badge variant="warning" className="gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {pendingApplications.length} new
                </Badge>
              </CardHeader>
              <CardContent>
                {recentApplicants.length > 0 ? (
                  <div className="space-y-4">
                    {recentApplicants.map((app, index) => (
                      <div
                        key={app.id}
                        className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={app.profile?.avatar_url} />
                          <AvatarFallback>
                            {app.profile?.first_name?.[0]}
                            {app.profile?.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium">
                            {app.profile?.first_name} {app.profile?.last_name}
                          </h4>
                          <p className="text-sm text-muted-foreground truncate">
                            Applying for: {app.opportunity?.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            {app.profile?.skills?.slice(0, 3).map((skill, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-destructive hover:bg-destructive/10">
                            <UserX className="h-4 w-4" />
                          </Button>
                          <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                            <UserCheck className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/organization/applicants">
                        View All Applicants
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No pending applications</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Your Opportunities */}
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.3 }}
            className="mt-6"
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">
                  Your Opportunities
                </CardTitle>
                <Button variant="ghost" size="sm" asChild className="cursor-pointer">
                  <Link href="/organization/manage">
                    View All
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orgOpportunities.slice(0, 3).map((opp, index) => {
                    const fillPercentage =
                      (opp.current_volunteers / opp.max_volunteers) * 100

                    return (
                      <div
                        key={opp.id}
                        className="p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <img
                              src={opp.image_url}
                              alt={opp.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium mb-1">{opp.title}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                              <Calendar className="h-3 w-3" />
                              <span>
                                {new Date(opp.start_date).toLocaleDateString()}
                              </span>
                              <Badge
                                variant={
                                  opp.status === "active" ? "success" : "secondary"
                                }
                                className="ml-auto capitalize"
                              >
                                {opp.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <Progress value={fillPercentage} className="h-2 flex-1" />
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {opp.current_volunteers}/{opp.max_volunteers}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/organization/post">
                    <Plus className="h-4 w-4 mr-2" />
                    Post New Opportunity
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/organization/applicants">
                    <UserCheck className="h-4 w-4 mr-2" />
                    Review Applications
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/organization/attendance">
                    <Clock className="h-4 w-4 mr-2" />
                    Take Attendance
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/organization/certificates">
                    <FileCheck className="h-4 w-4 mr-2" />
                    Generate Certificates
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Analytics Preview */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  This Month
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">New Applications</span>
                    <span className="font-medium">+24</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Volunteer Hours</span>
                    <span className="font-medium">+45h</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Opportunities Filled</span>
                    <span className="font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/organization/analytics">
                    View Full Analytics
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
