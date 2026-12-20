import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import GroupeList from './pages/GroupeList';
import GroupeDetail from './pages/GroupeDetail';
import GroupeCreate from './pages/GroupeCreate';
import GroupeEdit from './pages/GroupeEdit';
import MesGroupes from './pages/MesGroupes';
import Etudiants from './pages/Etudiants';
import MonProfil from './pages/MonProfil';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Pages publiques */}
        <Route index element={<Accueil />} />
        <Route path="groupes" element={<GroupeList />} />
        <Route path="groupes/:id" element={<GroupeDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Pages réservées aux utilisateurs connectés */}
        <Route path="groupes/nouveau" element={<ProtectedRoute><GroupeCreate /></ProtectedRoute>} />
        <Route path="groupes/:id/modifier" element={<ProtectedRoute><GroupeEdit /></ProtectedRoute>} />
        <Route path="mes-groupes" element={<ProtectedRoute><MesGroupes /></ProtectedRoute>} />
        <Route path="etudiants" element={<ProtectedRoute><Etudiants /></ProtectedRoute>} />
        <Route path="profil" element={<ProtectedRoute><MonProfil /></ProtectedRoute>} />

        {/* Page réservée à l'admin */}
        <Route path="admin" element={<ProtectedRoute adminOnly><Admin /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
