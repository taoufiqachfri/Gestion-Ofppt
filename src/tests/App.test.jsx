import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';

import App from '../App';
import store from '../app/store';

describe('App Integration Tests', () => {

  beforeEach(() => {
    globalThis.fetch = vi.fn();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  const renderApp = (route = '/programme') => {
    return render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <App />
        </MemoryRouter>
      </Provider>
    );
  };

  it('should render all main application components', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      json: async () => []
    });

    renderApp();

    expect(screen.getByText('OFPPT')).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /programme can/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /liste demandes/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: /ajouter demande/i })
    ).toBeInTheDocument();

    expect(
      await screen.findByRole('heading', {
        name: /programme des matchs/i
      })
    ).toBeInTheDocument();
  });

  it('should display the form button and table columns', async () => {
    globalThis.fetch.mockResolvedValue({
      ok: true,
      json: async () => []
    });

    const user = userEvent.setup();

    renderApp();

    // Navigate to Ajouter Demande
    await user.click(
      screen.getByRole('link', { name: /ajouter demande/i })
    );

    // Check form
    expect(
      await screen.findByLabelText(/nom du candidat/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /ajouter/i })
    ).toBeInTheDocument();

    // Navigate to Liste Demandes
    await user.click(
      screen.getByRole('link', { name: /liste demandes/i })
    );

    // Check table
    expect(
      await screen.findByRole('columnheader', { name: /candidat/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: /formation/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: /secteur/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: /durée/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: /statut/i })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('columnheader', { name: /actions/i })
    ).toBeInTheDocument();
  });

  it('should display application when API fails', async () => {
    globalThis.fetch.mockRejectedValue(
      new Error('API Error')
    );

    renderApp();

    // Navbar should remain visible
    expect(screen.getByText('OFPPT')).toBeInTheDocument();

    // Programme page should remain visible
    expect(
      await screen.findByRole('heading', {
        name: /programme des matchs/i
      })
    ).toBeInTheDocument();
  });

});
