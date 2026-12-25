import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ExploreSection.css';
import bgKawung from '../assets/bg-parchment-kawung.jpeg';
import wayangKiri from '../assets/wayang-kiri.png';
import ornamentGapura from '../assets/ornament-gapura.png';
import gununganImg from '../assets/gunungan.png';
import pejabatImg from '../assets/pejabat.png';
import logoHamemayu from '../assets/logo-hamemayu-hayuning-bawana.webp';
import tps3rMekarsari from '../assets/tps3r-mekarsari.jpg';

const ECOSYSTEM_CARDS = [
  {
    id: 'tentang',
    num: '01/05',
    title: 'Tentang SI-RESIK',
    subtitle: 'Filosofi Hamemayu Hayuning Bawana',
    category: 'Lingkungan',
    tags: ['Filosofi & Nilai', 'Budaya Jawa'],
    ctaText: 'Lihat Detail',
    route: null,
    theme: 'exp-theme-tentang'
  },
  {
    id: 'dlhk',
    num: '02/05',
    title: 'DLHK Sidoarjo',
    subtitle: 'Visi, Misi & Program Dinas',
    category: 'Instansi',
    tags: ['Visi & Misi', 'Sidoarjo'],
    ctaText: 'Kunjungi Profil',
    route: null,
    theme: 'exp-theme-dlhk'
  },
  {
    id: 'epr',
    num: '03/05',
    title: 'EPR-Lens AI',
    subtitle: 'Deteksi & counting residu kemasan real-time',
    category: 'AI',
    tags: ['YOLOv8', 'Real-Time', 'TPS3R'],
    ctaText: 'Mulai Deteksi Sekarang',
    route: '/deteksi',
    theme: 'exp-theme-epr'
  },
  {
    id: 'motto',
    num: '04/05',
    title: 'Hamemayu Hayuning Bawana',
    subtitle: 'Nilai Luhur & Motif Kawung',
    category: 'Lingkungan',
    tags: ['Filosofi & Nilai', 'Motif Kawung'],
    ctaText: 'Lihat Detail',
    route: null,
    theme: 'exp-theme-motto'
  },
  {
    id: 'tpa',
    num: '05/05',
    title: 'TPS3R Mekarsari',
    subtitle: 'Pengolahan Sampah 3R Desa Kureksari',
    category: 'Lingkungan',
    tags: ['Lokasi & Operasional', 'Waru'],
    ctaText: 'Lihat Profil TPS3R',
    route: null,
    theme: 'exp-theme-tpa'
  }
];

const CATEGORIES = ['Instansi', 'Lingkungan', 'AI'];
const SWIPE_THRESHOLD = 55;

