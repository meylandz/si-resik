import React, { useEffect, useState } from 'react';
import './DeteksiSection.css';
import { YOLO_MODELS } from '../services/mockDetection';
import UploadModePanel from './UploadModePanel';
import BrowserCameraPanel from './BrowserCameraPanel';
import OpenCvCameraPanel from './OpenCvCameraPanel';

import bgDeteksi from '../assets/bg-deteksi.png';
import sidebarDeteksi from '../assets/sidebar-deteksi.png';
import kapalApiImg from '../assets/kapal-api.png';
import goodDayImg from '../assets/good-day.png';
import kopiLuwakImg from '../assets/kopi-luwak.png';

const RECOGNIZED_CLASSES = [
  'Kapal Api Special Mix',
  'Good Day Cappuccino',
  'Good Day Mocacinno',
  'Luwak White Koffie',
  'Luwak Kopi + Gula',
  'Indocafe Coffeemix',
  'Torabika Creamy Latte',
  'ABC Susu'
];

const DeteksiSection = () => {
  const [inputMethod, setInputMethod] = useState('upload');
  const [selectedModel, setSelectedModel] = useState('');
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);

  const [confidence, setConfidence] = useState(0.5);
  const [minBboxArea, setMinBboxArea] = useState(1500);
  const [oodGuardEnabled, setOodGuardEnabled] = useState(true);
  const [oodThreshold, setOodThreshold] = useState(0.5);
  const [countingLinePos, setCountingLinePos] = useState(0.5);

  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    setResult(null);
  }, [inputMethod]);

  const handleAdjustMinArea = (delta) => {
    setMinBboxArea((prev) => Math.max(0, Number(prev || 0) + delta));
  };

  const handleDetectionComplete = (detResult, historyEntry) => {
    setResult(detResult);
    if (historyEntry) {
      setHistory((prev) => [
        { id: Date.now(), ...historyEntry },
        ...prev.slice(0, 7)
      ]);
    }
  };

  const renderDescription = () => {
    if (inputMethod === 'browser-cam') {
      return (
        <p className="deteksi-main-desc">
          Kamera dibuka dari browser pengguna (WebRTC). Jika Video tidak muncul di
          Streamlit Cloud, tambahkan TURN server di secrets (<code>ice_servers</code>) atau
          gunakan mode Upload gambar
        </p>
      );
    }

    if (inputMethod === 'opencv-cam') {
      return (
        <p className="deteksi-main-desc">
          Klik Start Kamera untuk memulai deteksi real-time (hanya - untuk menjalankan di
          komputer lokal )
        </p>
      );
    }

    return (
      <p className="deteksi-main-desc">
        Unggah gambar berisi bungkus produk minuman, pilih file atau drag &amp; drop,
        lalu biarkan sistem mendeteksi dan menghitung jumlahnya secara otomatis
      </p>
    );
  };

  const renderLeftPanel = () => {
    if (inputMethod === 'browser-cam') {
      return (
        <BrowserCameraPanel
          selectedModel={activeModelId}
          confidence={confidence}
          countingLinePos={countingLinePos}
          onDetectionComplete={handleDetectionComplete}
        />
      );
    }

    if (inputMethod === 'opencv-cam') {
      return (
        <OpenCvCameraPanel
          selectedModel={activeModelId}
          confidence={confidence}
          minBboxArea={minBboxArea}
          countingLinePos={countingLinePos}
          onDetectionComplete={handleDetectionComplete}
        />
      );
    }

    return (
      <UploadModePanel
        selectedModel={activeModelId}
        confidence={confidence}
        minBboxArea={minBboxArea}
        onDetectionComplete={handleDetectionComplete}
      />
    );
  };

  const activeModelId = selectedModel || YOLO_MODELS[0].id;
  const activeModelLabel =
    YOLO_MODELS.find((m) => m.id === selectedModel)?.label || 'Pilih Path Model YOLO';

  return (
    <section
      id="deteksi"
      className="deteksi-section"
      aria-label="Halaman Deteksi Bungkus Sachet"
    >
      <div
        className="deteksi-bg-layer"
        style={{ backgroundImage: `url(${bgDeteksi})` }}
        aria-hidden="true"
      />

      {/* Sidebar Kiri */}
      <aside className="deteksi-sidebar">
        <img
          src={sidebarDeteksi}
          alt=""
          className="deteksi-sidebar-bg-img"
          aria-hidden="true"
        />

        <div className="deteksi-sidebar-content">
          <div className="deteksi-brand-box">
            <h2 className="deteksi-brand-title">Deteksi &amp; Counting</h2>
            <p className="deteksi-brand-sub">Bungkus Produk Minuman Sachet</p>
          </div>

          <div className="deteksi-sidebar-block">
            <span className="deteksi-sidebar-heading">Metode Input :</span>

            <button
              type="button"
              aria-pressed={inputMethod === 'upload'}
              className={`deteksi-method-btn ${inputMethod === 'upload' ? 'is-active' : ''}`}
              onClick={() => setInputMethod('upload')}
            >
              <svg className="deteksi-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <rect x="3" y="4" width="15" height="13" rx="2" />
                <circle cx="8" cy="9" r="1.3" fill="currentColor" />
                <path d="M3 15l4.5-4 3.5 3 2.5-2 4.5 4" />
                <path d="M18 14v6M15 17h6" strokeLinecap="round" />
              </svg>
              <span className="deteksi-method-text">Upload gambar / Folder</span>
            </button>

            <button
              type="button"
              aria-pressed={inputMethod === 'browser-cam'}
              className={`deteksi-method-btn ${inputMethod === 'browser-cam' ? 'is-active' : ''}`}
              onClick={() => setInputMethod('browser-cam')}
            >
              <svg className="deteksi-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="12" cy="10" r="6" />
                <circle cx="12" cy="10" r="2.2" fill="currentColor" />
                <path d="M8 19h8M12 16v3" strokeLinecap="round" />
              </svg>
              <span className="deteksi-method-text">Browser Camera - Stream Cloud</span>
            </button>

            <button
              type="button"
              aria-pressed={inputMethod === 'opencv-cam'}
              className={`deteksi-method-btn ${inputMethod === 'opencv-cam' ? 'is-active' : ''}`}
              onClick={() => setInputMethod('opencv-cam')}
            >
              <svg className="deteksi-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <rect x="3" y="6" width="13" height="12" rx="2" />
                <path d="M16 10l5-3v10l-5-3v-4z" />
              </svg>
              <span className="deteksi-method-text">OpenCV camera - Local machine</span>
            </button>
          </div>

          <div className="deteksi-params-group">
            <div className="deteksi-param-item">
              <label htmlFor="confidence-slider" className="deteksi-sidebar-label">
                Confidence Threshold
              </label>
              <input
                id="confidence-slider"
                type="range"
                min="0.1"
                max="0.95"
                step="0.05"
                value={confidence}
                onChange={(e) => setConfidence(parseFloat(e.target.value))}
                className="deteksi-slider"
              />
              <span className="deteksi-threshold-value">{confidence.toFixed(2)}</span>
            </div>

            <div className="deteksi-param-item deteksi-area-item">
              <label htmlFor="min-area-input" className="deteksi-mini-label">
                Minimum Area bbox
              </label>
              <div className="deteksi-stepper-pill">
                <input
                  id="min-area-input"
                  type="number"
                  min="0"
                  step="100"
                  value={minBboxArea}
                  onChange={(e) => setMinBboxArea(Math.max(0, Number(e.target.value)))}
                  className="deteksi-stepper-input"
                />
                <div className="deteksi-stepper-btns">
                  <button
                    type="button"
                    aria-label="Kurangi minimum area bbox"
                    onClick={() => handleAdjustMinArea(-100)}
                  >
                    &minus;
                  </button>
                  <button
                    type="button"
                    aria-label="Tambah minimum area bbox"
                    onClick={() => handleAdjustMinArea(100)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <label className="deteksi-checkbox-row" htmlFor="ood-guard-checkbox">
              <input
                id="ood-guard-checkbox"
                type="checkbox"
                checked={oodGuardEnabled}
                onChange={(e) => setOodGuardEnabled(e.target.checked)}
                className="deteksi-checkbox-input"
              />
              <span className="deteksi-checkbox-box" aria-hidden="true">
                {oodGuardEnabled && (
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <path d="M3.5 8.5l3 3 6-6.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="deteksi-checkbox-text">Aktifkan OOD Guard</span>
            </label>

            <div className={`deteksi-param-item ${!oodGuardEnabled ? 'is-muted' : ''}`}>
              <label htmlFor="ood-slider" className="deteksi-sidebar-label">
                OOD Threshold
              </label>
              <input
                id="ood-slider"
                type="range"
                min="0.1"
                max="0.95"
                step="0.05"
                disabled={!oodGuardEnabled}
                value={oodThreshold}
                onChange={(e) => setOodThreshold(parseFloat(e.target.value))}
                className="deteksi-slider"
              />
              <span className="deteksi-threshold-value">{oodThreshold.toFixed(2)}</span>
            </div>

            <div className="deteksi-param-item">
              <label htmlFor="counting-line-slider" className="deteksi-sidebar-label">
                Posisi Garis Counting (%)
              </label>
              <input
                id="counting-line-slider"
                type="range"
                min="0.1"
                max="0.9"
                step="0.05"
                value={countingLinePos}
                onChange={(e) => setCountingLinePos(parseFloat(e.target.value))}
                className="deteksi-slider"
              />
              <span className="deteksi-threshold-value">{countingLinePos.toFixed(2)}</span>
            </div>
          </div>

          <div className="deteksi-history-wrap">
            <button
              type="button"
              className="deteksi-history-btn"
              onClick={() => setShowHistory((prev) => !prev)}
            >
              <svg className="deteksi-svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 3v5h5M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Riwayat Deteksi</span>
            </button>

            {showHistory && (
              <div className="deteksi-history-popover">
                {history.length === 0 ? (
                  <p className="deteksi-history-empty">Belum ada riwayat pada sesi ini.</p>
                ) : (
                  <ul className="deteksi-history-list">
                    {history.map((item) => (
                      <li key={item.id}>
                        <strong>{item.fileName}</strong>
                        <span> — {item.count} item ({item.confidence.toFixed(2)})</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Area Konten Utama */}
      <div className="deteksi-main">
        <header className="deteksi-topbar">
          <div className="deteksi-heading-group">
            <h1 className="deteksi-main-title">
              Deteksi dan Counting
              <br />
              Bungkus Produk Minuman Kemasan Sachet
            </h1>
            {renderDescription()}
          </div>

          <div className="deteksi-right-controls">
            <div className="deteksi-sample-shelf" aria-hidden="true">
              <div className="sample-stack-row">
                <img
                  src={kopiLuwakImg}
                  alt=""
                  className="sample-sachet-side sample-sachet-luwak"
                />
                <img
                  src={goodDayImg}
                  alt=""
                  className="sample-sachet-center"
                />
                <img
                  src={kapalApiImg}
                  alt=""
                  className="sample-sachet-side sample-sachet-kapal"
                />
              </div>
              <div className="sample-shelf-bar" />
            </div>
          </div>
        </header>

        <div className="deteksi-workspace-grid">
          <div className="deteksi-left-col">{renderLeftPanel()}</div>

          <aside className="deteksi-right-col" aria-label="Konfigurasi Model dan Keterangan Kelas">
            <div className="deteksi-side-panel">
              <span className="deteksi-panel-label">Path Model YOLO</span>

              <button
                type="button"
                aria-expanded={isModelDropdownOpen}
                onClick={() => setIsModelDropdownOpen((prev) => !prev)}
                className={`deteksi-dropdown-trigger ${isModelDropdownOpen ? 'is-open' : ''}`}
              >
                <span>{activeModelLabel}</span>
                <svg className="deteksi-chevron" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>

              {isModelDropdownOpen && (
                <div className="deteksi-dropdown-menu" role="listbox" aria-label="Daftar Path Model YOLO">
                  <button
                    type="button"
                    className={`deteksi-dropdown-option ${selectedModel === '' ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedModel('');
                      setIsModelDropdownOpen(false);
                    }}
                  >
                    Default / Otomatis
                  </button>
                  {YOLO_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`deteksi-dropdown-option ${selectedModel === m.id ? 'is-active' : ''}`}
                      onClick={() => {
                        setSelectedModel(m.id);
                        setIsModelDropdownOpen(false);
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="deteksi-side-panel">
              <span className="deteksi-panel-label">Kelas yang dikenali Model</span>

              <button
                type="button"
                aria-expanded={isClassDropdownOpen}
                onClick={() => setIsClassDropdownOpen((prev) => !prev)}
                className={`deteksi-dropdown-trigger ${isClassDropdownOpen ? 'is-open' : ''}`}
              >
                <span>Lihat Keterangan Produk ({RECOGNIZED_CLASSES.length} Kelas)</span>
                <svg className="deteksi-chevron" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </button>

              {isClassDropdownOpen && (
                <div className="deteksi-dropdown-note-box">
                  <p className="deteksi-panel-desc">
                    Produk minuman kemasan sachet yang dikenali pada sistem ini meliputi:
                  </p>
                  <ul className="deteksi-class-info-list">
                    {RECOGNIZED_CLASSES.map((cls) => (
                      <li key={cls} className="deteksi-class-info-item">
                        {cls}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>

        {result && (
          <div className="deteksi-result-card">
            <h2 className="deteksi-result-title">
              Hasil Perhitungan (Mock Preview — Model: {result.modelId})
            </h2>
            <ul className="deteksi-result-list">
              {result.items.map((item, index) => (
                <li key={item.id}>
                  <span>#{index + 1} {item.label}</span>
                  <strong>{(item.confidence * 100).toFixed(1)}%</strong>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default DeteksiSection;