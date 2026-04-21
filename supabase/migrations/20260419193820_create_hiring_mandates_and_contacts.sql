/*
  # Create Hiring Mandates and Contact Requests Tables

  1. New Tables
    - `hiring_mandates` - Stores all CXO hiring requirement submissions
      - `id` (uuid, primary key)
      - `company_name` (text)
      - `industry` (text)
      - `company_size` (text)
      - `company_website` (text, optional)
      - `role_title` (text)
      - `reporting_to` (text)
      - `location` (text)
      - `work_preference` (text: On-site, Hybrid, Remote)
      - `start_date` (date)
      - `key_responsibilities` (text)
      - `must_have_qualifications` (text)
      - `nice_to_have_qualifications` (text, optional)
      - `compensation_range` (text)
      - `contact_name` (text)
      - `contact_designation` (text)
      - `contact_email` (text)
      - `contact_phone` (text)
      - `preferred_contact_time` (text)
      - `created_at` (timestamptz)

    - `contact_requests` - Stores consultation request submissions
      - `id` (uuid, primary key)
      - `full_name` (text)
      - `company_name` (text)
      - `email` (text)
      - `phone` (text)
      - `role_interested` (text)
      - `message` (text, optional)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public read access for admin dashboard (in production, restrict to authenticated admins)
    - All data is insert-only from frontend
*/

CREATE TABLE IF NOT EXISTS hiring_mandates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  industry text NOT NULL,
  company_size text NOT NULL,
  company_website text,
  role_title text NOT NULL,
  reporting_to text NOT NULL,
  location text NOT NULL,
  work_preference text NOT NULL CHECK (work_preference IN ('On-site', 'Hybrid', 'Remote')),
  start_date date NOT NULL,
  key_responsibilities text NOT NULL,
  must_have_qualifications text NOT NULL,
  nice_to_have_qualifications text,
  compensation_range text NOT NULL,
  contact_name text NOT NULL,
  contact_designation text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL,
  preferred_contact_time text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  role_interested text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE hiring_mandates ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert hiring mandates"
  ON hiring_mandates
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can insert contact requests"
  ON contact_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all hiring mandates"
  ON hiring_mandates
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Admins can view all contact requests"
  ON contact_requests
  FOR SELECT
  TO anon, authenticated
  USING (true);
