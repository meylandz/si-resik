import React, { useRef, useState, useEffect } from 'react';
import './HeroSection.css';

import bgHero from '../assets/bg-hero.png';
import gapuraImg from '../assets/gapura.png';
import wayangKiri from '../assets/wayang-kiri.png';
import wayangKiriGerak1 from '../assets/wayang-kiri-gerak-1.png';
import wayangKiriGerak2 from '../assets/wayang-kiri-gerak-2.png';
import wayangKanan from '../assets/wayang-kanan.png';
import wayangKananGerak1 from '../assets/wayang-kanan-gerak-1.png';
import wayangKananGerak2 from '../assets/wayang-kanan-gerak-2.png';
import ornamenAtas from '../assets/ornamen-atas.png';
import kiriTulisan from '../assets/kiri-tulisan.png';
import kananTulisan from '../assets/kanan-tulisan.png';
import ornamenKiri from '../assets/ornamen-kiri.png';
import ornamenKanan from '../assets/ornamen-kanan.png';
import panahBawah from '../assets/panah-bawah.png';
import awanBawahKiri from '../assets/awan-bawah-kiri.png';
import awanBawahKanan from '../assets/awan-bawah-kanan.png';
import ornamenBawahKiri from '../assets/ornamen-bawah-kiri.png';
import ornamenBawahKanan from '../assets/ornamen-bawah-kanan.png';
import awanJalan from '../assets/awan-jalan.png';

