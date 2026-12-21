import React, { useState } from 'react';
import ChoixNote from './ChoixNote';

export default function AvisForm({ onEnvoyer }) {
  const [note, setNote] = useState(5);
  const [commentaire, setCommentaire] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onEnvoyer({ note, commentaire });
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire encadre">
      <h3>Donner mon avis</h3>
      <ChoixNote note={note} setNote={setNote} />
      <label>
        Commentaire
        <textarea
          rows="3"
          maxLength="300"
          required
          placeholder="Qu'avez-vous pensé du groupe et des séances ?"
          value={commentaire}
          onChange={(e) => setCommentaire(e.target.value)}
        />
        <span className="aide compteur">{commentaire.length}/300</span>
      </label>
      <button type="submit" className="btn-primary">Publier mon avis</button>
    </form>
  );
}
