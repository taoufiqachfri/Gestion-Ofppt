
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach
} from 'vitest';

import {
  render,
  screen,
  fireEvent,
  cleanup
} from '@testing-library/react';

import ProgrammeCan from '../components/ProgrameCan';

const matchs = [
  {
    id: 1,
    equipe1: 'Maroc',
    equipe2: 'Comores',
    date: '2025-12-21',
    heure: '20:00',
    stade: 'Prince Moulay Abdellah',
    ville: 'Rabat'
  },

  {
    id: 2,
    equipe1: 'Egypte',
    equipe2: 'Maroc',
    date: '2025-12-26',
    heure: '18:00',
    stade: 'Grand Stade de Tanger',
    ville: 'Tanger'
  },

  {
    id: 3,
    equipe1: 'Senegal',
    equipe2: 'Tunisie',
    date: '2025-12-28',
    heure: '21:00',
    stade: 'Stade',
    ville: 'Agadir'
  }
];

describe('ProgrammeCan Component', () => {

  beforeEach(() => {

    vi.stubGlobal('fetch', vi.fn());

  });

  afterEach(() => {

    cleanup();

    vi.unstubAllGlobals();

  });

  it('should display the page title', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    expect(
      screen.getByRole('heading', {
        name: /programme des matchs/i
      })
    ).toBeInTheDocument();

    expect(
      await screen.findByText(/Maroc vs Comores/i)
    ).toBeInTheDocument();

  });

  it('should fetch and display all matches', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    expect(
      await screen.findByText(/Maroc vs Comores/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Egypte vs Maroc/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Senegal vs Tunisie/i)
    ).toBeInTheDocument();

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3001/programme'
    );

  });

  it('should filter matches by first team', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    await screen.findByText(/Maroc vs Comores/i);

    fireEvent.change(
      screen.getByPlaceholderText(/maroc/i),
      {
        target: { value: 'Senegal' }
      }
    );

    expect(
      screen.getByText(/Senegal vs Tunisie/i)
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/Maroc vs Comores/i)
    ).not.toBeInTheDocument();

  });

  it('should search in the second team', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    await screen.findByText(/Maroc vs Comores/i);

    fireEvent.change(
      screen.getByPlaceholderText(/maroc/i),
      {
        target: { value: 'Comores' }
      }
    );

    expect(
      screen.getByText(/Maroc vs Comores/i)
    ).toBeInTheDocument();

    expect(
      screen.queryByText(/Egypte vs Maroc/i)
    ).not.toBeInTheDocument();

  });

  it('should search without case sensitivity', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    await screen.findByText(/Maroc vs Comores/i);

    fireEvent.change(
      screen.getByPlaceholderText(/maroc/i),
      {
        target: { value: 'maroc' }
      }
    );

    expect(
      screen.getByText(/Maroc vs Comores/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Egypte vs Maroc/i)
    ).toBeInTheDocument();

  });

  it('should display no results for unknown team', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    await screen.findByText(/Maroc vs Comores/i);

    fireEvent.change(
      screen.getByPlaceholderText(/maroc/i),
      {
        target: { value: 'Bresil' }
      }
    );

    expect(
      screen.getByText(/aucun match trouvé/i)
    ).toBeInTheDocument();

  });

  it('should display all matches when search is empty', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => matchs
    });

    render(<ProgrammeCan />);

    await screen.findByText(/Maroc vs Comores/i);

    const input = screen.getByPlaceholderText(/maroc/i);

    fireEvent.change(input, {
      target: { value: 'Senegal' }
    });

    fireEvent.change(input, {
      target: { value: '' }
    });

    expect(
      screen.getByText(/Maroc vs Comores/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Egypte vs Maroc/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Senegal vs Tunisie/i)
    ).toBeInTheDocument();

  });

  it('should display error when API response is not ok', async () => {

    fetch.mockResolvedValue({
      ok: false,
      status: 500
    });

    render(<ProgrammeCan />);

    expect(
      await screen.findByText(/erreur/i)
    ).toBeInTheDocument();

  });

  it('should display error when fetch fails', async () => {

    fetch.mockRejectedValue(
      new Error('Network Error')
    );

    render(<ProgrammeCan />);

    expect(
      await screen.findByText(/erreur/i)
    ).toBeInTheDocument();

  });

  it('should display empty result when API returns empty array', async () => {

    fetch.mockResolvedValue({
      ok: true,
      json: async () => []
    });

    render(<ProgrammeCan />);

    expect(
      await screen.findByText(/aucun match trouvé/i)
    ).toBeInTheDocument();

  });

});
