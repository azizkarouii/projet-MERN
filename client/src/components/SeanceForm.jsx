import React, { useState } from 'react';

export default function SeanceForm({ onEnvoyer }) {
  const [chapitre, setChapitre] = useState('');
  const [date, setDate] = useState('');
  const [salle, setSalle] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    // toISOString convertit l'heure locale en UTC, quel que soit le fuseau du serveur
    const reussi = await onEnvoyer({ chapitre, date: new Date(date).toISOString(), salle });
    if (reussi) {
      setChapitre('');
      setDate('');
      setSalle('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire encadre">
      <h3>Planifier une séance</h3>
      <label>
        Chapitre
        <input type="text" required placeholder="Ex. Les jointures" value={chapitre} onChange={(e) => setChapitre(e.target.value)} />
      </label>
      <label>
        Date et heure
        <input type="datetime-local" required value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <label>
        Salle
        <input type="text" required placeholder="Ex. B12" value={salle} onChange={(e) => setSalle(e.target.value)} />
      </label>
      <button type="submit" className="btn-primary">Ajouter la séance</button>
    </form>
  );
}
