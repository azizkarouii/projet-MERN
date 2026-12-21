import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import Avatar from './Avatar';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [ouvert, setOuvert] = useState(false); // menu sur petit écran

  const classe = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-contenu">
        <Link to="/" className="logo" onClick={() => setOuvert(false)}>
          <span className="logo-signe" aria-hidden="true"></span>
          PolyEntraide
        </Link>

        <button
          type="button"
          className="nav-menu"
          aria-expanded={ouvert}
          aria-controls="menu"
          onClick={() => setOuvert(!ouvert)}
        >
          <span className={ouvert ? 'burger croix' : 'burger'} aria-hidden="true"></span>
          {ouvert ? 'Fermer' : 'Menu'}
        </button>

        {/* Un clic sur un lien referme le menu */}
        <nav id="menu" className={ouvert ? 'ouvert' : ''} onClick={() => setOuvert(false)}>
          <div className="nav-liens">
            <NavLink to="/groupes" className={classe}>Groupes</NavLink>
            {user && (
              <>
                <NavLink to="/mes-groupes" className={classe}>Mes groupes</NavLink>
                <NavLink to="/etudiants" className={classe}>Étudiants</NavLink>
                {user.role === 'admin' && <NavLink to="/admin" className={classe}>Admin</NavLink>}
              </>
            )}
          </div>

          <div className="nav-compte">
            {user ? (
              <>
                <NavLink to="/profil" className={({ isActive }) => (isActive ? 'nav-profil active' : 'nav-profil')}>
                  <Avatar nom={user.name} />
                  {user.name.split(' ')[0]}
                </NavLink>
                <button type="button" className="nav-sortie" onClick={handleLogout}>Déconnexion</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={classe}>Connexion</NavLink>
                <Link to="/register" className="btn-primary nav-cta">S'inscrire</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
