import React, { useEffect, useRef, useState } from 'react';
import './GununganSection.css';

import bgKawung from '../assets/bg-parchment-kawung.jpeg';
import gununganImg from '../assets/gunungan.png';
import logoSidoarjo from '../assets/logo-kabupaten-sidoarjo.png';
import frameMedallion from '../assets/frame-logo-medallion.png';
import dividerLotus from '../assets/divider-lotus-gold..png';
import btnJavaneseGold from '../assets/btn-javanese-gold.png';
import pejabat from '../assets/pejabat.png';
import pejabatMotto from '../assets/pejabat-1.png';
import awanJalan from '../assets/awan-jalan.png';

const DLHK_DETAILS = {
  visi: {
    type: 'split',
    leftHeading: 'Visi',
    leftText:
      'Terwujudnya Kabupaten Sidoarjo yang Sejahtera, Maju, Berkarakter dan Berkelanjutan',
    rightHeading: 'Misi',
    rightText:
      'Membangun Infrastruktur Ekonomi dan Sosial yang Modern dan Berkeadilan dengan Memperhatikan Keberlanjutan Lingkungan'
  },
  motto: {
    type: 'quote',
    quoteLine1: '"Clean Inside, Green',
    quoteLine2: 'Outside"'
  },
  tujuan: {
    type: 'split-list',
    leftHeading: 'Tujuan',
    leftText: 'Meningkatkan Kualitas Lingkungan Hidup',
    rightHeading: 'Sasaran',
    rightList: [
      'Meningkatnya Pemenuhan Baku Mutu Air dan Udara',
      'Meningkatnya Kebersihan dan Keindahan di Kabupaten Sidoarjo'
    ]
  }
};

