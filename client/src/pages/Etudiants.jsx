import React, { useState, useEffect } from 'react';
import api, { lireErreur } from '../services/api';
import { MATIERES } from '../matieres';
import Message from '../components/Message';

// Permet de trouver un étudiant fort dans une matière
export default function Etudiants() {
  const [profils, setProfils] = useState([]);
  const [matiere, setMatiere] = useState('');
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function fetchProfils() {
      try {
        const res = await api.get('/profils');
        setProfils(res.data);
      } catch (err) {
        setErreur(lireErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchProfils();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  const profilsFiltres = matiere === ''
    ? profils
    : profils.filter((p) => p.matieresFortes.includes(matiere));

  return (
    <>
      <h2>Qui peut m'aider ?</h2>
      <label className="champ-filtre">
        Matière
        <select value={matiere} onChange={(e) => setMatiere(e.target.value)}>
          <option value="">Toutes les matières</option>
          {MATIERES.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>

      {profilsFiltres.length === 0 && <p>Aucun étudiant trouvé pour cette matière.</p>}

      <div className="card-grid">
        {profilsFiltres.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.user?.name}</h3>
            <p className="discret">{p.filiere}, année {p.niveau}</p>
            <p>{p.bio}</p>
            <ul className="etiquettes">
              {p.matieresFortes.map((m) => <li key={m}>{m}</li>)}
            </ul>
            <a href={`mailto:${p.user?.email}`}>{p.user?.email}</a>
          </div>
        ))}
      </div>
    </>
  );
}
