import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import GroupeCard from '../components/GroupeCard';
import Message from '../components/Message';
import Chargement from '../components/Chargement';
import Vide from '../components/Vide';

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

  if (loading) return <Chargement />;
  if (erreur) return <Message type="erreur" texte={erreur} />;

  return (
    <>
      <div className="entete">
        <div>
          <h1>Mes groupes</h1>
          <p>Les groupes que vous avez créés ou rejoints.</p>
        </div>
        <Link to="/groupes/nouveau" className="btn-primary">Créer un groupe</Link>
      </div>
      {groupes.length === 0 ? (
        <Vide texte="Vous n'êtes dans aucun groupe.">
          <Link to="/groupes" className="btn-secondaire">Parcourir les groupes</Link>
        </Vide>
      ) : (
        <div className="card-grid">
          {groupes.map((groupe) => <GroupeCard key={groupe._id} groupe={groupe} />)}
        </div>
      )}
    </>
  );
}
