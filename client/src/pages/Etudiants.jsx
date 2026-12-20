import React, { useState, useEffect } from 'react';
import api, { lireErreur } from '../services/api';
import { MATIERES, classeMatiere } from '../matieres';
import Message from '../components/Message';
import Avatar from '../components/Avatar';
import Chargement from '../components/Chargement';
import Vide from '../components/Vide';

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

  if (loading) return <Chargement />;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  const profilsFiltres = matiere === ''
    ? profils
    : profils.filter((p) => p.matieresFortes.includes(matiere));

  return (
    <>
      <div className="entete">
        <div>
          <h1>Qui peut m'aider ?</h1>
          <p>Trouvez un étudiant à l'aise dans la matière qui vous bloque.</p>
        </div>
      </div>
      <label className="champ-filtre">
        Matière
        <select value={matiere} onChange={(e) => setMatiere(e.target.value)}>
          <option value="">Toutes les matières</option>
          {MATIERES.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>

      {profilsFiltres.length === 0 && <Vide texte="Aucun étudiant trouvé pour cette matière." />}

      <div className="card-grid">
        {profilsFiltres.map((p) => (
          <div key={p._id} className="card">
            <div className="profil-tete">
              <Avatar nom={p.user?.name} />
              <div>
                <h2>{p.user?.name}</h2>
                <p className="discret">{p.filiere}, année {p.niveau}</p>
              </div>
            </div>
            <p>{p.bio}</p>
            <ul className="etiquettes">
              {p.matieresFortes.map((m) => <li key={m} className={classeMatiere(m)}>{m}</li>)}
            </ul>
            <a href={`mailto:${p.user?.email}`}>{p.user?.email}</a>
          </div>
        ))}
      </div>
    </>
  );
}
