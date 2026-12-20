import React from 'react';

// type : "erreur" ou "succes"
export default function Message({ type, texte }) {
  if (!texte) return null;
  return <p className={`message ${type}`} role={type === 'erreur' ? 'alert' : 'status'}>{texte}</p>;
}
