import React, { useState } from 'react';

export default function AvisForm({ onEnvoyer }) {
  const [note, setNote] = useState('5');
  const [commentaire, setCommentaire] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onEnvoyer({ note: Number(note), commentaire });
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire encadre">
      <h3>Donner mon avis</h3>
      <label>
        Note
        <select value={note} onChange={(e) => setNote(e.target.value)}>
          {['5', '4', '3', '2', '1'].map((n) => <option key={n} value={n}>{n}/5</option>)}
        </select>
      </label>
      <label>
        Commentaire
        <textarea rows="3" maxLength="300" required value={commentaire} onChange={(e) => setCommentaire(e.target.value)} />
      </label>
      <button type="submit" className="btn-primary">Publier mon avis</button>
    </form>
  );
}
