import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

import bgSplash from '../assets/bg-splash-siresik.jpeg';

const FEATURED_SLIDES = [
  {
    num: '01 / 03',
    title: 'EPR-Lens AI',
    desc: 'Deteksi sachet & counting kemasan real-time',
    badge: 'YOLOv8',
  },
  {
    num: '02 / 03',
    title: 'DLHK Sidoarjo',
    desc: 'Visi, misi, dan transparansi audit lingkungan',
    badge: 'Instansi',
  },
  {
    num: '03 / 03',
    title: 'TPA Griyo Mulyo',
    desc: 'Pemantauan aliran residu kemasan terpadu',
    badge: 'TPS3R',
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

  return (
    <section
      id="beranda"
      className="sr-splash"
      style={{ backgroundImage: `url(${bgSplash})` }}
    >
      {/* Gradasi lembut sisi kiri agar teks tajam dan mudah dibaca */}
      <div className="sr-splash-scrim" aria-hidden="true" />

      <div className="sr-splash-inner">
        {/* Bagian Tengah-Kiri: Tipografi Hero */}
        <div className="sr-splash-hero">
          <span className="sr-splash-eyebrow">
            COMPUTER VISION &mdash; AUDIT RESIDU &mdash; BUDAYA JAWA
          </span>

          <h1 className="sr-splash-title">
            <span className="sr-title-dark">SI-RESIK</span>
            <br />
            <span className="sr-title-dark">Memasuh</span>
            <br />
            <span className="sr-title-brown">Malaning Bumi</span>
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

        {/* Bagian Bawah: 3 Kartu Kaca Buram Melayang */}
        <div className="sr-splash-cards">
          {/* Kartu 1: Featured Project Slider */}
          <div className="sr-glass-card sr-card-featured">
            <div className="sr-card-featured-top">
              <span className="sr-featured-label">FEATURED PROJECT</span>
              <span className="sr-featured-count">{current.num}</span>
            </div>

            <div className="sr-card-featured-body">
              <div className="sr-featured-thumb" aria-hidden="true">
                <span className="sr-thumb-box tb-1" />
                <span className="sr-thumb-box tb-2" />
                <span className="sr-thumb-pill">{current.badge}</span>
              </div>

              <div className="sr-featured-info">
                <h3>{current.title}</h3>
                <p>{current.desc}</p>

                <div className="sr-featured-controls">
                  <div className="sr-dots">
                    {FEATURED_SLIDES.map((_, i) => (
                      <span
                        key={i}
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
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={nextSlide}
                      aria-label="Slide berikutnya"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kartu 2: Ringkasan Metrik */}
          <div className="sr-glass-card sr-card-metrics">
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
              <strong>TPS3R</strong>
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

          {/* Kartu 3: Dark CTA Card */}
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

