/*
  # Insert sample alerts data for RUN Protocol

  This migration adds realistic sample data for demonstration and testing purposes.
  The data represents various threat scenarios that the RUN network might encounter.
  
  Note: We don't specify the 'id' column to avoid duplicate key conflicts,
  letting the database auto-generate the IDs.
*/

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
  'AI System Malfunction',
  'Immediate',
  'Rotterdam Harbour Sector 4',
  'Rogue AI behavior detected. Disconnect smart devices. Seek analog shelter.',
  'Critical',
  6,
  23,
  94,
  'Physiological stress markers detected in initial report.',
  'Regional',
  'Automated systems in the port area showing erratic behavior. Multiple shipping containers moved without authorization. Traffic control systems compromised.'
),
(
  'Toxic Gas Leak',
  'PREDICTIVE',
  'Northern Industrial Zone',
  'Ventilation shutdown recommended. Avoid open flame.',
  'High',
  3,
  12,
  88,
  'Voice stress elevated in 2 out of 3 reports.',
  'Local',
  'Chemical processing facility showing pressure anomalies. Wind patterns suggest potential spread to residential areas within 2 hours.'
),
(
  'Infrastructure Failure',
  'Immediate',
  'Central Power Grid Station 7',
  'Backup power systems activated. Conserve energy usage.',
  'High',
  8,
  15,
  92,
  'Multiple consistent reports with matching timestamps.',
  'Regional',
  'Primary transformer failure causing cascading power outages. Emergency services on backup power.'
),
(
  'Social Unrest',
  'HISTORICAL',
  'Downtown Market District',
  'Avoid area. Use alternate routes. Monitor official channels.',
  'Medium',
  12,
  18,
  89,
  'Elevated heart rate patterns consistent across multiple reporters.',
  'Local',
  'Large gathering escalated into civil disturbance. Police cordoned off 6-block radius. Situation contained but ongoing.'
),
(
  'Natural Disaster',
  'PREDICTIVE',
  'Coastal Zone Delta-7',
  'Evacuate low-lying areas. Move to higher ground immediately.',
  'Critical',
  15,
  20,
  96,
  'Extreme stress indicators in coastal resident reports.',
  'Regional',
  'Storm surge predictions exceed historical records. Sea wall integrity compromised. Evacuation orders issued for zones 1-5.'
),
(
  'Chemical/Biological Hazard',
  'Immediate',
  'University Research Complex',
  'Seal building entrances. Activate air filtration. Await hazmat team.',
  'High',
  4,
  9,
  85,
  'Respiratory distress patterns detected in nearby reports.',
  'Local',
  'Laboratory containment breach reported. Unknown chemical agent. First responders establishing perimeter.'
),
(
  'Security Breach',
  'Immediate',
  'Financial District Server Farm',
  'Change passwords immediately. Enable 2FA. Monitor accounts.',
  'Medium',
  7,
  11,
  91,
  'Consistent stress patterns from IT personnel reports.',
  'Global',
  'Coordinated cyber attack on critical infrastructure. Multiple systems compromised. Banking services affected.'
),
(
  'Infrastructure Failure',
  'PREDICTIVE',
  'Metro Transit Hub Central',
  'Use alternative transportation. Expect delays system-wide.',
  'Medium',
  5,
  8,
  87,
  'Commuter stress levels elevated during rush hour reports.',
  'Regional',
  'Signal system degradation detected. Predictive maintenance algorithms indicate 73% probability of failure within 4 hours.'
)
ON CONFLICT (id) DO NOTHING;