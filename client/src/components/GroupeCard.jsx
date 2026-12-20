import React from 'react';
import { Link } from 'react-router-dom';

export default function GroupeCard({ groupe }) {
  const placesLibres = groupe.places - groupe.membres.length;

  return (
    <div className="card">
      <span className="badge">{groupe.matiere}</span>
      <h3>{groupe.nom}</h3>
      <p>{groupe.description}</p>
      <p className="discret">Créé par {groupe.createur?.name}</p>
      <div className="card-bas">
        <span className={placesLibres > 0 ? 'places' : 'places complet'}>
          {placesLibres > 0 ? `${groupe.membres.length}/${groupe.places} membres` : 'Complet'}
        </span>
        <Link to={`/groupes/${groupe._id}`}>Voir le groupe</Link>
      </div>
    </div>
  );
}
