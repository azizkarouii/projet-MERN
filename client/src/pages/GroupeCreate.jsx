import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { lireErreur } from '../services/api';
import { MATIERES } from '../matieres';
import GroupeForm from '../components/GroupeForm';
import Message from '../components/Message';

export default function GroupeCreate() {
  const [erreur, setErreur] = useState('');
  const navigate = useNavigate();

  const handleCreer = async (donnees) => {
    try {
      setErreur('');
      const res = await api.post('/groupes', donnees);
      navigate(`/groupes/${res.data._id}`);
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  return (
    <div className="boite">
      <h2>Créer un groupe</h2>
      <Message type="erreur" texte={erreur} />
      <GroupeForm
        valeurs={{ nom: '', matiere: MATIERES[0], description: '', places: 5 }}
        onEnvoyer={handleCreer}
        texteBouton="Créer le groupe"
      />
    </div>
  );
}
