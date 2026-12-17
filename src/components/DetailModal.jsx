import React from 'react';
import { Link } from 'react-router-dom';
import './DetailModal.css';
import wayangKiri from '../assets/wayang-kiri.png';
import gununganImg from '../assets/gunungan.png';
import logoHamemayu from '../assets/logo-hamemayu.png';

const SIMPUL = [
  {
    num: 'SIMPUL 01',
    title: 'Produsen FMCG',
    desc: 'Kontribusi pendanaan EPR berbasis data tervalidasi.',
    tone: 'green'
  },
  {
    num: 'SIMPUL 02',
    title: 'Konsumen',
    desc: 'Pemilahan kemasan sachet dari sumber rumah tangga.',
    tone: 'blue'
  },
  {
    num: 'SIMPUL 03',
    title: 'TPS3R DLH Sidoarjo',
    desc: 'Pemindaian AI pencegah kebocoran delta sungai.',
    tone: 'orange'
  },
  {
    num: 'SIMPUL 04',
    title: 'Daur Ulang & RDF',
    desc: 'Konversi residu menjadi energi alternatif bernilai.',
    tone: 'green'
  }
];

const DetailModal = ({ detailId, onClose }) => {
  if (!detailId) return null;

  const isMotto = detailId === 'motto';

  return (
    <div
      className="sr-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`sr-modal-card ${isMotto ? 'sr-modal-card-wide' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="sr-modal-close"
          onClick={onClose}
          aria-label="Tutup"
        >
          &times;
        </button>

        {detailId === 'tentang' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">FILOSOFI &amp; INOVASI</span>
              <h3>Tentang SI-RESIK</h3>
              <p>
                Berlandaskan nilai luhur Jawa{' '}
                <strong>Hamemayu Hayuning Bawana</strong>, SI-RESIK (EPR-Lens)
                hadir sebagai sistem audit merek dan pelaporan EPR-ESG berbasis
                Computer Vision (YOLOv8 &amp; XAI) untuk menelusuri residu
                sachet multilayer secara transparan dan mendukung TPS3R serta
                DLH Kabupaten Sidoarjo.
              </p>
            </div>
            <div className="sr-modal-media">
              <img src={wayangKiri} alt="Wayang SI-RESIK" />
            </div>
          </div>
        )}

        {isMotto && (
          <div className="sr-philo">
            <span className="sr-philo-eyebrow">
              03 &bull; FILOSOFI &amp; NILAI LOKAL JAWA
            </span>
            <h3 className="sr-philo-title">Filosofi Hamemayu Hayuning Bawana</h3>

            <div className="sr-philo-grid">
              <div className="sr-philo-main">
                <img
                  src={logoHamemayu}
                  alt="Motif Batik Kawung Hamemayu Hayuning Bawana"
                  className="sr-philo-logo"
                />
                <p className="sr-philo-caption">
                  Motif Batik Kawung: Empat simpul sirkular selaras tak
                  terputus.
                </p>
              </div>

              {SIMPUL.map((s) => (
                <div key={s.num} className="sr-philo-node">
                  <span className={`sr-philo-node-num tone-${s.tone}`}>
                    {s.num}
                  </span>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {detailId === 'tpa' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">
                INFRASTRUKTUR &amp; EKONOMI SIRKULAR
              </span>
              <h3>TPA Griyo Mulyo, Jabon</h3>
              <p>
                Residu sachet multilayer (PET/ALU/PE) yang tidak bernilai jual
                tinggi kerap berakhir menumpuk di TPA Griyo Mulyo Jabon atau
                bocor ke sungai dan pesisir Sidoarjo. Melalui alur TPS3R dan
                konversi RDF/Pirolisis, aliran residu dapat dipantau dan
                dimanfaatkan lebih terarah.
              </p>
              <Link to="/deteksi" className="sr-modal-cta" onClick={onClose}>
                Pantau Alur Deteksi &rarr;
              </Link>
            </div>
            <div className="sr-modal-media">
              <img src={gununganImg} alt="Ornamen Gunungan" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailModal;