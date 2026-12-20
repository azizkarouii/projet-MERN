import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import GroupeCard from '../components/GroupeCard';
import Message from '../components/Message';

export default function MesGroupes() {
  const [groupes, setGroupes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function fetchMesGroupes() {
      try {
        const res = await api.get('/groupes/mes-groupes');
        setGroupes(res.data);
      } catch (err) {
        setErreur(lireErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchMesGroupes();
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  return (
    <>
      <div className="entete">
        <h2>Mes groupes</h2>
        <Link to="/groupes/nouveau" className="btn-primary">Créer un groupe</Link>
      </div>
      {groupes.length === 0 ? (
        <p>Vous n'êtes dans aucun groupe. <Link to="/groupes">Parcourir les groupes</Link></p>
      ) : (
        <div className="card-grid">
          {groupes.map((groupe) => <GroupeCard key={groupe._id} groupe={groupe} />)}
        </div>
      )}
    </>
  );
}
