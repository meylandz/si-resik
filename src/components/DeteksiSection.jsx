import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/DashboardPage.css";
import "./DeteksiSection.css";

const API_BASE = "http://localhost:8000";

const DAFTAR_KELAS = [
  "Energen",
  "Good_Day",
  "Kapal_Api",
  "Kopi_Luwak",
  "Luwak_White_Coffe",
  "Maxtea",
  "Torabika",
];

const MODEL_OPTIONS = ["best.pt", "best.onnx"];

export default function DeteksiSection() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [metodeInput, setMetodeInput] = useState("upload");
  const [confidence, setConfidence] = useState(0.25);
  const [minArea, setMinArea] = useState(1500);
  const [oodGuard, setOodGuard] = useState(true);
  const [oodThreshold, setOodThreshold] = useState(0.78);
  const [countingLine, setCountingLine] = useState(55);
  const [modelPath, setModelPath] = useState(MODEL_OPTIONS[0]);
  const [showKelas, setShowKelas] = useState(false);

  // State Upload (mendukung banyak file)
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [annotatedResults, setAnnotatedResults] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [hasilDeteksi, setHasilDeteksi] = useState(null);
  const [apiError, setApiError] = useState("");

  // State Browser Camera
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");

  // State OpenCV Local
  const [cvSource, setCvSource] = useState("0");
  const [cvRunning, setCvRunning] = useState(false);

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
    if (metodeInput !== "browser") stopBrowserCam();
    if (metodeInput !== "opencv") setCvRunning(false);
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
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamActive(true);
    } catch {
      setCamError("Tidak dapat mengakses kamera browser. Pastikan izin kamera sudah diaktifkan.");
    }
  };

  const handleFiles = (fileList) => {
    const valid = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (!valid.length) return;
    previewUrls.forEach((u) => URL.revokeObjectURL(u));
    setSelectedFiles(valid);
    setPreviewUrls(valid.map((f) => URL.createObjectURL(f)));
    setAnnotatedResults([]);
    setActiveIdx(0);
    setHasilDeteksi(null);
    setApiError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const simpanKeRiwayat = (summary, sumber) => {
    try {
      const existing = JSON.parse(localStorage.getItem("siresik_history") || "[]");
      const entry = {
        id: Date.now(),
        timestamp: new Date().toLocaleString("id-ID"),
        sumber,
        total_known: summary.total_known,
        unknown_count: summary.unknown_count,
        total_weight_kg: summary.total_weight_kg,
        counts: summary.counts,
        producer_totals: summary.producer_totals,
      };
      localStorage.setItem("siresik_history", JSON.stringify([entry, ...existing].slice(0, 50)));
    } catch {
      // Abaikan jika storage penuh
    }
  };

  const requestDetect = async (blob, filename, isVideoMode = false) => {
    const formData = new FormData();
    formData.append("file", blob, filename);
    formData.append("confidence", String(confidence));
    formData.append("ood_threshold", String(oodThreshold));
    formData.append("min_area", String(minArea));
    formData.append("use_ood", String(oodGuard));
    formData.append("line_position", String(countingLine));
    formData.append("is_video", String(isVideoMode));

    const res = await fetch(`${API_BASE}/api/detect/image`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return data;
  };

  const handleProses = async () => {
    if (metodeInput === "upload") {
      if (!selectedFiles.length) return;
      setIsProcessing(true);
      setApiError("");
      setAnnotatedResults([]);

      try {
        const results = [];
        let totalKnown = 0;
        let totalUnknown = 0;
        let totalWeight = 0;
        const aggCounts = {};
        const aggProducer = {};

        for (let i = 0; i < selectedFiles.length; i++) {
          const file = selectedFiles[i];
          setProgressText(`(${i + 1}/${selectedFiles.length})`);
          const data = await requestDetect(file, file.name, false);
          results.push({ name: file.name, url: data.image_annotated, summary: data.summary });

          totalKnown += data.summary.total_known || 0;
          totalUnknown += data.summary.unknown_count || 0;
          totalWeight += data.summary.total_weight_kg || 0;

          Object.entries(data.summary.counts || {}).forEach(([k, v]) => {
            aggCounts[k] = (aggCounts[k] || 0) + v;
          });
          Object.entries(data.summary.producer_totals || {}).forEach(([pt, v]) => {
            aggProducer[pt] = (aggProducer[pt] || 0) + v;
          });
        }

        setAnnotatedResults(results);
        setActiveIdx(0);
        setHasilDeteksi({
          total: totalKnown,
          unknown: totalUnknown,
          bobotKg: Number(totalWeight.toFixed(4)),
          rincian: Object.entries(aggCounts).map(([kelas, jumlah]) => ({
            kelas: kelas.replace(/_/g, " "),
            jumlah,
          })),
          produsen: Object.entries(aggProducer).map(([pt, jumlah]) => ({ pt, jumlah })),
        });

        simpanKeRiwayat(
          {
            total_known: totalKnown,
            unknown_count: totalUnknown,
            total_weight_kg: Number(totalWeight.toFixed(4)),
            counts: aggCounts,
            producer_totals: aggProducer,
          },
          selectedFiles.length > 1 ? `${selectedFiles.length} gambar` : selectedFiles[0].name
        );
      } catch (err) {
        setApiError(`Gagal terhubung ke backend (${API_BASE}). Detail: ${err.message}`);
      } finally {
        setIsProcessing(false);
        setProgressText("");
      }
      return;
    }

    if (metodeInput === "browser") {
      if (!videoRef.current || !camActive) return;
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        async (blob) => {
          if (!blob) return;
          setIsProcessing(true);
          setApiError("");
          try {
            const data = await requestDetect(blob, `capture_${Date.now()}.jpg`, true);
            setAnnotatedResults([{ name: "Capture Kamera", url: data.image_annotated, summary: data.summary }]);
            setActiveIdx(0);
            setHasilDeteksi({
              total: data.summary.total_known,
              unknown: data.summary.unknown_count,
              bobotKg: data.summary.total_weight_kg,
              rincian: Object.entries(data.summary.counts || {}).map(([kelas, jumlah]) => ({
                kelas: kelas.replace(/_/g, " "),
                jumlah,
              })),
              produsen: Object.entries(data.summary.producer_totals || {}).map(([pt, jumlah]) => ({ pt, jumlah })),
            });
            simpanKeRiwayat(data.summary, "Browser Camera");
          } catch (err) {
            setApiError(`Gagal terhubung ke backend (${API_BASE}). Detail: ${err.message}`);
          } finally {
            setIsProcessing(false);
          }
        },
        "image/jpeg",
        0.9
      );
    }
  };

  const handleHapus = () => {
    previewUrls.forEach((u) => URL.revokeObjectURL(u));
    setSelectedFiles([]);
    setPreviewUrls([]);
    setAnnotatedResults([]);
    setActiveIdx(0);
    setHasilDeteksi(null);
    setApiError("");
    stopBrowserCam();
    setCvRunning(false);
  };

  const getStatusLabel = () => {
    if (isProcessing) return `Mendeteksi ${progressText}`;
    if (metodeInput === "browser") return camActive ? "Kamera Aktif (LIVE)" : "Siap Streaming";
    if (metodeInput === "opencv") return cvRunning ? "OpenCV Terhubung" : "Menunggu Koneksi";
    return selectedFiles.length ? `${selectedFiles.length} File Siap` : "Menunggu Input";
  };

  const currentAnnotated = annotatedResults[activeIdx];
  const currentPreview = currentAnnotated?.url || previewUrls[activeIdx] || "";
  const currentName = currentAnnotated
    ? `Hasil Deteksi • ${currentAnnotated.name} (${currentAnnotated.summary.total_known} terdeteksi)`
    : selectedFiles[activeIdx]?.name || "";

  return (
    <div className="sr-app">
      <main className="sr-main">
        <header className="sr-topbar">
          <div className="sr-topbar-left">
            <span className="dt-badge">SI-RESIK • Modul AI YOLOv8</span>
          </div>

          <div className="sr-topbar-actions">
            <button type="button" className="sr-btn-outline" onClick={() => navigate("/dashboard")}>
              ← Lihat Ringkasan Deteksi
            </button>
            <button
              type="button"
              className="sr-btn-primary"
              onClick={handleProses}
              disabled={
                isProcessing ||
                (metodeInput === "upload" && !selectedFiles.length) ||
                (metodeInput === "browser" && !camActive)
              }
            >
              {isProcessing ? `Memproses ${progressText}...` : "Proses Deteksi"}
            </button>
          </div>
        </header>

        <section className="sr-page-head">
          <div>
            <h2>Deteksi dan Counting Kemasan Sachet</h2>
            <p>
              Unggah satu atau banyak gambar berisi bungkus produk minuman kemasan sachet atau pilih
              metode kamera, lalu biarkan sistem mendeteksi dan menghitung otomatis.
            </p>
          </div>
          <span className="sr-date-badge">Kamis, 17 Desember 2026</span>
        </section>

        {apiError && (
          <div
            style={{
              background: "#fef2f2",
              color: "#991b1b",
              border: "1px solid #fecaca",
              padding: "12px 16px",
              borderRadius: "12px",
              marginBottom: "16px",
              fontSize: "0.9rem",
            }}
          >
            {apiError}
          </div>
        )}

        <div className="dt-bento-grid">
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
                min="0.05"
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
                  <button type="button" onClick={() => setMinArea((v) => Math.max(100, v - 100))}>
                    −
                  </button>
                  <button type="button" onClick={() => setMinArea((v) => v + 100)}>
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="dt-group dt-check-row">
              <label>
                <input type="checkbox" checked={oodGuard} onChange={(e) => setOodGuard(e.target.checked)} />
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
                  step="0.01"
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
                step="1"
                value={countingLine}
                onChange={(e) => setCountingLine(parseInt(e.target.value, 10))}
                className="dt-range"
              />
            </div>
          </section>

          <section className="sr-card dt-upload-card">
            <div className="dt-card-head row">
              <div>
                <h2>
                  {metodeInput === "upload" && "Area Upload Gambar"}
                  {metodeInput === "browser" && "Browser Camera — Stream Cloud"}
                  {metodeInput === "opencv" && "OpenCV Camera — Local Machine"}
                </h2>
                <p>
                  {metodeInput === "upload" && "Bisa pilih lebih dari 1 gambar (JPG, PNG, WEBP)"}
                  {metodeInput === "browser" && "Gunakan kamera perangkat langsung dari browser"}
                  {metodeInput === "opencv" && "Koneksi ke kamera lokal / RTSP melalui backend OpenCV"}
                </p>
              </div>
              <span className={`dt-status-pill ${camActive || cvRunning ? "live" : ""}`}>
                {getStatusLabel()}
              </span>
            </div>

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
                    multiple
                    hidden
                    onChange={(e) => handleFiles(e.target.files)}
                  />

                  {currentPreview ? (
                    <div className="dt-preview-wrap">
                      <img src={currentPreview} alt="Preview gambar sachet" />
                      <span className="dt-file-name">{currentName}</span>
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
                      <p>Bisa pilih banyak file sekaligus (Ctrl + Klik / Shift + Klik)</p>
                      <span className="dt-pick-btn">Pilih File</span>
                    </div>
                  )}
                </div>

                {selectedFiles.length > 1 && (
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
                    {selectedFiles.map((f, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        style={{
                          padding: "4px 10px",
                          borderRadius: "8px",
                          fontSize: "0.78rem",
                          cursor: "pointer",
                          border: idx === activeIdx ? "2px solid #1F472E" : "1px solid #d1d5db",
                          background: idx === activeIdx ? "#e8f3ec" : "#fff",
                        }}
                      >
                        {idx + 1}. {f.name.slice(0, 14)}
                      </button>
                    ))}
                  </div>
                )}

                <div className="dt-upload-actions">
                  <button
                    type="button"
                    className="sr-btn-primary"
                    onClick={handleProses}
                    disabled={isProcessing || !selectedFiles.length}
                  >
                    {isProcessing ? `Memproses ${progressText}...` : "Proses Deteksi"}
                  </button>
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={handleHapus}
                    disabled={!selectedFiles.length && !hasilDeteksi}
                  >
                    Hapus Hasil
                  </button>
                  <button type="button" className="dt-btn-ghost" onClick={() => navigate("/dashboard")}>
                    Riwayat Deteksi →
                  </button>
                </div>
              </>
            )}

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
                  <div className="dt-counting-line" style={{ top: `${countingLine}%` }}>
                    <span>Garis Counting ({countingLine}%)</span>
                  </div>
                  {!camActive && (
                    <div className="dt-camera-placeholder">
                      <h3>Kamera Browser Belum Aktif</h3>
                      <p>Klik tombol di bawah untuk mengizinkan akses webcam dan memulai streaming.</p>
                      {camError && <p className="dt-cam-error">{camError}</p>}
                    </div>
                  )}
                  {camActive && <div className="dt-live-badge"><i /> LIVE • WebRTC Stream</div>}
                </div>

                {currentAnnotated && (
                  <div className="dt-preview-wrap" style={{ marginTop: "12px" }}>
                    <img src={currentAnnotated.url} alt="Hasil Capture Kamera" />
                    <span className="dt-file-name">Hasil Capture Terbaru</span>
                  </div>
                )}

                <div className="dt-upload-actions">
                  {!camActive ? (
                    <button type="button" className="sr-btn-primary" onClick={startBrowserCam}>
                      ▶ Mulai Kamera Browser
                    </button>
                  ) : (
                    <button type="button" className="dt-btn-danger" onClick={stopBrowserCam}>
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
                  <button type="button" className="dt-btn-ghost" onClick={() => navigate("/dashboard")}>
                    Riwayat Deteksi →
                  </button>
                </div>
              </>
            )}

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
                  <div className="dt-counting-line" style={{ top: `${countingLine}%` }}>
                    <span>Garis Counting ({countingLine}%)</span>
                  </div>
                  <div className="dt-camera-placeholder">
                    <h3>{cvRunning ? `Terhubung ke OpenCV Source: ${cvSource}` : "Siap Menghubungkan ke OpenCV Lokal"}</h3>
                    <p>Masukkan index kamera (0) atau URL RTSP, lalu klik Hubungkan.</p>
                  </div>
                </div>
              </>
            )}
          </section>

          <aside className="dt-side-stack">
            <section className="sr-card">
              <div className="dt-card-head">
                <h2>Path Model YOLO</h2>
                <p>Bobot model aktif di backend</p>
              </div>
              <select className="dt-select" value={modelPath} onChange={(e) => setModelPath(e.target.value)}>
                {MODEL_OPTIONS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </section>

            <section className="sr-card">
              <div className="dt-card-head row">
                <div>
                  <h2>Kelas Dikenali Model</h2>
                  <p>{DAFTAR_KELAS.length} kategori sachet aktif</p>
                </div>
                <button type="button" className="dt-toggle-chip" onClick={() => setShowKelas((s) => !s)}>
                  {showKelas ? "Tutup" : `Lihat (${DAFTAR_KELAS.length})`}
                </button>
              </div>
              {showKelas && (
                <ul className="dt-class-list">
                  {DAFTAR_KELAS.map((k, idx) => (
                    <li key={k}>
                      <span className="dt-class-idx">{idx + 1}</span>
                      {k.replace(/_/g, " ")}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="sr-card dt-result-card">
              <div className="dt-card-head row">
                <h2>Ringkasan Hasil</h2>
                {hasilDeteksi && <span className="dt-acc-pill">{hasilDeteksi.bobotKg} kg</span>}
              </div>

              {hasilDeteksi ? (
                <div className="dt-result-body">
                  <div className="dt-result-total">
                    <strong>{hasilDeteksi.total}</strong>
                    <span>
                      Sachet Terdeteksi
                      {hasilDeteksi.unknown > 0 ? ` • ${hasilDeteksi.unknown} Unknown (OOD)` : ""}
                    </span>
                  </div>

                  {hasilDeteksi.rincian.length > 0 ? (
                    <div className="dt-result-items">
                      {hasilDeteksi.rincian.map((item) => (
                        <div className="dt-result-row" key={item.kelas}>
                          <span>{item.kelas}</span>
                          <strong>{item.jumlah} pcs</strong>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="dt-result-empty">Tidak ada sachet dikenali pada gambar ini.</p>
                  )}

                  {hasilDeteksi.produsen.length > 0 && (
                    <div className="dt-result-items" style={{ marginTop: "12px", borderTop: "1px solid #e5e7eb", paddingTop: "10px" }}>
                      <span style={{ fontSize: "0.75rem", opacity: 0.7, display: "block", marginBottom: "6px" }}>
                        Rekap Produsen EPR
                      </span>
                      {hasilDeteksi.produsen.map((p) => (
                        <div className="dt-result-row" key={p.pt}>
                          <span style={{ fontSize: "0.82rem" }}>{p.pt}</span>
                          <strong>{p.jumlah} pcs</strong>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="dt-result-empty">
                  Belum ada hasil. Unggah gambar atau aktifkan kamera lalu klik <strong>Proses Deteksi</strong> untuk melihat jumlah sachet.
                </p>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}