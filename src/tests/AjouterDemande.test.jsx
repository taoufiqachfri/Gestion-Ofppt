
import {
  describe,
  it,
  expect,
  vi,
  afterEach
} from 'vitest';

import {
  render,
  screen,
  fireEvent,
  cleanup
} from '@testing-library/react';

import { Provider } from 'react-redux';

import { configureStore } from '@reduxjs/toolkit';

import formationReducer from '../features/formationSlice';

import AjouterDemande from '../components/AjouterDemande';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const renderForm = () => {

  const testStore = configureStore({
    reducer: {
      formation: formationReducer
    },

    preloadedState: {
      formation: {
        demandes: []
      }
    }
  });

  render(
    <Provider store={testStore}>
      <AjouterDemande />
    </Provider>
  );

  return testStore;

};

const remplirFormulaire = () => {

  fireEvent.change(
    screen.getByLabelText(/nom du candidat/i),
    { target: { value: 'Ahmed' } }
  );

  fireEvent.change(
    screen.getByLabelText(/formation/i),
    { target: { value: 'Developpement Web' } }
  );

  fireEvent.change(
    screen.getByLabelText(/secteur/i),
    { target: { value: 'Digital' } }
  );

  fireEvent.change(
    screen.getByLabelText(/durée/i),
    { target: { value: '12' } }
  );

};

describe('AjouterDemande Component', () => {

  it('should display all form fields', () => {

    renderForm();

    expect(
      screen.getByLabelText(/nom du candidat/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/formation/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/secteur/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/durée/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /ajouter/i })
    ).toBeInTheDocument();

  });

  it('should add a demande with correct data', () => {

    const store = renderForm();

    remplirFormulaire();

    fireEvent.click(
      screen.getByRole('button', { name: /ajouter/i })
    );

    const demandes = store.getState().formation.demandes;

    expect(demandes).toHaveLength(1);

    expect(demandes[0].nomCandidat).toBe('Ahmed');

    expect(demandes[0].formation).toBe('Developpement Web');

    expect(demandes[0].secteur).toBe('Digital');

    expect(demandes[0].duree).toBe(12);

    expect(demandes[0].statut).toBe('En attente');

  });

  it('should generate an id for new demande', () => {

    vi.spyOn(Date, 'now').mockReturnValue(12345);

    const store = renderForm();

    remplirFormulaire();

    fireEvent.click(
      screen.getByRole('button', { name: /ajouter/i })
    );

    expect(
      store.getState().formation.demandes[0].id
    ).toBe(12345);

  });

  it('should reset the form after adding a demande', () => {

    renderForm();

    remplirFormulaire();

    fireEvent.click(
      screen.getByRole('button', { name: /ajouter/i })
    );

    expect(
      screen.getByLabelText(/nom du candidat/i)
    ).toHaveValue('');

    expect(
      screen.getByLabelText(/formation/i)
    ).toHaveValue('');

    expect(
      screen.getByLabelText(/secteur/i)
    ).toHaveValue('');

    expect(
  screen.getByLabelText(/durée/i)
).toHaveValue(null);

  });

  it('should not add a demande when required fields are empty', () => {

    const store = renderForm();

    fireEvent.click(
      screen.getByRole('button', { name: /ajouter/i })
    );

    expect(
      store.getState().formation.demandes
    ).toHaveLength(0);

  });

});
