import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  const fiturList = [
    {
      judul: 'Deteksi Otomatis Real-Time',
      deskripsi:
        'Mengenali berbagai merek dan jenis bungkus produk minuman kemasan secara cepat melalui kamera maupun unggahan gambar/video.',
      ikon: '🔍',
    },
    {
      judul: 'Counting & Klasifikasi Merek',
      deskripsi:
        'Menghitung jumlah setiap bungkus produk minuman secara akurat dan mengelompokkannya berdasarkan kategori merek.',
      ikon: '📊',
    },
    {
      judul: 'Rekapitulasi & Audit Sampah',
      deskripsi:
        'Menyajikan data hasil perhitungan ke dalam ringkasan statistik yang rapi untuk mendukung pelaporan dan pengelolaan lingkungan.',
      ikon: '♻️',
    },
  ];

  return (
    <section id="selengkapnya" className="about-section">
      <div className="about-container">
        {/* Header Bagian Kedua */}
        <div className="about-header">
          <span className="about-badge">Tentang SI-RESIK</span>
          <h2 className="about-title">
            Inovasi Pengelolaan & Audit Sampah Kemasan Minuman
          </h2>
          <p className="about-subtitle">
            <strong>SI-RESIK</strong> memadukan teknologi kecerdasan buatan (Computer Vision)
            dengan kearifan lokal untuk membantu proses identifikasi dan penghitungan limbah
            bungkus produk minuman secara efisien, transparan, dan terukur.
          </p>
        </div>

        {/* Kartu 3 Fitur Utama */}
        <div id="fitur" className="features-grid">
          {fiturList.map((item, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{item.ikon}</div>
              <h3 className="feature-title">{item.judul}</h3>
              <p className="feature-desc">{item.deskripsi}</p>
            </div>
          ))}
        </div>

        {/* Tombol Aksi Menuju Fitur Deteksi */}
        <div className="about-cta">
          <a href="#deteksi" className="btn-mulai-deteksi">
            Coba Deteksi Sekarang
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;