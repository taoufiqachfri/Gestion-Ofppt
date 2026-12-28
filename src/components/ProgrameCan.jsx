
import { useEffect, useState } from 'react';

const ProgrammeCan=()=> {

  const [matches, setMatches] = useState([]);
  const [recherche, setRecherche] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {

    fetch('http://localhost:3001/programme')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erreur lors du chargement');
        }

        return response.json();
      })
      .then(data => {
        setMatches(data);
      })
      .catch(() => {
        setError('Erreur de chargement des matchs');
      })
      .finally(() => {
        setLoading(false);
      });

  }, []);

  const matchesFiltres = matches.filter(match =>
    match.equipe1.toLowerCase().includes(recherche.toLowerCase()) ||
    match.equipe2.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="container mt-4">

      <h2>Programme des matchs - CAN Maroc 2025</h2>

      <label className='form-label' htmlFor='match'>
        Rechercher le programme d'une équipe
      </label>

      <input
        type="text"
        id='match'
        className="form-control mb-3"
        placeholder="Ex: Maroc"
        value={recherche}
        onChange={e => setRecherche(e.target.value)}
      />

      {loading && <p>Chargement...</p>}

      {error && <p className="text-danger">{error}</p>}

      {!loading && !error && matchesFiltres.map(match => (

        <div
          key={match.id}
          className="border p-3 mb-3 rounded"
        >

          <h5>
            {match.equipe1} vs {match.equipe2}
          </h5>

          <p>
            {match.date} à {match.heure}
          </p>

          <p>
            {match.stade} - {match.ville}
          </p>

        </div>

      ))}

      {!loading && !error && matchesFiltres.length === 0 && (
        <p>Aucun match trouvé</p>
      )}

    </div>
  );
}

export default ProgrammeCan;
