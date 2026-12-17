import React, { useEffect, useRef, useState } from 'react';
import './TpaSection.css';

import bgKawung from '../assets/bg-parchment-kawung.jpeg';
import kelirTpaImg from '../assets/kelir-tpa.png';
import gununganIcon from '../assets/gunungan.png';
import logoTpa from '../assets/logo-tpa.png';
import frameMedallion from '../assets/frame-logo-medallion.png';
import dividerLotus from '../assets/divider-lotus-gold..png';
import btnJavaneseGold from '../assets/btn-javanese-gold.png';
import awanJalan from '../assets/awan-jalan.png';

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

  const handleLogoMouseMove = (e) => {
    if (!logoWrapRef.current) return;
    const rect = logoWrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 28;
    const rotateX = (0.5 - py) * 28;

    logoWrapRef.current.style.setProperty('--logo-rx', `${rotateX.toFixed(2)}deg`);
    logoWrapRef.current.style.setProperty('--logo-ry', `${rotateY.toFixed(2)}deg`);
    logoWrapRef.current.style.setProperty('--logo-sx', `${(-rotateY * 1.1).toFixed(1)}px`);
    logoWrapRef.current.style.setProperty('--logo-sy', `${(rotateX * 1.1 + 22).toFixed(1)}px`);
  };

  const handleLogoMouseEnter = () => setIsLogoHovered(true);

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
      <div className="tpa-bg-parallax" aria-hidden="true">
        <div
          className="tpa-bg"
          style={{ backgroundImage: `url(${bgKawung})` }}
        />
      </div>
      <div className="tpa-parchment-tint" aria-hidden="true" />
      <div className="tpa-light-dust" aria-hidden="true" />
      <div className="tpa-vignette" aria-hidden="true" />

      <header className="tpa-navbar">
        <a href="#beranda" className="tpa-nav-brand">
          <img src={gununganIcon} alt="" aria-hidden="true" className="tpa-nav-brand-icon" />
          <div className="tpa-nav-brand-text">
            <span>DETEKSI</span>
            <span>BUNGKUS</span>
          </div>
        </a>

        <nav className="tpa-nav-menu" aria-label="Navigasi Bagian Profil TPA">
          <a href="#beranda" className="tpa-nav-link">Beranda</a>
          <a href="#selengkapnya" className="tpa-nav-link is-active">Tentang</a>
          <a href="#fitur" className="tpa-nav-link">Fitur</a>
          <a
            href="#deteksi"
            className="tpa-nav-btn-gold"
            style={{ backgroundImage: `url(${btnJavaneseGold})` }}
          >
            Mulai Deteksi
          </a>
        </nav>
      </header>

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
                <div className="tpa-medallion-box">
                  <img
                    src={frameMedallion}
                    alt=""
                    aria-hidden="true"
                    className="tpa-medallion-frame"
                  />
                  <div className="tpa-medallion-inner-plate" aria-hidden="true" />
                  <img
                    src={logoTpa}
                    alt="Logo TPA Griyo Mulyo Sidoarjo"
                    className="tpa-logo-img"
                  />
                </div>
              </div>
              <span className="tpa-logo-floor-shadow" aria-hidden="true" />
            </div>
          </div>

          <div className="tpa-text-col">
            <img
              src={dividerLotus}
              alt=""
              aria-hidden="true"
              className="tpa-divider-img"
            />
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

        <div className={`tpa-tabs-area ${activeTab ? `has-active tab-${activeTab}` : ''}`}>
          <div className="tpa-actions">
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`tpa-btn-gold ${activeTab === 'profil' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'profil' ? null : 'profil')}
            >
              Profil dan Lokasi
            </button>
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`tpa-btn-gold ${activeTab === 'sistem' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'sistem' ? null : 'sistem')}
            >
              Sistem Pengelolaan
            </button>
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`tpa-btn-gold ${activeTab === 'fasilitas' ? 'is-active' : ''}`}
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








