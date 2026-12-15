import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AlertCard from '../components/AlertCard';
import type { Alert } from '../types';

vi.mock('../lib/supabase', async () => (await import('./supabaseMock')).maakSupabaseMock());

const basis: Alert = {
  id: 1, alertType: 'Oefenmelding', temporalCategory: 'Immediate', location: 'Oefenlocatie',
  advice: 'Oefenadvies', severity: 'Critical', verifications: 3, totalVerifications: 4,
  confidence: 75, biometricHints: '',
};

describe('AlertCard (alert-weergave)', () => {
  it('toont titel, locatie en advies van de alert', () => {
    render(<AlertCard alert={basis} />);
    expect(screen.getByText('Oefenmelding')).toBeTruthy();
    expect(screen.getByText('Oefenlocatie')).toBeTruthy();
    expect(screen.getByText('Oefenadvies')).toBeTruthy();
  });
  it('toont de ernst en de tijdscategorie', () => {
    render(<AlertCard alert={basis} />);
    expect(screen.getByText('Critical')).toBeTruthy();
    expect(screen.getByText('Immediate')).toBeTruthy();
  });
  it('toont verificatiestatus alleen als showVerification aan staat', () => {
    const { rerender } = render(<AlertCard alert={basis} />);
    expect(screen.queryByText('Verification Status')).toBeNull();
    rerender(<AlertCard alert={basis} showVerification />);
    expect(screen.getByText('Verification Status')).toBeTruthy();
  });
});
