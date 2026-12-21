import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api, { lireErreur } from '../services/api';
import { MATIERES } from '../matieres';
import Message from '../components/Message';
import Avatar from '../components/Avatar';
import Chargement from '../components/Chargement';
import PasswordForm from '../components/PasswordForm';

export default function MonProfil() {
  const user = useSelector((state) => state.auth.user);
  const [existe, setExiste] = useState(false);
  const [filiere, setFiliere] = useState('');
  const [niveau, setNiveau] = useState(1);
  const [matieresFortes, setMatieresFortes] = useState([]);
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');

  useEffect(() => {
    async function fetchProfil() {
      try {
        const res = await api.get('/profils/moi');
        setFiliere(res.data.filiere);
        setNiveau(res.data.niveau);
        setMatieresFortes(res.data.matieresFortes);
        setBio(res.data.bio || '');
        setExiste(true);
      } catch (err) {
        // 404 = profil pas encore créé : ce n'est pas une erreur à afficher
        if (err.response?.status !== 404) setErreur(lireErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchProfil();
  }, []);

  // Coche ou décoche une matière : on crée toujours un nouveau tableau
  const basculerMatiere = (m) => {
    if (matieresFortes.includes(m)) {
      setMatieresFortes(matieresFortes.filter((x) => x !== m));
    } else {
      setMatieresFortes([...matieresFortes, m]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');
    setSucces('');
    const donnees = { filiere, niveau: Number(niveau), matieresFortes, bio };
    try {
      if (existe) {
        await api.put('/profils/moi', donnees);
      } else {
        await api.post('/profils', donnees);
        setExiste(true);
      }
      setSucces('Profil enregistré.');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  const handleSupprimer = async () => {
    if (!window.confirm('Supprimer votre profil ? Votre compte sera conservé.')) return;
    setErreur('');
    setSucces('');
    try {
      await api.delete('/profils/moi');
      setExiste(false);
      setFiliere('');
      setNiveau(1);
      setMatieresFortes([]);
      setBio('');
      setSucces('Profil supprimé.');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  if (loading) return <Chargement />;

  return (
    <div className="boite">
      <h1>Mon profil</h1>
      <div className="profil-tete">
        <Avatar nom={user.name} />
        <div>
          <strong>{user.name}</strong>
          <p className="discret">{user.email}</p>
        </div>
      </div>
      <Message type="erreur" texte={erreur} />
      <Message type="succes" texte={succes} />

      <form onSubmit={handleSubmit} className="formulaire">
        <label>
          Filière
          <input type="text" required placeholder="Ex. Génie logiciel" value={filiere} onChange={(e) => setFiliere(e.target.value)} />
        </label>
        <label>
          Année d'étude
          <select value={niveau} onChange={(e) => setNiveau(e.target.value)}>
            {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>Année {n}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Matières dans lesquelles je peux aider</legend>
          <p className="aide">Les autres étudiants vous trouveront dans la page Étudiants.</p>
          {MATIERES.map((m) => (
            <label key={m} className="case">
              <input type="checkbox" checked={matieresFortes.includes(m)} onChange={() => basculerMatiere(m)} />
              {m}
            </label>
          ))}
        </fieldset>
        <label>
          Bio
          <textarea
            rows="3"
            maxLength="200"
            placeholder="Vos disponibilités, ce que vous pouvez expliquer..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
          <span className="aide compteur">{bio.length}/200</span>
        </label>
        <div className="actions">
          <button type="submit" className="btn-primary">{existe ? 'Enregistrer' : 'Créer mon profil'}</button>
          {existe && <button type="button" className="btn-danger" onClick={handleSupprimer}>Supprimer mon profil</button>}
        </div>
      </form>

      <PasswordForm />
    </div>
  );
}
