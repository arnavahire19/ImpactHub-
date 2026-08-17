-- ImpactHub Seed Data
-- Run this after schema.sql

-- Insert Categories
INSERT INTO public.categories (id, name, slug, icon, color) VALUES
  ('cat-1', 'Education', 'education', 'graduation-cap', '#3b82f6'),
  ('cat-2', 'Environment', 'environment', 'leaf', '#10b981'),
  ('cat-3', 'Healthcare', 'healthcare', 'heart', '#ef4444'),
  ('cat-4', 'Community', 'community', 'users', '#8b5cf6'),
  ('cat-5', 'Animal Welfare', 'animal-welfare', 'paw-print', '#f59e0b'),
  ('cat-6', 'Arts & Culture', 'arts-culture', 'palette', '#ec4899'),
  ('cat-7', 'Disaster Relief', 'disaster-relief', 'alert-triangle', '#f97316'),
  ('cat-8', 'Elderly Care', 'elderly-care', 'accessibility', '#06b6d4');

-- Insert Skills
INSERT INTO public.skills (id, name, category) VALUES
  ('sk-1', 'Teaching', 'Education'),
  ('sk-2', 'Mentoring', 'Education'),
  ('sk-3', 'Fundraising', 'Business'),
  ('sk-4', 'Event Planning', 'Business'),
  ('sk-5', 'Social Media', 'Marketing'),
  ('sk-6', 'Photography', 'Arts'),
  ('sk-7', 'Video Editing', 'Arts'),
  ('sk-8', 'Graphic Design', 'Arts'),
  ('sk-9', 'First Aid', 'Healthcare'),
  ('sk-10', 'Cooking', 'Food'),
  ('sk-11', 'Gardening', 'Environment'),
  ('sk-12', 'Carpentry', 'Construction'),
  ('sk-13', 'Data Entry', 'Business'),
  ('sk-14', 'Translation', 'Languages'),
  ('sk-15', 'Public Speaking', 'Communication'),
  ('sk-16', 'Research', 'Academic');

-- Insert Badges
INSERT INTO public.badges (id, name, description, icon, criteria) VALUES
  ('badge-1', 'First Steps', 'Completed your first volunteer opportunity', 'footprints', 'Complete 1 opportunity'),
  ('badge-2', 'Dedicated Volunteer', 'Completed 5 volunteer opportunities', 'star', 'Complete 5 opportunities'),
  ('badge-3', 'Impact Champion', 'Completed 25 volunteer opportunities', 'trophy', 'Complete 25 opportunities'),
  ('badge-4', 'Hour Hero', 'Contributed 50+ community hours', 'clock', 'Log 50 hours'),
  ('badge-5', 'Community Builder', 'Contributed 100+ community hours', 'users', 'Log 100 hours'),
  ('badge-6', 'Education Champion', 'Participated in 3+ education opportunities', 'graduation-cap', 'Complete 3 education opportunities'),
  ('badge-7', 'Green Warrior', 'Participated in 3+ environment opportunities', 'leaf', 'Complete 3 environment opportunities'),
  ('badge-8', 'Early Bird', 'Signed up during the platform launch', 'sunrise', 'Join before launch'),
  ('badge-9', 'Team Player', 'Participated in 3+ group volunteer events', 'people', 'Complete 3 group events'),
  ('badge-10', 'Rising Star', 'Received 10+ positive reviews', 'sparkles', 'Get 10 positive reviews');
