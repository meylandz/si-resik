import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import './GlobalNavbar.css';
import gununganIcon from '../assets/gunungan.png';

const GlobalNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Deteksi scroll untuk efek dinamis navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tutup menu mobile setiap pindah route
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleExploreClick = (e) => {
    e.preventDefault();
    setMenuOpen(false);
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

  const navClass = [
    'sr-glass-navbar',
    isHome ? 'is-overlay' : 'is-solid',
    scrolled ? 'is-scrolled' : '',
    menuOpen ? 'menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={navClass}>
      <div className="sr-glass-navbar-inner">
        {/* Kiri: Logo Gunungan + SI-RESIK */}
        <NavLink to="/" className="sr-glass-brand">
          <img src={gununganIcon} alt="Logo SI-RESIK" className="sr-glass-brand-icon" />
          <span className="sr-glass-brand-name">SI-RESIK</span>
        </NavLink>

        {/* Tengah: Pill Navbar Kaca Buram (Desktop) */}
        <nav className="sr-glass-pill-nav" aria-label="Navigasi Utama">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
            </svg>
            <span>Beranda</span>
          </NavLink>

          <a href="#eksplorasi" onClick={handleExploreClick} className="sr-pill-link">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
            <span>Eksplorasi</span>
          </a>

          <NavLink
            to="/deteksi"
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>Deteksi</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sr-pill-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span>Ringkasan Deteksi</span>
          </NavLink>
        </nav>

        {/* Kanan: Tombol CTA + Toggle Mobile */}
        <div className="sr-nav-right">
          <NavLink to="/deteksi" className="sr-glass-cta">
            <span>Mulai Deteksi</span>
            <span aria-hidden="true">→</span>
          </NavLink>

          <button
            type="button"
            className="sr-mobile-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown Menu Mobile */}
      <div className={`sr-mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav className="sr-mobile-nav" aria-label="Navigasi Mobile">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sr-mobile-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" />
            </svg>
            <span>Beranda</span>
          </NavLink>

          <a href="#eksplorasi" onClick={handleExploreClick} className="sr-mobile-link">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
            <span>Eksplorasi</span>
          </a>

          <NavLink
            to="/deteksi"
            className={({ isActive }) => `sr-mobile-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            <span>Deteksi</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) => `sr-mobile-link ${isActive ? 'is-active' : ''}`}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            <span>Ringkasan Deteksi</span>
          </NavLink>

          <NavLink to="/deteksi" className="sr-mobile-cta">
            <span>Mulai Deteksi</span>
            <span aria-hidden="true">→</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default GlobalNavbar;
