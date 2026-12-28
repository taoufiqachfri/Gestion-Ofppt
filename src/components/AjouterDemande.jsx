
import { useState } from "react";
import { useDispatch } from "react-redux";
import { ajouterDemande } from "../features/formationSlice";

const AjouterDemande=()=> {

  const dispatch = useDispatch();
  const [nomCandidat, setNomCandidat] = useState("");
  const [formation, setFormation] = useState("");
  const [secteur, setSecteur] = useState("");
  const [duree, setDuree] = useState("");
  const handleSubmit = (e) => {
    
    e.preventDefault();

    const nouvelleDemande = {
      id: Date.now(),
      nomCandidat,
      formation,
      secteur,
      duree: Number(duree),
      statut: "En attente"
    };

    dispatch(ajouterDemande(nouvelleDemande));
    setNomCandidat("");
    setFormation("");
    setSecteur("");
    setDuree("");

  };

  return (

    <div className="container mt-4">

      <h2>Ajouter une demande</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">

          <label htmlFor="nomCandidat" className="form-label">
            Nom du candidat
          </label>

          <input
            id="nomCandidat"
            type="text"
            className="form-control"
            value={nomCandidat}
            onChange={e => setNomCandidat(e.target.value)}
            required
          />

        </div>

        <div className="mb-3">

          <label htmlFor="formation" className="form-label">
            Formation
          </label>

          <input
            id="formation"
            type="text"
            className="form-control"
            value={formation}
            onChange={e => setFormation(e.target.value)}
            required
          />

        </div>

        <div className="mb-3">

          <label htmlFor="secteur" className="form-label">
            Secteur
          </label>

          <input
            id="secteur"
            type="text"
            className="form-control"
            value={secteur}
            onChange={e => setSecteur(e.target.value)}
            required
          />

        </div>

        <div className="mb-3">

          <label htmlFor="duree" className="form-label">
            Durée
          </label>

          <input
            id="duree"
            type="number"
            className="form-control"
            value={duree}
            onChange={e => setDuree(e.target.value)}
            required
          />

        </div>

        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>

      </form>

    </div>

  );

}

export default AjouterDemande;
