import React, { useEffect, useRef, useState } from 'react';
import './DeteksiSection.css';
import { YOLO_MODELS, simulateSachetDetection } from '../services/mockDetection';

import bgDeteksi from '../assets/bg-deteksi.png';
import bgUpload from '../assets/bg-upload.png';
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
  const fileInputRef = useRef(null);

  const [inputMethod, setInputMethod] = useState('upload');
  const [selectedModel, setSelectedModel] = useState('');
  const [isModelDropdownOpen, setIsModelDropdownOpen] = useState(false);
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);

  const [confidence, setConfidence] = useState(0.5);
  const [minBboxArea, setMinBboxArea] = useState(1500);
  const [oodGuardEnabled, setOodGuardEnabled] = useState(true);
  const [oodThreshold, setOodThreshold] = useState(0.5);
  const [countingLinePos, setCountingLinePos] = useState(0.5);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage('Harap pilih file gambar (JPG, PNG, WEBP).');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(nextUrl);
    setResult(null);
    setStatusMessage(`File terpilih: ${file.name}`);
  };

  const onInputFileSelect = (e) => {
    const file = e.target.files?.[0];
    handleFileChange(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileChange(file);
  };

  const handleAdjustMinArea = (delta) => {
    setMinBboxArea((prev) => Math.max(0, Number(prev || 0) + delta));
  };

  const handleProcessDetection = () => {
    if (!selectedFile) {
      setStatusMessage('Silakan unggah atau pilih gambar terlebih dahulu.');
      return;
    }

    const activeModel = selectedModel || YOLO_MODELS[0].id;
    setIsProcessing(true);
    setStatusMessage('Memproses deteksi (simulasi frontend)...');

    setTimeout(() => {
      const mockResult = simulateSachetDetection({
        fileName: selectedFile.name,
        modelId: activeModel,
        confidence
      });

      setResult(mockResult);
      setIsProcessing(false);
      setStatusMessage(
        `${mockResult.totalDetected} bungkus sachet terdeteksi (${mockResult.inferenceMs} ms · min area ${minBboxArea}px).`
      );
      setHistory((prev) => [
        {
          id: Date.now(),
          fileName: selectedFile.name,
          count: mockResult.totalDetected,
          confidence,
          modelId: activeModel
        },
        ...prev.slice(0, 7)
      ]);
    }, 450);
  };

  const handleClearResult = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl('');
    setResult(null);
    setStatusMessage('');
  };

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
              className={`deteksi-method-btn is-disabled ${inputMethod === 'browser-cam' ? 'is-active' : ''}`}
              disabled
              title="Akan dihubungkan dengan stream kamera / Python"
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
              className={`deteksi-method-btn is-disabled ${inputMethod === 'opencv-cam' ? 'is-active' : ''}`}
              disabled
              title="Akan dihubungkan dengan OpenCV lokal / Python"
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
        {/* Header Judul Mepet Kiri & Rak 3 Sachet Kopi Kanan */}
        <header className="deteksi-topbar">
          <div className="deteksi-heading-group">
            <h1 className="deteksi-main-title">
              Deteksi dan Counting
              <br />
              Bungkus Produk Minuman Kemasan Sachet
            </h1>
            <p className="deteksi-main-desc">
              Unggah gambar berisi bungkus produk minuman, pilih file atau drag &amp; drop,
              lalu biarkan sistem mendeteksi dan menghitung jumlahnya secara otomatis
            </p>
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

        {/* Grid 2 Kolom Besar: Kiri = Upload Gambar + Tombol | Kanan = Path Model & Dropdown Keterangan Kelas */}
        <div className="deteksi-workspace-grid">
          {/* Kolom Kiri */}
          <div className="deteksi-left-col">
            <div className="deteksi-dropzone-outer">
              <span className="deteksi-badge-top">
                <svg className="deteksi-badge-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
                </svg>
                <span>Upload Gambar</span>
              </span>

              <div
                className={`deteksi-dropzone ${isDragging ? 'is-dragging' : ''} ${previewUrl ? 'has-preview' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <img
                  src={bgUpload}
                  alt=""
                  className="deteksi-dropzone-bg-img"
                  aria-hidden="true"
                />

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={onInputFileSelect}
                  className="deteksi-file-input"
                />

                <div className="deteksi-dropzone-inner">
                  {!previewUrl ? (
                    <div className="deteksi-empty-state">
                      <svg
                        className="deteksi-upload-svg"
                        viewBox="0 0 64 64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.2"
                        aria-hidden="true"
                      >
                        <path d="M44 48H12V16h36v26" strokeLinecap="square" />
                        <circle cx="23" cy="26" r="3.5" fill="currentColor" stroke="none" />
                        <path d="M12 42l12-12 9 9 6-6 9 9" strokeLinejoin="round" />
                        <path d="M51 42v14M44 49h14" strokeWidth="3.6" strokeLinecap="square" />
                      </svg>

                      <p className="deteksi-drop-text">
                        Seret dan lepas gambar di sini
                        <br />
                        <span>atau pilih file dari perangkat anda</span>
                      </p>

                      <button
                        type="button"
                        className="deteksi-choose-btn"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <svg className="deteksi-btn-folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
                          <path d="M7 12h12l-1.5 6H5.5L7 12z" />
                        </svg>
                        <span>Pilih File</span>
                      </button>
                    </div>
                  ) : (
                    <div className="deteksi-preview-stage">
                      <div className="deteksi-image-frame">
                        <img src={previewUrl} alt="Pratinjau unggahan sachet" />
                        {result?.items?.map((det) => (
                          <div
                            key={det.id}
                            className="deteksi-bbox"
                            style={{
                              left: det.bbox.left,
                              top: det.bbox.top,
                              width: det.bbox.width,
                              height: det.bbox.height
                            }}
                          >
                            <span className="deteksi-bbox-label">
                              {det.label} ({(det.confidence * 100).toFixed(0)}%)
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="deteksi-preview-meta">
                        <p className="deteksi-filename">{selectedFile?.name}</p>
                        <button
                          type="button"
                          className="deteksi-reselect-btn"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          Ganti Gambar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {statusMessage && (
                <p className="deteksi-status-text" role="status" aria-live="polite">
                  {statusMessage}
                </p>
              )}

              <div className="deteksi-actions-row">
                <button
                  type="button"
                  className="deteksi-action-btn deteksi-btn-process"
                  onClick={handleProcessDetection}
                  disabled={isProcessing}
                >
                  <svg className="deteksi-action-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" />
                    <path d="M16.5 16.5L21 21" strokeLinecap="round" />
                    <circle cx="11" cy="11" r="2.5" />
                  </svg>
                  <span>{isProcessing ? 'Memproses...' : 'Proses Deteksi'}</span>
                </button>

                <button
                  type="button"
                  className="deteksi-action-btn deteksi-btn-clear"
                  onClick={handleClearResult}
                >
                  <svg className="deteksi-action-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v9h-2V9zm4 0h2v9h-2V9zM6 9h2v9H6V9z" />
                    <path d="M6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7z" opacity="0.85" />
                  </svg>
                  <span>Hapus Hasil</span>
                </button>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Susunan Kebawah */}
          <aside className="deteksi-right-col" aria-label="Konfigurasi Model dan Keterangan Kelas">
            {/* Frame Putih 1: Dropdown Path Model YOLO */}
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

            {/* Frame Putih 2: Dropdown yang Turun Berupa Keterangan Produk Dikenali */}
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