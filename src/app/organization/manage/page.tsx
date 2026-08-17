"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Plus,
  Edit,
  Trash2,
  Copy,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Calendar,
  Users,
  CheckCircle,
  Clock,
  XCircle,
  Pause,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
import { organizations, allOpportunities } from "@/services/mock-data"
import { cn } from "@/lib/utils"

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

const statusConfig = {
  draft: {
    label: "Draft",
    color: "text-slate-500 bg-slate-500/10",
    icon: Clock,
  },
  active: {
    label: "Active",
    color: "text-emerald-500 bg-emerald-500/10",
    icon: CheckCircle,
  },
  closed: {
    label: "Closed",
    color: "text-amber-500 bg-amber-500/10",
    icon: XCircle,
  },
  cancelled: {
    label: "Cancelled",
    color: "text-red-500 bg-red-500/10",
    icon: XCircle,
  },
}

export default function ManageOpportunitiesPage() {
  const [searchQuery, setSearchQuery] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState<string>("all")

  const org = organizations[0]
  const orgOpportunities = allOpportunities.filter(
    (opp) => opp.organization_id === org.id
  )

  const filteredOpportunities = orgOpportunities.filter((opp) => {
    if (statusFilter !== "all" && opp.status !== statusFilter) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return opp.title.toLowerCase().includes(query)
    }
    return true
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div {...fadeInUp} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Manage Opportunities</h1>
          <p className="text-muted-foreground">
            View and manage all your posted volunteer opportunities.
          </p>
        </div>
        <Button asChild>
          <Link href="/organization/post">
            <Plus className="mr-2 h-4 w-4" />
            Post New Opportunity
          </Link>
        </Button>
      </motion.div>

      {/* Filters */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <div className="flex-1">
          <Input
            placeholder="Search opportunities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </motion.div>

      {/* Opportunities Table */}
      <motion.div
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.2 }}
      >
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-muted/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                      Opportunity
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                      Volunteers
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-muted-foreground">
                      Date
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredOpportunities.map((opp) => {
                    const StatusIcon = statusConfig[opp.status].icon
                    return (
                      <tr key={opp.id} className="group hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium">{opp.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {opp.location}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge className={cn("gap-1", statusConfig[opp.status].color)}>
                            <StatusIcon className="h-3 w-3" />
                            {statusConfig[opp.status].label}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span>
                              {opp.current_volunteers}/{opp.max_volunteers}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            {new Date(opp.start_date).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Copy className="mr-2 h-4 w-4" />
                                Duplicate
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive focus:text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