const ExploreSection = ({ onSelectDetail }) => {
  const [activeIndex, setActiveIndex] = useState(2); // Default: 03/05 EPR-Lens AI
  const [activeCategory, setActiveCategory] = useState(null);

  // State untuk gesture geser kiri / kanan (mouse & touch)
  const dragStartXRef = useRef(null);
  const suppressClickRef = useRef(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handlePrev = () => {
    setActiveCategory(null);
    setActiveIndex((prev) => (prev === 0 ? ECOSYSTEM_CARDS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveCategory(null);
    setActiveIndex((prev) => (prev === ECOSYSTEM_CARDS.length - 1 ? 0 : prev + 1));
  };

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    const idx = ECOSYSTEM_CARDS.findIndex((c) => c.category === cat);
    if (idx !== -1) setActiveIndex(idx);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest('button, a')) return;
    dragStartXRef.current = e.clientX;
    suppressClickRef.current = false;
    setIsDragging(true);
    setDragOffsetX(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 8) {
      suppressClickRef.current = true;
    }
    const clamped = Math.max(-180, Math.min(180, deltaX));
    setDragOffsetX(clamped);
  };

  const finishSwipe = (e) => {
    if (!isDragging || dragStartXRef.current === null) return;
    const deltaX = e.clientX - dragStartXRef.current;

    setIsDragging(false);
    setDragOffsetX(0);
    dragStartXRef.current = null;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (deltaX <= -SWIPE_THRESHOLD) {
      handleNext();
    } else if (deltaX >= SWIPE_THRESHOLD) {
      handlePrev();
    }

    setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
  };

  const getOffset = (index) => {
    const total = ECOSYSTEM_CARDS.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getCardDragStyle = (offset) => {
    if (!isDragging || dragOffsetX === 0) return undefined;

    const baseX =
      offset === 0
        ? 0
        : offset === -1
        ? -255
        : offset === 1
        ? 255
        : offset === -2
        ? -465
        : 465;

    const baseScale =
      offset === 0
        ? 1.04
        : Math.abs(offset) === 1
        ? 0.89
        : 0.76;

    const scaleBoost =
      offset === 0
        ? Math.max(0.96, 1.04 - Math.abs(dragOffsetX) * 0.0004)
        : baseScale;

    return {
      transform: `translateX(${baseX + dragOffsetX}px) scale(${scaleBoost})`,
      transition: 'none'
    };
  };

  const renderCardArt = (card) => {
    if (card.id === 'tentang') {
      return (
        <div className="exp-art exp-art-tentang">
          <img
            src={ornamentGapura}
            alt=""
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="exp-art-bg-gapura"
          />
          <img
            src={wayangKiri}
            alt="Wayang SI-RESIK"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="exp-art-wayang"
          />
        </div>
      );
    }
    if (card.id === 'dlhk') {
      return (
        <div className="exp-art exp-art-dlhk">
          <img
            src={gununganImg}
            alt=""
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="exp-art-watermark"
          />
          <img
            src={pejabatImg}
            alt="Pejabat DLHK Sidoarjo"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="exp-art-pejabat"
          />
        </div>
      );
    }
    if (card.id === 'epr') {
      return (
        <div className="exp-art exp-art-epr">
          <img
            src={wayangKiri}
            alt="Wayang EPR-Lens"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="exp-art-wayang-ai"
          />
          <div className="exp-ai-overlay" aria-hidden="true">
            <span className="exp-bbox b1"><em>Sachet 98%</em></span>
            <span className="exp-bbox b2"><em>Sachet 96%</em></span>
            <span className="exp-bbox b3"><em>Sachet 94%</em></span>
            <span className="exp-total-pill">Total: 124 pcs</span>
          </div>
        </div>
      );
    }
    if (card.id === 'motto') {
      return (
        <div className="exp-art exp-art-motto">
          <div className="exp-hamemayu-frame">
            <img
              src={logoHamemayu}
              alt="Logo Filosofi Hamemayu Hayuning Bawana"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="exp-art-hamemayu"
            />
          </div>
        </div>
      );
    }
    return (
      <div className="exp-art exp-art-tpa">
        <img
          src={tps3rMekarsari}
          alt="TPS3R Mekarsari Desa Kureksari"
          draggable={false}
          onDragStart={(e) => e.preventDefault()}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          className="exp-tpa-badge-visual"
          style={{ position: 'absolute', bottom: '12px' }}
        >
          TPS3R Mekarsari &bull; Waru
        </div>
      </div>
    );
  };

  return (
    <section id="eksplorasi" className="sr-explore">
      <div
        className="sr-explore-batik"
        style={{ backgroundImage: `url(${bgKawung})` }}
        aria-hidden="true"
      />

      <div className="sr-explore-inner">
        <div className="sr-explore-header">
          <div className="sr-explore-title-wrap">
            <p className="sr-explore-italic">Jelajahi ekosistem</p>
            <h2 className="sr-explore-title">SI-RESIK</h2>
            <p className="sr-explore-sub">
              Sistem Ketertelusuran Residu Sampah Sidoarjo &bull; Hamemayu Hayuning Bawana
            </p>
          </div>

          <div className="sr-explore-filters" role="group" aria-label="Filter Kategori">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className={`sr-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Panggung Karosel 5 Kartu 3D dengan Respons Geser Kiri/Kanan */}
        <div
          className={`sr-carousel-stage ${isDragging ? 'is-dragging' : ''}`}
          onDragStart={(e) => e.preventDefault()}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishSwipe}
          onPointerCancel={finishSwipe}
        >
          {ECOSYSTEM_CARDS.map((card, idx) => {
            const offset = getOffset(idx);
            const isCenter = offset === 0;
            const posClass =
              offset === 0
                ? 'pos-center'
                : offset === -1
                ? 'pos-left-1'
                : offset === 1
                ? 'pos-right-1'
                : offset === -2
                ? 'pos-left-2'
                : 'pos-right-2';

            return (
              <article
                key={card.id}
                style={getCardDragStyle(offset)}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                className={`sr-eco-card ${card.theme} ${posClass} ${isCenter ? 'is-center' : ''}`}
                onClick={() => {
                  if (suppressClickRef.current) return;
                  if (!isCenter) setActiveIndex(idx);
                }}
              >
                <span className="sr-eco-num">{card.num}</span>
                {renderCardArt(card)}

                <div className="sr-eco-body">
                  <h3>{card.title}</h3>
                  <p>{card.subtitle}</p>

                  <div className="sr-eco-tags">
                    {card.tags.map((t) => (
                      <span key={t} className="sr-eco-tag">{t}</span>
                    ))}
                  </div>

                  {isCenter && (
                    <div className="sr-eco-action">
                      {card.route ? (
                        <Link to={card.route} className="sr-eco-cta">
                          <span>{card.ctaText}</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="sr-eco-cta"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectDetail) onSelectDetail(card.id);
                          }}
                        >
                          <span>{card.ctaText}</span>
                          <span aria-hidden="true">→</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="sr-explore-footer">
          <div className="sr-carousel-controls">
            <button type="button" onClick={handlePrev} aria-label="Kartu sebelumnya">
              &larr;
            </button>
            <span className="sr-carousel-counter">
              {ECOSYSTEM_CARDS[activeIndex].num}
            </span>
            <button type="button" onClick={handleNext} aria-label="Kartu berikutnya">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;