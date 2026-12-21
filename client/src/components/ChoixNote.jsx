import React from 'react';

// Choix d'une note de 1 à 5 avec des étoiles (boutons radio)
export default function ChoixNote({ note, setNote }) {
  return (
    <fieldset className="choix-note">
      <legend>Note</legend>
      <div className="etoiles-choix">
        {[1, 2, 3, 4, 5].map((n) => (
          <label key={n} className={n <= note ? 'pleine' : ''}>
            <input type="radio" name="note" value={n} checked={note === n} onChange={() => setNote(n)} />
            <span aria-hidden="true">★</span>
            <span className="sr">{n} sur 5</span>
          </label>
        ))}
        <span className="aide">{note}/5</span>
      </div>
    </fieldset>
  );
}
