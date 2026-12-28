import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Navbar from '../components/Navbar';

describe('Navbar Tests', () => {

  const renderNavbar = () => {
    return render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
  };

  it('should render all navigation links', () => {
    renderNavbar();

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
  });

  it('should have correct navigation paths', () => {
    renderNavbar();

    expect(
      screen.getByRole('link', { name: /programme can/i })
    ).toHaveAttribute('href', '/programme');

    expect(
      screen.getByRole('link', { name: /liste demandes/i })
    ).toHaveAttribute('href', '/demandes');

    expect(
      screen.getByRole('link', { name: /ajouter demande/i })
    ).toHaveAttribute('href', '/ajouter');
  });

});