-- ImpactHub Database Schema
-- Supabase PostgreSQL Migration

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ENUM Types
CREATE TYPE user_role AS ENUM ('student', 'organization', 'admin');
CREATE TYPE application_status AS ENUM ('pending', 'accepted', 'rejected', 'waitlisted', 'completed');
CREATE TYPE opportunity_status AS ENUM ('draft', 'active', 'closed', 'cancelled');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE notification_type AS ENUM ('application', 'status', 'reminder', 'certificate', 'system');

-- Users Table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Profiles Table (for students)
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    avatar_url TEXT,
    bio TEXT,
    phone TEXT,
    location TEXT,
    skills TEXT[] DEFAULT '{}',
    interests TEXT[] DEFAULT '{}',
    impact_score INTEGER DEFAULT 0,
    total_hours INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Organizations Table
CREATE TABLE public.organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    logo_url TEXT,
    description TEXT,
    website TEXT,
    industry TEXT,
    size TEXT,
    location TEXT NOT NULL,
    verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Categories Table
CREATE TABLE public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    color TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Skills Table
CREATE TABLE public.skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    category TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Opportunities Table
CREATE TABLE public.opportunities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category_id UUID REFERENCES public.categories(id),
    location TEXT NOT NULL,
    is_remote BOOLEAN DEFAULT FALSE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    duration_hours INTEGER NOT NULL,
    max_volunteers INTEGER NOT NULL,
    current_volunteers INTEGER DEFAULT 0,
    required_skills TEXT[] DEFAULT '{}',
    difficulty difficulty_level DEFAULT 'beginner',
    certificate_provided BOOLEAN DEFAULT FALSE,
    community_hours INTEGER DEFAULT 0,
    perks TEXT[] DEFAULT '{}',
    status opportunity_status DEFAULT 'active',
    image_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Applications Table
CREATE TABLE public.applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    opportunity_id UUID NOT NULL REFERENCES public.opportunities(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    message TEXT,
    availability TEXT,
    skills TEXT[] DEFAULT '{}',
    status application_status DEFAULT 'pending',
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(opportunity_id, user_id)
);

-- Attendance Table
CREATE TABLE public.attendance (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    application_id UUID NOT NULL REFERENCES public.applications(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES public.opportunities(id) ON DELETE CASCADE,
    check_in_time TIMESTAMPTZ,
    check_out_time TIMESTAMPTZ,
    hours_attended DECIMAL(5,2) DEFAULT 0,
    present BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Certificates Table
CREATE TABLE public.certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    opportunity_id UUID NOT NULL REFERENCES public.opportunities(id),
    organization_id UUID NOT NULL REFERENCES public.organizations(id),
    issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    hours_completed INTEGER NOT NULL,
    certificate_url TEXT,
    verification_code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Badges Table
CREATE TABLE public.badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    icon TEXT,
    color TEXT,
    criteria TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- User Badges Table
CREATE TABLE public.user_badges (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    badge_id UUID NOT NULL REFERENCES public.badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, badge_id)
);

-- Notifications Table
CREATE TABLE public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    type notification_type NOT NULL,
    title TEXT NOT NULL,
    message TEXT,
    read BOOLEAN DEFAULT FALSE,
    link TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_applications_user_id ON public.applications(user_id);
CREATE INDEX idx_applications_opportunity_id ON public.applications(opportunity_id);
CREATE INDEX idx_applications_status ON public.applications(status);
CREATE INDEX idx_opportunities_organization_id ON public.opportunities(organization_id);
CREATE INDEX idx_opportunities_category_id ON public.opportunities(category_id);
CREATE INDEX idx_opportunities_status ON public.opportunities(status);
CREATE INDEX idx_opportunities_start_date ON public.opportunities(start_date);
CREATE INDEX idx_certificates_user_id ON public.certificates(user_id);
CREATE INDEX idx_user_badges_user_id ON public.user_badges(user_id);
CREATE INDEX idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX idx_notifications_read ON public.notifications(read);

-- Row Level Security Policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own data"
    ON public.users FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own data"
    ON public.users FOR UPDATE
    USING (auth.uid() = id);

-- Profiles policies
CREATE POLICY "Profiles are viewable by everyone"
    ON public.profiles FOR SELECT
    USING (true);

CREATE POLICY "Users can update their own profile"
    ON public.profiles FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own profile"
    ON public.profiles FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Organizations policies
CREATE POLICY "Organizations are viewable by everyone"
    ON public.organizations FOR SELECT
    USING (true);

CREATE POLICY "Organizations can update their own profile"
    ON public.organizations FOR UPDATE
    USING (auth.uid() = user_id);

CREATE POLICY "Organizations can insert their own profile"
    ON public.organizations FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Opportunities policies
CREATE POLICY "Active opportunities are viewable by everyone"
    ON public.opportunities FOR SELECT
    USING (status = 'active' OR true);

CREATE POLICY "Organizations can manage their own opportunities"
    ON public.opportunities FOR ALL
    USING (
        organization_id IN (
            SELECT id FROM public.organizations WHERE user_id = auth.uid()
        )
    );

-- Applications policies
CREATE POLICY "Users can view their own applications"
    ON public.applications FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Organizations can view applications for their opportunities"
    ON public.applications FOR SELECT
    USING (
        opportunity_id IN (
            SELECT o.id FROM public.opportunities o
            JOIN public.organizations org ON o.organization_id = org.id
            WHERE org.user_id = auth.uid()
        )
    );

CREATE POLICY "Students can create applications"
    ON public.applications FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications"
    ON public.applications FOR UPDATE
    USING (auth.uid() = user_id);

-- Certificates policies
CREATE POLICY "Users can view their own certificates"
    ON public.certificates FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Organizations can manage certificates for their opportunities"
    ON public.certificates FOR ALL
    USING (
        organization_id IN (
            SELECT id FROM public.organizations WHERE user_id = auth.uid()
        )
    );

-- Badges policies
CREATE POLICY "Badges are viewable by everyone"
    ON public.badges FOR SELECT
    USING (true);

-- User Badges policies
CREATE POLICY "Users can view their own badges"
    ON public.user_badges FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own badges"
    ON public.user_badges FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Notifications policies
CREATE POLICY "Users can view their own notifications"
    ON public.notifications FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own notifications"
    ON public.notifications FOR UPDATE
    USING (auth.uid() = user_id);

-- Functions
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, role)
    VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'role', 'student'));
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update opportunity volunteer count
CREATE OR REPLACE FUNCTION public.update_volunteer_count()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'accepted' THEN
        UPDATE public.opportunities
        SET current_volunteers = current_volunteers + 1
        WHERE id = NEW.opportunity_id;
    ELSIF OLD.status = 'accepted' AND NEW.status != 'accepted' THEN
        UPDATE public.opportunities
        SET current_volunteers = current_volunteers - 1
        WHERE id = NEW.opportunity_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER update_opportunity_volunteer_count
    AFTER UPDATE OF status ON public.applications
    FOR EACH ROW
    EXECUTE FUNCTION public.update_volunteer_count();

