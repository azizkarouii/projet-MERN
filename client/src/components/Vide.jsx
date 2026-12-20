import React from 'react';

// Affiché quand une liste est vide ; children contient l'action proposée
export default function Vide({ texte, children }) {
  return (
    <div className="vide">
      <p>{texte}</p>
      {children}
    </div>
  );
}
