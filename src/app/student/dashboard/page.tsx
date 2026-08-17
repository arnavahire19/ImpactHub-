"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  TrendingUp,
  Award,
  ArrowRight,
  MapPin,
  CheckCircle,
  Star,
  Users,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  currentUser,
  opportunities,
  applications,
  certificates,
  userBadges,
  allOpportunities,
} from "@/services/mock-data"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function StudentDashboardPage() {
  const profile = currentUser.profile!
  const upcomingOpportunities = allOpportunities
    .filter((opp) => new Date(opp.start_date) > new Date())
    .slice(0, 3)
  const recommendedOpportunities = allOpportunities
    .filter((opp) => new Date(opp.start_date) > new Date())
    .slice(3, 6)
  const recentApplications = currentUser.applications.slice(0, 3)
  const recentCertificates = currentUser.certificates.slice(0, 2)
  const earnedBadges = userBadges
    .filter((ub) => ub.user_id === currentUser.id)
    .map((ub) => ub.badge!)
    .slice(0, 4)

  const impactScore = profile.impact_score || 85
  const impactLevel =
    impactScore >= 90
      ? "Impact Champion"
      : impactScore >= 70
      ? "Rising Star"
      : "Getting Started"

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        {...fadeInUp}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile.first_name}!
          </h1>
          <p className="text-muted-foreground">
            Here&apos;s what you&apos;ve been up to and what&apos;s next.
          </p>
        </div>
        <Button asChild>
          <Link href="/student/browse">
            Find Opportunities
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          {
            label: "Total Hours",
            value: profile.total_hours || 120,
            subtext: "+12 this month",
            icon: Clock,
            color: "text-blue-500",
            bgColor: "bg-blue-500/10",
          },
          {
            label: "Applications",
            value: currentUser.applications.length,
            subtext: `${currentUser.applications.filter((a) => a.status === "accepted").length} accepted`,
            icon: Users,
            color: "text-emerald-500",
            bgColor: "bg-emerald-500/10",
          },
          {
            label: "Certificates",
            value: currentUser.certificates.length,
            subtext: "Keep earning!",
            icon: Award,
            color: "text-amber-500",
            bgColor: "bg-amber-500/10",
          },
          {
            label: "Impact Score",
            value: impactScore,
            subtext: impactLevel,
            icon: TrendingUp,
            color: "text-purple-500",
            bgColor: "bg-purple-500/10",
          },
        ].map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {stat.subtext}
                </Badge>
              </div>
              <div className="space-y-1">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Opportunities */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">Upcoming Opportunities</CardTitle>
                <Button variant="ghost" size="sm" asChild className="cursor-pointer">
                  <Link href="/student/browse">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingOpportunities.map((opp, index) => (
                  <div
                    key={opp.id}
                    className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <img
                        src={opp.image_url}
                        alt={opp.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium truncate">{opp.title}</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{opp.organization?.name}</span>
                        <span>•</span>
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(opp.start_date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Badge variant={opp.current_volunteers < opp.max_volunteers ? "success" : "secondary"}>
                      {opp.max_volunteers - opp.current_volunteers} spots
                    </Badge>
                  </div>
                ))}
                {upcomingOpportunities.length === 0 && (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">No upcoming opportunities</p>
                    <Button variant="outline" className="mt-4" asChild>
                      <Link href="/student/browse">Browse Opportunities</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recommended Opportunities */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Star className="h-4 w-4 text-amber-500" />
                  Recommended for You
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {recommendedOpportunities.map((opp, index) => (
                    <Link
                      key={opp.id}
                      href={`/student/opportunities/${opp.id}`}
                      className="group block"
                    >
                      <div className="rounded-lg overflow-hidden mb-3">
                        <img
                          src={opp.image_url}
                          alt={opp.title}
                          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h4 className="font-medium mb-1 group-hover:text-primary transition-colors">
                        {opp.title}
                      </h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{opp.location.split(",")[0]}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Impact Score */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold">Your Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-4">
                  <div className="relative inline-flex">
                    <svg className="w-32 h-32 -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        strokeWidth="8"
                        stroke="currentColor"
                        className="text-muted"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        strokeWidth="8"
                        stroke="currentColor"
                        className="text-primary"
                        fill="none"
                        strokeDasharray={`${(impactScore / 100) * 352} 352`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div>
                        <p className="text-3xl font-bold">{impactScore}</p>
                        <p className="text-xs text-muted-foreground">out of 100</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <p className="font-medium text-primary">{impactLevel}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Keep volunteering to increase your score!
                  </p>
                </div>
                <Separator className="my-4" />
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">To next level</span>
                    <span className="font-medium">{100 - impactScore} points</span>
                  </div>
                  <Progress value={impactScore} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Applications */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">Applications</CardTitle>
                <Button variant="ghost" size="sm" asChild className="cursor-pointer">
                  <Link href="/student/applications">
                    View All
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentApplications.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={app.opportunity?.image_url} />
                        <AvatarFallback>OPP</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{app.opportunity?.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Applied {new Date(app.applied_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        app.status === "accepted"
                          ? "success"
                          : app.status === "rejected"
                          ? "destructive"
                          : "secondary"
                      }
                      className="capitalize"
                    >
                      {app.status}
                    </Badge>
                  </div>
                ))}
                {recentApplications.length === 0 && (
                  <div className="text-center py-4">
                    <p className="text-sm text-muted-foreground">No applications yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Badges */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.4 }}>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">Badges Earned</CardTitle>
                <Button variant="ghost" size="sm" asChild className="cursor-pointer">
                  <Link href="/student/profile#badges">View All</Link>
                </Button>
              </CardHeader>
              <CardContent>
                {earnedBadges.length > 0 ? (
                  <div className="grid grid-cols-4 gap-3">
                    {earnedBadges.map((badge, index) => (
                      <div
                        key={index}
                        className="text-center group cursor-pointer"
                        title={badge?.name}
                      >
                        <div
                          className="w-12 h-12 rounded-full mx-auto mb-1 flex items-center justify-center text-white"
                          style={{ backgroundColor: badge?.color || "#3b82f6" }}
                        >
                          <Award className="h-6 w-6" />
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {badge?.name}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <Award className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No badges earned yet</p>
                    <p className="text-xs text-muted-foreground">
                      Complete opportunities to earn badges!
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
