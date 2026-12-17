import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './TpaProfilePage.css';
import logoTpa from '../assets/logo-tpa.png';
import fotoTpa from '../assets/tpa-griyo-mulyo.jpg';

const TpaProfilePage = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <main className="tpa-page">
      {/* Bagian Atas: Hero Cokelat + Foto Operasional TPA Griyo Mulyo */}
      <section className="tpa-hero">
        <div className="tpa-container">
          <div className="tpa-hero-grid">
            <div className="tpa-hero-info">
              <div className="tpa-hero-brand-row">
                <div className="tpa-hero-emblem" aria-label="Logo TPA Griyo Mulyo">
                  <img src={logoTpa} alt="Logo TPA Griyo Mulyo" />
                </div>
                <div className="tpa-hero-titles">
                  <span className="tpa-hero-kicker">
                    TEMPAT PEMROSESAN AKHIR
                  </span>
                  <span className="tpa-hero-subkicker">
                    KABUPATEN SIDOARJO &bull; JABON
                  </span>
                </div>
              </div>

              <h1>TPA GRIYO MULYO</h1>
              <p className="tpa-hero-lead">
                Satu-satunya Tempat Pemrosesan Akhir sampah di Kabupaten
                Sidoarjo yang berlokasi di Desa Kalisogo, Kecamatan Jabon,
                menerima sekitar 550–600 ton sampah per hari (~205.400 ton per
                tahun) dengan estimasi sisa usia pakai sekitar 6 tahun jika
                tidak ada pengurangan dari hulu.
              </p>
            </div>

            <div className="tpa-hero-photo-card">
              <div className="tpa-photo-frame">
                <img
                  src={fotoTpa}
                  alt="Operasional TPA Griyo Mulyo Kabupaten Sidoarjo"
                  className="tpa-hero-photo"
                />
              </div>
              <span className="tpa-photo-caption">
                Area Operasional TPA Griyo Mulyo, Desa Kalisogo, Kecamatan Jabon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian Bawah: 2 Kolom (Kiri: Profil & Sistem Operasional | Kanan: Kartu Info) */}
      <section className="tpa-body-section">
        <div className="tpa-container">
          <div className="tpa-grid">
            {/* Kolom Kiri */}
            <div className="tpa-left-col">
              <span className="tpa-eyebrow">PROFIL &amp; SISTEM OPERASIONAL</span>
              <h2>Pengelolaan Akhir &amp; Dorongan Pengurangan dari Hulu</h2>
              <p className="tpa-desc">
                TPA Griyo Mulyo melayani pengangkutan dan pemrosesan akhir
                sampah dari seluruh wilayah Kabupaten Sidoarjo, dengan
                penyumbang volume terbesar seperti Kecamatan Sidoarjo, Taman,
                Krian, dan Waru.
              </p>

              <div className="tpa-highlight-box">
                <h3>LOKASI</h3>
                <p className="tpa-goal-text">
                  Desa Kalisogo, Kecamatan Jabon, Kabupaten Sidoarjo
                </p>

                <h4>SISTEM &amp; FASILITAS</h4>
                <ul className="tpa-detail-list">
                  <li>
                    Pendekatan <strong>sanitary landfill</strong>
                  </li>
                  <li>
                    Dilengkapi <strong>sorting plant</strong>,{' '}
                    <strong>composting plant</strong>,{' '}
                    <strong>leachate treatment plant</strong>, dan{' '}
                    <strong>wetland pond</strong>
                  </li>
                  <li>
                    Inovasi pengolahan lindi (<strong>Eco Lindi</strong>) serta
                    sistem pembayaran elektronik
                  </li>
                </ul>
              </div>

              <div className="tpa-left-footer">
                <Link to="/" className="tpa-back-link">
                  &larr; Kembali ke Beranda
                </Link>
              </div>
            </div>

            {/* Kolom Kanan: Kartu Ringkasan & Kebijakan Terkini */}
            <div className="tpa-right-col">
              <article className="tpa-info-card is-accent">
                <div className="tpa-card-header">
                  <h3>KAPASITAS &amp; USIA PAKAI</h3>
                </div>
                <p>
                  Menerima sekitar <strong>550–600 ton sampah/hari</strong>{' '}
                  (~205.400 ton/tahun) dengan estimasi sisa usia pakai sekitar{' '}
                  <strong>6 tahun</strong> tanpa pengurangan sampah dari hulu.
                </p>
              </article>

              <article className="tpa-info-card">
                <div className="tpa-card-header">
                  <h3>DORONGAN PENGURANGAN DARI HULU</h3>
                </div>
                <p>
                  Pemkab Sidoarjo mendorong penguatan TPS 3R di tingkat
                  desa/kecamatan serta kerja sama lintas sektor (pasar, hotel,
                  dan restoran) agar sampah yang masuk ke TPA hanya berupa
                  residu terolah dan usia TPA dapat diperpanjang hingga{' '}
                  <strong>10–20 tahun</strong>.
                </p>
              </article>

              <article className="tpa-info-card">
                <div className="tpa-card-header">
                  <h3>BANTUAN SOSIAL WARGA SEKITAR</h3>
                </div>
                <p>
                  Pemkab Sidoarjo menyalurkan bantuan kompensasi bagi sekitar{' '}
                  <strong>3.900 kepala keluarga</strong> di empat desa sekitar
                  TPA serta dukungan bantuan bagi warga sekitar dan pemulung.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TpaProfilePage;