"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  CheckCircle,
  ArrowLeft,
  Share2,
  Bookmark,
  ExternalLink,
  Briefcase,
  Heart,
  Leaf,
  GraduationCap,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { allOpportunities, organizations, categories } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function OpportunityDetailsPage() {
  const params = useParams()
  const router = useRouter()
  const [isApplied, setIsApplied] = React.useState(false)

  const opportunity = allOpportunities.find((opp) => opp.id === params.id)

  if (!opportunity) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold mb-4">Opportunity not found</h2>
        <Button asChild>
          <Link href="/student/browse">Browse Opportunities</Link>
        </Button>
      </div>
    )
  }

  const spotsFilled = opportunity.current_volunteers
  const spotsTotal = opportunity.max_volunteers
  const spotsLeft = spotsTotal - spotsFilled
  const fillPercentage = (spotsFilled / spotsTotal) * 100

  const handleApply = () => {
    router.push(`/student/opportunities/${opportunity.id}/apply`)
  }

  const relatedOpportunities = allOpportunities
    .filter(
      (opp) =>
        opp.id !== opportunity.id &&
        opp.category_id === opportunity.category_id
    )
    .slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Back Button */}
      <motion.div {...fadeInUp}>
        <Button variant="ghost" asChild className="cursor-pointer">
          <Link href="/student/browse">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Opportunities
          </Link>
        </Button>
      </motion.div>

      {/* Hero Section */}
      <motion.div
        {...fadeInUp}
        className="relative rounded-2xl overflow-hidden"
      >
        <div className="relative h-64 md:h-80">
          <img
            src={opportunity.image_url}
            alt={opportunity.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="secondary" className="text-sm">
                {opportunity.category?.name}
              </Badge>
              <Badge
                variant={opportunity.is_remote ? "info" : "outline"}
                className="text-sm"
              >
                {opportunity.is_remote ? "Remote" : "In Person"}
              </Badge>
              <Badge
                variant={spotsLeft > 0 ? "success" : "destructive"}
                className="text-sm"
              >
                {spotsLeft > 0 ? `${spotsLeft} spots left` : "Full"}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {opportunity.title}
            </h1>
            <div className="flex items-center gap-4 text-white/80">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={opportunity.organization?.logo_url} />
                  <AvatarFallback>ORG</AvatarFallback>
                </Avatar>
                <span>{opportunity.organization?.name}</span>
                {opportunity.organization?.verified && (
                  <CheckCircle className="h-4 w-4 text-accent" />
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <motion.div {...fadeInUp}>
            <Card>
              <CardHeader>
                <CardTitle>About This Opportunity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {opportunity.description}
                </p>

                <Separator />

                {/* Key Details */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Date</p>
                      <p className="font-medium">
                        {new Date(opportunity.start_date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="font-medium">{opportunity.duration_hours} hours</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">{opportunity.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Star className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Difficulty</p>
                      <p className="font-medium capitalize">{opportunity.difficulty}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Responsibilities & Requirements */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
            <Card>
              <CardHeader>
                <CardTitle>Responsibilities & Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">What You&apos;ll Do</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        Participate actively in all scheduled sessions
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        Follow guidelines and safety protocols set by the organization
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        Complete any required training or orientation sessions
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">
                        Contribute positively to team activities and collaboration
                      </span>
                    </li>
                  </ul>
                </div>

                <Separator />

                <div>
                  <h4 className="font-semibold mb-3">Requirements</h4>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.required_skills.map((skill, index) => (
                      <Badge key={index} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Perks & Benefits */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle>Perks & Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {opportunity.perks?.map((perk, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <Award className="h-5 w-5 text-accent" />
                      </div>
                      <span>{perk}</span>
                    </div>
                  ))}
                  {opportunity.certificate_provided && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <CheckCircle className="h-5 w-5 text-primary" />
                      </div>
                      <span>Official Certificate of Completion</span>
                    </div>
                  )}
                  {opportunity.community_hours > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <span>{opportunity.community_hours} Community Service Hours</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* About Organization */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }}>
            <Card>
              <CardHeader>
                <CardTitle>About the Organization</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={opportunity.organization?.logo_url} />
                    <AvatarFallback className="text-lg">ORG</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-lg">
                        {opportunity.organization?.name}
                      </h4>
                      {opportunity.organization?.verified && (
                        <Badge variant="success">Verified</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">
                      {opportunity.organization?.industry} • {opportunity.organization?.size} employees • {opportunity.organization?.location}
                    </p>
                    <p className="text-muted-foreground">
                      {opportunity.organization?.description}
                    </p>
                    {opportunity.organization?.website && (
                      <a
                        href={opportunity.organization?.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-primary hover:underline mt-2 text-sm"
                      >
                        Visit Website
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Sticky Sidebar */}
        <div className="lg:col-span-1">
          <motion.div
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.1 }}
            className="sticky top-24 space-y-6"
          >
            {/* Apply Card */}
            <Card className="overflow-hidden">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Spots filled</span>
                      <span className="font-medium">
                        {spotsFilled}/{spotsTotal}
                      </span>
                    </div>
                    <Progress value={fillPercentage} className="h-2" />
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Community Hours</span>
                      <span className="font-medium">{opportunity.community_hours}h</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Certificate</span>
                      <span className="font-medium">
                        {opportunity.certificate_provided ? "Yes" : "No"}
                      </span>
                    </div>
                  </div>

                  <Separator />

                  {isApplied ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-accent">
                        <CheckCircle className="h-5 w-5" />
                        <span className="font-medium">Application Submitted</span>
                      </div>
                      <Button variant="outline" className="w-full" disabled>
                        View Application Status
                      </Button>
                    </div>
                  ) : (
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={handleApply}
                      disabled={spotsLeft === 0}
                    >
                      {spotsLeft > 0 ? "Apply Now" : "Opportunity Full"}
                    </Button>
                  )}

                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" size="sm">
                      <Bookmark className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" className="flex-1" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Card */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3">Have Questions?</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Contact the organization directly for more information about this opportunity.
                </p>
                <Button variant="outline" className="w-full">
                  Contact Organization
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Related Opportunities */}
      {relatedOpportunities.length > 0 && (
        <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.4 }}>
          <h2 className="text-2xl font-bold mb-6">Similar Opportunities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedOpportunities.map((opp, index) => (
              <Card key={opp.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-40">
                  <img
                    src={opp.image_url}
                    alt={opp.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3" variant="secondary">
                    {opp.category?.name}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold mb-2 line-clamp-1">{opp.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {opp.organization?.name}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {new Date(opp.start_date).toLocaleDateString()}
                    </span>
                    <Badge variant={opp.current_volunteers < opp.max_volunteers ? "success" : "secondary"}>
                      {opp.max_volunteers - opp.current_volunteers} left
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
