"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  Plus,
  MapPin,
  Calendar,
  Clock,
  Users,
  Award,
  Upload,
  X,
  Check,
  Image,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { categories, skills } from "@/services/mock-data"

const opportunitySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(50, "Description must be at least 50 characters"),
  category: z.string().min(1, "Please select a category"),
  location: z.string().min(2, "Location is required"),
  isRemote: z.boolean(),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  maxVolunteers: z.number().min(1, "Must accept at least 1 volunteer"),
  requiredSkills: z.array(z.string()).min(1, "Select at least one skill"),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  certificateProvided: z.boolean(),
  communityHours: z.number().min(0),
})

type OpportunityFormData = z.infer<typeof opportunitySchema>

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function PostOpportunityPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [selectedSkills, setSelectedSkills] = React.useState<string[]>([])
  const [imagePreview, setImagePreview] = React.useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OpportunityFormData>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: {
      isRemote: false,
      certificateProvided: true,
      communityHours: 10,
      maxVolunteers: 10,
      difficulty: "beginner",
      requiredSkills: [],
    },
  })

  const isRemote = watch("isRemote")
  const certificateProvided = watch("certificateProvided")

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    )
    setValue(
      "requiredSkills",
      selectedSkills.includes(skill)
        ? selectedSkills.filter((s) => s !== skill)
        : [...selectedSkills, skill]
    )
  }

  const onSubmit = async (data: OpportunityFormData) => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log({ ...data, requiredSkills: selectedSkills })
    setIsSubmitting(false)
    router.push("/organization/manage")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Post New Opportunity</h1>
        <p className="text-muted-foreground">
          Create a new volunteer opportunity for your organization.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Opportunity Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., Beach Cleanup Volunteer"
                  {...register("title")}
                />
                {errors.title && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the opportunity, what volunteers will do, and the impact they will make..."
                  className="min-h-[150px]"
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Category</Label>
                  <Select
                    onValueChange={(value) => setValue("category", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.category && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.category.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="difficulty">Difficulty Level</Label>
                  <Select
                    onValueChange={(value) =>
                      setValue("difficulty", value as "beginner" | "intermediate" | "advanced")
                    }
                    defaultValue="beginner"
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Location & Schedule */}
        <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
          <Card>
            <CardHeader>
              <CardTitle>Location & Schedule</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="isRemote"
                  checked={isRemote}
                  onCheckedChange={(checked) => setValue("isRemote", checked)}
                />
                <Label htmlFor="isRemote">This is a remote opportunity</Label>
              </div>

              {!isRemote && (
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="123 Main Street, City"
                    {...register("location")}
                  />
                  {errors.location && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.location.message}
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    {...register("startDate")}
                  />
                  {errors.startDate && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.startDate.message}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input id="endDate" type="date" {...register("endDate")} />
                  {errors.endDate && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.endDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">Start Time (Optional)</Label>
                  <Input id="startTime" type="time" {...register("startTime")} />
                </div>

                <div>
                  <Label htmlFor="endTime">End Time (Optional)</Label>
                  <Input id="endTime" type="time" {...register("endTime")} />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Requirements */}
        <motion.div {...fadeInUp} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="maxVolunteers">Maximum Volunteers</Label>
                <Input
                  id="maxVolunteers"
                  type="number"
                  min={1}
                  {...register("maxVolunteers", { valueAsNumber: true })}
                />
                {errors.maxVolunteers && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.maxVolunteers.message}
                  </p>
                )}
              </div>

              <div>
                <Label>Required Skills</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill.id}
                      variant={
                        selectedSkills.includes(skill.name)
                          ? "default"
                          : "outline"
                      }
                      className="cursor-pointer"
                      onClick={() => toggleSkill(skill.name)}
                    >
                      {selectedSkills.includes(skill.name) && (
                        <Check className="w-3 h-3 mr-1" />
                      )}
                      {skill.name}
                    </Badge>
                  ))}
                </div>
                {errors.requiredSkills && (
                  <p className="text-xs text-destructive mt-1">
                    {errors.requiredSkills.message}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Benefits */}
        <motion.div {...fadeInUp} transition={{ delay: 0.4 }}>
          <Card>
            <CardHeader>
              <CardTitle>Benefits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="certificateProvided"
                  checked={certificateProvided}
                  onCheckedChange={(checked) =>
                    setValue("certificateProvided", checked)
                  }
                />
                <Label htmlFor="certificateProvided">
                  Provide certificate of completion
                </Label>
              </div>

              <div>
                <Label htmlFor="communityHours">
                  Community Service Hours
                </Label>
                <Input
                  id="communityHours"
                  type="number"
                  min={0}
                  {...register("communityHours", { valueAsNumber: true })}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Number of hours volunteers will receive for completing this
                  opportunity.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Submit */}
        <motion.div {...fadeInUp} transition={{ delay: 0.5 }}>
          <div className="flex items-center justify-end gap-4">
            <Button variant="outline" type="button">
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {isSubmitting ? "Publishing..." : "Publish Opportunity"}
            </Button>
          </div>
        </motion.div>
      </form>
    </div>
  )
}
