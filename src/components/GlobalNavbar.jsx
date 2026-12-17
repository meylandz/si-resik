import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './GlobalNavbar.css';
import gununganIcon from '../assets/gunungan.png';

const GlobalNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleExploreClick = (e) => {
    e.preventDefault();
    const scrollTarget = () => {
      const target =
        document.getElementById('eksplorasi') ||
        document.getElementById('tentang-siresik') ||
        document.getElementById('selengkapnya');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (!isHome) {
      navigate('/');
      setTimeout(scrollTarget, 140);
    } else {
      scrollTarget();
    }
  };

  return (
    <header className={`sr-glass-navbar ${isHome ? 'is-overlay' : 'is-solid'}`}>
      <div className="sr-glass-navbar-inner">
        {/* Kiri: Logo Gunungan + SI-RESIK */}
        <NavLink to="/" className="sr-glass-brand">
          <img src={gununganIcon} alt="Logo SI-RESIK" className="sr-glass-brand-icon" />
          <span className="sr-glass-brand-name">SI-RESIK</span>
        </NavLink>

        {/* Tengah: Pill Navbar Kaca Buram */}
        <nav className="sr-glass-pill-nav" aria-label="Navigasi Utama">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            Beranda
          </NavLink>
          <a
            href="#eksplorasi"
            onClick={handleExploreClick}
            className="sr-pill-link"
          >
            Eksplorasi
          </a>
          <NavLink
            to="/deteksi"
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            Deteksi
          </NavLink>
          <NavLink
            to="/profil"
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            Profil
          </NavLink>
        </nav>

        {/* Kanan: Tombol CTA Hijau Tua */}
        <NavLink to="/deteksi" className="sr-glass-cta">
          <span>Mulai Deteksi</span>
          <span aria-hidden="true">→</span>
        </NavLink>
      </div>
    </header>
  );
};

export default GlobalNavbar;
