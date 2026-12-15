# Ringkasan Project React: SI-RESIK
Web aplikasi deteksi dan counting bungkus produk minuman bernuansa wayang dan mega mendung.

## Riwayat Pengerjaan:
1. Setup project React + Vite (`si-resik`) + Google Fonts (`Cinzel Decorative` & `Lora`).
2. Reset layout layar penuh desktop (`100vh`) di `src/index.css`.
3. Membuat `HeroSection` (`src/components/HeroSection.jsx` & `.css`):
   - Background utama (`bg-hero.png`) + animasi awan berjalan (`awan-jalan.png`).
   - Ornamen kayu pojok kiri & kanan atas (`ornamen-kiri.png`, `ornamen-kanan.png`).
   - Navbar kanan atas (`Beranda`, `Tentang`, `Fitur`, tombol `Mulai Deteksi`).
   - Konten tengah: ornamen atas (`ornamen-atas.png`), judul "Deteksi dan Counting Bungkus Produk Minuman", tombol "Selengkapnya", dan panah bawah (`panah-bawah.png`).
   - Karakter wayang petugas kebersihan kiri & kanan (`wayang-kiri.png`, `wayang-kanan.png`).
   - Awan bawah (`awan-bawah-kiri.png`, `awan-bawah-kanan.png`) di belakang ornamen kayu pojok bawah (`ornamen-bawah-kiri.png`, `ornamen-bawah-kanan.png`).
4. Membuat `AboutSection` (`src/components/AboutSection.jsx` & `.css`) berisi 3 kartu fitur utama.
5. Menggabungkan komponen di `src/App.jsx`.

## Daftar File & Aset di Folder src:
- src\App.css
- src\App.jsx
- src\index.css
- src\main.jsx
- src\assets\awan-bawah-kanan.png
- src\assets\awan-bawah-kiri.png
- src\assets\awan-jalan.png
- src\assets\bg-hero.png
- src\assets\Gemini_Generated_Image_gi53ehgi53ehgi53 1.png
- src\assets\Gemini_Generated_Image_ugitdkugitdkugit 1.png
- src\assets\hero.png
- src\assets\ornamen-atas.png
- src\assets\ornamen-bawah-kanan.png
- src\assets\ornamen-bawah-kiri.png
- src\assets\ornamen-kanan.png
- src\assets\ornamen-kiri.png
- src\assets\panah-bawah.png
- src\assets\react.svg
- src\assets\vite.svg
- src\assets\wayang-kanan.png
- src\assets\wayang-kiri.png
- src\components\AboutSection.css
- src\components\AboutSection.jsx
- src\components\HeroSection.css
- src\components\HeroSection.jsx

## Kode Tampilan Saat Ini:

### File: index.html
```
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Lora:wght@500;600&display=swap" rel="stylesheet">
    <title>si-resik</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

```

### File: src/index.css
```
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

html,
body,
#root {
  width: 100%;
  min-height: 100vh;
  display: block;
  overflow-x: hidden;
  background-color: #f4eedc;
}
```

### File: src/App.jsx
```
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';

function App() {
  return (
    <>
      <HeroSection />
      <AboutSection />
    </>
  );
}

export default App;
```

