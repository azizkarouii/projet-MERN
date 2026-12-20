import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import GroupeForm from '../components/GroupeForm';
import Message from '../components/Message';

export default function GroupeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [groupe, setGroupe] = useState(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function fetchGroupe() {
      try {
        const res = await api.get(`/groupes/${id}`);
        setGroupe(res.data);
      } catch (err) {
        setErreur(lireErreur(err));
      }
    }
    fetchGroupe();
  }, [id]);

  const handleModifier = async (donnees) => {
    try {
      setErreur('');
      await api.put(`/groupes/${id}`, donnees);
      navigate(`/groupes/${id}`);
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  return (
    <div className="boite">
      <h2>Modifier le groupe</h2>
      <Message type="erreur" texte={erreur} />
      {/* Le formulaire attend les données, car il les lit à son premier affichage */}
      {groupe && <GroupeForm valeurs={groupe} onEnvoyer={handleModifier} texteBouton="Enregistrer" />}
    </div>
  );
}
