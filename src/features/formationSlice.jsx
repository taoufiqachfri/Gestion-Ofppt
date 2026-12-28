
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  demandes: [
    {
      id: 1,
      nomCandidat: "Mohamed El Amrani",
      formation: "Developpement Web",
      secteur: "Digital & Intelligence Artificielle",
      duree: 12,
      statut: "En attente"
    },
    {
      id: 2,
      nomCandidat: "Fatima Zahra",
      formation: "Gestion des entreprises",
      secteur: "Gestion et commerce",
      duree: 10,
      statut: "Acceptée"
    },
    {
      id: 3,
      nomCandidat: "Youssef Ait Ali",
      formation: "Electricite batiment",
      secteur: "BTP",
      duree: 8,
      statut: "Refusée"
    }
]};

const formationSlice = createSlice({
  name: "formation", initialState, reducers: {
    ajouterDemande: (state, action) => {
      state.demandes.push(action.payload);},

    accepterDemande: (state, action) => {
      const demande = state.demandes.find(
        d => d.id === action.payload);
      if (demande) {demande.statut = "Acceptée";}},

    refuserDemande: (state, action) => {
      const demande = state.demandes.find(
        d => d.id === action.payload);

      if (demande) {demande.statut = "Refusée";}},

    supprimerDemande: (state, action) => {
      state.demandes = state.demandes.filter(
        d => d.id !== action.payload ||
             d.statut !== "En attente");
    }}
});

export const {
  ajouterDemande,
  accepterDemande,
  refuserDemande,
  supprimerDemande} = formationSlice.actions;

export default formationSlice.reducer;
