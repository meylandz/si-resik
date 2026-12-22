import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';
import bgSplash from '../assets/bg-splash-siresik.jpeg';
import logoSidoarjo from '../assets/logo-kabupaten-sidoarjo.png';
import tps3rMekarsari from '../assets/tps3r-mekarsari.jpg';

// Ilustrasi sachet generik (tanpa merek asli)
const SachetArt = () => (
  <svg
    viewBox="0 0 160 120"
    width="100%"
    height="100%"
    role="img"
    aria-label="Ilustrasi sachet"
  >
    {/* bingkai deteksi di sekeliling sachet */}
    <path
      d="M38 18V5h13M109 5h13v13M122 90v13h-13M51 103H38V90"
      fill="none"
      stroke="#8ef07b"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* badan sachet dengan tepi press bergerigi */}
    <path
      d="M52 12l4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4 4 4 4-4V96l-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4-4-4-4 4Z"
      fill="#e9dfc4"
    />
    <path d="M52 25h56M52 83h56" stroke="#b9a67a" strokeWidth="1.5" strokeDasharray="3 3" />
    <rect x="52" y="38" width="56" height="32" fill="#8a5624" />
    <text
      x="80"
      y="58.5"
      textAnchor="middle"
      fontFamily="Inter, sans-serif"
      fontSize="12"
      fontWeight="800"
      fill="#faf7f0"
    >
      SACHET
    </text>
  </svg>
);

const FEATURED_SLIDES = [
  {
    id: 'ai',
    num: '01/03',
    title: 'EPR-Lens AI',
    desc: 'Deteksi sachet & counting kemasan real-time',
    badge: 'YOLOv8',
    fit: 'cover',
  },
  {
    id: 'dlhk',
    num: '02/03',
    title: 'DLHK Sidoarjo',
    desc: 'Visi, misi, dan transparansi audit lingkungan',
    badge: 'Instansi',
    image: logoSidoarjo,
    fallbackImage: logoSidoarjo,
    fit: 'logo',
  },
  {
    id: 'tps3r',
    num: '03/03',
    title: 'TPS3R Mekarsari',
    desc: 'Pemantauan aliran residu kemasan terpadu',
    badge: 'TPS3R',
    image: tps3rMekarsari,
    fallbackImage: tps3rMekarsari,
    fit: 'cover',
  },
];

const HeroSection = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const current = FEATURED_SLIDES[slideIdx];

  const prevSlide = () => {
    setSlideIdx((prev) => (prev === 0 ? FEATURED_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIdx((prev) => (prev === FEATURED_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const handleScrollExplore = (e) => {
    e.preventDefault();
    const target =
      document.getElementById('eksplorasi') ||
      document.getElementById('tentang-siresik') ||
      document.getElementById('selengkapnya');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleImgError = (e) => {
    if (current.fallbackImage && e.currentTarget.src !== current.fallbackImage) {
      e.currentTarget.src = current.fallbackImage;
    }
  };

  return (
    <section
      id="beranda"
      className="sr-splash"
      style={{ backgroundImage: `url(${bgSplash})` }}
    >
      <div className="sr-splash-scrim" aria-hidden="true" />

      <div className="sr-splash-inner">
        <div className="sr-splash-hero">
          <span className="sr-splash-eyebrow">EPR Lens - Budaya Jawa</span>

          <h1 className="sr-splash-title">
            <span className="sr-title-dark">SI-RESIK</span>
            <br />
            <span className="sr-title-dark">Hamemayu</span>
            <br />
            <span className="sr-title-dark">Hayuning</span>
            <br />
            <span className="sr-title-brown">Bawana</span>
          </h1>

          <p className="sr-splash-subtitle">
            Sistem cerdas berbasis AI untuk identifikasi dan perhitungan residu
            kemasan minuman secara real-time di Kabupaten Sidoarjo.
          </p>

          <div className="sr-splash-actions">
            <a
              href="#eksplorasi"
              onClick={handleScrollExplore}
              className="sr-splash-btn-primary"
            >
              <span>Jelajahi Info</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href="#eksplorasi"
              onClick={handleScrollExplore}
              className="sr-splash-btn-secondary"
            >
              <span className="sr-splash-play" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
              <span>Cara Kerja</span>
            </a>
          </div>
        </div>

        <div className="sr-splash-cards">
          <div className="sr-glass-card sr-card-featured">
            <div className="sr-card-featured-top">
              <span className="sr-featured-label">FEATURED PROJECT</span>
              <span className="sr-featured-count">{current.num}</span>
            </div>

            <div className="sr-card-featured-body">
              <div
                className={`sr-featured-thumb is-${current.fit} ${current.id === 'ai' ? 'is-ai' : ''}`}
                aria-hidden="true"
              >
                {current.id === 'ai' ? (
                  <>
                    <SachetArt />
                    <span className="sr-thumb-scanline" />
                  </>
                ) : (
                  <img
                    src={current.image}
                    alt={current.title}
                    className="sr-thumb-img"
                    onError={handleImgError}
                  />
                )}
                <span className="sr-thumb-pill">{current.badge}</span>
              </div>

              <div className="sr-featured-info">
                <h3>{current.title}</h3>
                <p>{current.desc}</p>

                <div className="sr-featured-controls">
                  <div className="sr-dots">
                    {FEATURED_SLIDES.map((slide, i) => (
                      <span
                        key={slide.id}
                        className={`sr-dot ${i === slideIdx ? 'is-active' : ''}`}
                      />
                    ))}
                  </div>

                  <div className="sr-arrows">
                    <button
                      type="button"
                      onClick={prevSlide}
                      aria-label="Slide sebelumnya"
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Slide berikutnya"
                    >
                      &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sr-glass-card sr-card-metrics" aria-label="Metrik Sistem">
            <p className="sr-metrics-title">Metrik Sistem</p>
            <div className="sr-metric-item">
              <span className="sr-metric-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <strong>YOLOv8</strong>
              <span>Deteksi Sachet</span>
            </div>
            <div className="sr-metric-item">
              <span className="sr-metric-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <strong>TPS3R Mekarsari</strong>
              <span>Sidoarjo</span>
            </div>
            <div className="sr-metric-item">
              <span className="sr-metric-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              </span>
              <strong>Real-Time</strong>
              <span>Counting</span>
            </div>
          </div>

          <Link to="/deteksi" className="sr-glass-card sr-card-dark-cta">
            <div className="sr-dark-cta-top">
              <h3>
                Mulai Audit
                <br />
                Residu
              </h3>
              <span className="sr-dark-cta-arrow" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </span>
            </div>
            <p>Deteksi &amp; counting residu kemasan sekarang</p>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;