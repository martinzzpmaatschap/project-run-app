import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, Alert, ThreatReport } from '../types';
import { useSupabaseAlerts } from '../hookfuncties/useSupabaseAlerts';

const initialState: AppState = {
  currentStatus: 'NORMAL',
  alerts: [],
  meshNetwork: {
    signalStrength: "Strong (4/5 bars)",
    lastSync: "3 seconds ago",
    nearbyNodes: 12,
    totalNetworkNodes: 847
  },
  roadmap: [
    { phase: "Q3 2024", milestone: "LoRaWAN mesh network integration" },
    { phase: "Q4 2024", milestone: "Biometric trust verification protocol" },
    { phase: "Q1 2025", milestone: "Quantum-resistant identity and encryption layer" }
  ],
  trustedCircle: ["Dr. Sarah Chen", "Marcus Rodriguez", "Zara Al-Rashid", "Commander Hayes"],
  isSimulating: false
};

type AppAction = 
  | { type: 'SET_STATUS'; payload: 'NORMAL' | 'THREAT' | 'EMERGENCY' }
  | { type: 'SET_ALERTS'; payload: Alert[] }
  | { type: 'SUBMIT_THREAT_REPORT'; payload: ThreatReport }
  | { type: 'START_SIMULATION' }
  | { type: 'END_SIMULATION' }
  | { type: 'UPDATE_NETWORK_SYNC' }
  | { type: 'ADD_TRUSTED_CONTACT'; payload: string }
  | { type: 'REMOVE_TRUSTED_CONTACT'; payload: string };

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_STATUS':
      return { ...state, currentStatus: action.payload };
    case 'SET_ALERTS':
      return { ...state, alerts: action.payload };
    case 'SUBMIT_THREAT_REPORT':
      // This will be handled by the Supabase hook now
      return state;
    case 'START_SIMULATION':
      return { ...state, isSimulating: true, currentStatus: 'THREAT' };
    case 'END_SIMULATION':
      return { ...state, isSimulating: false, currentStatus: 'NORMAL' };
    case 'UPDATE_NETWORK_SYNC':
      return {
        ...state,
        meshNetwork: {
          ...state.meshNetwork,
          lastSync: "just now",
          totalNetworkNodes: state.meshNetwork.totalNetworkNodes + Math.floor(Math.random() * 3) - 1
        }
      };
    case 'ADD_TRUSTED_CONTACT':
      return {
        ...state,
        trustedCircle: [...state.trustedCircle, action.payload]
      };
    case 'REMOVE_TRUSTED_CONTACT':
      return {
        ...state,
        trustedCircle: state.trustedCircle.filter(contact => contact !== action.payload)
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  supabaseAlerts: ReturnType<typeof useSupabaseAlerts>;
} | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const supabaseAlerts = useSupabaseAlerts();

  // Sync Supabase alerts with local state
  React.useEffect(() => {
    if (supabaseAlerts.alerts.length > 0) {
      dispatch({ type: 'SET_ALERTS', payload: supabaseAlerts.alerts });
      
      // Update status based on alert severity
      const hasCritical = supabaseAlerts.alerts.some(alert => alert.severity === 'Critical');
      const hasHigh = supabaseAlerts.alerts.some(alert => alert.severity === 'High');
      
      if (hasCritical) {
        dispatch({ type: 'SET_STATUS', payload: 'EMERGENCY' });
      } else if (hasHigh) {
        dispatch({ type: 'SET_STATUS', payload: 'THREAT' });
      } else if (supabaseAlerts.alerts.length === 0) {
        dispatch({ type: 'SET_STATUS', payload: 'NORMAL' });
      }
    }
  }, [supabaseAlerts.alerts]);

  return (
    <AppContext.Provider value={{ state, dispatch, supabaseAlerts }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}