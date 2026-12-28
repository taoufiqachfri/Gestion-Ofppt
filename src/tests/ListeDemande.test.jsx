
import {
  describe,
  it,
  expect
} from 'vitest';

import {
  render,
  screen,
  fireEvent,
  within
} from '@testing-library/react';

import { Provider } from 'react-redux';

import { configureStore } from '@reduxjs/toolkit';

import formationReducer from '../features/formationSlice';

import ListeDemandes from '../components/ListeDemande';

const demandesTest = [
  {
    id: 1,
    nomCandidat: 'Mohamed El Amrani',
    formation: 'Developpement Web',
    secteur: 'Digital',
    duree: 12,
    statut: 'En attente'
  },

  {
    id: 2,
    nomCandidat: 'Fatima Zahra',
    formation: 'Gestion des entreprises',
    secteur: 'Commerce',
    duree: 10,
    statut: 'Acceptée'
  },

  {
    id: 3,
    nomCandidat: 'Youssef Ali',
    formation: 'Electricité bâtiment',
    secteur: 'BTP',
    duree: 8,
    statut: 'Refusée'
  }
];

const renderListe = (demandes = demandesTest) => {

  const testStore = configureStore({

    reducer: {
      formation: formationReducer
    },

    preloadedState: {
      formation: {
        demandes
      }
    }

  });

  render(
    <Provider store={testStore}>
      <ListeDemandes />
    </Provider>
  );

  return testStore;

};

describe('ListeDemandes Component', () => {

  it('should display all demandes', () => {

    renderListe();

    expect(
      screen.getByText('Mohamed El Amrani')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Fatima Zahra')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Youssef Ali')
    ).toBeInTheDocument();

  });

  it('should display all table columns', () => {

    renderListe();

    expect(screen.getByText('Candidat')).toBeInTheDocument();

    expect(screen.getByText('Formation')).toBeInTheDocument();

    expect(screen.getByText('Secteur')).toBeInTheDocument();

    expect(screen.getByText('Durée')).toBeInTheDocument();

    expect(screen.getByText('Statut')).toBeInTheDocument();

    expect(screen.getByText('Actions')).toBeInTheDocument();

  });

  it('should accept a demande', () => {

    const store = renderListe();

    const row = screen.getByText('Mohamed El Amrani')
      .closest('tr');

    fireEvent.click(
      within(row).getByRole('button', {
        name: /accepter/i
      })
    );

    const demande = store.getState().formation.demandes
      .find(d => d.id === 1);

    expect(demande.statut).toBe('Acceptée');

  });

  it('should refuse a demande', () => {

    const store = renderListe();

    const row = screen.getByText('Fatima Zahra')
      .closest('tr');

    fireEvent.click(
      within(row).getByRole('button', {
        name: /refuser/i
      })
    );

    const demande = store.getState().formation.demandes
      .find(d => d.id === 2);

    expect(demande.statut).toBe('Refusée');

  });

  it('should display delete button only for pending demandes', () => {

    renderListe();

    const rowAttente = screen.getByText('Mohamed El Amrani')
      .closest('tr');

    const rowAcceptee = screen.getByText('Fatima Zahra')
      .closest('tr');

    const rowRefusee = screen.getByText('Youssef Ali')
      .closest('tr');

    expect(
      within(rowAttente).getByRole('button', {
        name: /supprimer/i
      })
    ).toBeInTheDocument();

    expect(
      within(rowAcceptee).queryByRole('button', {
        name: /supprimer/i
      })
    ).not.toBeInTheDocument();

    expect(
      within(rowRefusee).queryByRole('button', {
        name: /supprimer/i
      })
    ).not.toBeInTheDocument();

  });

  it('should delete a pending demande', () => {

    const store = renderListe();

    const row = screen.getByText('Mohamed El Amrani')
      .closest('tr');

    fireEvent.click(
      within(row).getByRole('button', {
        name: /supprimer/i
      })
    );

    expect(
      store.getState().formation.demandes
    ).toHaveLength(2);

    expect(
      screen.queryByText('Mohamed El Amrani')
    ).not.toBeInTheDocument();

  });

  it('should keep other demandes after deleting one', () => {

    const store = renderListe();

    const row = screen.getByText('Mohamed El Amrani')
      .closest('tr');

    fireEvent.click(
      within(row).getByRole('button', {
        name: /supprimer/i
      })
    );

    const demandes = store.getState().formation.demandes;

    expect(demandes.some(d => d.id === 2)).toBe(true);

    expect(demandes.some(d => d.id === 3)).toBe(true);

  });

  it('should display empty table when there are no demandes', () => {

    renderListe([]);

    expect(
      screen.queryByText('Mohamed El Amrani')
    ).not.toBeInTheDocument();

  });

});
