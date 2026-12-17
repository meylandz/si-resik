import React from 'react';
import './AboutSection.css';

import wayangKiri from '../assets/wayang-kiri.png';
import gununganImg from '../assets/gunungan.png';
import awanJalan from '../assets/awan-jalan.png';

const AboutSection = () => {
  const handleScrollNext = (e) => {
    e.preventDefault();
    const target =
      document.getElementById('profil-fitur') ||
      document.getElementById('selengkapnya');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="tentang-siresik" className="sr-about">
      <div className="sr-about-grid">
        {/* Kolom Kiri: 2 Kartu Ilustrasi Bertumpuk */}
        <div className="sr-about-visuals">
          {/* Kartu Besar */}
          <div className="sr-about-card-main">
            <img src={awanJalan} alt="" aria-hidden="true" className="sr-about-cloud" />
            <div className="sr-about-ground" aria-hidden="true" />
            <img
              src={wayangKiri}
              alt="Wayang Petugas Kebersihan SI-RESIK"
              className="sr-about-wayang"
            />
          </div>

          {/* Kartu Kecil Bertumpuk (Simulasi EPR-Lens AI) */}
          <div className="sr-about-card-overlap" aria-label="Preview Deteksi EPR-Lens AI">
            <div className="sr-ai-frame">
              <div className="sr-ai-box sr-ai-box-1">
                <span className="sr-ai-tag">Sachet 98%</span>
              </div>
              <div className="sr-ai-box sr-ai-box-2">
                <span className="sr-ai-tag">Sachet 96%</span>
              </div>
              <span className="sr-ai-corner tl" />
              <span className="sr-ai-corner tr" />
              <span className="sr-ai-corner bl" />
              <span className="sr-ai-corner br" />
              <span className="sr-ai-label">EPR-Lens AI</span>
            </div>
          </div>
        </div>

        {/* Garis Pemisah Vertikal Halus */}
        <div className="sr-about-divider" aria-hidden="true" />

        {/* Kolom Kanan: Teks & Watermark Gunungan */}
        <div className="sr-about-content">
          <img
            src={gununganImg}
            alt=""
            aria-hidden="true"
            className="sr-about-watermark"
          />

          <span className="sr-about-eyebrow">TENTANG SI-RESIK</span>
          <h2 className="sr-about-title">
            Memasuh <br />
            Malaning Bumi
          </h2>
          <p className="sr-about-text">
            <strong>SI-RESIK</strong> dan <strong>EPR-Lens</strong> menggunakan{' '}
            <em>computer vision</em> berbasis AI untuk mendeteksi,
            mengklasifikasikan, dan menghitung residu kemasan sachet secara
            otomatis demi menjaga kelestarian lingkungan.
          </p>

          <a
            href="#selengkapnya"
            onClick={handleScrollNext}
            className="sr-about-link"
          >
            <span>Ketahui Lebih Lanjut</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
