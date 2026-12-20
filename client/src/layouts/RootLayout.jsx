import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div className="page">
      <Navbar />
      <main className="container contenu">
        {/* La page correspondant à l'URL s'affiche ici */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
