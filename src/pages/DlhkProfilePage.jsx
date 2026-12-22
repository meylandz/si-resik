import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './DlhkProfilePage.css';
import logoSidoarjo from '../assets/logo-kabupaten-sidoarjo.png';

const DlhkProfilePage = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <main className="dlhk-page">
      {/* Bagian Atas: Hero Cokelat + Video Profil YouTube */}
      <section className="dlhk-hero">
        <div className="dlhk-container">
          <div className="dlhk-hero-grid">
            <div className="dlhk-hero-info">
              <div className="dlhk-hero-brand-row">
                <div className="dlhk-hero-emblem" aria-label="Lambang Kabupaten Sidoarjo">
                  <img src={logoSidoarjo} alt="Logo Kabupaten Sidoarjo" />
                </div>
                <div className="dlhk-hero-titles">
                  <span className="dlhk-hero-kicker">
                    PEMERINTAH KABUPATEN SIDOARJO
                  </span>
                  <span className="dlhk-hero-subkicker">
                    DINAS LINGKUNGAN HIDUP DAN KEBERSIHAN
                  </span>
                </div>
              </div>

              <h1>DLH KABUPATEN SIDOARJO</h1>
              <p className="dlhk-hero-lead">
                Profil resmi kelembagaan, arah kebijakan lingkungan, serta video
                dokumentasi pelayanan dan pengelolaan lingkungan hidup di
                Kabupaten Sidoarjo.
              </p>
            </div>

            <div className="dlhk-hero-video-card">
              <div className="dlhk-video-frame">
                <iframe
                  className="dlhk-hero-video"
                  src="https://www.youtube.com/embed/1OSmOJdGQ4s?rel=0&modestbranding=1"
                  title="Profil Dinas Lingkungan Hidup dan Kebersihan Kabupaten Sidoarjo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <span className="dlhk-video-caption">
                Video Profil Resmi DLHK Kabupaten Sidoarjo
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Bawah: 2 Kolom */}
      <section id="visi-misi" className="dlhk-body-section">
        <div className="dlhk-container">
          <div className="dlhk-grid">
            {/* Kolom Kiri */}
            <div className="dlhk-left-col">
              <span className="dlhk-eyebrow">PROFIL INSTANSI RESMI</span>
              <h2>Komitmen Pengelolaan Lingkungan Kabupaten Sidoarjo</h2>
              <p className="dlhk-desc">
                Informasi kelembagaan pada halaman ini merujuk pada profil resmi
                Dinas Lingkungan Hidup dan Kebersihan (DLHK) Kabupaten Sidoarjo,
                serta terhubung dengan ekosistem pemantauan dan pelaporan residu
                kemasan pada aplikasi SI-RESIK.
              </p>

              <div id="tujuan-sasaran" className="dlhk-highlight-box">
                <h3>TUJUAN</h3>
                <p className="dlhk-goal-text">
                  Meningkatkan Kualitas Lingkungan Hidup
                </p>

                <h4>SASARAN</h4>
                <ul className="dlhk-sasaran-list">
                  <li>Meningkatnya Pemenuhan Baku Mutu Air dan Udara</li>
                  <li>Meningkatnya Kebersihan dan Keindahan di Kabupaten Sidoarjo</li>
                </ul>
              </div>

              <div className="dlhk-left-footer">
                <Link to="/" className="dlhk-back-link">
                  <span className="dlhk-back-link-arrow" aria-hidden="true">
                    &larr;
                  </span>
                  <span>Kembali ke Beranda</span>
                </Link>
              </div>
            </div>

            {/* Kolom Kanan: Kartu Visi, Misi, dan Motto */}
            <div className="dlhk-right-col">
              <article className="dlhk-info-card">
                <div className="dlhk-card-header">
                  <h3>VISI</h3>
                </div>
                <p>
                  Terwujudnya Kabupaten Sidoarjo yang Sejahtera, Maju,
                  Berkarakter dan Berkelanjutan
                </p>
              </article>

              <article className="dlhk-info-card">
                <div className="dlhk-card-header">
                  <h3>MISI</h3>
                </div>
                <p>
                  Membangun Infrastruktur Ekonomi dan Sosial yang Modern dan
                  Berkeadilan dengan Memperhatikan Keberlanjutan Lingkungan
                </p>
              </article>

              <article className="dlhk-info-card is-accent">
                <div className="dlhk-card-header">
                  <h3>MOTTO</h3>
                </div>
                <p className="dlhk-motto-quote">
                  &ldquo;Clean Inside, Green Outside&rdquo;
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default DlhkProfilePage;