/*
  # Create alerts table for RUN Threat Response Protocol

  1. New Tables
    - `alerts`
      - `id` (bigint, primary key, auto-increment)
      - `created_at` (timestamptz, default now())
      - `alert_type` (text, threat type)
      - `temporal_category` (text, immediate/predictive/historical)
      - `location` (text, threat location)
      - `advice` (text, recommended actions)
      - `severity` (text, critical/high/medium/low)
      - `verifications` (integer, number of verifications)
      - `total_verifications` (integer, total verification attempts)
      - `confidence` (integer, confidence percentage)
      - `biometric_hints` (text, biometric analysis data)
      - `scope` (text, personal/local/regional/global)
      - `description` (text, detailed threat description)
      - `user_id` (uuid, references auth.users)

  2. Security
    - Enable RLS on `alerts` table
    - Add policies for authenticated users to read all alerts
    - Add policies for authenticated users to create their own alerts
    - Add policies for authenticated users to update verification counts
*/

CREATE TABLE IF NOT EXISTS alerts (
  id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  created_at timestamptz DEFAULT now(),
  alert_type text NOT NULL,
  temporal_category text NOT NULL DEFAULT 'Immediate',
  location text NOT NULL,
  advice text NOT NULL,
  severity text NOT NULL DEFAULT 'Medium',
  verifications integer DEFAULT 1,
  total_verifications integer DEFAULT 1,
  confidence integer DEFAULT 75,
  biometric_hints text,
  scope text DEFAULT 'Local',
  description text,
  user_id uuid REFERENCES auth.users(id) DEFAULT auth.uid()
);

ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read alerts (for community verification)
CREATE POLICY "Anyone can read alerts"
  ON alerts
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy: Users can create their own alerts
CREATE POLICY "Users can create alerts"
  ON alerts
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update verification counts on any alert
CREATE POLICY "Users can update verifications"
  ON alerts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS alerts_created_at_idx ON alerts(created_at DESC);
CREATE INDEX IF NOT EXISTS alerts_severity_idx ON alerts(severity);
CREATE INDEX IF NOT EXISTS alerts_location_idx ON alerts(location);
CREATE INDEX IF NOT EXISTS alerts_confidence_idx ON alerts(confidence DESC);