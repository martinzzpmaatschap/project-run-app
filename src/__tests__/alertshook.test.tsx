import { describe, it, expect, vi } from 'vitest';
import { renderHook, waitFor, act } from '@testing-library/react';
import { laatsteCallback, voorbeeldRij } from './supabaseMock';

vi.mock('../lib/supabase', async () => (await import('./supabaseMock')).maakSupabaseMock());

import { useSupabaseAlerts } from '../hookfuncties/useSupabaseAlerts';

describe('useSupabaseAlerts (alerts via testdubbel)', () => {
  it('zet databaserijen om naar app-alerts', async () => {
    const { result } = renderHook(() => useSupabaseAlerts());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.alerts).toHaveLength(1);
    expect(result.current.alerts[0].alertType).toBe('Oefenmelding');
    expect(result.current.alerts[0].totalVerifications).toBe(4);
    expect(result.current.error).toBeNull();
  });
  it('verwerkt een realtime INSERT uit de testdubbel', async () => {
    const { result } = renderHook(() => useSupabaseAlerts());
    await waitFor(() => expect(result.current.loading).toBe(false));
    act(() => {
      laatsteCallback?.({ eventType: 'INSERT', old: { id: 0 }, new: { ...voorbeeldRij, id: 2, alert_type: 'Tweede oefening' } });
    });
    expect(result.current.alerts.map(a => a.id)).toEqual([2, 1]);
  });
});