-- Function to update user impact score
CREATE OR REPLACE FUNCTION public.update_user_impact_score()
RETURNS TRIGGER AS $$
DECLARE
    v_user_id UUID;
    v_hours INTEGER;
BEGIN
    IF TG_TABLE_NAME = 'certificates' THEN
        v_user_id := NEW.user_id;
        SELECT COALESCE(SUM(hours_completed), 0) INTO v_hours
        FROM public.certificates
        WHERE user_id = v_user_id;

        UPDATE public.profiles
        SET impact_score = LEAST(100, v_hours / 2),
            total_hours = v_hours
        WHERE user_id = v_user_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER update_impact_score_on_certificate
    AFTER INSERT ON public.certificates
    FOR EACH ROW
    EXECUTE FUNCTION public.update_user_impact_score();

-- Seed Data
INSERT INTO public.categories (name, slug, icon, color) VALUES
    ('Education', 'education', 'graduation-cap', '#3b82f6'),
    ('Environment', 'environment', 'leaf', '#10b981'),
    ('Healthcare', 'healthcare', 'heart', '#ef4444'),
    ('Community', 'community', 'users', '#8b5cf6'),
    ('Animal Welfare', 'animal-welfare', 'paw-print', '#f59e0b'),
    ('Arts & Culture', 'arts-culture', 'palette', '#ec4899'),
    ('Disaster Relief', 'disaster-relief', 'alert-triangle', '#f97316'),
    ('Elderly Care', 'elderly-care', 'accessibility', '#06b6d4');

INSERT INTO public.skills (name, category) VALUES
    ('Teaching', 'Education'),
    ('Mentoring', 'Education'),
    ('Fundraising', 'Community'),
    ('Event Planning', 'Community'),
    ('Social Media', 'Community'),
    ('Photography', 'Arts'),
    ('Video Editing', 'Arts'),
    ('Graphic Design', 'Arts'),
    ('First Aid', 'Healthcare'),
    ('Cooking', 'Community'),
    ('Gardening', 'Environment'),
    ('Carpentry', 'Community'),
    ('Data Entry', 'Community'),
    ('Translation', 'Community'),
    ('Public Speaking', 'Community'),
    ('Research', 'Education');

INSERT INTO public.badges (name, description, icon, color, criteria) VALUES
    ('First Impact', 'Completed your first volunteer opportunity', 'award', '#3b82f6', 'Complete 1 opportunity'),
    ('Dedicated Volunteer', 'Logged over 50 community service hours', 'clock', '#10b981', 'Complete 50 hours'),
    ('Impact Leader', 'Logged over 100 community service hours', 'star', '#f59e0b', 'Complete 100 hours'),
    ('Environmental Champion', 'Participated in 5 environmental initiatives', 'leaf', '#059669', 'Complete 5 environmental opportunities'),
    ('Education Advocate', 'Contributed 20+ hours to education programs', 'book-open', '#8b5cf6', 'Complete 20 hours in education category'),
    ('Healthcare Hero', 'Supported healthcare initiatives', 'heart-pulse', '#ef4444', 'Complete 1 healthcare opportunity'),
    ('Community Builder', 'Engaged with 5 different organizations', 'users', '#06b6d4', 'Volunteer with 5 different organizations'),
    ('Early Adopter', 'Joined ImpactHub in the first year', 'rocket', '#f97316', 'Be one of the first 100 users');