### File: src/components/HeroSection.jsx
```
import React from 'react';
import './HeroSection.css';

import bgHero from '../assets/bg-hero.png';
import wayangKiri from '../assets/wayang-kiri.png';
import wayangKanan from '../assets/wayang-kanan.png';
import ornamenAtas from '../assets/ornamen-atas.png';
import ornamenKiri from '../assets/ornamen-kiri.png';
import ornamenKanan from '../assets/ornamen-kanan.png';
import panahBawah from '../assets/panah-bawah.png';
import awanBawahKiri from '../assets/awan-bawah-kiri.png';
import awanBawahKanan from '../assets/awan-bawah-kanan.png';
import ornamenBawahKiri from '../assets/ornamen-bawah-kiri.png';
import ornamenBawahKanan from '../assets/ornamen-bawah-kanan.png';
import awanJalan from '../assets/awan-jalan.png';

const HeroSection = () => {
  return (
    <section
      className="hero-container"
      style={{ backgroundImage: `url(${bgHero})` }}
    >
      {/* 0. Awan Mega Mendung Berjalan di Langit */}
      <div className="moving-clouds-layer" aria-hidden="true">
        <img src={awanJalan} alt="" className="moving-cloud cloud-1" />
        <img src={awanJalan} alt="" className="moving-cloud cloud-2" />
        <img src={awanJalan} alt="" className="moving-cloud cloud-3" />
      </div>

      {/* 1. Ornamen Ukiran Pojok Kiri & Kanan Atas */}
      <img
        src={ornamenKiri}
        alt="Ornamen Atas Kiri"
        className="corner-ornament-top corner-top-left"
      />
      <img
        src={ornamenKanan}
        alt="Ornamen Atas Kanan"
        className="corner-ornament-top corner-top-right"
      />

      {/* 2. Navigasi Atas */}
      <header className="hero-navbar">
        <nav className="nav-menu">
          <a href="#beranda" className="nav-link">Beranda</a>
          <a href="#tentang" className="nav-link">Tentang</a>
          <a href="#fitur" className="nav-link">Fitur</a>
          <a href="#deteksi" className="nav-btn-pill">Mulai Deteksi</a>
        </nav>
      </header>

      {/* 3. Konten Utama di Tengah */}
      <main className="hero-content">
        <img
          src={ornamenAtas}
          alt="Ornamen Ukiran Atas"
          className="hero-ornament-top"
        />

        <h1 className="hero-title">
          Deteksi dan Counting <br />
          Bungkus Produk Minuman
        </h1>

        <a href="#selengkapnya" className="btn-selengkapnya">
          Selengkapnya
        </a>

        <a href="#selengkapnya" className="scroll-indicator" aria-label="Gulir ke bawah">
          <img src={panahBawah} alt="Panah ke bawah" />
        </a>
      </main>

      {/* 4. Ilustrasi Karakter Wayang Kiri & Kanan */}
      <img
        src={wayangKiri}
        alt="Petugas Kebersihan Wayang Kiri"
        className="character character-left"
      />
      <img
        src={wayangKanan}
        alt="Petugas Kebersihan Wayang Kanan"
        className="character character-right"
      />

      {/* 5. Awan Mega Mendung di Belakang Ornamen Kayu Bawah */}
      <img
        src={awanBawahKiri}
        alt="Awan Bawah Kiri"
        className="cloud-ornament-bottom cloud-bottom-left"
      />
      <img
        src={awanBawahKanan}
        alt="Awan Bawah Kanan"
        className="cloud-ornament-bottom cloud-bottom-right"
      />

      {/* 6. Ornamen Ukiran Kayu Pojok Kiri & Kanan Bawah */}
      <img
        src={ornamenBawahKiri}
        alt="Ornamen Bawah Kiri"
        className="corner-ornament-bottom corner-bottom-left"
      />
      <img
        src={ornamenBawahKanan}
        alt="Ornamen Bawah Kanan"
        className="corner-ornament-bottom corner-bottom-right"
      />
    </section>
  );
};

export default HeroSection;

```

### File: src/components/HeroSection.css
```
.hero-container {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  font-family: 'Lora', serif;
}

/* --- Awan Berjalan di Langit (z-index: 4, di belakang karakter & teks) --- */
.moving-clouds-layer {
  position: absolute;
  inset: 0;
  z-index: 4;
  pointer-events: none;
  overflow: hidden;
}

.moving-cloud {
  position: absolute;
  left: 0;
  height: auto;
  object-fit: contain;
  will-change: transform;
}

/* Awan 1: Atas kiri bergerak perlahan ke kanan */
.cloud-1 {
  top: 10%;
  width: clamp(220px, 22vw, 340px);
  opacity: 0.9;
  animation: driftRight 48s linear infinite;
  animation-delay: -12s;
}

/* Awan 2: Sedikit lebih rendah, dibalik horizontal, bergerak ke kiri */
.cloud-2 {
  top: 24%;
  width: clamp(180px, 18vw, 280px);
  opacity: 0.85;
  animation: driftLeft 58s linear infinite;
  animation-delay: -24s;
}

/* Awan 3: Ukuran lebih kecil di bagian tengah atas, bergerak ke kanan */
.cloud-3 {
  top: 16%;
  width: clamp(140px, 14vw, 210px);
  opacity: 0.72;
  animation: driftRight 68s linear infinite;
  animation-delay: -38s;
}

@keyframes driftRight {
  0% {
    transform: translateX(-360px);
  }
  100% {
    transform: translateX(calc(100vw + 360px));
  }
}

@keyframes driftLeft {
  0% {
    transform: translateX(calc(100vw + 360px)) scaleX(-1);
  }
  100% {
    transform: translateX(-360px) scaleX(-1);
  }
}

/* --- Ornamen Ukiran Pojok Kiri & Kanan Atas --- */
.corner-ornament-top {
  position: absolute;
  top: 0;
  width: clamp(240px, 28vw, 420px);
  height: auto;
  z-index: 12;
  pointer-events: none;
  object-fit: contain;
}

.corner-top-left {
  left: 0;
}

.corner-top-right {
  right: 0;
}

/* --- Navigasi Pojok Kanan Atas --- */
.hero-navbar {
  position: absolute;
  top: 0;
  right: 0;
  width: 100%;
  padding: 20px 48px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  z-index: 30;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 44px;
}

.nav-link {
  color: #ffffff;
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 500;
  text-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);
  transition: color 0.2s ease, transform 0.2s ease;
}

.nav-link:hover {
  color: #ffe6a7;
  transform: translateY(-1px);
}

.nav-btn-pill {
  background-color: #f6ead4;
  color: #2b1405;
  border: 2px solid #7d4e24;
  padding: 8px 46px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.3rem;
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.2);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.nav-btn-pill:hover {
  background-color: #fff6e5;
  transform: translateY(-2px);
}

/* --- Konten Utama di Tengah --- */
.hero-content {
  position: relative;
  z-index: 25;
  width: 100%;
  max-width: 900px;
  padding: 36px 24px 0 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero-ornament-top {
  display: block;
  width: clamp(230px, 25vw, 350px);
  height: auto;
  margin-bottom: 6px;
  object-fit: contain;
}

.hero-title {
  font-family: 'Cinzel Decorative', serif;
  font-size: clamp(2rem, 3.3vw, 3.4rem);
  color: #361a07;
  line-height: 1.18;
  margin-bottom: 28px;
  font-weight: 700;
}

/* Tombol Selengkapnya */
.btn-selengkapnya {
  display: inline-block;
  background-color: #4b2309;
  color: #f4e6cc;
  border: 5px solid #f2e5cb;
  padding: 8px 72px;
  border-radius: 999px;
  font-size: 1.4rem;
  font-weight: 500;
  text-decoration: none;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.btn-selengkapnya:hover {
  background-color: #633010;
  transform: translateY(-2px);
}

/* Ikon Panah Hijau di Bawah Tombol */
.scroll-indicator {
  margin-top: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: bounce 2s infinite;
}

.scroll-indicator img {
  width: 54px;
  height: auto;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}

/* --- Karakter Wayang Menempel Tepi Kiri & Kanan --- */
.character {
  position: absolute;
  bottom: 0;
  height: 64vh;
  max-height: 540px;
  min-height: 320px;
  width: auto;
  z-index: 10;
  pointer-events: none;
  object-fit: contain;
}

.character-left {
  left: 0;
  bottom: 5%;
}

.character-right {
  right: 0;
  bottom: 3%;
}

/* --- Awan di Belakang Ornamen Kayu Bawah (z-index: 9) --- */
.cloud-ornament-bottom {
  position: absolute;
  bottom: 0;
  width: clamp(360px, 46vw, 680px);
  height: auto;
  z-index: 9;
  pointer-events: none;
  object-fit: contain;
}

.cloud-bottom-left {
  left: 0;
}

.cloud-bottom-right {
  right: 0;
}

/* --- Ornamen Ukiran Kayu Pojok Kiri & Kanan Bawah (z-index: 12) --- */
.corner-ornament-bottom {
  position: absolute;
  bottom: 0;
  width: clamp(320px, 42vw, 620px);
  height: auto;
  z-index: 12;
  pointer-events: none;
  object-fit: contain;
}

.corner-bottom-left {
  left: 0;
}

.corner-bottom-right {
  right: 0;
}

```

