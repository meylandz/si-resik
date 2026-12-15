import React, { useEffect, useRef, useState } from 'react';
import './TpaSection.css';

import bgHero from '../assets/bg-hero.png';
import kelirTpaImg from '../assets/kelir-tpa.png';
import logoTpa from '../assets/logo-tpa.png';
import awanJalan from '../assets/awan-jalan.png';
import awanBawahKiri from '../assets/awan-bawah-kiri.png';
import awanBawahKanan from '../assets/awan-bawah-kanan.png';
import ornamenKiri from '../assets/ornamen-kiri.png';
import ornamenKanan from '../assets/ornamen-kanan.png';
import ornamenBawahKiri from '../assets/ornamen-bawah-kiri.png';
import ornamenBawahKanan from '../assets/ornamen-bawah-kanan.png';

const TPA_DETAILS = {
  profil: {
    type: 'split',
    leftHeading: 'Lokasi & Wilayah',
    leftText:
      'Berlokasi di Desa Kupang, Kecamatan Jabon, Kabupaten Sidoarjo. Menjadi pusat pemrosesan akhir sampah terpadu bagi seluruh wilayah Kabupaten Sidoarjo.',
    rightHeading: 'Peran Strategis',
    rightText:
      'Mengelola timbulan sampah perkotaan secara modern, ramah lingkungan, dan berkelanjutan di bawah pengelolaan DLHK Kabupaten Sidoarjo.'
  },
  sistem: {
    type: 'quote',
    quoteLine1: '"Sanitary Landfill &',
    quoteLine2: 'Pengelolaan Sampah Terpadu"'
  },
  fasilitas: {
    type: 'split-list',
    leftHeading: 'Pengolahan Modern',
    leftText:
      'Menerapkan metode Sanitary Landfill berstandar lingkungan dengan pemanfaatan gas metana serta pemilahan sampah terintegrasi.',
    rightHeading: 'Fasilitas Utama',
    rightList: [
      'Zona Sanitary Landfill & Instalasi Pengolahan Lindi (IPL)',
      'Hanggar Pemilahan Sampah, Pengomposan & Pemanfaatan Gas Metana'
    ]
  }
};

