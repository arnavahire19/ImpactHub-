export type UserRole = 'student' | 'organization' | 'admin'

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'waitlisted' | 'completed'

export type OpportunityStatus = 'draft' | 'active' | 'closed' | 'cancelled'

export type NotificationType = 'application' | 'status' | 'reminder' | 'certificate' | 'system'

export interface User {
  id: string
  email: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  user_id: string
  first_name: string
  last_name: string
  avatar_url?: string
  bio?: string
  phone?: string
  location?: string
  skills: string[]
  interests: string[]
  impact_score: number
  total_hours: number
  created_at: string
  updated_at: string
}

export interface Organization {
  id: string
  user_id: string
  name: string
  logo_url?: string
  description: string
  website?: string
  industry: string
  size: string
  location: string
  verified: boolean
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  color: string
}

export interface Skill {
  id: string
  name: string
  category?: string
}

export interface Opportunity {
  id: string
  organization_id: string
  organization?: Organization
  title: string
  description: string
  category_id: string
  category?: Category
  location: string
  is_remote: boolean
  start_date: string
  end_date: string
  start_time?: string
  end_time?: string
  duration_hours: number
  max_volunteers: number
  current_volunteers: number
  required_skills: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  certificate_provided: boolean
  community_hours: number
  perks?: string[]
  status: OpportunityStatus
  image_url?: string
  created_at: string
  updated_at: string
}

export interface Application {
  id: string
  opportunity_id: string
  opportunity?: Opportunity
  user_id: string
  profile?: Profile
  message: string
  availability: string
  skills: string[]
  status: ApplicationStatus
  applied_at: string
  updated_at: string
}

export interface Attendance {
  id: string
  application_id: string
  application?: Application
  user_id: string
  profile?: Profile
  opportunity_id: string
  opportunity?: Opportunity
  check_in_time?: string
  check_out_time?: string
  hours_attended: number
  present: boolean
  created_at: string
}

export interface Certificate {
  id: string
  user_id: string
  profile?: Profile
  opportunity_id: string
  opportunity?: Opportunity
  organization_id: string
  organization?: Organization
  issued_at: string
  hours_completed: number
  certificate_url?: string
  verification_code: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  color: string
  criteria: string
  created_at: string
}

export interface UserBadge {
  id: string
  user_id: string
  badge_id: string
  badge?: Badge
  earned_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  link?: string
  created_at: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  organization: string
  avatar_url?: string
  quote: string
}

export interface Statistic {
  label: string
  value: string
  change?: string
  changeType?: 'increase' | 'decrease'
}
