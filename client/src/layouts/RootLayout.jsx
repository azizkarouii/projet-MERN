import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  const { pathname } = useLocation();

  // Chaque nouvelle page s'affiche depuis le haut
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
