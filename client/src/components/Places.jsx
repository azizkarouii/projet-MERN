import React from 'react';

// Barre de remplissage d'un groupe
export default function Places({ nombre, total }) {
  const libres = total - nombre;
  const complet = libres <= 0;

  return (
    <div className={complet ? 'places complet' : 'places'}>
      <div className="places-texte">
        <span>{nombre}/{total} membres</span>
        <strong>{complet ? 'Complet' : `${libres} place${libres > 1 ? 's' : ''} libre${libres > 1 ? 's' : ''}`}</strong>
      </div>
      <div className="barre" aria-hidden="true">
        <div style={{ width: `${(nombre / total) * 100}%` }}></div>
      </div>
    </div>
  );
}
