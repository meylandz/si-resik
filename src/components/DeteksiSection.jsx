import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/DashboardPage.css";
import "./DeteksiSection.css";

const DAFTAR_KELAS = [
  "Kapal Api Special Mix",
  "Good Day Cappuccino",
  "Luwak White Koffie",
  "Indocafe Coffeemix",
  "ABC Susu",
  "Torabika Creamy Latte",
  "Luwak Kopi + Gula",
  "Lainnya",
];

const MODEL_OPTIONS = [
  "yolov8s-siresik-best.pt",
  "yolov8m-siresik-v2.pt",
  "yolov8n-siresik-lite.pt",
];

export default function DeteksiSection() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [metodeInput, setMetodeInput] = useState("upload");
  const [confidence, setConfidence] = useState(0.5);
  const [minArea, setMinArea] = useState(1500);
  const [oodGuard, setOodGuard] = useState(true);
  const [oodThreshold, setOodThreshold] = useState(0.5);
  const [countingLine, setCountingLine] = useState(50);
  const [modelPath, setModelPath] = useState(MODEL_OPTIONS[0]);
  const [showKelas, setShowKelas] = useState(false);

  // State Upload
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [hasilDeteksi, setHasilDeteksi] = useState(null);

  // State Browser Camera
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");

  // State OpenCV Local
  const [cvSource, setCvSource] = useState("0");
  const [cvRunning, setCvRunning] = useState(false);

  // Matikan webcam jika pindah mode atau keluar halaman
  const stopBrowserCam = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCamActive(false);
  };

  useEffect(() => {
    if (metodeInput !== "browser") {
      stopBrowserCam();
    }
    if (metodeInput !== "opencv") {
      setCvRunning(false);
    }
    return () => stopBrowserCam();
  }, [metodeInput]);

  const startBrowserCam = async () => {
    setCamError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCamActive(true);
    } catch {
      setCamError("Tidak dapat mengakses kamera browser. Pastikan izin kamera sudah diaktifkan.");
    }
  };

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setHasilDeteksi(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const handleProses = () => {
    if (metodeInput === "upload" && !selectedFile) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setHasilDeteksi({
        total: 12,
        akurasi: "94.8%",
        rincian: [
          { kelas: "Kapal Api Special Mix", jumlah: 5 },
          { kelas: "Good Day Cappuccino", jumlah: 4 },
          { kelas: "Luwak White Koffie", jumlah: 3 },
        ],
      });
    }, 800);
  };

  const handleHapus = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl("");
    setHasilDeteksi(null);
    stopBrowserCam();
    setCvRunning(false);
  };

  const getStatusLabel = () => {
    if (metodeInput === "browser") return camActive ? "Kamera Aktif (LIVE)" : "Siap Streaming";
    if (metodeInput === "opencv") return cvRunning ? "OpenCV Terhubung" : "Menunggu Koneksi";
    return selectedFile ? "Siap Diproses" : "Menunggu Input";
  };

  return (
    <div className="sr-app">
      <main className="sr-main">
        <header className="sr-topbar">
          <div className="sr-topbar-left">
            <span className="dt-badge">SI-RESIK • Modul AI YOLOv8s</span>
          </div>

          <div className="sr-topbar-actions">
            <button
              type="button"
              className="sr-btn-outline"
              onClick={() => navigate("/dashboard")}
            >
              ← Lihat Ringkasan Deteksi
            </button>
            <button
              type="button"
              className="sr-btn-primary"
              onClick={handleProses}
              disabled={isProcessing || (metodeInput === "upload" && !selectedFile)}
            >
              {isProcessing ? "Memproses..." : "Proses Deteksi"}
            </button>
          </div>
        </header>

        <section className="sr-page-head">
          <div>
            <h2>Deteksi dan Counting Kemasan Sachet</h2>
            <p>
              Unggah gambar berisi bungkus produk minuman kemasan sachet atau pilih
              metode kamera, lalu biarkan sistem mendeteksi dan menghitung otomatis.
            </p>
          </div>
          <span className="sr-date-badge">Kamis, 17 Desember 2026</span>
        </section>

        <div className="dt-bento-grid">
          {/* KOLOM 1: Konfigurasi Input */}
          <section className="sr-card dt-panel-dark">
            <div className="dt-card-head">
              <h2>Konfigurasi Input</h2>
              <p>Metode & ambang batas deteksi</p>
            </div>

            <div className="dt-group">
              <span className="dt-label">Metode Input</span>
              <div className="dt-method-list">
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "upload" ? "active" : ""}`}
                  onClick={() => setMetodeInput("upload")}
                >
                  Upload Gambar / Folder
                </button>
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "browser" ? "active" : ""}`}
                  onClick={() => setMetodeInput("browser")}
                >
                  Browser Camera - Stream Cloud
                </button>
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "opencv" ? "active" : ""}`}
                  onClick={() => setMetodeInput("opencv")}
                >
                  OpenCV Camera - Local Machine
                </button>
              </div>
            </div>

            <div className="dt-group">
              <div className="dt-slider-meta">
                <span className="dt-label">Confidence Threshold</span>
                <strong>{confidence.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.95"
                step="0.05"
                value={confidence}
                onChange={(e) => setConfidence(parseFloat(e.target.value))}
                className="dt-range"
              />
            </div>

            <div className="dt-group">
              <span className="dt-label">Minimum Area bbox</span>
              <div className="dt-stepper">
                <input
                  type="number"
                  value={minArea}
                  min="100"
                  step="100"
                  onChange={(e) => setMinArea(Number(e.target.value) || 0)}
                />
                <div className="dt-stepper-btns">
                  <button
                    type="button"
                    onClick={() => setMinArea((v) => Math.max(100, v - 100))}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    onClick={() => setMinArea((v) => v + 100)}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="dt-group dt-check-row">
              <label>
                <input
                  type="checkbox"
                  checked={oodGuard}
                  onChange={(e) => setOodGuard(e.target.checked)}
                />
                <span>Aktifkan OOD Guard</span>
              </label>
            </div>

            {oodGuard && (
              <div className="dt-group">
                <div className="dt-slider-meta">
                  <span className="dt-label">OOD Threshold</span>
                  <strong>{oodThreshold.toFixed(2)}</strong>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.95"
                  step="0.05"
                  value={oodThreshold}
                  onChange={(e) => setOodThreshold(parseFloat(e.target.value))}
                  className="dt-range"
                />
              </div>
            )}

            <div className="dt-group">
              <div className="dt-slider-meta">
                <span className="dt-label">Posisi Garis Counting (%)</span>
                <strong>{countingLine}%</strong>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={countingLine}
                onChange={(e) => setCountingLine(parseInt(e.target.value, 10))}
                className="dt-range"
              />
            </div>
          </section>

          {/* KOLOM 2: Area Konten Dinamis (Upload / Browser Cam / OpenCV) */}
          <section className="sr-card dt-upload-card">
            <div className="dt-card-head row">
              <div>
                <h2>
                  {metodeInput === "upload" && "Area Upload Gambar"}
                  {metodeInput === "browser" && "Browser Camera — Stream Cloud"}
                  {metodeInput === "opencv" && "OpenCV Camera — Local Machine"}
                </h2>
                <p>
                  {metodeInput === "upload" && "Format didukung: JPG, PNG, WEBP"}
                  {metodeInput === "browser" && "Gunakan kamera perangkat langsung dari browser"}
                  {metodeInput === "opencv" && "Koneksi ke kamera lokal / RTSP melalui backend OpenCV"}
                </p>
              </div>
              <span className={`dt-status-pill ${camActive || cvRunning ? "live" : ""}`}>
                {getStatusLabel()}
              </span>
            </div>

            {/* MODE 1: UPLOAD GAMBAR */}
            {metodeInput === "upload" && (
              <>
                <div
                  className={`dt-dropzone ${isDragging ? "dragging" : ""}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handleFile(e.target.files?.[0])}
                  />

                  {previewUrl ? (
                    <div className="dt-preview-wrap">
                      <img src={previewUrl} alt="Preview gambar sachet" />
                      <span className="dt-file-name">{selectedFile?.name}</span>
                    </div>
                  ) : (
                    <div className="dt-drop-empty">
                      <div className="dt-drop-icon">
                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="3" y="3" width="18" height="18" rx="3" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <path d="M21 15l-5-5L5 21" />
                        </svg>
                      </div>
                      <h3>Seret dan lepas gambar di sini</h3>
                      <p>atau klik untuk memilih file dari perangkat Anda</p>
                      <span className="dt-pick-btn">Pilih File</span>
                    </div>
                  )}
                </div>

                <div className="dt-upload-actions">
                  <button
                    type="button"
                    className="sr-btn-primary"
                    onClick={handleProses}
                    disabled={isProcessing || !selectedFile}
                  >
                    {isProcessing ? "Memproses..." : "Proses Deteksi"}
                  </button>
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={handleHapus}
                    disabled={!selectedFile && !hasilDeteksi}
                  >
                    Hapus Hasil
                  </button>
                  <button
                    type="button"
                    className="dt-btn-ghost"
                    onClick={() => navigate("/dashboard")}
                  >
                    Riwayat Deteksi →
                  </button>
                </div>
              </>
            )}

            {/* MODE 2: BROWSER CAMERA - STREAM CLOUD */}
            {metodeInput === "browser" && (
              <>
                <div className="dt-camera-stage">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`dt-camera-video ${camActive ? "show" : ""}`}
                  />

                  {/* Garis Counting Line Dinamis */}
                  <div
                    className="dt-counting-line"
                    style={{ top: `${countingLine}%` }}
                  >
                    <span>Garis Counting ({countingLine}%)</span>
                  </div>

                  {!camActive && (
                    <div className="dt-camera-placeholder">
                      <div className="dt-drop-icon dark">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M23 7l-7 5 7 5V7z" />
                          <rect x="1" y="5" width="15" height="14" rx="2" />
                        </svg>
                      </div>
                      <h3>Kamera Browser Belum Aktif</h3>
                      <p>Klik tombol di bawah untuk mengizinkan akses webcam dan memulai streaming.</p>
                      {camError && <p className="dt-cam-error">{camError}</p>}
                    </div>
                  )}

                  {camActive && (
                    <div className="dt-live-badge">
                      <i /> LIVE • WebRTC Stream
                    </div>
                  )}
                </div>

                <div className="dt-upload-actions">
                  {!camActive ? (
                    <button
                      type="button"
                      className="sr-btn-primary"
                      onClick={startBrowserCam}
                    >
                      ▶ Mulai Kamera Browser
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="dt-btn-danger"
                      onClick={stopBrowserCam}
                    >
                      ■ Hentikan Kamera
                    </button>
                  )}
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={handleProses}
                    disabled={!camActive || isProcessing}
                  >
                    {isProcessing ? "Menganalisis..." : "Capture & Hitung"}
                  </button>
                  <button
                    type="button"
                    className="dt-btn-ghost"
                    onClick={() => navigate("/dashboard")}
                  >
                    Riwayat Deteksi →
                  </button>
                </div>
              </>
            )}

            {/* MODE 3: OPENCV CAMERA - LOCAL MACHINE */}
            {metodeInput === "opencv" && (
              <>
                <div className="dt-cv-config">
                  <label htmlFor="cv-source">Source Kamera / Stream URL</label>
                  <div className="dt-cv-input-row">
                    <input
                      id="cv-source"
                      type="text"
                      value={cvSource}
                      onChange={(e) => setCvSource(e.target.value)}
                      placeholder="Contoh: 0 (Webcam) atau rtsp://ip:port/stream"
                    />
                    <button
                      type="button"
                      className={cvRunning ? "dt-btn-danger" : "sr-btn-primary"}
                      onClick={() => setCvRunning((v) => !v)}
                    >
                      {cvRunning ? "Putuskan" : "Hubungkan"}
                    </button>
                  </div>
                </div>

                <div className="dt-camera-stage cv">
                  <div
                    className="dt-counting-line"
                    style={{ top: `${countingLine}%` }}
                  >
                    <span>Garis Counting ({countingLine}%)</span>
                  </div>

                  <div className="dt-camera-placeholder">
                    <div className="dt-drop-icon dark">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                    </div>
                    <h3>
                      {cvRunning
                        ? `Terhubung ke OpenCV Source: ${cvSource}`
                        : "Siap Menghubungkan ke OpenCV Lokal"}
                    </h3>
                    <p>
                      {cvRunning
                        ? "Menunggu frame video dari backend Python OpenCV (FastAPI / Flask)."
                        : "Masukkan index kamera (0) atau URL RTSP, lalu klik Hubungkan."}
                    </p>
                  </div>

                  <div className="dt-cv-meta-bar">
                    <span>Source: <strong>{cvSource || "—"}</strong></span>
                    <span>FPS: <strong>{cvRunning ? "30 fps" : "0 fps"}</strong></span>
                    <span>Resolusi: <strong>{cvRunning ? "1280×720" : "—"}</strong></span>
                  </div>
                </div>

                <div className="dt-upload-actions">
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={handleProses}
                    disabled={!cvRunning || isProcessing}
                  >
                    {isProcessing ? "Menghitung..." : "Mulai Counting Sesi"}
                  </button>
                  <button
                    type="button"
                    className="dt-btn-ghost"
                    onClick={() => navigate("/dashboard")}
                  >
                    Riwayat Deteksi →
                  </button>
                </div>
              </>
            )}
          </section>

          {/* KOLOM 3: Model YOLO, 8 Kelas & Ringkasan Hasil */}
          <aside className="dt-side-stack">
            <section className="sr-card">
              <div className="dt-card-head">
                <h2>Path Model YOLO</h2>
                <p>Pilih bobot model inferensi</p>
              </div>
              <select
                className="dt-select"
                value={modelPath}
                onChange={(e) => setModelPath(e.target.value)}
              >
                {MODEL_OPTIONS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </section>

            <section className="sr-card">
              <div className="dt-card-head row">
                <div>
                  <h2>Kelas Dikenali Model</h2>
                  <p>8 kategori kemasan sachet</p>
                </div>
                <button
                  type="button"
                  className="dt-toggle-chip"
                  onClick={() => setShowKelas((s) => !s)}
                >
                  {showKelas ? "Tutup" : "Lihat (8)"}
                </button>
              </div>
              {showKelas && (
                <ul className="dt-class-list">
                  {DAFTAR_KELAS.map((k, idx) => (
                    <li key={k}>
                      <span className="dt-class-idx">{idx + 1}</span>
                      {k}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="sr-card dt-result-card">
              <div className="dt-card-head row">
                <h2>Ringkasan Hasil</h2>
                {hasilDeteksi && (
                  <span className="dt-acc-pill">{hasilDeteksi.akurasi}</span>
                )}
              </div>

              {hasilDeteksi ? (
                <div className="dt-result-body">
                  <div className="dt-result-total">
                    <strong>{hasilDeteksi.total}</strong>
                    <span>Sachet Terdeteksi</span>
                  </div>
                  <div className="dt-result-items">
                    {hasilDeteksi.rincian.map((item) => (
                      <div className="dt-result-row" key={item.kelas}>
                        <span>{item.kelas}</span>
                        <strong>{item.jumlah} pcs</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="dt-result-empty">
                  Belum ada hasil. Unggah gambar atau aktifkan kamera lalu klik{" "}
                  <strong>Proses Deteksi</strong> untuk melihat jumlah sachet.
                </p>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
