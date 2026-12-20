import React from 'react';

// Dessins SVG utilisés sur la page d'accueil
const DESSINS = {
  groupe: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.5a4 4 0 0 1 0 7M22 21v-2a5 5 0 0 0-4-4.9',
  calendrier: 'M4 5h16v16H4zM4 10h16M8 2.5V7M16 2.5V7M9 15l2 2 4-4',
  avis: 'M4 4h16v12h-9l-5 4v-4H4zM8 8.5h8M8 12h5'
};

export default function Icone({ nom }) {
  return (
    <span className="icone" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={DESSINS[nom]} />
      </svg>
    </span>
  );
}
