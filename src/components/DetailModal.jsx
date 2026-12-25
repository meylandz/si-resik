import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './DetailModal.css';
import wayangKiri from '../assets/wayang-kiri.png';
import logoHamemayu from '../assets/logo-hamemayu-hayuning-bawana.webp';

const DetailModal = ({ detailId, onClose }) => {
  const [dlhkTab, setDlhkTab] = useState('visi');

  useEffect(() => {
    if (!detailId) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevScrollBehavior = html.style.scrollBehavior;

    html.style.scrollBehavior = 'auto';
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';

    const preventBgScroll = (e) => {
      if (!e.target.closest?.('.sr-modal-card')) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    window.addEventListener('wheel', preventBgScroll, { passive: false });
    window.addEventListener('touchmove', preventBgScroll, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', preventBgScroll);
      window.removeEventListener('touchmove', preventBgScroll);
      window.removeEventListener('keydown', handleKeyDown);

      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;

      window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, [detailId, onClose]);

  if (!detailId) return null;

  const isPhilosophy = detailId === 'motto';

  return (
    <div
      className="sr-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className={`sr-modal-card ${isPhilosophy ? 'sr-modal-card-wide' : ''}`}>
        <button
          type="button"
          className="sr-modal-close"
          onClick={onClose}
          aria-label="Tutup detail"
        >
          &times;
        </button>

        {detailId === 'tentang' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">FILOSOFI &amp; INOVASI</span>
              <h3>Tentang SI-RESIK</h3>
              <p>
                Berlandaskan nilai luhur Jawa Hamemayu Hayuning Bawana, SI-RESIK
                (EPR-Lens) hadir sebagai sistem audit merek dan pelaporan
                EPR-ESG berbasis Computer Vision (YOLOv8 &amp; XAI) untuk
                menelusuri residu sachet multilayer secara transparan dan
                mendukung TPS3R Mekarsari serta DLHK Kabupaten Sidoarjo.
              </p>
              <Link to="/deteksi" className="sr-modal-cta" onClick={onClose}>
                Buka Halaman Deteksi &rarr;
              </Link>
            </div>
            <div className="sr-modal-media">
              <img src={wayangKiri} alt="Wayang SI-RESIK" />
            </div>
          </div>
        )}

        {detailId === 'dlhk' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">INSTANSI PEMERINTAH</span>
              <h3>DLHK Kabupaten Sidoarjo</h3>
              <div className="sr-modal-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={dlhkTab === 'visi'}
                  className={dlhkTab === 'visi' ? 'is-active' : ''}
                  onClick={() => setDlhkTab('visi')}
                >
                  Visi &amp; Misi
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={dlhkTab === 'program'}
                  className={dlhkTab === 'program' ? 'is-active' : ''}
                  onClick={() => setDlhkTab('program')}
                >
                  Program Utama
                </button>
              </div>

              {dlhkTab === 'visi' ? (
                <p>
                  Mewujudkan kualitas lingkungan hidup Kabupaten Sidoarjo yang
                  berkelanjutan melalui tata kelola persampahan terpadu,
                  pengurangan dari hulu, dan kolaborasi lintas sektor.
                </p>
              ) : (
                <ul className="sr-modal-list">
                  <li>Penguatan TPS3R dan bank sampah tingkat desa/kelurahan.</li>
                  <li>Pemantauan residu dan dukungan pelaporan EPR berbasis data.</li>
                </ul>
              )}

              <Link to="/profil-dlhk#visi-misi" className="sr-modal-cta" onClick={onClose}>
                Kunjungi Profil Lengkap &rarr;
              </Link>
            </div>
          </div>
        )}

        {detailId === 'motto' && (
          <>
            <span className="sr-philo-eyebrow">NILAI LUHUR &amp; MOTIF KAWUNG</span>
            <h3 className="sr-philo-title">Hamemayu Hayuning Bawana</h3>
            <div className="sr-philo-grid">
              <div className="sr-philo-main">
                <img
                  src={logoHamemayu}
                  alt="Logo Filosofi Hamemayu Hayuning Bawana"
                  className="sr-philo-logo"
                />
                <p className="sr-philo-caption">
                  Menjaga, merawat, dan memuliakan kelestarian bumi melalui
                  ketertelusuran data.
                </p>
              </div>
              <div className="sr-philo-node">
                <span className="sr-philo-node-num tone-green">01</span>
                <h4>Memayu</h4>
                <p>Merawat kebersihan lingkungan sejak dari sumber timbulan.</p>
              </div>
              <div className="sr-philo-node">
                <span className="sr-philo-node-num tone-blue">02</span>
                <h4>Hayuning</h4>
                <p>Menjaga keseimbangan ekosistem dan kesehatan warga.</p>
              </div>
              <div className="sr-philo-node">
                <span className="sr-philo-node-num tone-orange">03</span>
                <h4>Bawana</h4>
                <p>Tanggung jawab kolektif untuk keberlanjutan Sidoarjo.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DetailModal;