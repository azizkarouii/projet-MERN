import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Accueil() {
  const user = useSelector((state) => state.auth.user);

  return (
    <>
      <section className="hero">
        <h1>Révisez à plusieurs, pas chacun dans son coin.</h1>
        <p>
          Trouvez un groupe dans la matière qui vous bloque, ou créez le vôtre
          pour aider les autres étudiants.
        </p>
        <div className="actions">
          <Link to="/groupes" className="btn-accent">Voir les groupes</Link>
          {user ? (
            <Link to="/groupes/nouveau" className="btn-clair">Créer un groupe</Link>
          ) : (
            <Link to="/register" className="btn-clair">Créer un compte</Link>
          )}
        </div>
      </section>

      <section className="card-grid">
        <div className="card">
          <h3>Rejoindre un groupe</h3>
          <p>Filtrez par matière et prenez une place tant qu'il en reste.</p>
        </div>
        <div className="card">
          <h3>Planifier des séances</h3>
          <p>Le créateur du groupe fixe le chapitre, la date et la salle.</p>
        </div>
        <div className="card">
          <h3>Donner son avis</h3>
          <p>Les membres notent le groupe pour guider les prochains.</p>
        </div>
      </section>
    </>
  );
}
