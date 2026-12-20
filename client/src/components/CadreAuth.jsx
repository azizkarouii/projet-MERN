import React from 'react';

// Mise en page commune à la connexion et à l'inscription : image à gauche, formulaire à droite
export default function CadreAuth({ titre, accroche, children }) {
  return (
    <div className="auth">
      <div className="auth-visuel">
        <p>{accroche}</p>
      </div>
      <div className="auth-contenu">
        <h1>{titre}</h1>
        {children}
      </div>
    </div>
  );
}
