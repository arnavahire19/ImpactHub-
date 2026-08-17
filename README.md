# 🌟 ImpactHub — Student Volunteering & Community Impact Platform

ImpactHub is an all-in-one platform connecting students with social impact organizations, volunteering opportunities, digital certificate generation, and community impact analytics.

Built for college projects, institutional presentations, and community service management.

---

## 🚀 Key Features

### 🎓 1. For Students (`/student/*`)
- **Interactive Dashboard** (`/student/dashboard`): Track volunteering hours, impact points, and real-time status.
- **Opportunity Explorer** (`/student/browse`): Filter and search opportunities by category, causes, skill set, and location.
- **Detailed Opportunity View & Application Flow** (`/student/opportunities/[id]` & `/student/opportunities/[id]/apply`): View complete requirements, event schedules, and apply in seconds.
- **Application Tracker** (`/student/applications`): Track applied, shortlisted, and approved statuses.
- **Digital Certificates** (`/student/certificates`): View and download verifiable volunteering certificates.
- **Gamified Profile & Badges** (`/student/profile`): Earn badges, showcase verified skills, and build an impact resume.

### 🏢 2. For Organizations (`/organization/*`)
- **Organization Dashboard** (`/organization/dashboard`): High-level stats on volunteers, applications, and upcoming events.
- **Create & Manage Listings** (`/organization/post`, `/organization/manage`): Publish new volunteering events and opportunities.
- **Applicant Management** (`/organization/applicants`): Review volunteer applications, accept/reject applicants, and assign roles.
- **Attendance & Hours Logging** (`/organization/attendance`): Record volunteer check-ins and verify hours.
- **Issue Certificates** (`/organization/certificates`): Generate and award verifiable certificates to volunteers.
- **Impact Analytics** (`/organization/analytics`): Deep visual analytics and reports on volunteer hours and reach.

### 🛡️ 3. For Platform Administrators (`/admin/*`)
- **Admin Moderation Dashboard** (`/admin/dashboard`): Platform-wide metrics, user verification, organization approvals, and content moderation.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/), [Lucide React Icons](https://lucide.dev/)
- **Charts & Visuals**: [Recharts](https://recharts.org/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Database & Auth**: [Supabase](https://supabase.com/) (with rich built-in mock data for instant demo)

---

## 💻 Quick Start Guide for Team Members / Local Presentation

Follow these simple steps to clone and run the project locally on your machine for the college presentation.

### Prerequisites
Make sure you have **Node.js** (v18.17 or higher recommended) and **Git** installed.
To check:
```bash
node -v
git --version
```

---

### Step 1: Clone the Repository
Open your terminal and run:
```bash
git clone https://github.com/arnavahire19/ImpactHub-.git ImpactHub
cd ImpactHub
```

---

### Step 2: Install Dependencies
Install all project packages using npm:
```bash
npm install
```

---

### Step 3: (Optional) Setup Environment Variables
The application has built-in mock data so it works seamlessly out-of-the-box without extra setup!
If you wish to configure live Supabase credentials:
```bash
cp .env.example .env.local
```

---

### Step 4: Run the Development Server
Start the local Next.js server:
```bash
npm run dev
```

Open your browser and navigate to:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🧭 Live Demo Navigation Map (For Presentation)

Use these URLs during your presentation to quickly showcase different user portals:

| Portal | URL Route | What to Demonstrate |
|---|---|---|
| **Landing Page** | `http://localhost:3000` | Hero section, impact statistics, featured opportunities, and call-to-actions |
| **Student Dashboard** | `http://localhost:3000/student/dashboard` | Student metrics (hours, impact points), registered events, application status |
| **Browse Opportunities** | `http://localhost:3000/student/browse` | Search, filtering by category/skills, opportunity cards |
| **Opportunity Details & Apply** | `http://localhost:3000/student/opportunities/opp-1` | Full role description, organization info, instant application flow |
| **Student Applications** | `http://localhost:3000/student/applications` | Review submitted volunteer applications & status badges |
| **Student Certificates** | `http://localhost:3000/student/certificates` | Verifiable certificates with certificate IDs and download buttons |
| **Student Profile** | `http://localhost:3000/student/profile` | Gamified badges, skills, and volunteering history |
| **Organization Dashboard** | `http://localhost:3000/organization/dashboard` | Organization view: active events, total volunteers, hours approved |
| **Manage Applicants** | `http://localhost:3000/organization/applicants` | Accept / reject applicants and review candidate profiles |
| **Organization Analytics** | `http://localhost:3000/organization/analytics` | Charts displaying hours logged, volunteer retention, and community reach |
| **Admin Dashboard** | `http://localhost:3000/admin/dashboard` | Platform moderation, verification queues, and system-level stats |

---

## 👥 Contributors & College Project Team
- **Arnav Ahire** & Team
