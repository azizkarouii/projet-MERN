import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api, { lireErreur } from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';
import CadreAuth from '../components/CadreAuth';
import ChampMotDePasse from '../components/ChampMotDePasse';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false); // désactive le bouton pendant la requête
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEnvoi(true);
    try {
      setErreur('');
      const res = await api.post('/users/login', { email, password });
      // On sépare le token du reste : { _id, name, email, role }
      const { token, ...user } = res.data;
      dispatch(loginSuccess({ token, user }));
      navigate('/groupes');
    } catch (err) {
      setErreur(lireErreur(err));
      setEnvoi(false);
    }
  };

  return (
    <CadreAuth titre="Connexion" accroche="Retrouvez vos groupes et vos prochaines séances.">
      <Message type="erreur" texte={erreur} />
      <form onSubmit={handleSubmit} className="formulaire">
        <label>
          Email
          <input type="email" required autoComplete="email" placeholder="prenom.nom@exemple.tn" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <ChampMotDePasse label="Mot de passe" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="btn-primary" disabled={envoi}>
          {envoi ? 'Connexion en cours...' : 'Se connecter'}
        </button>
      </form>
      <p>Pas de compte ? <Link to="/register">Créer un compte</Link></p>
    </CadreAuth>
  );
}
