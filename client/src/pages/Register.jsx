import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api, { lireErreur } from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';
import CadreAuth from '../components/CadreAuth';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.post('/users/register', { name, email, password });
      // L'API renvoie déjà un token : on connecte directement le nouvel inscrit
      const { token, ...user } = res.data;
      dispatch(loginSuccess({ token, user }));
      navigate('/profil');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  return (
    <CadreAuth titre="Créer un compte" accroche="Rejoignez les étudiants qui révisent ensemble.">
      <Message type="erreur" texte={erreur} />
      <form onSubmit={handleSubmit} className="formulaire">
        <label>
          Nom complet
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label>
          Mot de passe (6 caractères minimum)
          <input type="password" required minLength="6" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="btn-primary">S'inscrire</button>
      </form>
      <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </CadreAuth>
  );
}
