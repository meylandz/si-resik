import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DetailModal.css';

import pejabatImg from '../assets/pejabat.png';
import pejabat1Img from '../assets/pejabat-1.png';
import wayangKiri from '../assets/wayang-kiri.png';
import gununganImg from '../assets/gunungan.png';

const DetailModal = ({ detailId, onClose }) => {
  const [mottoTab, setMottoTab] = useState('motto');

  if (!detailId) return null;

  return (
    <div className="sr-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="sr-modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="sr-modal-close" onClick={onClose} aria-label="Tutup">
          ×
        </button>

        {detailId === 'tentang' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">FILOSOFI &amp; INOVASI</span>
              <h3>Tentang SI-RESIK</h3>
              <p>
                Berlandaskan nilai luhur Jawa <strong>Memasuh Malaning Bumi</strong>,
                SI-RESIK hadir sebagai ekosistem audit residu kemasan sachet berbasis
                Computer Vision (YOLOv8 &amp; OODGuard) untuk membantu TPS3R dan
                DLHK Kabupaten Sidoarjo memantau data sampah secara transparan.
              </p>
              <Link to="/deteksi" className="sr-modal-cta" onClick={onClose}>
                Coba EPR-Lens AI →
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
              <span className="sr-modal-eyebrow">DLHK KABUPATEN SIDOARJO</span>
              <h3>Visi &amp; Misi</h3>
              <div className="sr-modal-two-col">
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
            <div className="sr-modal-media">
              <img src={pejabatImg} alt="Pejabat DLHK Sidoarjo" />
            </div>
          </div>
        )}

        {detailId === 'motto' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">KOMITMEN PELAYANAN</span>
              <div className="sr-modal-tabs">
                <button
                  type="button"
                  className={mottoTab === 'motto' ? 'is-active' : ''}
                  onClick={() => setMottoTab('motto')}
                >
                  Motto Pelayanan
                </button>
                <button
                  type="button"
                  className={mottoTab === 'tujuan' ? 'is-active' : ''}
                  onClick={() => setMottoTab('tujuan')}
                >
                  Tujuan &amp; Sasaran
                </button>
              </div>

              {mottoTab === 'motto' ? (
                <>
                  <h3>Motto DLHK Sidoarjo</h3>
                  <p>
                    &ldquo;Melayani dengan Cepat, Tepat, Transparan, dan Peduli
                    Kelestarian Lingkungan untuk Sidoarjo Bersih dan Hijau.&rdquo;
                  </p>
                </>
              ) : (
                <>
                  <h3>Tujuan &amp; Sasaran</h3>
                  <ul className="sr-modal-list">
                    <li>Meningkatkan kualitas pengelolaan sampah dan pengurangan residu di tingkat TPS3R.</li>
                    <li>Mewujudkan tata kelola lingkungan hidup berbasis data yang akurat.</li>
                    <li>Mendorong kolaborasi masyarakat, pemerintah, dan produsen melalui skema EPR.</li>
                  </ul>
                </>
              )}
            </div>
            <div className="sr-modal-media">
              <img
                src={mottoTab === 'motto' ? pejabat1Img : pejabatImg}
                alt="Pelayanan DLHK Sidoarjo"
              />
            </div>
          </div>
        )}

        {detailId === 'tpa' && (
          <div className="sr-modal-body">
            <div className="sr-modal-text">
              <span className="sr-modal-eyebrow">INFRASTRUKTUR PERSAMPAHAN</span>
              <h3>TPA Griyo Mulyo, Jabon</h3>
              <p>
                TPA Griyo Mulyo adalah fasilitas pengolahan sampah terpadu di
                Kabupaten Sidoarjo yang mengelola aliran residu dari TPS3R secara
                terstruktur, mendukung pemilahan, serta mengurangi beban timbulan
                kemasan sachet di lingkungan.
              </p>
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
