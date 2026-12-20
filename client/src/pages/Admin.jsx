import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api, { lireErreur } from '../services/api';
import Message from '../components/Message';
import Chargement from '../components/Chargement';

export default function Admin() {
  const moi = useSelector((state) => state.auth.user);
  const [users, setUsers] = useState([]);
  const [groupes, setGroupes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erreur, setErreur] = useState('');

  const chargerTout = async () => {
    const resUsers = await api.get('/users');
    const resGroupes = await api.get('/groupes');
    setUsers(resUsers.data);
    setGroupes(resGroupes.data);
  };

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
  }, []);

  // Demande confirmation, exécute l'action, puis recharge les listes
  const executer = async (question, action) => {
    if (!window.confirm(question)) return;
    try {
      setErreur('');
      await action();
      await chargerTout();
    } catch (err) {
      setErreur(lireErreur(err));
    }
  };

  if (loading) return <Chargement />;

  return (
    <>
      <h1>Administration</h1>
      <Message type="erreur" texte={erreur} />

      <h2>Utilisateurs ({users.length})</h2>
      <div className="tableau">
        <table>
          <thead>
            <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={u.role === 'admin' ? 'badge matiere-2' : 'badge'}>{u.role}</span></td>
                <td>
                  <div className="actions">
                    {u.role !== 'admin' && (
                      <button type="button" className="btn-secondaire" onClick={() => executer(`Donner le rôle admin à ${u.name} ?`, () => api.put(`/users/${u._id}/role`))}>
                        Promouvoir admin
                      </button>
                    )}
                    {u._id !== moi._id && (
                      <button type="button" className="btn-danger" onClick={() => executer(`Supprimer ${u.name} ?`, () => api.delete(`/users/${u._id}`))}>
                        Supprimer
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Groupes ({groupes.length})</h2>
      <div className="tableau">
        <table>
          <thead>
            <tr><th>Nom</th><th>Matière</th><th>Créateur</th><th>Membres</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {groupes.map((g) => (
              <tr key={g._id}>
                <td><Link to={`/groupes/${g._id}`}>{g.nom}</Link></td>
                <td>{g.matiere}</td>
                <td>{g.createur?.name}</td>
                <td>{g.membres.length}/{g.places}</td>
                <td>
                  <button type="button" className="btn-danger" onClick={() => executer(`Supprimer le groupe ${g.nom} ?`, () => api.delete(`/groupes/${g._id}`))}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
