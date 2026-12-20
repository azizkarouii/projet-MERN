import React, { useState } from 'react';
import { MATIERES } from '../matieres';

// Réutilisé par GroupeCreate et GroupeEdit : seules les props changent
export default function GroupeForm({ valeurs, onEnvoyer, texteBouton }) {
  const [nom, setNom] = useState(valeurs.nom);
  const [matiere, setMatiere] = useState(valeurs.matiere);
  const [description, setDescription] = useState(valeurs.description);
  const [places, setPlaces] = useState(valeurs.places);

  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement de la page
    onEnvoyer({ nom, matiere, description, places: Number(places) });
  };

  return (
    <form onSubmit={handleSubmit} className="formulaire">
      <label>
        Nom du groupe
        <input type="text" required value={nom} onChange={(e) => setNom(e.target.value)} />
      </label>
      <label>
        Matière
        <select value={matiere} onChange={(e) => setMatiere(e.target.value)}>
          {MATIERES.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      <label>
        Description
        <textarea rows="4" required value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label>
        Nombre de places
        <input type="number" min="2" max="30" required value={places} onChange={(e) => setPlaces(e.target.value)} />
      </label>
      <button type="submit" className="btn-primary">{texteBouton}</button>
    </form>
  );
}
