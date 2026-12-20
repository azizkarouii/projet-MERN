import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { lireErreur } from '../services/api';
import { classeMatiere } from '../matieres';
import Message from '../components/Message';
import Avatar from '../components/Avatar';
import Chargement from '../components/Chargement';
import Etoiles from '../components/Etoiles';
import Places from '../components/Places';
import Vide from '../components/Vide';
import SeanceForm from '../components/SeanceForm';
import AvisForm from '../components/AvisForm';

export default function GroupeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [groupe, setGroupe] = useState(null);
  const [seances, setSeances] = useState([]);
  const [avis, setAvis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  // Charge le groupe, ses séances et ses avis
  const chargerTout = async () => {
    const resGroupe = await api.get(`/groupes/${id}`);
    const resSeances = await api.get(`/seances/groupe/${id}`);
    const resAvis = await api.get(`/avis/groupe/${id}`);
    setGroupe(resGroupe.data);
    setSeances(resSeances.data);
    setAvis(resAvis.data);
  };

  // Relancé si l'id change dans l'URL
  useEffect(() => {
    async function demarrer() {
      try {
        await chargerTout();
      } catch (err) {
        setErreur(lireErreur(err));
      } finally {
        setLoading(false);
      }
    }
    demarrer();
  }, [id]);

  // Exécute une action (fonction reçue en paramètre), puis recharge les données
  const executer = async (action) => {
    try {
      setErreur('');
      await action();
      await chargerTout();
      return true;
    } catch (err) {
      setErreur(lireErreur(err));
      return false;
    }
  };

  const handleSupprimerGroupe = async () => {
    if (!window.confirm('Supprimer ce groupe, ses séances et ses avis ?')) return;
    try {
      await api.delete(`/groupes/${id}`);
      navigate('/groupes');
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  if (loading) return <Chargement />;
  if (!groupe) {
    return (
      <>
        <Message type="erreur" texte={erreur} />
        <Link to="/groupes">Retour aux groupes</Link>
      </>
    );
  }

  // Droits de l'utilisateur, pour l'affichage conditionnel
  const estAdmin = user?.role === 'admin';
  const estCreateur = groupe.createur?._id === user?._id;
  const estMembre = groupe.membres.some((m) => m._id === user?._id);
  const peutGerer = estCreateur || estAdmin;
  const estComplet = groupe.membres.length >= groupe.places;
  const aDonneAvis = avis.some((a) => a.user?._id === user?._id);

  return (
    <>
      <Link to="/groupes" className="retour">← Retour aux groupes</Link>
      <Message type="erreur" texte={erreur} />

      <section className="boite large">
        <span className={classeMatiere(groupe.matiere)}>{groupe.matiere}</span>
        <h1>{groupe.nom}</h1>
        <p>{groupe.description}</p>
        <p className="discret">Créé par {groupe.createur?.name}</p>

        <h2>Membres</h2>
        <Places nombre={groupe.membres.length} total={groupe.places} />
        <ul className="membres">
          {groupe.membres.map((m) => (
            <li key={m._id}>
              <Avatar nom={m.name} />
              {m.name}
            </li>
          ))}
        </ul>

        <div className="actions">
          {!user && <Link to="/login" className="btn-primary">Se connecter pour rejoindre</Link>}
          {user && !estMembre && !estComplet && (
            <button type="button" className="btn-primary" onClick={() => executer(() => api.post(`/groupes/${id}/rejoindre`))}>
              Rejoindre le groupe
            </button>
          )}
          {user && !estMembre && estComplet && <p className="discret">Ce groupe est complet, vous ne pouvez pas le rejoindre.</p>}
          {estMembre && !estCreateur && (
            <button type="button" className="btn-secondaire" onClick={() => executer(() => api.post(`/groupes/${id}/quitter`))}>
              Quitter le groupe
            </button>
          )}
          {peutGerer && (
            <>
              <Link to={`/groupes/${id}/modifier`} className="btn-secondaire">Modifier</Link>
              <button type="button" className="btn-danger" onClick={handleSupprimerGroupe}>Supprimer</button>
            </>
          )}
        </div>
      </section>

      <div className="colonnes">
        <section>
          <h2>Séances</h2>
          {seances.length === 0 && <Vide texte="Aucune séance planifiée." />}
          {seances.map((s) => (
            <div key={s._id} className="ligne">
              <div className="date" aria-hidden="true">
                <strong>{new Date(s.date).getDate()}</strong>
                {new Date(s.date).toLocaleDateString('fr-FR', { month: 'short' })}
              </div>
              <div className="ligne-texte">
                <h3>{s.chapitre}</h3>
                <p className="discret">
                  {new Date(s.date).toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short' })}, salle {s.salle}
                </p>
              </div>
              {peutGerer && (
                <button type="button" className="btn-danger" onClick={() => executer(() => api.delete(`/seances/${s._id}`))}>
                  Supprimer
                </button>
              )}
            </div>
          ))}
          {peutGerer && (
            <SeanceForm onEnvoyer={(donnees) => executer(() => api.post('/seances', { ...donnees, groupeId: id }))} />
          )}
        </section>

        <section>
          <h2>Avis</h2>
          {avis.length === 0 && <Vide texte="Aucun avis pour le moment." />}
          {avis.map((a) => (
            <div key={a._id} className="ligne">
              <Avatar nom={a.user?.name} />
              <div className="ligne-texte">
                <h3>{a.user?.name}</h3>
                <Etoiles note={a.note} />
                <p>{a.commentaire}</p>
              </div>
              {(estAdmin || (user && a.user?._id === user._id)) && (
                <button type="button" className="btn-danger" onClick={() => executer(() => api.delete(`/avis/${a._id}`))}>
                  Supprimer
                </button>
              )}
            </div>
          ))}
          {estMembre && !estCreateur && !aDonneAvis && (
            <AvisForm onEnvoyer={(donnees) => executer(() => api.post('/avis', { ...donnees, groupeId: id }))} />
          )}
        </section>
      </div>
    </>
  );
}