### File: src/components/AboutSection.jsx
```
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
```

### File: src/components/AboutSection.css
```
.about-section {
  width: 100%;
  background-color: #f4eedc;
  background-image: radial-gradient(#dcd3b8 1px, transparent 1px);
  background-size: 24px 24px;
  padding: 96px 64px;
  font-family: 'Lora', serif;
  color: #3b1e08;
  border-top: 6px solid #6b3e19;
}

.about-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.about-header {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 56px auto;
}

.about-badge {
  display: inline-block;
  background-color: #dce4c9;
  color: #3a4f24;
  border: 1px solid #8fa372;
  padding: 6px 20px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  margin-bottom: 16px;
}

.about-title {
  font-family: 'Cinzel Decorative', serif;
  font-size: clamp(1.8rem, 2.6vw, 2.4rem);
  color: #3b1e08;
  line-height: 1.35;
  margin-bottom: 18px;
}

.about-subtitle {
  font-size: 1.05rem;
  line-height: 1.75;
  color: #57381e;
}

/* 3 Kolom Rapi di Desktop */
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  margin-bottom: 56px;
}

.feature-card {
  background-color: #fbf7ec;
  border: 2px solid #c59b63;
  border-radius: 18px;
  padding: 36px 28px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 8px 20px rgba(59, 30, 8, 0.08);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 26px rgba(59, 30, 8, 0.14);
}

.feature-icon {
  font-size: 2.3rem;
  width: 68px;
  height: 68px;
  margin-bottom: 20px;
  background-color: #e6ecd8;
  border: 2px solid #8fa372;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #3b1e08;
  margin-bottom: 12px;
}

.feature-desc {
  font-size: 0.96rem;
  line-height: 1.65;
  color: #5c3d22;
}

.about-cta {
  text-align: center;
}

.btn-mulai-deteksi {
  display: inline-block;
  background-color: #4a230a;
  color: #f5e6c8;
  border: 2px solid #c9975b;
  padding: 14px 44px;
  border-radius: 999px;
  font-size: 1.05rem;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn-mulai-deteksi:hover {
  background-color: #633010;
  transform: translateY(-2px);
}

@media (max-width: 960px) {
  .about-section {
    padding: 72px 24px;
  }

  .features-grid {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin: 0 auto 48px auto;
  }
}
```

