import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-contenu">
        <div className="footer-marque">
          <Link to="/" className="logo">
            <span className="logo-signe" aria-hidden="true"></span>
            PolyEntraide
          </Link>
          <p>Des groupes de révision entre étudiants, pour ne plus réviser seul avant les examens.</p>
        </div>

        <nav aria-label="Liens du pied de page">
          <h2>Explorer</h2>
          <ul>
            <li><Link to="/groupes">Groupes de révision</Link></li>
            <li><Link to="/etudiants">Qui peut m'aider ?</Link></li>
            <li><Link to="/groupes/nouveau">Créer un groupe</Link></li>
          </ul>
        </nav>

        <div>
          <h2>Le projet</h2>
          <ul>
            <li>École Polytechnique de Sousse</li>
            <li>Projet MERN Stack, 2025-2026</li>
            <li><a href="https://github.com/azizkarouii/projet-MERN">Code source sur GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bas">© 2026 PolyEntraide · Réalisé par Mohamed Aziz Karoui</div>
    </footer>
  );
}
