import React, { useState } from 'react';
import api, { lireErreur } from '../services/api';
import Message from './Message';
import ChampMotDePasse from './ChampMotDePasse';

export default function PasswordForm() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setSucces('');
    try {
      const res = await api.put('/users/update-password', { oldPassword, newPassword });
      setSucces(res.data.message);
      setOldPassword('');
      setNewPassword('');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire encadre">
      <h3>Changer mon mot de passe</h3>
      <Message type="erreur" texte={erreur} />
      <Message type="succes" texte={succes} />
      <ChampMotDePasse
        label="Ancien mot de passe"
        autoComplete="current-password"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
      />
      <ChampMotDePasse
        label="Nouveau mot de passe"
        aide="6 caractères minimum"
        minLength="6"
        autoComplete="new-password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button type="submit" className="btn-secondaire">Mettre à jour</button>
    </form>
  );
}
