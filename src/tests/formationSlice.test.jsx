
import { describe, it, expect } from 'vitest';

import formationReducer, {
  ajouterDemande,
  accepterDemande,
  refuserDemande,
  supprimerDemande
} from '../features/formationSlice';

const demandeTest = {
  id: 1,
  nomCandidat: 'Ahmed',
  formation: 'Developpement Web',
  secteur: 'Digital',
  duree: 12,
  statut: 'En attente'
};

describe('formationSlice', () => {

  it('should have initial state with at least one demande', () => {

    const state = formationReducer(undefined, {
      type: 'unknown'
    });

    expect(state.demandes.length).toBeGreaterThan(0);

  });

  it('should add a new demande', () => {

    const state = formationReducer(
      { demandes: [] },
      ajouterDemande(demandeTest)
    );

    expect(state.demandes).toHaveLength(1);

    expect(state.demandes[0]).toEqual(demandeTest);

  });

  it('should accept a demande', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      accepterDemande(1)
    );

    expect(state.demandes[0].statut).toBe('Acceptée');

  });

  it('should refuse a demande', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      refuserDemande(1)
    );

    expect(state.demandes[0].statut).toBe('Refusée');

  });

  it('should delete a demande', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      supprimerDemande(1)
    );

    expect(state.demandes).toHaveLength(0);

  });

  it('should not modify other demandes when accepting one', () => {

    const autreDemande = {
      ...demandeTest,
      id: 2,
      nomCandidat: 'Fatima'
    };

    const state = formationReducer(
      { demandes: [demandeTest, autreDemande] },
      accepterDemande(1)
    );

    expect(state.demandes[0].statut).toBe('Acceptée');

    expect(state.demandes[1].statut).toBe('En attente');

  });

  it('should not delete a demande with unknown id', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      supprimerDemande(99)
    );

    expect(state.demandes).toHaveLength(1);

  });

  it('should keep state unchanged when accepting unknown id', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      accepterDemande(99)
    );

    expect(state.demandes[0].statut).toBe('En attente');

  });

  it('should keep state unchanged when refusing unknown id', () => {

    const state = formationReducer(
      { demandes: [demandeTest] },
      refuserDemande(99)
    );

    expect(state.demandes[0].statut).toBe('En attente');

  });

});
