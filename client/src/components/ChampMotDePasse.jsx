import React, { useState } from 'react';

// Champ mot de passe avec un bouton pour afficher ou masquer la saisie
export default function ChampMotDePasse({ label, value, onChange, aide, autoComplete, minLength }) {
  const [visible, setVisible] = useState(false);

  return (
    <label>
      {label}
      <span className="champ-mdp">
        <input
          type={visible ? 'text' : 'password'}
          required
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
        />
        <button type="button" className="voir" onClick={() => setVisible(!visible)} aria-pressed={visible}>
          {visible ? 'Masquer' : 'Afficher'}
        </button>
      </span>
      {aide && <span className="aide">{aide}</span>}
    </label>
  );
}
