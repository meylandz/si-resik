import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './FeatureCardsSection.css';

import pejabatImg from '../assets/pejabat.png';
import pejabat2Img from '../assets/pejabat.png';
import gununganImg from '../assets/gunungan.png';

const CARDS = [
  {
    id: 'dlhk',
    title: 'DLHK Sidoarjo',
    subtitle: 'Visi & Misi',
    theme: 'card-theme-dlhk',
    badge: 'Instansi',
  },
  {
    id: 'motto',
    title: 'Motto Pelayanan',
    subtitle: 'Motto & Sasaran',
    theme: 'card-theme-motto',
    badge: 'Komitmen',
  },
  {
    id: 'tpa',
    title: 'TPA Griyo Mulyo',
    subtitle: 'Pengolahan Terpadu',
    theme: 'card-theme-tpa',
    badge: 'Lokasi',
  },
  {
    id: 'epr',
    title: 'AI EPR-Lens',
    subtitle: 'Deteksi & Counting',
    theme: 'card-theme-epr',
    badge: 'Teknologi',
  },
];

const FeatureCardsSection = () => {
  const [activeCard, setActiveCard] = useState(null);
  const [mottoTab, setMottoTab] = useState('motto'); // 'motto' | 'tujuan'

  const handleCardClick = (id) => {
    setActiveCard((prev) => (prev === id ? null : id));
  };

  return (
    <section id="selengkapnya" className="sr-features">
      <div id="profil-fitur" className="sr-features-header">
        <span className="sr-features-line" aria-hidden="true" />
        <h2 className="sr-features-heading">PROFIL &amp; FITUR</h2>
        <span className="sr-features-line" aria-hidden="true" />
      </div>

      {/* Baris 4 Kartu Horizontal */}
      <div id="profil-tpa" className="sr-cards-row">
        {CARDS.map((card) => {
          const isSelected = activeCard === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardClick(card.id)}
              className={`sr-feature-card ${card.theme} ${isSelected ? 'is-selected' : ''}`}
              aria-expanded={isSelected}
            >
              <span className="sr-card-badge">{card.badge}</span>

              {/* Visual Dekoratif per Kartu */}
              <div className="sr-card-art" aria-hidden="true">
                {card.id === 'dlhk' && (
                  <img src={pejabatImg} alt="" className="sr-card-img-pejabat" />
                )}
                {card.id === 'motto' && (
                  <img src={pejabat2Img} alt="" className="sr-card-img-pejabat" />
                )}
                {card.id === 'tpa' && (
                  <img src={gununganImg} alt="" className="sr-card-img-icon" />
                )}
                {card.id === 'epr' && (
                  <div className="sr-card-ai-mini">
                    <span className="mini-box" />
                    <span className="mini-box mini-box-2" />
                  </div>
                )}
              </div>

              <div className="sr-card-overlay">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Panel Detail Interaktif saat Kartu Diklik */}
      {activeCard && (
        <div className="sr-detail-panel" role="region" aria-live="polite">
          <button
            type="button"
            className="sr-detail-close"
            onClick={() => setActiveCard(null)}
            aria-label="Tutup detail"
          >
            ×
          </button>

          {activeCard === 'dlhk' && (
            <div className="sr-detail-layout">
              <div className="sr-detail-text">
                <span className="sr-detail-tag">DLHK KABUPATEN SIDOARJO</span>
                <h3>Visi &amp; Misi</h3>
                <div className="sr-visi-misi-grid">
                  <div>
                    <h4>VISI</h4>
                    <p>
                      Terwujudnya Kabupaten Sidoarjo yang Sejahtera, Maju,
                      Berkarakter, dan Berkelanjutan.
                    </p>
                  </div>
                  <div>
                    <h4>MISI</h4>
                    <p>
                      Membangun Infrastruktur Ekonomi dan Sosial yang Modern dan
                      Berkeadilan dengan Memperhatikan Keberlanjutan Lingkungan.
                    </p>
                  </div>
                </div>
              </div>
              <div className="sr-detail-visual">
                <img src={pejabatImg} alt="Pejabat DLHK Sidoarjo" />
              </div>
            </div>
          )}

          {activeCard === 'motto' && (
            <div className="sr-detail-layout">
              <div className="sr-detail-text">
                <span className="sr-detail-tag">KOMITMEN PELAYANAN</span>
                <div className="sr-subtabs">
                  <button
                    type="button"
                    className={`sr-subtab ${mottoTab === 'motto' ? 'is-active' : ''}`}
                    onClick={() => setMottoTab('motto')}
                  >
                    Motto Pelayanan
                  </button>
                  <button
                    type="button"
                    className={`sr-subtab ${mottoTab === 'tujuan' ? 'is-active' : ''}`}
                    onClick={() => setMottoTab('tujuan')}
                  >
                    Tujuan &amp; Sasaran
                  </button>
                </div>

                {mottoTab === 'motto' ? (
                  <>
                    <h3>Motto DLHK Sidoarjo</h3>
                    <p className="sr-detail-lead">
                      &ldquo;Melayani dengan Cepat, Tepat, Transparan, dan Peduli
                      Kelestarian Lingkungan untuk Sidoarjo Bersih dan Hijau.&rdquo;
                    </p>
                  </>
                ) : (
                  <>
                    <h3>Tujuan &amp; Sasaran</h3>
                    <ul className="sr-detail-list">
                      <li>Meningkatkan kualitas pengelolaan sampah dan pengurangan residu kemasan di tingkat TPS3R.</li>
                      <li>Mewujudkan tata kelola lingkungan hidup yang transparan dan berbasis data akurat.</li>
                      <li>Mendorong kolaborasi masyarakat, pemerintah daerah, dan produsen melalui skema EPR.</li>
                    </ul>
                  </>
                )}
              </div>
              <div className="sr-detail-visual">
                <img
                  src={mottoTab === 'motto' ? pejabat2Img : pejabatImg}
                  alt={mottoTab === 'motto' ? 'Motto Pelayanan DLHK' : 'Tujuan dan Sasaran DLHK'}
                />
              </div>
            </div>
          )}

          {activeCard === 'tpa' && (
            <div className="sr-detail-layout">
              <div className="sr-detail-text">
                <span className="sr-detail-tag">INFRASTRUKTUR PERSAMPAHAN</span>
                <h3>TPA Griyo Mulyo, Jabon — Sidoarjo</h3>
                <p>
                  TPA Griyo Mulyo merupakan pusat pengolahan sampah terpadu di
                  Kabupaten Sidoarjo yang mendukung pemilahan, pengurangan volume
                  residu, serta pemantauan aliran sampah kemasan sachet dari
                  berbagai TPS3R secara berkelanjutan.
                </p>
              </div>
              <div className="sr-detail-visual">
                <img src={gununganImg} alt="Ornamen Gunungan" className="sr-detail-gunungan" />
              </div>
            </div>
          )}

          {activeCard === 'epr' && (
            <div className="sr-detail-layout">
              <div className="sr-detail-text">
                <span className="sr-detail-tag">MESIN AI SI-RESIK</span>
                <h3>EPR-Lens (Computer Vision Audit)</h3>
                <p>
                  Menggunakan arsitektur <strong>YOLOv8</strong>,{' '}
                  <strong>OODGuard</strong>, dan pelacakan objek otomatis untuk
                  mengenali merek serta menghitung jumlah residu bungkus kemasan
                  minuman secara real-time melalui kamera maupun unggahan media.
                </p>
                <Link to="/deteksi" className="sr-detail-cta">
                  Buka Halaman Deteksi →
                </Link>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default FeatureCardsSection;

