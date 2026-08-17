"use client"

import * as React from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  CheckCircle,
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { allOpportunities } from "@/services/mock-data"

const applicationSchema = z.object({
  message: z.string().min(50, "Please write at least 50 characters about yourself"),
  availability: z.string().min(1, "Please select your availability"),
  termsAgreed: z.boolean().refine(val => val === true, "You must agree to the terms"),
})

type ApplicationFormData = z.infer<typeof applicationSchema>

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function ApplyPage() {
  const params = useParams()
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const opportunity = allOpportunities.find((opp) => opp.id === params.id)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      termsAgreed: false,
    },
  })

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

  const onSubmit = async (data: ApplicationFormData) => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log(data)
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-accent" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Application Submitted!</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Your application for <span className="font-medium text-foreground">{opportunity.title}</span> has been submitted successfully. The organization will review your application and get back to you soon.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/student/applications">View My Applications</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/student/browse">Browse More Opportunities</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Back Button */}
      <motion.div {...fadeInUp}>
        <Button variant="ghost" asChild className="cursor-pointer">
          <Link href={`/student/opportunities/${opportunity.id}`}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Opportunity
          </Link>
        </Button>
      </motion.div>

      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Apply for This Opportunity</h1>
        <p className="text-muted-foreground">
          Complete the application form below to apply for this volunteer opportunity.
        </p>
      </motion.div>

      {/* Opportunity Summary */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                <img
                  src={opportunity.image_url}
                  alt={opportunity.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-1">{opportunity.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={opportunity.organization?.logo_url} />
                    <AvatarFallback>ORG</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-muted-foreground">
                    {opportunity.organization?.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(opportunity.start_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{opportunity.duration_hours} hours</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{opportunity.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>{opportunity.community_hours}h community hours</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Application Form */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
        <Card>
          <CardHeader>
            <CardTitle>Your Application</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message">
                  Why are you interested in this opportunity? <span className="text-destructive">*</span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  Tell the organization why you&apos;d be a great fit for this volunteer role.
                </p>
                <Textarea
                  id="message"
                  placeholder="Share your relevant experience, skills, and what motivates you to volunteer for this opportunity..."
                  rows={6}
                  {...register("message")}
                  className={errors.message ? "border-destructive" : ""}
                />
                {errors.message && (
                  <p className="text-sm text-destructive">{errors.message.message}</p>
                )}
              </div>

              <Separator />

              {/* Availability */}
              <div className="space-y-3">
                <Label htmlFor="availability">
                  Your Availability <span className="text-destructive">*</span>
                </Label>
                <p className="text-sm text-muted-foreground">
                  When are you available to volunteer for this opportunity?
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Full day (8+ hours)",
                    "Half day (4-6 hours)",
                    "Weekends only",
                    "Weekday afternoons",
                    "Flexible schedule",
                    "Specific dates only",
                  ].map((option) => (
                    <label
                      key={option}
                      className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <input
                        type="radio"
                        value={option}
                        {...register("availability")}
                        className="text-primary"
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
                {errors.availability && (
                  <p className="text-sm text-destructive">{errors.availability.message}</p>
                )}
              </div>

              <Separator />

              {/* Relevant Skills */}
              <div className="space-y-3">
                <Label>Your Relevant Skills</Label>
                <p className="text-sm text-muted-foreground">
                  Select the skills you have that are relevant to this opportunity.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {opportunity.required_skills.map((skill, index) => (
                    <label
                      key={index}
                      className="flex items-center space-x-2 p-3 rounded-lg border hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <Checkbox id={`skill-${index}`} defaultChecked />
                      <span className="text-sm">{skill}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Terms */}
              <div className="space-y-2">
                <label className="flex items-start space-x-2 cursor-pointer">
                  <Checkbox
                    {...register("termsAgreed")}
                    className={errors.termsAgreed ? "border-destructive" : ""}
                  />
                  <div className="text-sm">
                    <span className="font-medium">I agree to the volunteer commitment</span>
                    <p className="text-muted-foreground">
                      By applying, I commit to attending the scheduled sessions and fulfilling the volunteer responsibilities to the best of my ability.
                    </p>
                  </div>
                </label>
                {errors.termsAgreed && (
                  <p className="text-sm text-destructive">{errors.termsAgreed.message}</p>
                )}
              </div>

              {/* Submit */}
              <div className="flex gap-4 pt-4">
                <Button
                  type="submit"
                  size="lg"
                  className="flex-1"
                  loading={isSubmitting}
                >
                  Submit Application
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  asChild
                >
                  <Link href={`/student/opportunities/${opportunity.id}`}>
                    Cancel
                  </Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
