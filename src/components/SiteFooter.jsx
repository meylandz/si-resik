import React from 'react';
import { Link } from 'react-router-dom';
import './SiteFooter.css';

const toTentang = () =>
  setTimeout(() => document.getElementById('selengkapnya')?.scrollIntoView({ behavior: 'smooth' }), 100);

const SiteFooter = () => (
  <footer className="sf">
    <div className="sf-box">
      <i className="sf-art sf-tl" /><i className="sf-art sf-tr" />
      <i className="sf-art sf-bl" /><i className="sf-art sf-br" />
      <div className="sf-cols">
        <div>
          <h2>SI-RESIK<br />DETEKSI &amp;<br />COUNTING</h2>
          <small>Bungkus Produk Minuman Kemasan Sachet</small>
          <p>Sistem cerdas pendeteksian dan perhitungan otomatis kemasan produk minuman sachet menggunakan teknologi Computer Vision YOLO</p>
        </div>
        <i className="sf-art sf-div" />
        <div>
          <h2>NAVIGASI</h2>
          <ul>
            <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Beranda</Link></li>
            <li><Link to="/" onClick={toTentang}>Tentang</Link></li>
            <li><Link to="/deteksi" onClick={() => window.scrollTo(0, 0)}>Mulai Deteksi</Link></li>
          </ul>
        </div>
        <i className="sf-art sf-div" />
        <div>
          <h2>METODE<br />DETEKSI</h2>
          <ul>
            <li>Upload Gambar / File</li>
            <li>Browser Camera (WebRTC)</li>
            <li>OpenCV Camera (Lokal)</li>
            <li>Konfigurasi Model YOLO</li>
          </ul>
        </div>
      </div>
      <i className="sf-art sf-band" />
      <div className="sf-bottom">
        <span>&copy; 2026 SI-RESIK. Hak cipta dilindungi.</span>
        <span>By Politeknik Negeri Jember PSDKU Sidoarjo</span>
      </div>
    </div>
  </footer>
);

export default SiteFooter;
