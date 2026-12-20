import React from 'react';

// Affiche une note sur 5 : les étoiles obtenues sont en couleur
export default function Etoiles({ note }) {
  return (
    <span className="etoiles" role="img" aria-label={`${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= note ? 'pleine' : ''}>★</span>
      ))}
    </span>
  );
}
