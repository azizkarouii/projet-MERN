import React from 'react';
import { Link } from 'react-router-dom';
import { classeMatiere } from '../matieres';
import Avatar from './Avatar';
import Places from './Places';

export default function GroupeCard({ groupe }) {
  return (
    <article className="card card-groupe">
      <span className={classeMatiere(groupe.matiere)}>{groupe.matiere}</span>
      <h2><Link to={`/groupes/${groupe._id}`}>{groupe.nom}</Link></h2>
      <p>{groupe.description}</p>
      <div className="card-bas">
        <div className="personne">
          <Avatar nom={groupe.createur?.name} />
          <span className="discret">Créé par {groupe.createur?.name}</span>
        </div>
        <Places nombre={groupe.membres.length} total={groupe.places} />
      </div>
    </article>
  );
}