/* Bingkai Ukiran Kayu Jawa & Kertas Lontar (Vector SVG Presisi) */
const JavaneseCarvedFrame = ({ side = 'left' }) => {
  const gradPrefix = `wood-${side}`;
  return (
    <svg
      className={`carved-frame-svg ${side === 'right' ? 'mirror-frame' : ''}`}
      viewBox="0 0 640 360"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${gradPrefix}-outer`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a86228" />
          <stop offset="45%" stopColor="#7c4116" />
          <stop offset="100%" stopColor="#4c2308" />
        </linearGradient>
        <linearGradient id={`${gradPrefix}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f3c778" />
          <stop offset="50%" stopColor="#c98438" />
          <stop offset="100%" stopColor="#7c4214" />
        </linearGradient>
        <radialGradient id={`${gradPrefix}-parchment`} cx="50%" cy="48%" r="62%">
          <stop offset="0%" stopColor="#f8edd6" />
          <stop offset="72%" stopColor="#edd8b4" />
          <stop offset="100%" stopColor="#dcc092" />
        </radialGradient>
        <filter id={`${gradPrefix}-shadow`} x="-8%" y="-8%" width="116%" height="116%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#231003" floodOpacity="0.45" />
        </filter>
      </defs>

      <g filter={`url(#${gradPrefix}-shadow)`}>
        <rect x="22" y="44" width="576" height="292" rx="18" fill={`url(#${gradPrefix}-outer)`} stroke="#331504" strokeWidth="3.5" />
        <rect x="32" y="54" width="556" height="272" rx="13" fill="none" stroke={`url(#${gradPrefix}-gold)`} strokeWidth="4" />
        <rect x="40" y="62" width="540" height="256" rx="9" fill={`url(#${gradPrefix}-parchment)`} stroke="#4d2409" strokeWidth="2.5" />
        <rect x="46" y="68" width="528" height="244" rx="6" fill="none" stroke="#9c622b" strokeWidth="1" strokeDasharray="6 3" opacity="0.65" />

        <g transform="translate(310, 44)">
          <path d="M-92,4 C-72,-14 -45,-12 -28,2 C-22,-18 -10,-32 0,-38 C10,-32 22,-18 28,2 C45,-12 72,-14 92,4 C68,10 42,10 24,6 L-24,6 C-42,10 -68,10 -92,4 Z" fill={`url(#${gradPrefix}-gold)`} stroke="#3a1805" strokeWidth="2.5" />
          <path d="M-14,-4 C-14,-20 -5,-30 0,-34 C5,-30 14,-20 14,-4 C6,-1 -6,-1 -14,-4 Z" fill="#f7d38c" stroke="#4c2308" strokeWidth="2" />
          <circle cx="0" cy="-14" r="4" fill="#8b4918" />
          <path d="M-56,2 C-46,-10 -32,-8 -24,2 M56,2 C46,-10 32,-8 24,2" fill="none" stroke="#4c2308" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g transform="translate(592, 52)">
          <path d="M-38,-6 C-12,-18 22,-10 26,16 C30,36 12,50 -4,44 C-16,39 -18,24 -8,18 C0,14 10,20 7,28" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M14,34 C30,44 32,68 16,78 C4,85 -10,76 -6,64" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        <g transform="translate(600, 190)">
          <path d="M-6,-42 C18,-36 26,-12 10,0 C26,12 18,36 -6,42 C-12,24 -12,-24 -6,-42 Z" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" />
          <circle cx="6" cy="0" r="4.5" fill="#592b0b" />
        </g>

        <g transform="translate(592, 326)">
          <path d="M-42,8 C-14,22 22,14 26,-14 C30,-34 12,-48 -4,-42 C-16,-37 -18,-22 -8,-16 C0,-12 10,-18 7,-26" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M-46,6 C-64,22 -88,18 -94,2 C-98,-10 -86,-20 -76,-14" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        <path d="M16,72 C6,52 22,34 42,40 C54,44 54,58 44,62" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16,308 C6,328 22,346 42,340 C54,336 54,322 44,318" fill={`url(#${gradPrefix}-gold)`} stroke="#361604" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
};

const HeroSection = () => {
  const heroRef = useRef(null);
  const gateTimerRef = useRef(null);

  // 'closed' = gapura tampil di depan | 'entering' = animasi maju menembus gapura | 'entered' = sudah masuk web
  const [gateState, setGateState] = useState('closed');
  const [activeWayang, setActiveWayang] = useState(null);

  const isLeftHovered = activeWayang === 'left';
  const isRightHovered = activeWayang === 'right';
  const hasWayangFocus = gateState === 'entered' && activeWayang !== null;

  useEffect(() => {
    return () => {
      if (gateTimerRef.current) clearTimeout(gateTimerRef.current);
    };
  }, []);

  const handleEnterGate = () => {
    if (gateState !== 'closed') return;
    setGateState('entering');
    gateTimerRef.current = setTimeout(() => {
      setGateState('entered');
    }, 1250);
  };

  const handleScrollSelengkapnya = (e) => {
    e.preventDefault();
    window.dispatchEvent(new Event('open-gunungan-section'));
  };

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    heroRef.current.style.setProperty('--mouse-x', x.toFixed(3));
    heroRef.current.style.setProperty('--mouse-y', y.toFixed(3));
  };

  const handleMouseLeave = () => {
    if (!heroRef.current) return;
    heroRef.current.style.setProperty('--mouse-x', '0');
    heroRef.current.style.setProperty('--mouse-y', '0');
    setActiveWayang(null);
  };

  const toggleWayangTouch = (side) => {
    if (gateState !== 'entered') return;
    setActiveWayang((prev) => (prev === side ? null : side));
  };

  return (
    <section
      id="beranda"
      ref={heroRef}
      className={`hero-container gate-${gateState} ${hasWayangFocus ? 'has-wayang-focus' : ''}`}
    >
      {/* Vignette Bingkai Dalam */}
      <div className="hero-diorama-vignette" aria-hidden="true" />

      {/* Panggung Utama 3D */}
      <div className="hero-3d-world">
        {/* DEPTH Z-1 (-140px): Background Jauh */}
        <div className="depth-layer depth-bg" aria-hidden="true">
          <div
            className="hero-bg-layer"
            style={{ backgroundImage: `url(${bgHero})` }}
          />
        </div>

        {/* DEPTH Z-2 (-90px): Kabut Atmosfer & Partikel Emas */}
        <div className="depth-layer depth-atmosphere" aria-hidden="true">
          <div className="hero-atmosphere-layer" />
          <div className="hero-light-motes" />
        </div>

        {/* DEPTH Z-3 (-45px): Awan Mega Mendung Melayang di Langit */}
        <div className="depth-layer depth-clouds" aria-hidden="true">
          <img src={awanJalan} alt="" className="cloud-corner-top cloud-corner-left" />
          <img src={awanJalan} alt="" className="cloud-corner-top cloud-corner-right" />
          <img src={awanJalan} alt="" className="moving-cloud cloud-1" />
          <img src={awanJalan} alt="" className="moving-cloud cloud-2" />
        </div>

        {/* Cahaya Sorot Tengah (Blencong Glow) */}
        <div className="hero-center-glow" aria-hidden="true" />

        {/* DEPTH Z-4 (+15px): Awan Mega Mendung Bawah */}
        <div className="depth-layer depth-bottom-clouds" aria-hidden="true">
          <img src={awanBawahKiri} alt="" className="cloud-ornament-bottom cloud-bottom-left" />
          <img src={awanBawahKanan} alt="" className="cloud-ornament-bottom cloud-bottom-right" />
        </div>

        {/* DEPTH Z-5 (+42px): Wayang Kiri + Text Box Ukiran Jawa */}
        <div
          className={`character-stage stage-left ${isLeftHovered ? 'is-hovered' : ''} ${isRightHovered ? 'is-dimmed' : ''}`}
          onMouseEnter={() => gateState === 'entered' && setActiveWayang('left')}
          onMouseLeave={() => setActiveWayang(null)}
          onClick={() => toggleWayangTouch('left')}
        >
          <span className="wayang-hint-badge hint-left" aria-hidden="true">
            <span className="hint-pulse-dot" />
            Tentang SI-RESIK
          </span>
          <div className="character-sway sway-left">
            <div className={`character character-left wayang-animated-box ${isLeftHovered ? 'is-hovered' : ''}`}>
              <img src={wayangKiri} alt="Petugas Kebersihan Wayang Kiri" className="wayang-pose wayang-pose-idle" />
              <img src={wayangKiriGerak1} alt="" aria-hidden="true" className="wayang-pose wayang-pose-frame1" />
              <img src={wayangKiriGerak2} alt="" aria-hidden="true" className="wayang-pose wayang-pose-frame2" />
            </div>
          </div>

          <aside
            className={`wayang-dialog-box left-dialog ${isLeftHovered ? 'is-visible' : ''}`}
            aria-hidden={!isLeftHovered}
          >
            <JavaneseCarvedFrame side="left" />
            <div className="wayang-dialog-content">
              <p className="dialog-lead">
                <strong>SI-RESIK (singkatan dari Sistem Ketertelusuran Residu Sampah Kemasan Sachet)</strong>
              </p>
              <p className="dialog-body">
                adalah nama produk utama inovasi ini yang berangkat dari kata bahasa Jawa &ldquo;resik&rdquo; yang berarti bersih setelah penulisan awalnya sempat menggunakan huruf beraksen &iacute; yang tidak sesuai ejaan Indonesia maupun Jawa. Nama ini mencerminkan upaya membersihkan cemaran sampah dari lingkungan dan terhubung langsung dengan laku <em>memasuh malaning bumi</em>, sementara EPR-Lens berperan sebagai mesin AI di balik sistemnya.
              </p>
            </div>
          </aside>
        </div>

        {/* DEPTH Z-5 (+42px): Wayang Kanan + Text Box Ukiran Jawa */}
        <div
          className={`character-stage stage-right ${isRightHovered ? 'is-hovered' : ''} ${isLeftHovered ? 'is-dimmed' : ''}`}
          onMouseEnter={() => gateState === 'entered' && setActiveWayang('right')}
          onMouseLeave={() => setActiveWayang(null)}
          onClick={() => toggleWayangTouch('right')}
        >
          <span className="wayang-hint-badge hint-right" aria-hidden="true">
            <span className="hint-pulse-dot" />
            Tentang EPR-Lens
          </span>
          <div className="character-sway sway-right">
            <div className={`character character-right wayang-animated-box ${isRightHovered ? 'is-hovered' : ''}`}>
              <img src={wayangKanan} alt="Petugas Kebersihan Wayang Kanan" className="wayang-pose wayang-pose-idle" />
              <img src={wayangKananGerak1} alt="" aria-hidden="true" className="wayang-pose wayang-pose-frame1" />
              <img src={wayangKananGerak2} alt="" aria-hidden="true" className="wayang-pose wayang-pose-frame2" />
            </div>
          </div>

          <aside
            className={`wayang-dialog-box right-dialog ${isRightHovered ? 'is-visible' : ''}`}
            aria-hidden={!isRightHovered}
          >
            <JavaneseCarvedFrame side="right" />
            <div className="wayang-dialog-content">
              <p className="dialog-lead">
                <strong>EPR-Lens (Extended Producer Responsibility Lens)</strong>
              </p>
              <p className="dialog-body">
                adalah mesin kecerdasan buatan berbasis <em>computer vision</em> (YOLOv8 &amp; OODGuard) di balik ekosistem SI-RESIK yang bertugas mendeteksi, mengklasifikasikan merek, serta menghitung residu bungkus produk minuman secara otomatis. Data hasil penghitungan tersebut menjadi dasar pelaporan tanggung jawab produsen dan audit kelestarian lingkungan.
              </p>
            </div>
          </aside>
        </div>

        {/* DEPTH Z-6 (+80px): Bingkai Ukiran Kayu Depan (Keempat Sudut) */}
        <div className="depth-layer depth-foreground-frame" aria-hidden="true">
          <img src={ornamenKiri} alt="" className="corner-ornament-top corner-top-left" />
          <img src={ornamenKanan} alt="" className="corner-ornament-top corner-top-right" />
          <img src={ornamenBawahKiri} alt="" className="corner-ornament-bottom corner-bottom-left" />
          <img src={ornamenBawahKanan} alt="" className="corner-ornament-bottom corner-bottom-right" />
        </div>

        {/* DEPTH Z-7 (+105px): Konten Utama Timbul di Tengah */}
        <main className="hero-content">
          <div className="stagger-item stagger-1">
            <img src={ornamenAtas} alt="Ornamen Ukiran Atas" className="hero-ornament-top" />
          </div>

          <div className="stagger-item stagger-2">
            <div className="hero-title-row">
              <img src={kiriTulisan} alt="" aria-hidden="true" className="hero-title-ornament ornament-title-left" />
              <h1 className="hero-title">
                Deteksi dan Counting <br />
                Bungkus Produk Minuman
              </h1>
              <img src={kananTulisan} alt="" aria-hidden="true" className="hero-title-ornament ornament-title-right" />
            </div>
          </div>

          <div className="stagger-item stagger-3">
            <a href="#selengkapnya" className="btn-selengkapnya" onClick={handleScrollSelengkapnya}>
              <span>Selengkapnya</span>
            </a>
          </div>

          <div className="stagger-item stagger-4">
            <a href="#selengkapnya" className="scroll-indicator" aria-label="Gulir ke bawah" onClick={handleScrollSelengkapnya}>
              <img src={panahBawah} alt="Panah ke bawah" />
            </a>
          </div>
        </main>
      </div>

      {/* Navigasi Atas */}
      <header className="hero-navbar">
        <nav className="nav-menu" aria-label="Navigasi Utama">
          <a href="#beranda" className="nav-link">Beranda</a>
          <a href="#selengkapnya" className="nav-link" onClick={handleScrollSelengkapnya}>Tentang</a>
          <a href="#fitur" className="nav-link">Fitur</a>
          <a href="#deteksi" className="nav-btn-pill">Mulai Deteksi</a>
        </nav>
      </header>

      {/* LAYER INTRO: GAPURA DEPAN */}
      {gateState !== 'entered' && (
        <div
          className={`gapura-intro-overlay is-${gateState}`}
          aria-label="Gapura Selamat Datang"
        >
          <img
            src={gapuraImg}
            alt="Gapura SI-RESIK"
            className="gapura-gate-img"
            onMouseEnter={handleEnterGate}
            onClick={handleEnterGate}
          />
          <button
            type="button"
            className="gapura-enter-hint"
            onClick={handleEnterGate}
          >
            Sentuh atau Klik Gapura untuk Masuk
          </button>
        </div>
      )}
    </section>
  );
};

export default HeroSection;