import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const classe = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="container navbar-contenu">
        <Link to="/" className="logo">PolyEntraide</Link>
        <nav>
          <NavLink to="/groupes" className={classe}>Groupes</NavLink>
          {user ? (
            <>
              <NavLink to="/mes-groupes" className={classe}>Mes groupes</NavLink>
              <NavLink to="/etudiants" className={classe}>Étudiants</NavLink>
              <NavLink to="/profil" className={classe}>Profil</NavLink>
              {user.role === 'admin' && <NavLink to="/admin" className={classe}>Admin</NavLink>}
              <button type="button" className="nav-link" onClick={handleLogout}>
                Déconnexion ({user.name})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={classe}>Connexion</NavLink>
              <NavLink to="/register" className={classe}>Inscription</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
