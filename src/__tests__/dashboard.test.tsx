import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('../lib/supabase', async () => (await import('./supabaseMock')).maakSupabaseMock());

import { AppProvider } from '../context/AppContext';
import Dashboard from '../pages/Dashboard';

function toon() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <Dashboard />
      </AppProvider>
    </MemoryRouter>,
  );
}

describe('Dashboard (zonder Supabase en netwerk)', () => {
  it('rendert zonder te crashen', () => {
    const { container } = toon();
    expect(container.firstChild).not.toBeNull();
  });
  it('toont de alert uit de testdubbel na het laden', async () => {
    toon();
    await waitFor(() => expect(screen.getAllByText('Oefenmelding').length).toBeGreaterThan(0));
  });
});
