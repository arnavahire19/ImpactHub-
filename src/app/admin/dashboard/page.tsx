"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Users,
  Building2,
  Briefcase,
  FileCheck,
  TrendingUp,
  Clock,
  Award,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  organizations,
  allOpportunities,
  applications,
  certificates,
  students as users,
} from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function AdminDashboardPage() {
  const pendingOrganizations = organizations.filter((org) => !org.verified)

  const stats = [
    {
      label: "Total Users",
      value: 1250,
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Organizations",
      value: organizations.length,
      change: "+3",
      trend: "up",
      icon: Building2,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Opportunities",
      value: allOpportunities.length,
      change: "+8",
      trend: "up",
      icon: Briefcase,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      label: "Applications",
      value: 485,
      change: "+18%",
      trend: "up",
      icon: FileCheck,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Community Hours",
      value: "12,500",
      change: "+22%",
      trend: "up",
      icon: Clock,
      color: "text-cyan-500",
      bgColor: "bg-cyan-500/10",
    },
    {
      label: "Certificates Issued",
      value: certificates.length,
      change: "+15",
      trend: "up",
      icon: Award,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
  ]

  // Recent activity
  const recentActivity = [
    { type: "user", action: "New user registered", name: "Alex Thompson", time: "2 minutes ago" },
    { type: "org", action: "Organization verified", name: "Green Earth Foundation", time: "5 minutes ago" },
    { type: "opp", action: "New opportunity posted", name: "Beach Cleanup Drive", time: "15 minutes ago" },
    { type: "app", action: "Application submitted", name: "Maria Garcia", time: "23 minutes ago" },
    { type: "cert", action: "Certificate generated", name: "Community Teaching 101", time: "1 hour ago" },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor platform activity and manage users.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        {stats.map((stat, index) => (
          <Card key={stat.label} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className={cn("p-2 rounded-lg", stat.bgColor)}>
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
                </div>
                <Badge variant={stat.trend === "up" ? "success" : "destructive"} className="text-xs">
                  {stat.change}
                </Badge>
              </div>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Queue */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Verification Queue
              </CardTitle>
              <Button variant="ghost" size="sm" className="text-xs">
                View All <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardHeader>
            <CardContent>
              {pendingOrganizations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-3 text-emerald-500" />
                  <p>All organizations verified!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingOrganizations.slice(0, 3).map((org) => (
                    <div
                      key={org.id}
                      className="flex items-center justify-between p-3 rounded-lg border"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={org.logo_url || ""} />
                          <AvatarFallback>
                            {org.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{org.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {org.industry} • {org.location}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" className="h-8">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verify
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.3 }}
        >
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1">
                      <div className="text-sm">
                        <span className="font-medium">{activity.action}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {activity.name} • {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Stats Table */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.4 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Performing Organizations</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Organization</TableHead>
                  <TableHead>Opportunities</TableHead>
                  <TableHead>Volunteers</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {organizations.slice(0, 5).map((org, index) => (
                  <TableRow key={org.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={org.logo_url || ""} />
                          <AvatarFallback>
                            {org.name.slice(0, 2).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{org.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{Math.floor(Math.random() * 10) + 3}</TableCell>
                    <TableCell>{Math.floor(Math.random() * 100) + 20}</TableCell>
                    <TableCell>{Math.floor(Math.random() * 500) + 100}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{4.5 + Math.random() * 0.5}</span>
                        <span className="text-yellow-500">★</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
