import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const SUPABASE_CONFIG_MELDING =
  'Supabase is niet ingesteld: kopieer env.example naar .env en vul VITE_SUPABASE_URL en VITE_SUPABASE_ANON_KEY in.';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export function getSupabase() {
  if (!supabase) {
    throw new Error(SUPABASE_CONFIG_MELDING);
  }
  return supabase;
}

// Database types
export interface DatabaseAlert {
  id: number;
  created_at: string;
  alert_type: string;
  temporal_category: 'Immediate' | 'PREDICTIVE' | 'HISTORICAL';
  location: string;
  advice: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  verifications: number;
  total_verifications: number;
  confidence: number;
  biometric_hints: string | null;
  scope: 'Personal' | 'Local' | 'Regional' | 'Global';
  description: string | null;
  user_id: string | null;
}

// Alert service functions
export const alertService = {
  // Fetch all alerts
  async getAlerts() {
    const { data, error } = await getSupabase()
      .from('alerts')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Create new alert
  async createAlert(alert: Omit<DatabaseAlert, 'id' | 'created_at' | 'user_id'>) {
    const { data, error } = await getSupabase()
      .from('alerts')
      .insert([alert])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update alert verification
  async updateVerification(alertId: number, increment: boolean = true) {
    const { data, error } = await getSupabase().rpc('verify_alert', {
      p_alert_id: alertId,
      p_increment: increment
    });

    if (error) throw error;
    return data;
  },

  // Subscribe to real-time alerts
  subscribeToAlerts(callback: (payload: AlertRealtimePayload) => void) {
    return getSupabase()
      .channel('alerts')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'alerts' }, 
        callback
      )
      .subscribe();
  }
};
// Vorm van een realtime-melding die de app gebruikt (eerder: any).
export interface AlertRealtimePayload {
  eventType: 'INSERT' | 'UPDATE' | 'DELETE';
  new: DatabaseAlert;
  old: { id: number };
}
