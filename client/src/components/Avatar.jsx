import React from 'react';

// Rond avec la première lettre du nom
export default function Avatar({ nom = '?' }) {
  return <span className="avatar" aria-hidden="true">{nom.charAt(0).toUpperCase()}</span>;
}
