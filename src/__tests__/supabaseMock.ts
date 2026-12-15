import type { AlertRealtimePayload } from '../lib/supabase';
// Testdubbel voor ../lib/supabase: geen netwerk, geen sleutels.
export const voorbeeldRij = {
  id: 1,
  created_at: '2026-01-01T10:00:00Z',
  alert_type: 'Oefenmelding',
  temporal_category: 'Immediate' as const,
  location: 'Oefenlocatie',
  advice: 'Dit is een oefenprototype, geen noodvoorziening; bij nood altijd 112.',
  severity: 'High' as const,
  verifications: 3,
  total_verifications: 4,
  confidence: 75,
  biometric_hints: null,
  scope: 'Local' as const,
  description: null,
  user_id: null,
};

export let laatsteCallback: ((payload: AlertRealtimePayload) => void) | null = null;

export function maakSupabaseMock(rijen: unknown[] = [voorbeeldRij]) {
  return {
    supabase: {},
    alertService: {
      getAlerts: async () => rijen,
      createAlert: async (a: unknown) => a,
      updateVerification: async () => ({}),
      subscribeToAlerts: (cb: (payload: AlertRealtimePayload) => void) => {
        laatsteCallback = cb;
        return { unsubscribe: () => { laatsteCallback = null; } };
      },
    },
  };
}
