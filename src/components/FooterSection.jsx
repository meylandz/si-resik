import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './FooterSection.css';

import gununganIcon from '../assets/gunungan.png';
import bgKawung from '../assets/bg-parchment-kawung.jpeg';

const FooterSection = ({ onOpenDetail }) => {
  const location = useLocation();
  const navigate = useNavigate();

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
            <Link to="/" className="sr-footer-brand">
              <img src={gununganIcon} alt="Logo SI-RESIK" />
              <span>SI-RESIK</span>
            </Link>
            <p className="sr-footer-desc">
              Sistem Ketertelusuran Residu Kemasan Minuman Kabupaten Sidoarjo
              berbasis Computer Vision &amp; AI untuk kelestarian lingkungan.
            </p>
          </div>

          {/* Kolom 2: Ekosistem */}
          <div className="sr-footer-col">
            <h3>EKOSISTEM</h3>
            <ul>
              <li><Link to="/">Beranda</Link></li>
              <li><a href="#eksplorasi" onClick={goToExplore}>Eksplorasi</a></li>
              <li><Link to="/deteksi">EPR-Lens AI</Link></li>
              <li><Link to="/profil">Profil</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Instansi */}
          <div className="sr-footer-col">
            <h3>INSTANSI</h3>
            <ul>
              <li><a href="#dlhk" onClick={(e) => handleOpenInfo(e, 'dlhk')}>DLHK Sidoarjo</a></li>
              <li><a href="#visi-misi" onClick={(e) => handleOpenInfo(e, 'dlhk')}>Visi &amp; Misi</a></li>
              <li><a href="#motto" onClick={(e) => handleOpenInfo(e, 'motto')}>Motto &amp; Sasaran</a></li>
              <li><a href="#tpa" onClick={(e) => handleOpenInfo(e, 'tpa')}>TPA Griyo Mulyo</a></li>
            </ul>
          </div>

          {/* Kolom 4: Terhubung */}
          <div className="sr-footer-col">
            <h3>TERHUBUNG</h3>
            <div className="sr-footer-socials">
              <a href="https://dlhk.sidoarjokab.go.id" target="_blank" rel="noreferrer" aria-label="Website DLHK">🌐</a>
              <a href="#instagram" onClick={(e) => e.preventDefault()} aria-label="Instagram">📷</a>
              <a href="#youtube" onClick={(e) => e.preventDefault()} aria-label="YouTube">▶</a>
              <a href="#github" onClick={(e) => e.preventDefault()} aria-label="GitHub">⌘</a>
              <a href="mailto:siresik@sidoarjo.go.id" aria-label="Email">✉</a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="sr-footer-bottom">
          <span>&copy; 2026 SI-RESIK &bull; Ekosistem Audit Residu Sidoarjo</span>
          <Link to="/deteksi" className="sr-footer-mini-btn">
            Mulai Deteksi
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
