
import { useSelector, useDispatch } from "react-redux";

import {
  accepterDemande,
  refuserDemande,
  supprimerDemande
} from "../features/formationSlice";

const ListeDemandes=()=> {

  const demandes = useSelector(
    state => state.formation.demandes);

  const dispatch = useDispatch();

  return (

    <div className="container mt-4">
      <h2>Liste des demandes</h2>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>Candidat</th>
            <th>Formation</th>
            <th>Secteur</th>
            <th>Durée</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>

          {demandes.map(demande => (

            <tr key={demande.id}>

              <td>{demande.nomCandidat}</td>
              <td>{demande.formation}</td>
              <td>{demande.secteur}</td>
              <td>{demande.duree}</td>
              <td>{demande.statut}</td>

              <td>

                <button
                  className="btn btn-success btn-sm me-1"
                  onClick={() =>
                    dispatch(accepterDemande(demande.id))}>
                  Accepter</button>

                <button
                  className="btn btn-danger btn-sm me-1"
                  onClick={() =>
                    dispatch(refuserDemande(demande.id))}>
                  Refuser</button>

                {demande.statut === "En attente" && (
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() =>
                      dispatch(supprimerDemande(demande.id))}>
                    Supprimer</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>);
}

export default ListeDemandes;
