"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Search,
  MapPin,
  Calendar,
  Clock,
  Users,
  Filter,
  X,
  ChevronDown,
  Briefcase,
  Heart,
  Leaf,
  GraduationCap,
  Scale,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import { allOpportunities, categories } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const difficulties = ["beginner", "intermediate", "advanced"]
const durations = ["1-2 hours", "3-5 hours", "6+ hours"]

export default function BrowseOpportunitiesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [selectedCategories, setSelectedCategories] = React.useState<string[]>([])
  const [selectedDifficulties, setSelectedDifficulties] = React.useState<string[]>([])
  const [selectedDurations, setSelectedDurations] = React.useState<string[]>([])
  const [remoteOnly, setRemoteOnly] = React.useState(false)
  const [showFilters, setShowFilters] = React.useState(false)

  const filteredOpportunities = React.useMemo(() => {
    return allOpportunities.filter((opp) => {
      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesTitle = opp.title.toLowerCase().includes(query)
        const matchesOrg = opp.organization?.name.toLowerCase().includes(query)
        const matchesLocation = opp.location.toLowerCase().includes(query)
        if (!matchesTitle && !matchesOrg && !matchesLocation) return false
      }

      // Categories
      if (selectedCategories.length > 0) {
        if (!opp.category_id || !selectedCategories.includes(opp.category_id)) return false
      }

      // Difficulty
      if (selectedDifficulties.length > 0) {
        if (!selectedDifficulties.includes(opp.difficulty)) return false
      }

      // Remote
      if (remoteOnly && !opp.is_remote) return false

      return true
    })
  }, [searchQuery, selectedCategories, selectedDifficulties, remoteOnly])

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((c) => c !== categoryId)
        : [...prev, categoryId]
    )
  }

  const toggleDifficulty = (difficulty: string) => {
    setSelectedDifficulties((prev) =>
      prev.includes(difficulty)
        ? prev.filter((d) => d !== difficulty)
        : [...prev, difficulty]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedDifficulties([])
    setSelectedDurations([])
    setRemoteOnly(false)
  }

  const activeFiltersCount =
    selectedCategories.length +
    selectedDifficulties.length +
    selectedDurations.length +
    (remoteOnly ? 1 : 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp}>
        <h1 className="text-3xl font-bold mb-2">Browse Opportunities</h1>
        <p className="text-muted-foreground">
          Find the perfect volunteer opportunity that matches your interests and schedule.
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div {...fadeInUp} transition={{ ...fadeInUp.transition, delay: 0.1 }}>
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <Input
                  placeholder="Search opportunities, organizations, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  icon={<Search className="h-4 w-4" />}
                  className="w-full"
                />
              </div>

              {/* Filter Buttons */}
              <div className="flex gap-2">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="cursor-pointer">
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                      {activeFiltersCount > 0 && (
                        <Badge variant="default" className="ml-2 h-5 w-5 p-0 justify-center">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72">
                    <DropdownMenuLabel>Filter Opportunities</DropdownMenuLabel>
                    <DropdownMenuSeparator />

                    <div className="p-3">
                      <Label className="text-sm font-medium mb-2 block">Category</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {categories.map((cat) => (
                          <label
                            key={cat.id}
                            className="flex items-center gap-2 cursor-pointer"
                          >
                            <Checkbox
                              checked={selectedCategories.includes(cat.id)}
                              onCheckedChange={() => toggleCategory(cat.id)}
                            />
                            <span className="text-sm">{cat.name}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <DropdownMenuSeparator />

                    <div className="p-3">
                      <Label className="text-sm font-medium mb-2 block">Difficulty</Label>
                      <div className="flex flex-wrap gap-2">
                        {difficulties.map((diff) => (
                          <Badge
                            key={diff}
                            variant={selectedDifficulties.includes(diff) ? "default" : "outline"}
                            className="cursor-pointer capitalize"
                            onClick={() => toggleDifficulty(diff)}
                          >
                            {diff}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <DropdownMenuSeparator />

                    <div className="p-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <Checkbox
                          checked={remoteOnly}
                          onCheckedChange={(checked) => setRemoteOnly(checked as boolean)}
                        />
                        <span className="text-sm">Remote only</span>
                      </label>
                    </div>

                    {activeFiltersCount > 0 && (
                      <>
                        <DropdownMenuSeparator />
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full"
                          onClick={clearFilters}
                        >
                          Clear all filters
                        </Button>
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>

                {activeFiltersCount > 0 && (
                  <Button variant="ghost" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Clear
                  </Button>
                )}
              </div>
            </div>

            {/* Active Filters Pills */}
            {activeFiltersCount > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {selectedCategories.map((catId) => {
                  const cat = categories.find((c) => c.id === catId)
                  return cat ? (
                    <Badge key={catId} variant="secondary" className="gap-1 cursor-pointer">
                      {cat.name}
                      <X
                        className="h-3 w-3"
                        onClick={() => toggleCategory(catId)}
                      />
                    </Badge>
                  ) : null
                })}
                {selectedDifficulties.map((diff) => (
                  <Badge
                    key={diff}
                    variant="secondary"
                    className="capitalize gap-1 cursor-pointer"
                  >
                    {diff}
                    <X className="h-3 w-3" onClick={() => toggleDifficulty(diff)} />
                  </Badge>
                ))}
                {remoteOnly && (
                  <Badge variant="secondary" className="gap-1 cursor-pointer">
                    Remote
                    <X className="h-3 w-3" onClick={() => setRemoteOnly(false)} />
                  </Badge>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Results Count */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.2 }}
        className="flex items-center justify-between"
      >
        <p className="text-muted-foreground">
          Showing{" "}
          <span className="font-medium text-foreground">
            {filteredOpportunities.length}
          </span>{" "}
          opportunities
        </p>
      </motion.div>

      {/* Opportunities Grid */}
      {filteredOpportunities.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOpportunities.map((opp, index) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={opp.image_url}
                    alt={opp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className="absolute top-4 left-4" variant="secondary">
                    {opp.category?.name}
                  </Badge>
                  {opp.is_remote && (
                    <Badge className="absolute top-4 right-4" variant="info">
                      Remote
                    </Badge>
                  )}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-lg font-semibold text-white line-clamp-2">
                      {opp.title}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-5 flex flex-col flex-1">
                  {/* Organization */}
                  <div className="flex items-center gap-2 mb-3">
                    <img
                      src={opp.organization?.logo_url}
                      alt={opp.organization?.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-sm font-medium">{opp.organization?.name}</span>
                    {opp.organization?.verified && (
                      <Badge variant="success" className="ml-auto text-xs">
                        Verified
                      </Badge>
                    )}
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(opp.start_date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{opp.duration_hours} hours</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>
                        {opp.max_volunteers - opp.current_volunteers} of {opp.max_volunteers} spots left
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    <Badge variant="outline" className="text-xs capitalize">
                      {opp.difficulty}
                    </Badge>
                    {opp.certificate_provided && (
                      <Badge variant="outline" className="text-xs">
                        Certificate
                      </Badge>
                    )}
                    {opp.community_hours > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {opp.community_hours}h credit
                      </Badge>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="flex gap-2">
                    <Button className="flex-1" asChild>
                      <Link href={`/student/opportunities/${opp.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          {...fadeInUp}
          className="text-center py-16"
        >
          <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">No opportunities found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search terms
          </p>
          <Button variant="outline" onClick={clearFilters}>
            Clear Filters
          </Button>
        </motion.div>
      )}
    </div>
  )
}
