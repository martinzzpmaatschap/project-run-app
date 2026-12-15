export interface Alert {
  id: number;
  alertType: string;
  temporalCategory: 'Immediate' | 'PREDICTIVE' | 'HISTORICAL';
  location: string;
  advice: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  verifications: number;
  totalVerifications: number;
  confidence: number;
  biometricHints: string;
  timestamp?: Date;
}

export interface MeshNetworkStatus {
  signalStrength: string;
  lastSync: string;
  nearbyNodes: number;
  totalNetworkNodes: number;
}

export interface RoadmapItem {
  phase: string;
  milestone: string;
}

export interface ThreatReport {
  alertType: string;
  temporalCategory: 'Immediate' | 'PREDICTIVE' | 'HISTORICAL';
  location: string;
  description: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  scope: 'Personal' | 'Local' | 'Regional' | 'Global';
}

export interface AppState {
  currentStatus: 'NORMAL' | 'THREAT' | 'EMERGENCY';
  alerts: Alert[];
  meshNetwork: MeshNetworkStatus;
  roadmap: RoadmapItem[];
  trustedCircle: string[];
  isSimulating: boolean;
}