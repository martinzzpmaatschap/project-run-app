/*
  # Create alerts table for threat monitoring system

  1. New Tables
    - `alerts`
      - `id` (serial, primary key)
      - `created_at` (timestamptz, default now())
      - `alert_type` (text, not null)
      - `temporal_category` (text, not null, check constraint)
      - `location` (text, not null)
      - `advice` (text, not null)
      - `severity` (text, not null, check constraint)
      - `verifications` (integer, default 0)
      - `total_verifications` (integer, default 0)
      - `confidence` (integer, default 0)
      - `biometric_hints` (text, nullable)
      - `scope` (text, not null, check constraint)
      - `description` (text, nullable)
      - `user_id` (uuid, nullable, references auth.users)

  2. Security
    - Enable RLS on `alerts` table
    - Add policy for public read access (alerts are public information)
    - Add policy for authenticated users to create alerts
    - Add policy for authenticated users to update verifications

  3. Indexes
    - Index on created_at for efficient ordering
    - Index on severity for filtering
    - Index on temporal_category for filtering
*/

CREATE TABLE IF NOT EXISTS alerts (
  id SERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  alert_type TEXT NOT NULL,
  temporal_category TEXT NOT NULL CHECK (temporal_category IN ('Immediate', 'PREDICTIVE', 'HISTORICAL')),
  location TEXT NOT NULL,
  advice TEXT NOT NULL,
  severity TEXT NOT NULL CHECK (severity IN ('Critical', 'High', 'Medium', 'Low')),
  verifications INTEGER DEFAULT 0 NOT NULL,
  total_verifications INTEGER DEFAULT 0 NOT NULL,
  confidence INTEGER DEFAULT 0 NOT NULL,
  biometric_hints TEXT,
  scope TEXT NOT NULL CHECK (scope IN ('Personal', 'Local', 'Regional', 'Global')),
  description TEXT,
  user_id UUID REFERENCES auth.users(id)
);

-- Enable Row Level Security
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_alerts_created_at ON alerts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_alerts_severity ON alerts(severity);
CREATE INDEX IF NOT EXISTS idx_alerts_temporal_category ON alerts(temporal_category);
CREATE INDEX IF NOT EXISTS idx_alerts_scope ON alerts(scope);

-- RLS Policies
-- Allow public read access to alerts (threat information should be publicly accessible)
CREATE POLICY "Public read access for alerts"
  ON alerts
  FOR SELECT
  TO public
  USING (true);

-- Allow authenticated users to create alerts
CREATE POLICY "Authenticated users can create alerts"
  ON alerts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Allow authenticated users to update alert verifications
CREATE POLICY "Authenticated users can update verifications"
  ON alerts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Insert some sample data for testing
INSERT INTO alerts (
  alert_type,
  temporal_category,
  location,
  advice,
  severity,
  verifications,
  total_verifications,
  confidence,
  biometric_hints,
  scope,
  description
) VALUES 
(
  'Security Breach',
  'Immediate',
  'Downtown Financial District',
  'Avoid the area and seek alternative routes. Report any suspicious activity to authorities.',
  'Critical',
  15,
  20,
  75,
  'Multiple individuals in dark clothing, coordinated movement patterns',
  'Local',
  'Coordinated security incident reported by multiple witnesses in the financial district'
),
(
  'Natural Disaster',
  'PREDICTIVE',
  'Coastal Region - Zone 7',
  'Prepare emergency supplies and evacuation plan. Monitor official channels for updates.',
  'High',
  8,
  10,
  80,
  'Unusual seismic activity detected',
  'Regional',
  'Seismic monitoring stations detecting increased activity patterns'
),
(
  'Infrastructure Failure',
  'HISTORICAL',
  'Metro Station - Central Hub',
  'Use alternative transportation methods. Check service updates before traveling.',
  'Medium',
  25,
  30,
  83,
  'Power grid fluctuations, backup systems activated',
  'Local',
  'Power outage affected metro operations for 3 hours yesterday'
);