import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './FooterSection.css';

import gununganIcon from '../assets/gunungan.png';
import bgKawung from '../assets/bg-parchment-kawung.jpeg';

const FooterSection = ({ onOpenDetail }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const goToHome = (e) => {
    e.preventDefault();
    const scrollTop = () => {
      const hero = document.getElementById('beranda');
      if (hero) {
        hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTop, 140);
    } else {
      scrollTop();
    }
  };

  const goToExplore = (e) => {
    e.preventDefault();
    const scrollTarget = () => {
      document.getElementById('eksplorasi')?.scrollIntoView({ behavior: 'smooth' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTarget, 140);
    } else {
      scrollTarget();
    }
  };

  const handleOpenInfo = (e, id) => {
    e.preventDefault();
    if (id === 'dlhk' || id === 'motto' || id === 'tpa') {
      onOpenDetail && onOpenDetail(id);
      return;
    }
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => onOpenDetail && onOpenDetail(id), 140);
    } else if (onOpenDetail) {
      onOpenDetail(id);
    }
  };

  return (
    <footer className="sr-footer">
      {/* Bagian Atas: CTA + Lengkung Bumi Bercahaya */}
      <div className="sr-footer-cta-area">
        <div
          className="sr-footer-batik"
          style={{ backgroundImage: `url(${bgKawung})` }}
          aria-hidden="true"
        />
        <div className="sr-footer-horizon" aria-hidden="true" />

        <div className="sr-footer-cta-content">
          <h2>
            Siap Memulai Audit
            <br />
            Residu Cerdas?
          </h2>
          <p>
            Pantau dan hitung residu kemasan minuman secara real-time bersama
            EPR-Lens AI untuk Kabupaten Sidoarjo.
          </p>
          <Link to="/deteksi" className="sr-footer-cta-btn">
            <span>Mulai Deteksi</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Bagian Tengah: Grid 4 Kolom */}
      <div className="sr-footer-main">
        <div className="sr-footer-grid">
          {/* Kolom 1: Brand */}
          <div className="sr-footer-col sr-footer-brand-col">
            <a href="#beranda" onClick={goToHome} className="sr-footer-brand">
              <img src={gununganIcon} alt="Logo SI-RESIK" />
              <span>SI-RESIK</span>
            </a>
            <p className="sr-footer-desc">
              Sistem audit merek dan pelaporan EPR-ESG berbasis Computer Vision &amp; XAI
              (EPR-Lens) untuk penelusuran residu sachet multilayer di TPS3R Kabupaten
              Sidoarjo.
            </p>
          </div>

          {/* Kolom 2: Ekosistem */}
          <div className="sr-footer-col">
            <h3>EKOSISTEM</h3>
            <ul>
              <li><a href="#beranda" onClick={goToHome}>Beranda</a></li>
              <li><a href="#eksplorasi" onClick={goToExplore}>Eksplorasi</a></li>
              <li><Link to="/deteksi">EPR-Lens AI</Link></li>
              <li><Link to="/profil">Profil</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Informasi */}
          <div className="sr-footer-col">
            <h3>INFORMASI</h3>
            <ul>
              <li>
                <a href="#si-resik" onClick={(e) => handleOpenInfo(e, 'tentang')}>
                  SI-RESIK
                </a>
              </li>
              <li>
                <Link to="/profil-dlhk">
                  DLHK Sidoarjo
                </Link>
              </li>
              <li>
                <Link to="/profil-tpa">
                  TPS3R Mekarsari
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Terhubung */}
          <div className="sr-footer-col">
            <h3>TERHUBUNG</h3>
            <div className="sr-footer-socials">
              <a href="https://dlhk.sidoarjokab.go.id" target="_blank" rel="noreferrer" aria-label="Website DLHK">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </a>
              <a href="#github" onClick={(e) => e.preventDefault()} aria-label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </a>
              <a href="mailto:siresik@sidoarjo.go.id" aria-label="Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="sr-footer-bottom">
          <span>&copy; 2026 SI-RESIK &bull; EPR-Lens Audit Residu Sidoarjo</span>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;