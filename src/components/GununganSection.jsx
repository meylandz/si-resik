import React, { useEffect, useRef, useState } from 'react';
import './GununganSection.css';

import bgHero from '../assets/bg-hero.png';
import gununganImg from '../assets/gunungan.png';
import logoSidoarjo from '../assets/logo-kabupaten-sidoarjo.png';
import awanJalan from '../assets/awan-jalan.png';
import awanBawahKiri from '../assets/awan-bawah-kiri.png';
import awanBawahKanan from '../assets/awan-bawah-kanan.png';
import ornamenKiri from '../assets/ornamen-kiri.png';
import ornamenKanan from '../assets/ornamen-kanan.png';
import ornamenBawahKiri from '../assets/ornamen-bawah-kiri.png';
import ornamenBawahKanan from '../assets/ornamen-bawah-kanan.png';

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

    /* Gunungan tertutup sebentar dulu, baru membuka (seperti di video) */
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
      id="selengkapnya"
      ref={sectionRef}
      className={`gunungan-section ${isOpen ? 'is-open' : 'is-closed'}`}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
    >
      {/* Background Perkamen Bergerak + Paralaks */}
      <div className="gunungan-bg-parallax" aria-hidden="true">
        <div
          className="gunungan-bg"
          style={{ backgroundImage: `url(${bgHero})` }}
        />
      </div>
      <div className="gunungan-parchment-tint" aria-hidden="true" />
      <div className="gunungan-light-dust" aria-hidden="true" />
      <div className="gunungan-vignette" aria-hidden="true" />

      {/* Awan Mega Mendung Melayang Halus */}
      <img src={awanJalan} alt="" aria-hidden="true" className="g-cloud g-cloud-top-right" />
      <img src={awanJalan} alt="" aria-hidden="true" className="g-cloud g-cloud-drift" />
      <img src={awanBawahKiri} alt="" aria-hidden="true" className="g-cloud g-cloud-bottom-left" />
      <img src={awanBawahKanan} alt="" aria-hidden="true" className="g-cloud g-cloud-bottom-right" />

      {/* Ornamen Ukiran 4 Sudut */}
      <img src={ornamenKiri} alt="" aria-hidden="true" className="g-corner g-top-left" />
      <img src={ornamenKanan} alt="" aria-hidden="true" className="g-corner g-top-right" />
      <img src={ornamenBawahKiri} alt="" aria-hidden="true" className="g-corner g-bottom-left" />
      <img src={ornamenBawahKanan} alt="" aria-hidden="true" className="g-corner g-bottom-right" />

      {/* Navigasi Atas */}
      <header className="gunungan-navbar">
        <nav className="g-nav-menu" aria-label="Navigasi Bagian Tentang">
          <a href="#beranda" className="g-nav-link">Beranda</a>
          <a href="#selengkapnya" className="g-nav-link">Tentang</a>
          <a href="#fitur" className="g-nav-link">Fitur</a>
          <a href="#deteksi" className="g-nav-pill">Mulai Deteksi</a>
        </nav>
      </header>

      {/* KONTEN UTAMA DLHK KABUPATEN SIDOARJO */}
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
                <img src={logoSidoarjo} alt="Logo Kabupaten Sidoarjo" className="dlhk-logo-img" />
                <span className="dlhk-logo-glare" aria-hidden="true" />
              </div>
              <span className="dlhk-logo-floor-shadow" aria-hidden="true" />
            </div>
          </div>

          <div className="dlhk-text-col">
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

        {/* Area 3 Tombol Tab & Panel Konten Model Folder-Tab */}
        <div className={`dlhk-tabs-area ${activeTab ? `has-active tab-${activeTab}` : ''}`}>
          <div className="dlhk-actions">
            <button
              type="button"
              className={`dlhk-btn ${activeTab === 'visi' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'visi' ? null : 'visi')}
            >
              Visi dan Misi
            </button>
            <button
              type="button"
              className={`dlhk-btn ${activeTab === 'motto' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'motto' ? null : 'motto')}
            >
              Motto
            </button>
            <button
              type="button"
              className={`dlhk-btn ${activeTab === 'tujuan' ? 'is-active' : ''}`}
              onClick={() => setActiveTab(activeTab === 'tujuan' ? null : 'tujuan')}
            >
              Tujuan dan Sasaran
            </button>
          </div>

          {activeTab && (
            <div className={`dlhk-detail-panel panel-${activeTab}`} role="region" aria-live="polite">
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
            </div>
          )}
        </div>
      </div>

      {/* TIRAI 2 GUNUNGAN: dua salinan gambar yang sama (tegak, tanpa cermin,
          jadi tulisan DLHK SIDOARJO tidak terbalik).
          Membuka seperti kipas: berputar pada satu engsel di bawah layar. */}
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