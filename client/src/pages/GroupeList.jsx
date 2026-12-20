import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import { MATIERES } from '../matieres';
import GroupeCard from '../components/GroupeCard';
import Message from '../components/Message';

export default function GroupeList() {
  const [groupes, setGroupes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [matiereActive, setMatiereActive] = useState('Toutes');

  // Tableau de dépendances vide : exécuté une fois, au premier affichage
  useEffect(() => {
    async function fetchGroupes() {
      try {
        const res = await api.get('/groupes');
        setGroupes(res.data);
      } catch (err) {
        setErreur(lireErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchGroupes();
  }, []);

  if (loading) return <p>Chargement des groupes...</p>;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  const groupesFiltres = matiereActive === 'Toutes'
    ? groupes
    : groupes.filter((g) => g.matiere === matiereActive);

  return (
    <>
      <div className="entete">
        <h2>Groupes de révision</h2>
        <Link to="/groupes/nouveau" className="btn-primary">Créer un groupe</Link>
      </div>

      <div className="filtres">
        {['Toutes', ...MATIERES].map((m) => (
          <button
            key={m}
            type="button"
            className={matiereActive === m ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setMatiereActive(m)}
          >
            {m}
          </button>
        ))}
      </div>

      {groupesFiltres.length === 0 && <p>Aucun groupe dans cette matière pour le moment.</p>}

      <div className="card-grid">
        {groupesFiltres.map((groupe) => <GroupeCard key={groupe._id} groupe={groupe} />)}
      </div>
    </>
  );
}
