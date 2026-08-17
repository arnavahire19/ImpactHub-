"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Search,
  FileText,
  Award,
  User,
  Settings,
  LogOut,
  Bell,
  Home,
  ChevronLeft,
  ChevronRight,
  Plus,
  Users,
  ClipboardList,
  QrCode,
  BarChart3,
  Building2,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { currentUser } from "@/services/mock-data"

interface SidebarProps {
  type?: "student" | "organization" | "admin"
  collapsed?: boolean
  onCollapseChange?: (collapsed: boolean) => void
}

const studentNavItems = [
  { name: "Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
  { name: "Browse Opportunities", href: "/student/browse", icon: Search },
  { name: "My Applications", href: "/student/applications", icon: FileText },
  { name: "Certificates", href: "/student/certificates", icon: Award },
  { name: "Profile", href: "/student/profile", icon: User },
  { name: "Settings", href: "/student/settings", icon: Settings },
]

const organizationNavItems = [
  { name: "Dashboard", href: "/organization/dashboard", icon: LayoutDashboard },
  { name: "Post Opportunity", href: "/organization/post", icon: Plus },
  { name: "Manage Opportunities", href: "/organization/manage", icon: ClipboardList },
  { name: "Applicants", href: "/organization/applicants", icon: Users },
  { name: "Attendance", href: "/organization/attendance", icon: QrCode },
  { name: "Certificates", href: "/organization/certificates", icon: Award },
  { name: "Analytics", href: "/organization/analytics", icon: BarChart3 },
  { name: "Organization Profile", href: "/organization/profile", icon: Building2 },
]

const adminNavItems = [
  { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Organizations", href: "/admin/organizations", icon: Building2 },
  { name: "Opportunities", href: "/admin/opportunities", icon: ClipboardList },
  { name: "Reports", href: "/admin/reports", icon: BarChart3 },
]

export function Sidebar({ type = "student", collapsed = false, onCollapseChange }: SidebarProps) {
  const pathname = usePathname()

  const navItems =
    type === "student"
      ? studentNavItems
      : type === "organization"
      ? organizationNavItems
      : adminNavItems

  const pendingApplications =
    type === "student"
      ? 2
      : type === "organization"
      ? 12
      : 0

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 256 }}
      className={cn(
        "fixed left-0 top-0 z-40 h-screen bg-card border-r flex flex-col transition-colors duration-300",
        collapsed ? "items-center" : ""
      )}
    >
      {/* Logo */}
      <div className={cn("h-16 flex items-center border-b", collapsed ? "px-2 justify-center" : "px-4")}>
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm">IH</span>
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-bold text-xl tracking-tight"
            >
              ImpactHub
            </motion.span>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className={cn("flex-1 py-4 overflow-y-auto", collapsed ? "px-2" : "px-3")}>
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
            const Icon = item.icon

            const navLink = (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer group relative",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  collapsed && "justify-center"
                )}
              >
                <Icon className={cn("h-5 w-5 shrink-0", isActive && "text-primary")} />
                {!collapsed && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}
                {item.name === "My Applications" && pendingApplications > 0 && !collapsed && (
                  <Badge variant="default" className="ml-auto h-5 px-1.5 text-xs">
                    {pendingApplications}
                  </Badge>
                )}
                {item.name === "Applicants" && pendingApplications > 0 && !collapsed && (
                  <Badge variant="default" className="ml-auto h-5 px-1.5 text-xs">
                    {pendingApplications}
                  </Badge>
                )}
              </Link>
            )

            if (collapsed) {
              return (
                <Tooltip key={item.name} delayDuration={0}>
                  <TooltipTrigger asChild>{navLink}</TooltipTrigger>
                  <TooltipContent side="right" className="font-medium">
                    {item.name}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return <div key={item.name}>{navLink}</div>
          })}
        </div>

        {!collapsed && type !== "admin" && (
          <>
            <Separator className="my-4" />
            <div className="px-3">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                Quick Actions
              </p>
              <Button
                variant={type === "organization" ? "default" : "outline"}
                className={cn("w-full", collapsed && "p-0 w-10 h-10")}
                asChild
              >
                <Link href={type === "organization" ? "/organization/post" : "/student/browse"}>
                  {collapsed ? (
                    <Plus className="h-5 w-5" />
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      {type === "organization" ? "Post Opportunity" : "Find Opportunities"}
                    </>
                  )}
                </Link>
              </Button>
            </div>
          </>
        )}
      </nav>

      {/* User Section */}
      <div className={cn("border-t p-3", collapsed && "w-full flex justify-center")}>
        {!collapsed ? (
          <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer">
            <Avatar className="h-9 w-9">
              <AvatarImage src={currentUser.profile?.avatar_url} />
              <AvatarFallback>
                {currentUser.profile?.first_name?.[0]}
                {currentUser.profile?.last_name?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {currentUser.profile?.first_name} {currentUser.profile?.last_name}
              </p>
              <p className="text-xs text-muted-foreground capitalize">{type}</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Avatar className="h-9 w-9 cursor-pointer">
                <AvatarImage src={currentUser.profile?.avatar_url} />
                <AvatarFallback>
                  {currentUser.profile?.first_name?.[0]}
                  {currentUser.profile?.last_name?.[0]}
                </AvatarFallback>
              </Avatar>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p className="font-medium">
                {currentUser.profile?.first_name} {currentUser.profile?.last_name}
              </p>
              <p className="text-xs text-muted-foreground">Log out</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Collapse Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "absolute -right-3 top-20 h-6 w-6 rounded-full border bg-background shadow-sm cursor-pointer",
          collapsed && "-right-3"
        )}
        onClick={() => onCollapseChange?.(!collapsed)}
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>
    </motion.aside>
  )
}
