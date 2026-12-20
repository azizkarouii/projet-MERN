import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api, { lireErreur } from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';
import CadreAuth from '../components/CadreAuth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/users/login', { email, password });
      // On sépare le token du reste : { _id, name, email, role }
      const { token, ...user } = res.data;
      dispatch(loginSuccess({ token, user }));
      navigate('/groupes');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  return (
    <CadreAuth titre="Connexion" accroche="Retrouvez vos groupes et vos prochaines séances.">
      <Message type="erreur" texte={erreur} />
      <form onSubmit={handleSubmit} className="formulaire">
        <label>
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn-primary">Se connecter</button>
      </form>
      <p>Pas de compte ? <Link to="/register">Créer un compte</Link></p>
    </CadreAuth>
  );
}
