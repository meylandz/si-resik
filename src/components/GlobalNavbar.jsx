import React, { useEffect, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './GlobalNavbar.css';
import gununganIcon from '../assets/gunungan.png';

const GlobalNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExploreActive, setIsExploreActive] = useState(false);

  useEffect(() => {
    const updateActiveState = () => {
      setIsScrolled(window.scrollY > 24);

      if (!isHome) {
        setIsExploreActive(false);
        return;
      }

      const exploreEl =
        document.getElementById('eksplorasi') ||
        document.getElementById('tentang-siresik') ||
        document.getElementById('selengkapnya');

      if (location.hash === '#eksplorasi') {
        setIsExploreActive(true);
        return;
      }

      if (exploreEl) {
        const rect = exploreEl.getBoundingClientRect();
        // Aktif jika bagian atas seksi eksplorasi sudah mendekati atau melewati bagian atas layar
        setIsExploreActive(rect.top <= 160 && rect.bottom > 140);
      } else {
        setIsExploreActive(false);
      }
    };

    updateActiveState();
    window.addEventListener('scroll', updateActiveState, { passive: true });
    window.addEventListener('resize', updateActiveState);

    return () => {
      window.removeEventListener('scroll', updateActiveState);
      window.removeEventListener('resize', updateActiveState);
    };
  }, [isHome, location.hash, location.pathname]);

  const scrollToExplore = () => {
    const target =
      document.getElementById('eksplorasi') ||
      document.getElementById('tentang-siresik') ||
      document.getElementById('selengkapnya');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleHomeClick = (e) => {
    setIsExploreActive(false);
    if (isHome && location.hash === '#eksplorasi') {
      e.preventDefault();
      navigate('/', { replace: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreClick = (e) => {
    e.preventDefault();
    setIsExploreActive(true);

    if (!isHome) {
      navigate('/#eksplorasi');
      setTimeout(scrollToExplore, 160);
    } else {
      navigate('/#eksplorasi', { replace: false });
      scrollToExplore();
    }
  };

  return (
    <header
      className={`sr-glass-navbar ${isHome ? 'is-overlay' : 'is-solid'} ${
        isScrolled ? 'is-scrolled' : ''
      }`}
    >
      <div className="sr-glass-navbar-inner">
        {/* Kiri: Logo Gunungan + SI-RESIK */}
        <NavLink to="/" className="sr-glass-brand" onClick={() => setIsExploreActive(false)}>
          <img src={gununganIcon} alt="Logo SI-RESIK" className="sr-glass-brand-icon" />
          <span className="sr-glass-brand-name">SI-RESIK</span>
        </NavLink>

        {/* Tengah: Pill Navbar */}
        <nav className="sr-glass-pill-nav" aria-label="Navigasi Utama">
          <NavLink
            to="/"
            end
            onClick={handleHomeClick}
            className={({ isActive }) =>
              `sr-pill-link ${isActive && !isExploreActive ? 'is-active' : ''}`
            }
          >
            Beranda
          </NavLink>
          <a
            href="/#eksplorasi"
            onClick={handleExploreClick}
            className={`sr-pill-link ${isExploreActive ? 'is-active' : ''}`}
          >
            Eksplorasi
          </a>
        </nav>

        {/* Kanan: Tombol CTA Hijau Tua */}
        <NavLink
          to="/deteksi"
          onClick={() => setIsExploreActive(false)}
          className="sr-glass-cta"
        >
          <span>Mulai Deteksi</span>
          <span aria-hidden="true">→</span>
        </NavLink>
      </div>
    </header>
  );
};

export default GlobalNavbar;