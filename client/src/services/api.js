import axios from 'axios';
import { store } from '../redux/store';

// Instance unique : l'adresse de l'API est écrite à un seul endroit
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

// Intercepteur : ajoute le token JWT à chaque requête avant son envoi
api.interceptors.request.use((config) => {
  const token = store.getState().auth.token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Message du serveur s'il existe, sinon message par défaut
export const lireErreur = (err) =>
  err.response?.data?.message || 'Impossible de contacter le serveur.';

export default api;
