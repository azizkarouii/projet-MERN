import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="boite etroite">
      <h2>Page introuvable</h2>
      <p>Cette adresse n'existe pas ou a été déplacée.</p>
      <div className="actions">
        <button type="button" className="btn-secondaire" onClick={() => navigate(-1)}>Page précédente</button>
        <Link to="/" className="btn-primary">Accueil</Link>
      </div>
    </div>
  );
}
