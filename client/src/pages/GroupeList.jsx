import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import { MATIERES } from '../matieres';
import GroupeCard from '../components/GroupeCard';
import Message from '../components/Message';
import Chargement from '../components/Chargement';
import Vide from '../components/Vide';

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

  if (loading) return <Chargement />;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  const groupesFiltres = matiereActive === 'Toutes'
    ? groupes
    : groupes.filter((g) => g.matiere === matiereActive);

  return (
    <>
      <div className="entete">
        <div>
          <h1>Groupes de révision</h1>
          <p>Choisissez une matière et prenez une place.</p>
        </div>
        <Link to="/groupes/nouveau" className="btn-primary">Créer un groupe</Link>
      </div>

      <div className="filtres">
        {['Toutes', ...MATIERES].map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={matiereActive === m}
            className={matiereActive === m ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setMatiereActive(m)}
          >
            {m}
          </button>
        ))}
      </div>

      {groupesFiltres.length === 0 && (
        <Vide texte="Aucun groupe dans cette matière pour le moment.">
          <Link to="/groupes/nouveau" className="btn-secondaire">Créer le premier</Link>
        </Vide>
      )}

      <div className="card-grid">
        {groupesFiltres.map((groupe) => <GroupeCard key={groupe._id} groupe={groupe} />)}
      </div>
    </>
  );
}