const GununganSection = () => {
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

    const handleSelengkapnyaClick = () => {
      setIsOpen(false);
      setActiveTab(null);
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.addEventListener('open-gunungan-section', handleSelengkapnyaClick);

    return () => {
      observer.disconnect();
      window.removeEventListener('open-gunungan-section', handleSelengkapnyaClick);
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
    logoWrapRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
    logoWrapRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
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
      id="selengkapnya"
      ref={sectionRef}
      className={`gunungan-section ${isOpen ? 'is-open' : 'is-closed'}`}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
    >
      <div className="gunungan-bg-parallax" aria-hidden="true">
        <div
          className="gunungan-bg"
          style={{ backgroundImage: `url(${bgKawung})` }}
        />
      </div>
      <div className="gunungan-parchment-tint" aria-hidden="true" />
      <div className="gunungan-light-dust" aria-hidden="true" />
      <div className="gunungan-vignette" aria-hidden="true" />

      <header className="gunungan-navbar">
        <a href="#beranda" className="g-nav-brand">
          <img src={gununganImg} alt="" aria-hidden="true" className="g-nav-brand-icon" />
          <div className="g-nav-brand-text">
            <span>DETEKSI</span>
            <span>BUNGKUS</span>
          </div>
        </a>

        <nav className="g-nav-menu" aria-label="Navigasi Bagian Tentang">
          <a href="#beranda" className="g-nav-link">Beranda</a>
          <a href="#selengkapnya" className="g-nav-link is-active">Tentang</a>
          <a href="#fitur" className="g-nav-link">Fitur</a>
          <a
            href="#deteksi"
            className="g-nav-btn-gold"
            style={{ backgroundImage: `url(${btnJavaneseGold})` }}
          >
            Mulai Deteksi
          </a>
        </nav>
      </header>

      <div className="dlhk-stage">
        <div className="dlhk-top-grid">
          <div className="dlhk-logo-col">
            <div
              ref={logoWrapRef}
              className={`dlhk-logo-3d-wrap ${isLogoHovered ? 'is-hovered' : ''}`}
              onMouseEnter={handleLogoMouseEnter}
              onMouseMove={handleLogoMouseMove}
              onMouseLeave={handleLogoMouseLeave}
            >
              <div className="dlhk-logo-3d-inner">
                <div className="dlhk-medallion-box">
                  <img
                    src={frameMedallion}
                    alt=""
                    aria-hidden="true"
                    className="dlhk-medallion-frame"
                  />
                  <img
                    src={logoSidoarjo}
                    alt="Logo Kabupaten Sidoarjo"
                    className="dlhk-logo-img"
                  />
                </div>
                <span className="dlhk-logo-glare" aria-hidden="true" />
              </div>
              <span className="dlhk-logo-floor-shadow" aria-hidden="true" />
            </div>
          </div>

          <div className="dlhk-text-col">
            <img
              src={dividerLotus}
              alt=""
              aria-hidden="true"
              className="dlhk-divider-img"
            />
            <h2 className="dlhk-title">
              Dinas Lingkungan Hidup dan <br />
              Kebersihan Kabupaten Sidoarjo
            </h2>
            <p className="dlhk-desc">
              DLHK Sidoarjo adalah singkatan dari Dinas Lingkungan Hidup dan
              Kebersihan Kabupaten Sidoarjo yaitu perangkat daerah Pemerintah
              Kabupaten Sidoarjo yang mengurus urusan lingkungan hidup,
              persampahan, kebersihan, dan ruang terbuka hijau.
            </p>
          </div>
        </div>

        <div className={`dlhk-tabs-area ${activeTab ? `has-active tab-${activeTab}` : ''}`}>
          <div className="dlhk-actions">
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`dlhk-btn-gold ${activeTab === 'visi' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'visi' ? null : 'visi')}
            >
              Visi dan Misi
            </button>
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`dlhk-btn-gold ${activeTab === 'motto' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'motto' ? null : 'motto')}
            >
              Motto
            </button>
            <button
              type="button"
              style={{ backgroundImage: `url(${btnJavaneseGold})` }}
              className={`dlhk-btn-gold ${activeTab === 'tujuan' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'tujuan' ? null : 'tujuan')}
            >
              Tujuan dan Sasaran
            </button>
          </div>

          {activeTab && (<div className="dlhk-pejabat-row"><img src={activeTab === 'motto' ? pejabatMotto : pejabat} alt="Pejabat DLHK" className="dlhk-pejabat-img" /><div className={`dlhk-detail-panel panel-${activeTab}`} role="region" aria-live="polite">
              <button
                type="button"
                className="dlhk-detail-close"
                onClick={() => setActiveTab(null)}
                aria-label="Tutup detail"
              >
                &times;
              </button>

              {DLHK_DETAILS[activeTab].type === 'quote' ? (
                <div className="dlhk-motto-box">
                  <p className="dlhk-motto-quote">
                    {DLHK_DETAILS.motto.quoteLine1}
                    <br />
                    {DLHK_DETAILS.motto.quoteLine2}
                  </p>
                </div>
              ) : (
                <div className="dlhk-visi-misi-grid">
                  <div className="dlhk-vm-col">
                    <h3 className="dlhk-vm-heading">{DLHK_DETAILS[activeTab].leftHeading}</h3>
                    <p className="dlhk-vm-text">{DLHK_DETAILS[activeTab].leftText}</p>
                  </div>
                  <div className="dlhk-vm-divider" aria-hidden="true" />
                  <div className="dlhk-vm-col">
                    <h3 className="dlhk-vm-heading">{DLHK_DETAILS[activeTab].rightHeading}</h3>
                    {DLHK_DETAILS[activeTab].type === 'split-list' ? (
                      <ol className="dlhk-vm-list">
                        {DLHK_DETAILS[activeTab].rightList.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ol>
                    ) : (
                      <p className="dlhk-vm-text">{DLHK_DETAILS[activeTab].rightText}</p>
                    )}
                  </div>
                </div>
              )}
            </div></div>
          )}
        </div>
      </div>

      <div className="gunungan-curtain-stage" aria-hidden="true">
        <div className="gunungan-wing wing-left">
          <div className="gunungan-pose">
            <img src={gununganImg} alt="" className="gunungan-img" />
          </div>
        </div>
        <div className="gunungan-wing wing-right">
          <div className="gunungan-pose">
            <img src={gununganImg} alt="" className="gunungan-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GununganSection;








