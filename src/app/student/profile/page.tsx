"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Award,
  Calendar,
  Clock,
  Edit2,
  MapPin,
  Star,
  TrendingUp,
  Users,
  Briefcase,
  GraduationCap,
  Heart,
  Save,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { currentUser, userBadges, badges } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

export default function ProfilePage() {
  const profile = currentUser.profile!
  const earnedBadges = userBadges
    .filter((ub) => ub.user_id === currentUser.id)
    .map((ub) => ub.badge!)
  const allBadges = badges

  const [isEditing, setIsEditing] = React.useState(false)
  const [editedProfile, setEditedProfile] = React.useState({
    firstName: profile.first_name,
    lastName: profile.last_name,
    bio: profile.bio,
    location: profile.location,
    skills: profile.skills.join(", "),
    interests: profile.interests.join(", "),
  })

  const impactScore = profile.impact_score || 85

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your profile information and achievements.
          </p>
        </div>
        <Button
          variant={isEditing ? "default" : "outline"}
          onClick={() => setIsEditing(!isEditing)}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          ) : (
            <>
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Card */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Avatar */}
                  <div className="flex flex-col items-center">
                    <Avatar className="h-32 w-32 mb-3">
                      <AvatarImage src={profile.avatar_url} />
                      <AvatarFallback className="text-2xl">
                        {profile.first_name?.[0]}
                        {profile.last_name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        Change Photo
                      </Button>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName">First Name</Label>
                            <Input
                              id="firstName"
                              value={editedProfile.firstName}
                              onChange={(e) =>
                                setEditedProfile({
                                  ...editedProfile,
                                  firstName: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName">Last Name</Label>
                            <Input
                              id="lastName"
                              value={editedProfile.lastName}
                              onChange={(e) =>
                                setEditedProfile({
                                  ...editedProfile,
                                  lastName: e.target.value,
                                })
                              }
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="location">Location</Label>
                          <Input
                            id="location"
                            value={editedProfile.location}
                            onChange={(e) =>
                              setEditedProfile({
                                ...editedProfile,
                                location: e.target.value,
                              })
                            }
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea
                            id="bio"
                            value={editedProfile.bio}
                            onChange={(e) =>
                              setEditedProfile({
                                ...editedProfile,
                                bio: e.target.value,
                              })
                            }
                            rows={4}
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <h2 className="text-2xl font-bold mb-1">
                          {profile.first_name} {profile.last_name}
                        </h2>
                        <div className="flex items-center gap-2 text-muted-foreground mb-4">
                          <MapPin className="h-4 w-4" />
                          <span>{profile.location}</span>
                        </div>
                        <p className="text-muted-foreground">{profile.bio}</p>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills & Interests */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle>Skills & Interests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    Skills
                  </h4>
                  {isEditing ? (
                    <Input
                      value={editedProfile.skills}
                      onChange={(e) =>
                        setEditedProfile({
                          ...editedProfile,
                          skills: e.target.value,
                        })
                      }
                      placeholder="Enter skills separated by commas"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    Interests
                  </h4>
                  {isEditing ? (
                    <Input
                      value={editedProfile.interests}
                      onChange={(e) =>
                        setEditedProfile({
                          ...editedProfile,
                          interests: e.target.value,
                        })
                      }
                      placeholder="Enter interests separated by commas"
                    />
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {profile.interests.map((interest, index) => (
                        <Badge key={index} variant="outline">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Badges */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.3 }} id="badges">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Badges Earned
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {earnedBadges.map((badge, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div
                        className="w-16 h-16 rounded-full mb-3 flex items-center justify-center text-white"
                        style={{ backgroundColor: badge?.color || "#3b82f6" }}
                      >
                        <Award className="h-8 w-8" />
                      </div>
                      <h4 className="font-medium text-sm mb-1">{badge?.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {new Date(earnedBadges[index]?.created_at || Date.now()).toLocaleDateString()}
                      </p>
                    </div>
                  ))}

                  {/* Locked Badges */}
                  {allBadges
                    .filter((b) => !earnedBadges.find((eb) => eb?.id === b.id))
                    .slice(0, 4 - earnedBadges.length)
                    .map((badge, index) => (
                      <div
                        key={`locked-${index}`}
                        className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/30 opacity-50"
                      >
                        <div className="w-16 h-16 rounded-full mb-3 bg-muted flex items-center justify-center">
                          <Award className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h4 className="font-medium text-sm mb-1">{badge.name}</h4>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {badge.criteria}
                        </p>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - Stats */}
        <div className="space-y-6">
          {/* Impact Score */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Impact Score
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="relative inline-flex mb-4">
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
                    </div>
                  </div>
                </div>
                <Badge variant="success" className="text-sm">
                  Top 10% of volunteers
                </Badge>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Hours</p>
                      <p className="font-semibold text-lg">{profile.total_hours || 120}h</p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Calendar className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Opportunities</p>
                      <p className="font-semibold text-lg">
                        {currentUser.applications.filter((a) => a.status === "completed").length}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10">
                      <Award className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Certificates</p>
                      <p className="font-semibold text-lg">
                        {currentUser.certificates.length}
                      </p>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/10">
                      <Star className="h-5 w-5 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Badges</p>
                      <p className="font-semibold text-lg">{earnedBadges.length}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
