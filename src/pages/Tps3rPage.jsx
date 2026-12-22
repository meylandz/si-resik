import React from 'react';
import { Link } from 'react-router-dom';
import './Tps3rPage.css';
import tps3rMekarsari from '../assets/tps3r-mekarsari.jpg';

const Tps3rPage = () => {
  return (
    <main className="tpa-page">
      {/* Bagian Atas: Hero Banner Cokelat Tua */}
      <section className="tpa-hero">
        <div className="tpa-hero-inner">
          <div className="tpa-hero-copy">
            <div className="tpa-hero-badge-row">
              <div className="tpa-hero-meta">
                <span>TPS3R / TPST MEKARSARI</span>
                <strong>DESA KUREKSARI &bull; KEC. WARU, SIDOARJO</strong>
              </div>
            </div>

            <h1 className="tpa-hero-title">TPS3R MEKARSARI</h1>
            <p className="tpa-hero-desc">
              TPS3R Mekarsari Desa Kureksari (sebelumnya juga tercatat dengan
              nama TPST Mekarsari) adalah unit pengolahan sampah tingkat desa
              yang dikelola Pemerintah Desa Kureksari, Kecamatan Waru, Kabupaten
              Sidoarjo, untuk menangani timbulan sampah domestik dan komersial
              dari kawasan perumahan Delta Sari Indah serta pemukiman warga Desa
              Kureksari.
            </p>
          </div>

          <figure className="tpa-hero-visual">
            <img
              src={tps3rMekarsari}
              alt="TPS3R Mekarsari Desa Kureksari, Kecamatan Waru, Kabupaten Sidoarjo"
            />
            <figcaption>
              Jl. Delta Sari Indah No. 7 Blok AA, Dusun Koreksari, Desa
              Kureksari, Kec. Waru, Sidoarjo 61256
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Bagian Bawah: Detail Operasional & 3 Kartu Ringkasan */}
      <section className="tpa-content-section">
        <div className="tpa-content-inner">
          <div className="tpa-left-col">
            <span className="tpa-eyebrow">
              IDENTITAS, KELEMBAGAAN &amp; ALUR OPERASIONAL
            </span>
            <h2>Profil Lengkap TPS3R Mekarsari Desa Kureksari</h2>
            <p className="tpa-lead">
              Inisiatif Pemerintah Desa Kureksari melalui Bantuan Keuangan
              Pemkab Sidoarjo dan Peraturan Desa Kureksari Nomor 2 Tahun 2022
              untuk mengolah sampah berbasis prinsip 3R serta menekan volume
              residu sebelum diangkut ke TPA Jabon (Griyomulyo).
            </p>

            <div className="tpa-info-panel">
              <div className="tpa-info-group">
                <h3>IDENTITAS &amp; KELEMBAGAAN</h3>
                <ul className="tpa-facility-list">
                  <li>
                    <strong>Nama Resmi:</strong> TPS3R Mekarsari Desa Kureksari
                    (dalam dokumen perencanaan juga disebut TPST Mekarsari).
                  </li>
                  <li>
                    <strong>Lokasi Fisik:</strong> Jl. Delta Sari Indah No. 7
                    Blok AA, Dusun Koreksari, Desa Kureksari, Kec. Waru,
                    Kabupaten Sidoarjo, Jawa Timur 61256.
                  </li>
                  <li>
                    <strong>Landasan &amp; Pengelolaan:</strong> Program inisiatif
                    Pemerintah Desa Kureksari dari Bantuan Keuangan Pemkab
                    Sidoarjo dan regulasi Peraturan Desa Kureksari Nomor 2 Tahun
                    2022.
                  </li>
                  <li>
                    <strong>Struktur Pengurus Harian:</strong> Daftar nama
                    pengurus KSM atau operator teknis tidak dipublikasikan
                    secara terbuka di kanal daring; koordinasi kelembagaan
                    berada di bawah naungan Pemerintah Desa Kureksari.
                  </li>
                </ul>
              </div>

              <div className="tpa-info-group">
                <h3>ALUR KERJA &amp; FASILITAS OPERASIONAL</h3>
                <ul className="tpa-facility-list">
                  <li>
                    <strong>Tahapan Pengolahan:</strong> Sampah dikumpulkan dari
                    rumah warga menuju fasilitas untuk dipilah antara material
                    organik (bahan kompos), material anorganik bernilai
                    ekonomis (daur ulang), dan sampah residu.
                  </li>
                  <li>
                    <strong>Sarana Pendukung:</strong> Hanggar beratap untuk
                    pemilahan dan penyimpanan material, mesin pencacah, serta
                    alat pembakar residu guna menekan volume sampah akhir
                    sebelum diangkut menuju TPA Jabon (Griyomulyo).
                  </li>
                  <li>
                    <strong>Kanal Informasi:</strong> Dokumentasi operasional
                    harian dan sosialisasi dapat dipantau melalui Instagram
                    resmi <strong>@tps3r_kureksari</strong>.
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/" className="tpa-back-link">
              <span className="tpa-back-link-arrow" aria-hidden="true">
                &larr;
              </span>
              <span>Kembali ke Beranda</span>
            </Link>
          </div>

          <aside
            className="tpa-right-col"
            aria-label="Spesifikasi Teknis dan Karakteristik Sampah"
          >
            <article className="tpa-stat-card is-sage">
              <h3>LUAS LAHAN</h3>
              <p>
                Berdasarkan kajian teknis Digital Library UINSA, total area
                lahan sekitar <strong>560 m&sup2;</strong> (memenuhi standar
                minimal TPS3R &gt;200 m&sup2;), dengan luas bangunan eksisting
                awal <strong>210 m&sup2;</strong> dan perencanaan pengembangan
                menjadi <strong>474,6 m&sup2;</strong>.
              </p>
            </article>

            <article className="tpa-stat-card is-olive">
              <h3>KOMPOSISI &amp; DENSITAS SAMPAH</h3>
              <p>
                Dominasi sampah masuk berupa sampah organik sebesar{' '}
                <strong>58%</strong>, dengan rata-rata densitas sampah{' '}
                <strong>264,53 kg/m&sup3;</strong> serta timbulan per kapita
                rata-rata <strong>0,163 kg/jiwa/hari</strong>.
              </p>
            </article>

            <article className="tpa-stat-card is-slate">
              <h3>KAPASITAS &amp; BEBAN LAYANAN</h3>
              <p>
                Melayani ribuan pelanggan rumah tangga dan unit usaha di Desa
                Kureksari serta Perumahan Delta Sari. Volume sampah rata-rata{' '}
                <strong>8–10 ton/hari</strong> pada hari biasa dan dapat
                menembus <strong>12–14 ton/hari</strong> saat masa puncak
                seperti pasca-Lebaran.
              </p>
            </article>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default Tps3rPage;