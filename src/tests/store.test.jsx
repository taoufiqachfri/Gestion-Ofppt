
import { describe, it, expect } from 'vitest';

import { configureStore } from '@reduxjs/toolkit';

import formationReducer, {
  accepterDemande,
  ajouterDemande,
  refuserDemande,
  supprimerDemande
} from '../features/formationSlice';

describe('Redux Store', () => {

  const createTestStore = () => {

    return configureStore({
      reducer: {
        formation: formationReducer
      }
    });

  };

  it('should initialize the store correctly', () => {

    const store = createTestStore();

    const state = store.getState();

    expect(state.formation).toBeDefined();

    expect(state.formation.demandes.length).toBeGreaterThan(0);

  });

  it('should add a demande using dispatch', () => {

    const store = createTestStore();

    store.dispatch(ajouterDemande({
      id: 4,
      nomCandidat: 'Test User',
      formation: 'React',
      secteur: 'Digital',
      duree: 12,
      statut: 'En attente'
    }));

    expect(
      store.getState().formation.demandes
    ).toHaveLength(4);

  });

  it('should accept a demande using dispatch', () => {

    const store = createTestStore();

    store.dispatch(accepterDemande(1));

    const demande = store.getState().formation.demandes
      .find(d => d.id === 1);

    expect(demande.statut).toBe('Acceptée');

  });

  it('should refuse a demande using dispatch', () => {

    const store = createTestStore();

    store.dispatch(refuserDemande(1));

    const demande = store.getState().formation.demandes
      .find(d => d.id === 1);

    expect(demande.statut).toBe('Refusée');

  });

  it('should remove a demande using dispatch', () => {

    const store = createTestStore();

    store.dispatch(supprimerDemande(1));

    const demandes = store.getState().formation.demandes;

    expect(demandes).toHaveLength(2);

    expect(demandes.some(d => d.id === 1)).toBe(false);

  });

});