const TpaSection = () => {
  const sectionRef = useRef(null);
  const logoWrapRef = useRef(null);
  const timerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    /* Kelir tertutup sebentar dulu, baru membuka seperti kipas */
    const triggerOpen = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsOpen(true);
      }, 550);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            triggerOpen();
          } else {
            if (timerRef.current) clearTimeout(timerRef.current);
            setIsOpen(false);
            setActiveTab(null);
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(el);

    const handleTpaClick = () => {
      setIsOpen(false);
      setActiveTab(null);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('open-tpa-section', handleTpaClick);

    return () => {
      observer.disconnect();
      window.removeEventListener('open-tpa-section', handleTpaClick);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  /* Paralaks halus background & awan mengikuti gerakan kursor */
  const handleSectionMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    sectionRef.current.style.setProperty('--g-mx', x.toFixed(3));
    sectionRef.current.style.setProperty('--g-my', y.toFixed(3));
  };

  const handleSectionMouseLeave = () => {
    if (!sectionRef.current) return;
    sectionRef.current.style.setProperty('--g-mx', '0');
    sectionRef.current.style.setProperty('--g-my', '0');
  };

  /* Efek 3D Tilt & Kilau Cahaya saat kursor menyentuh logo */
  const handleLogoMouseMove = (e) => {
    if (!logoWrapRef.current) return;
    const rect = logoWrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 34;
    const rotateX = (0.5 - py) * 34;

    logoWrapRef.current.style.setProperty('--logo-rx', `${rotateX.toFixed(2)}deg`);
    logoWrapRef.current.style.setProperty('--logo-ry', `${rotateY.toFixed(2)}deg`);
    logoWrapRef.current.style.setProperty('--logo-sx', `${(-rotateY * 1.1).toFixed(1)}px`);
    logoWrapRef.current.style.setProperty('--logo-sy', `${(rotateX * 1.1 + 22).toFixed(1)}px`);
    logoWrapRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    logoWrapRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
  };

  const handleLogoMouseEnter = () => {
    setIsLogoHovered(true);
  };

  const handleLogoMouseLeave = () => {
    setIsLogoHovered(false);
    if (!logoWrapRef.current) return;
    logoWrapRef.current.style.setProperty('--logo-rx', '0deg');
    logoWrapRef.current.style.setProperty('--logo-ry', '0deg');
    logoWrapRef.current.style.setProperty('--logo-sx', '0px');
    logoWrapRef.current.style.setProperty('--logo-sy', '16px');
  };

  return (
    <section
      id="profil-tpa"
      ref={sectionRef}
      className={`tpa-section ${isOpen ? 'is-open' : 'is-closed'}`}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
    >
      {/* Background Perkamen Bergerak + Paralaks */}
      <div className="tpa-bg-parallax" aria-hidden="true">
        <div
          className="tpa-bg"
          style={{ backgroundImage: `url(${bgHero})` }}
        />
      </div>
      <div className="tpa-parchment-tint" aria-hidden="true" />
      <div className="tpa-light-dust" aria-hidden="true" />
      <div className="tpa-vignette" aria-hidden="true" />

      {/* Awan Mega Mendung Melayang Halus */}
      <img src={awanJalan} alt="" aria-hidden="true" className="tpa-cloud tpa-cloud-top-right" />
      <img src={awanJalan} alt="" aria-hidden="true" className="tpa-cloud tpa-cloud-drift" />
      <img src={awanBawahKiri} alt="" aria-hidden="true" className="tpa-cloud tpa-cloud-bottom-left" />
      <img src={awanBawahKanan} alt="" aria-hidden="true" className="tpa-cloud tpa-cloud-bottom-right" />

      {/* Ornamen Ukiran 4 Sudut */}
      <img src={ornamenKiri} alt="" aria-hidden="true" className="tpa-corner tpa-top-left" />
      <img src={ornamenKanan} alt="" aria-hidden="true" className="tpa-corner tpa-top-right" />
      <img src={ornamenBawahKiri} alt="" aria-hidden="true" className="tpa-corner tpa-bottom-left" />
      <img src={ornamenBawahKanan} alt="" aria-hidden="true" className="tpa-corner tpa-bottom-right" />

      {/* Navigasi Atas */}
      <header className="tpa-navbar">
        <nav className="tpa-nav-menu" aria-label="Navigasi Bagian Profil TPA">
          <a href="#beranda" className="tpa-nav-link">Beranda</a>
          <a href="#selengkapnya" className="tpa-nav-link">Tentang</a>
          <a href="#fitur" className="tpa-nav-link">Fitur</a>
          <a href="#deteksi" className="tpa-nav-pill">Mulai Deteksi</a>
        </nav>
      </header>

      {/* KONTEN UTAMA TPA GRIYO MULYO */}
      <div className="tpa-stage">
        <div className="tpa-top-grid">
          <div className="tpa-logo-col">
            <div
              ref={logoWrapRef}
              className={`tpa-logo-3d-wrap ${isLogoHovered ? 'is-hovered' : ''}`}
              onMouseEnter={handleLogoMouseEnter}
              onMouseMove={handleLogoMouseMove}
              onMouseLeave={handleLogoMouseLeave}
            >
              <div className="tpa-logo-3d-inner">
                <img src={logoTpa} alt="Logo TPA Griyo Mulyo Sidoarjo" className="tpa-logo-img" />
                <span className="tpa-logo-glare" aria-hidden="true" />
              </div>
              <span className="tpa-logo-floor-shadow" aria-hidden="true" />
            </div>
          </div>

          <div className="tpa-text-col">
            <h2 className="tpa-title">
              TPA Griyo Mulyo <br />
              Kabupaten Sidoarjo
            </h2>
            <p className="tpa-desc">
              TPA Griyo Mulyo merupakan Tempat Pemrosesan Akhir sampah regional
              yang berlokasi di Kecamatan Jabon, Kabupaten Sidoarjo, beroperasi
              dengan sistem Sanitary Landfill modern untuk mengolah sampah secara
              aman, terpadu, dan ramah lingkungan.
            </p>
          </div>
        </div>

        {/* Area 3 Tombol Tab & Panel Konten Model Folder-Tab */}
        <div className={`tpa-tabs-area ${activeTab ? `has-active tab-${activeTab}` : ''}`}>
          <div className="tpa-actions">
            <button
              type="button"
              className={`tpa-btn ${activeTab === 'profil' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'profil' ? null : 'profil')}
            >
              Profil dan Lokasi
            </button>
            <button
              type="button"
              className={`tpa-btn ${activeTab === 'sistem' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'sistem' ? null : 'sistem')}
            >
              Sistem Pengelolaan
            </button>
            <button
              type="button"
              className={`tpa-btn ${activeTab === 'fasilitas' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'fasilitas' ? null : 'fasilitas')}
            >
              Fasilitas Utama
            </button>
          </div>

          {activeTab && (
            <div className={`tpa-detail-panel panel-${activeTab}`} role="region" aria-live="polite">
              <button
                type="button"
                className="tpa-detail-close"
                onClick={() => setActiveTab(null)}
                aria-label="Tutup detail"
              >
                &times;
              </button>

              {TPA_DETAILS[activeTab].type === 'quote' ? (
                <div className="tpa-motto-box">
                  <p className="tpa-motto-quote">
                    {TPA_DETAILS.sistem.quoteLine1}
                    <br />
                    {TPA_DETAILS.sistem.quoteLine2}
                  </p>
                </div>
              ) : (
                <div className="tpa-visi-misi-grid">
                  <div className="tpa-vm-col">
                    <h3 className="tpa-vm-heading">{TPA_DETAILS[activeTab].leftHeading}</h3>
                    <p className="tpa-vm-text">{TPA_DETAILS[activeTab].leftText}</p>
                  </div>
                  <div className="tpa-vm-divider" aria-hidden="true" />
                  <div className="tpa-vm-col">
                    <h3 className="tpa-vm-heading">{TPA_DETAILS[activeTab].rightHeading}</h3>
                    {TPA_DETAILS[activeTab].type === 'split-list' ? (
                      <ol className="tpa-vm-list">
                        {TPA_DETAILS[activeTab].rightList.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="tpa-vm-text">{TPA_DETAILS[activeTab].rightText}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* TIRAI 2 KELIR TPA: dua salinan gambar yang sama (tegak, tanpa cermin,
          jadi tulisan TPA GRIYO MULYO tidak terbalik).
          Membuka seperti kipas: berputar pada satu engsel di bawah layar. */}
      <div className="tpa-curtain-stage" aria-hidden="true">
        <div className="tpa-wing wing-left">
          <div className="tpa-pose">
            <img src={kelirTpaImg} alt="" className="tpa-kelir-img" />
          </div>
        </div>
        <div className="tpa-wing wing-right">
          <div className="tpa-pose">
            <img src={kelirTpaImg} alt="" className="tpa-kelir-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TpaSection;