import React, { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/DashboardPage.css";
import "./DeteksiSection.css";

const API_BASE = "";

const DEFAULT_KELAS = [
  "Energen",
  "Good_Day",
  "Kapal_Api",
  "Kopi_Luwak",
  "Luwak_White_Coffe",
  "Maxtea",
  "Torabika",
];

const DEFAULT_MODELS = ["best.onnx", "best.pt"];

const MODE_PRESETS = {
  upload: { confidence: 0.68, oodThreshold: 0.5 },
  browser: { confidence: 0.68, oodThreshold: 0.68 },
  opencv: { confidence: 0.7, oodThreshold: 0.55 },
};

const PRODUCER_FALLBACK = {
  Kapal_Api: "PT Santos Jaya Abadi",
  Good_Day: "PT Santos Jaya Abadi",
  Energen: "PT Mayora Indah Tbk",
  Torabika: "PT Mayora Indah Tbk",
  Kopi_Luwak: "PT Java Prima Abadi",
  Luwak_White_Coffe: "PT Java Prima Abadi",
  Maxtea: "PT Sari Incofood Corporation",
};

function csvEscape(value) {
  const s = value === null || value === undefined ? "" : String(value);
  return `"${s.replace(/"/g, '""')}"`;
}

function downloadCsvFile(headers, rows, filename) {
  const lines = [
    headers.map(csvEscape).join(","),
    ...rows.map((row) => headers.map((h) => csvEscape(row[h])).join(",")),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function summarizeDiagHint(diag, confidence, oodThreshold) {
  if (!diag) return "";
  const drops = diag.drops || {};
  const parts = [];
  if (drops.human_or_big > 0) parts.push("objek menutupi wajah/terlalu besar (geser sachet ke samping wajah)");
  if (drops.blur_skip > 0) parts.push("frame buram (tahan sachet 1 detik tanpa goyang)");
  if (drops.conf > 0) parts.push(`keyakinan YOLO di bawah ${confidence.toFixed(2)} (turunkan slider Confidence)`);
  if (drops.ood > 0) parts.push(`ditolak OOD Guard di bawah ${oodThreshold.toFixed(2)} (turunkan OOD Threshold)`);
  if (drops.geom > 0) parts.push("ukuran/rasio kotak di luar Minimum Area bbox");
  if (!parts.length && (!diag.raw_confs || diag.raw_confs.length === 0)) {
    return "YOLO belum melihat sachet. Dekatkan/mundurkan ±30–40 cm dengan cahaya cukup.";
  }
  return parts.length ? `Tersaring: ${parts.join(" • ")}` : "";
}

function HelpTip({ text, align = "left" }) {
  const [open, setOpen] = useState(false);
  const pos = align === "right" ? { right: 0 } : { left: 0 };
  return (
    <span
      style={{ position: "relative", display: "inline-flex", marginLeft: 6, verticalAlign: "middle" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={text}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          border: "1px solid currentColor",
          background: "transparent",
          color: "inherit",
          fontSize: 10,
          fontWeight: 700,
          cursor: "help",
          opacity: 0.85,
          padding: 0,
          lineHeight: 1,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        ?
      </button>
      {open && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            bottom: "calc(100% + 6px)",
            ...pos,
            width: 225,
            background: "#111827",
            color: "#f9fafb",
            fontSize: 11,
            fontWeight: 400,
            lineHeight: 1.4,
            padding: "8px 10px",
            borderRadius: 8,
            boxShadow: "0 6px 18px rgba(0,0,0,0.28)",
            zIndex: 60,
            whiteSpace: "normal",
            textAlign: "left",
          }}
        >
          {text}
        </span>
      )}
    </span>
  );
}

export default function DeteksiSection() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const loopTimerRef = useRef(null);
  const inFlightRef = useRef(false);
  const prevModeRef = useRef("upload");
  const lastSavedCountRef = useRef(0);

  const [modelOptions, setModelOptions] = useState(DEFAULT_MODELS);
  const [modelPath, setModelPath] = useState(DEFAULT_MODELS[0]);
  const [isSwitchingModel, setIsSwitchingModel] = useState(false);
  const [daftarKelas, setDaftarKelas] = useState(DEFAULT_KELAS);

  const [metodeInput, setMetodeInput] = useState("upload");
  const [confidence, setConfidence] = useState(MODE_PRESETS.upload.confidence);
  const [minArea, setMinArea] = useState(1500);
  const [oodGuard, setOodGuard] = useState(true);
  const [oodThreshold, setOodThreshold] = useState(MODE_PRESETS.upload.oodThreshold);
  const [countingLine, setCountingLine] = useState(55);
  const [showKelas, setShowKelas] = useState(false);
  const [showProductLogs, setShowProductLogs] = useState(false);
  const [showUnknownLogs, setShowUnknownLogs] = useState(false);

  // State Upload / Folder / ZIP
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);
  const [annotatedResults, setAnnotatedResults] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressText, setProgressText] = useState("");
  const [hasilDeteksi, setHasilDeteksi] = useState(null);
  const [productLogs, setProductLogs] = useState([]);
  const [unknownLogs, setUnknownLogs] = useState([]);
  const [apiError, setApiError] = useState("");

  // State Browser Camera
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState("");
  const [videoDevices, setVideoDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState("");
  const [liveAnnotatedUrl, setLiveAnnotatedUrl] = useState("");
  const [liveFps, setLiveFps] = useState(0);
  const [lastDiag, setLastDiag] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [capturedUrl, setCapturedUrl] = useState("");

  // State OpenCV Local
  const [cvSource, setCvSource] = useState("0");
  const [cvRunning, setCvRunning] = useState(false);
  const [cvStreamKey, setCvStreamKey] = useState(0);

  // Pasang atribut folder pada input tersembunyi tanpa warning React
  useEffect(() => {
    if (folderInputRef.current) {
      folderInputRef.current.setAttribute("webkitdirectory", "");
      folderInputRef.current.setAttribute("directory", "");
    }
  }, [metodeInput]);

  // Sinkronkan model aktif, daftar model, dan kelas dari backend
  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/health`)
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data) return;
        if (Array.isArray(data.available_models) && data.available_models.length) {
          setModelOptions(data.available_models);
        }
        if (data.model) setModelPath(data.model);
        if (Array.isArray(data.classes) && data.classes.length) {
          setDaftarKelas(data.classes);
        }
      })
      .catch(() => {
        // Backend belum aktif; pakai default
      });
    return () => {
      active = false;
    };
  }, []);

  const loadVideoDevices = useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === "videoinput");
      const sorted = [...cams].sort((a, b) => {
        const aBack = /back|rear|environment/i.test(a.label || "") ? 0 : 1;
        const bBack = /back|rear|environment/i.test(b.label || "") ? 0 : 1;
        return aBack - bBack;
      });
      setVideoDevices(sorted);
      if (sorted.length && !selectedDeviceId) {
        setSelectedDeviceId(sorted[0].deviceId);
      }
    } catch {
      // Abaikan jika browser membatasi enumerateDevices
    }
  }, [selectedDeviceId]);

  useEffect(() => {
    loadVideoDevices();
  }, [loadVideoDevices]);

  const clearLiveLoop = useCallback(() => {
    if (loopTimerRef.current) {
      clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    inFlightRef.current = false;
  }, []);

  const stopBrowserCam = useCallback(() => {
    clearLiveLoop();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCamActive(false);
    setLiveAnnotatedUrl("");
    setLiveFps(0);
    setLastDiag(null);
  }, [clearLiveLoop]);

  const stopOpencvCam = useCallback(async () => {
    setCvRunning(false);
    setLiveFps(0);
    setLastDiag(null);
    try {
      await fetch(`${API_BASE}/api/opencv/stop`, { method: "POST" });
    } catch {
      // Abaikan jika backend belum aktif
    }
  }, []);

  useEffect(() => {
    if (prevModeRef.current !== metodeInput) {
      prevModeRef.current = metodeInput;
      const preset = MODE_PRESETS[metodeInput];
      if (preset) {
        setConfidence(preset.confidence);
        setOodThreshold(preset.oodThreshold);
      }
      setApiError("");
      setLastDiag(null);
      if (metodeInput !== "browser") stopBrowserCam();
      if (metodeInput !== "opencv" && cvRunning) stopOpencvCam();
    }
  }, [metodeInput, stopBrowserCam, stopOpencvCam, cvRunning]);

  useEffect(() => {
    return () => {
      stopBrowserCam();
      fetch(`${API_BASE}/api/opencv/stop`, { method: "POST", keepalive: true }).catch(() => {});
    };
  }, [stopBrowserCam]);

  const startBrowserCam = async (deviceIdOverride) => {
    setCamError("");
    setApiError("");
    stopBrowserCam();

    const targetId = typeof deviceIdOverride === "string" ? deviceIdOverride : selectedDeviceId;
    const constraints = {
      video: targetId
        ? { deviceId: { exact: targetId }, width: { ideal: 480 }, height: { ideal: 360 } }
        : { facingMode: "environment", width: { ideal: 480 }, height: { ideal: 360 } },
      audio: false,
    };

    try {
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCamActive(true);
      await loadVideoDevices();
    } catch {
      // Fallback tanpa exact deviceId jika device sebelumnya tidak tersedia
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCamActive(true);
        await loadVideoDevices();
      } catch {
        setCamError("Tidak dapat mengakses kamera browser. Pastikan izin kamera sudah diaktifkan.");
      }
    }
  };

  const handleSelectDevice = async (newId) => {
    setSelectedDeviceId(newId);
    if (camActive) {
      await startBrowserCam(newId);
    }
  };

  const handleCaptureAndDetect = async () => {
    if (!videoRef.current || videoRef.current.readyState < 2) {
      setCamError("Kamera belum siap untuk mengambil gambar.");
      return;
    }
    setIsCapturing(true);
    setApiError("");
    setCamError("");
    try {
      const video = videoRef.current;
      const canvas = window.__srLiveCanvas || (window.__srLiveCanvas = document.createElement("canvas"));
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.68));
      if (!blob) throw new Error("Gagal menangkap frame kamera.");
      const data = await requestDetect(blob, `capture_${Date.now()}.jpg`, false);
      if (data.image_annotated) setCapturedUrl(data.image_annotated);
      const countsObj = data.summary?.counts || {};
      const producerObj = data.summary?.producer_totals || {};
      const totalKnown = data.summary?.total_known || 0;
      const unknownCount = data.summary?.unknown_count || 0;
      const totalAll = totalKnown + unknownCount;
      setUnknownLogs(data.unknowns || []);
      setHasilDeteksi({
        total: totalKnown,
        unknown: unknownCount,
        unknownLogCount: (data.unknowns || []).length,
        bobotKg: data.summary?.total_weight_kg ?? 0,
        fps: data.fps ?? 0,
        rasioUnknown: (totalAll ? (unknownCount / totalAll) * 100 : 0).toFixed(1),
        rincian: Object.entries(countsObj).map(([kelas, jumlah]) => ({
          kelas: kelas.replace(/_/g, " "),
          jumlah,
          gram: jumlah * 2,
        })),
        produsen: Object.entries(producerObj).map(([pt, jumlah]) => ({
          pt,
          jumlah,
          kg: ((jumlah * 2) / 1000).toFixed(3),
        })),
        accuracy: null,
      });
      simpanKeRiwayat(
        {
          total_known: totalKnown,
          unknown_count: unknownCount,
          total_weight_kg: data.summary?.total_weight_kg ?? 0,
          counts: countsObj,
          producer_totals: producerObj,
        },
        "Capture Kamera"
      );
    } catch (err) {
      setApiError(`Gagal capture & deteksi: ${err.message}`);
    } finally {
      setIsCapturing(false);
    }
  };

  const startOpencvCam = async () => {
    setApiError("");
    try {
      const formData = new FormData();
      formData.append("source", cvSource.trim() || "0");
      formData.append("confidence", String(confidence));
      formData.append("ood_threshold", String(oodThreshold));
      formData.append("min_area", String(minArea));
      formData.append("use_ood", String(oodGuard));
      formData.append("line_position", String(countingLine));
      formData.append("model_name", modelPath);

      const res = await fetch(`${API_BASE}/api/opencv/start`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setCvStreamKey(Date.now());
      setCvRunning(true);
    } catch (err) {
      setApiError(`Gagal memulai OpenCV kamera: ${err.message}`);
    }
  };

  // Sinkronkan slider ke OpenCV backend secara langsung saat kamera aktif
  useEffect(() => {
    if (!cvRunning) return;
    const t = setTimeout(() => {
      const formData = new FormData();
      formData.append("confidence", String(confidence));
      formData.append("ood_threshold", String(oodThreshold));
      formData.append("min_area", String(minArea));
      formData.append("use_ood", String(oodGuard));
      formData.append("line_position", String(countingLine));
      fetch(`${API_BASE}/api/opencv/config`, { method: "POST", body: formData }).catch(() => {});
    }, 150);
    return () => clearTimeout(t);
  }, [cvRunning, confidence, oodThreshold, minArea, oodGuard, countingLine]);

  const handleModelChange = async (newModel) => {
    setModelPath(newModel);
    setIsSwitchingModel(true);
    setApiError("");
    try {
      const formData = new FormData();
      formData.append("model_name", newModel);
      const res = await fetch(`${API_BASE}/api/model`, { method: "POST", body: formData });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      if (data.model) setModelPath(data.model);
      if (Array.isArray(data.classes) && data.classes.length) setDaftarKelas(data.classes);
    } catch (err) {
      setApiError(`Gagal mengganti model ke ${newModel}: ${err.message}`);
    } finally {
      setIsSwitchingModel(false);
    }
  };

  const handleFiles = (fileList) => {
    const valid = Array.from(fileList || []).filter(
      (f) => f.type.startsWith("image/") || f.name.toLowerCase().endsWith(".zip")
    );
    if (!valid.length) return;
    previewUrls.forEach((u) => {
      if (u) URL.revokeObjectURL(u);
    });
    setSelectedFiles(valid);
    setPreviewUrls(valid.map((f) => (f.type.startsWith("image/") ? URL.createObjectURL(f) : "")));
    setAnnotatedResults([]);
    setActiveIdx(0);
    setHasilDeteksi(null);
    setProductLogs([]);
    setUnknownLogs([]);
    setApiError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const simpanKeRiwayat = useCallback((summary, sumber) => {
    try {
      const existing = JSON.parse(localStorage.getItem("siresik_history") || "[]");
      const entry = {
        id: Date.now(),
        timestamp: new Date().toLocaleString("id-ID"),
        sumber,
        total_known: summary.total_known || 0,
        unknown_count: summary.unknown_count || 0,
        total_weight_kg: summary.total_weight_kg || 0,
        counts: summary.counts || {},
        producer_totals: summary.producer_totals || {},
      };
      localStorage.setItem("siresik_history", JSON.stringify([entry, ...existing].slice(0, 50)));
    } catch {
      // Abaikan jika storage penuh
    }
  }, []);

  const applyCumulativeState = useCallback(
    (cumulative, fpsVal, diagVal, sumberLabel, frameUnknownFallback = 0) => {
      const cum = cumulative || {};
      const countsObj = cum.counts || {};
      const producerObj = cum.producer_totals || {};
      const totalKnown = cum.total_known ?? 0;
      const unknownLogCount = cum.unknown_logs_count ?? (cum.unknown_logs?.length || 0);
      const unknownMetric = cum.unknown_count || frameUnknownFallback;
      const totalAll = totalKnown + unknownMetric;
      const ratio = totalAll ? (unknownMetric / totalAll) * 100 : 0;

      if (typeof fpsVal === "number") setLiveFps(fpsVal);
      if (diagVal) setLastDiag(diagVal);
      if (Array.isArray(cum.product_logs)) setProductLogs(cum.product_logs);
      if (Array.isArray(cum.unknown_logs)) setUnknownLogs(cum.unknown_logs);

      setHasilDeteksi({
        total: totalKnown,
        unknown: unknownMetric,
        unknownLogCount,
        bobotKg: cum.total_weight_kg ?? 0,
        fps: fpsVal ?? 0,
        rasioUnknown: ratio.toFixed(1),
        rincian: Object.entries(countsObj).map(([kelas, jumlah]) => ({
          kelas: kelas.replace(/_/g, " "),
          jumlah,
          gram: jumlah * 2,
        })),
        produsen: Object.entries(producerObj).map(([pt, jumlah]) => ({
          pt,
          jumlah,
          kg: ((jumlah * 2) / 1000).toFixed(3),
        })),
        accuracy: null,
      });

      if (totalKnown > lastSavedCountRef.current) {
        lastSavedCountRef.current = totalKnown;
        simpanKeRiwayat(
          {
            total_known: totalKnown,
            unknown_count: unknownMetric,
            total_weight_kg: cum.total_weight_kg ?? 0,
            counts: countsObj,
            producer_totals: producerObj,
          },
          sumberLabel
        );
      }
    },
    [simpanKeRiwayat]
  );

  // Polling state OpenCV lokal setiap 500ms
  useEffect(() => {
    if (!cvRunning) return;
    let active = true;
    const id = setInterval(async () => {
      try {
        const res = await fetch(`${API_BASE}/api/opencv/state`);
        const data = await res.json();
        if (!active) return;
        if (data.error) setApiError(data.error);
        applyCumulativeState(data.cumulative, data.fps, data.diag, `OpenCV (${data.source})`);
        if (!data.running) {
          setCvRunning(false);
        }
      } catch (err) {
        if (active) setApiError(`Koneksi OpenCV terputus: ${err.message}`);
      }
    }, 500);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [cvRunning, applyCumulativeState]);

  const requestDetect = useCallback(
    async (blob, filename, isVideoMode = false) => {
      const formData = new FormData();
      formData.append("file", blob, filename);
      formData.append("confidence", String(confidence));
      formData.append("ood_threshold", String(oodThreshold));
      formData.append("min_area", String(minArea));
      formData.append("use_ood", String(oodGuard));
      formData.append("line_position", String(countingLine));
      formData.append("is_video", String(isVideoMode));
      formData.append("model_name", modelPath);

      const res = await fetch(`${API_BASE}/api/detect/image`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data;
    },
    [confidence, oodThreshold, minArea, oodGuard, countingLine, modelPath]
  );

  // Auto-detect loop untuk Browser Camera (setTimeout berantai tanpa tumpukan request)
  useEffect(() => {
    if (metodeInput !== "browser" || !camActive) {
      clearLiveLoop();
      return;
    }

    let cancelled = false;

    const tick = async () => {
      if (cancelled) return;
      if (!inFlightRef.current && videoRef.current && videoRef.current.readyState >= 2) {
        const video = videoRef.current;
        const srcW = video.videoWidth || 640;
        const srcH = video.videoHeight || 480;
        const targetW = Math.min(416, srcW);
        const targetH = Math.max(1, Math.round((srcH * targetW) / srcW));

        const canvas = window.__srLiveCanvas || (window.__srLiveCanvas = document.createElement("canvas"));
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.getContext("2d").drawImage(video, 0, 0, targetW, targetH);

        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.55));

        if (blob && !cancelled) {
          inFlightRef.current = true;
          try {
            const data = await requestDetect(blob, `frame_${Date.now()}.jpg`, true);
            if (!cancelled) {
              setApiError("");
              if (data.image_annotated) setLiveAnnotatedUrl(data.image_annotated);
              applyCumulativeState(
                data.cumulative,
                data.fps,
                data.diag,
                "Browser Camera",
                data.summary?.unknown_count || 0
              );
            }
          } catch (err) {
            if (!cancelled) {
              setApiError(`Gagal terhubung ke backend (${API_BASE}). Detail: ${err.message}`);
            }
          } finally {
            inFlightRef.current = false;
          }
        }
      }

      if (!cancelled) {
        loopTimerRef.current = setTimeout(tick, 180);
      }
    };

    loopTimerRef.current = setTimeout(tick, 200);
    return () => {
      cancelled = true;
      clearLiveLoop();
    };
  }, [metodeInput, camActive, requestDetect, applyCumulativeState, clearLiveLoop]);

  const handleProsesUpload = async () => {
    if (!selectedFiles.length) return;
    setIsProcessing(true);
    setApiError("");
    setAnnotatedResults([]);
    setUnknownLogs([]);

    try {
      const results = [];
      let totalKnown = 0;
      let totalUnknown = 0;
      let totalWeight = 0;
      let labeledTotal = 0;
      let labeledCorrect = 0;
      const aggCounts = {};
      const aggProducer = {};
      const allUnknownLogs = [];

      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const displayName = file.webkitRelativePath || file.name;
        setProgressText(`(${i + 1}/${selectedFiles.length})`);

        if (file.name.toLowerCase().endsWith(".zip")) {
          const fd = new FormData();
          fd.append("file", file, file.name);
          fd.append("confidence", String(confidence));
          fd.append("ood_threshold", String(oodThreshold));
          fd.append("min_area", String(minArea));
          fd.append("use_ood", String(oodGuard));
          fd.append("model_name", modelPath);

          const res = await fetch(`${API_BASE}/api/detect/zip`, { method: "POST", body: fd });
          const zipData = await res.json();
          if (zipData.error) throw new Error(zipData.error);

          (zipData.results || []).forEach((r) => {
            if (!r.error) {
              results.push({
                name: r.name,
                url: r.image_annotated,
                summary: r.summary,
                expected: r.expected,
                predicted: r.predicted,
                confidence: r.confidence,
                correct: r.correct,
              });
            }
          });
          totalKnown += zipData.summary.total_known || 0;
          totalUnknown += zipData.summary.unknown_count || 0;
          totalWeight += zipData.summary.total_weight_kg || 0;
          labeledTotal += zipData.accuracy?.total || 0;
          labeledCorrect += zipData.accuracy?.correct || 0;
          Object.entries(zipData.summary.counts || {}).forEach(([k, v]) => {
            aggCounts[k] = (aggCounts[k] || 0) + v;
          });
          Object.entries(zipData.summary.producer_totals || {}).forEach(([pt, v]) => {
            aggProducer[pt] = (aggProducer[pt] || 0) + v;
          });
          allUnknownLogs.push(...(zipData.unknown_logs || []));
        } else {
          const data = await requestDetect(file, displayName, false);
          results.push({
            name: displayName,
            url: data.image_annotated,
            summary: data.summary,
            expected: data.expected,
            predicted: data.predicted,
            confidence: data.detections?.[0]?.confidence ?? null,
            correct: data.correct,
          });
          totalKnown += data.summary.total_known || 0;
          totalUnknown += data.summary.unknown_count || 0;
          totalWeight += data.summary.total_weight_kg || 0;
          if (data.expected) {
            labeledTotal += 1;
            if (data.correct) labeledCorrect += 1;
          }
          Object.entries(data.summary.counts || {}).forEach(([k, v]) => {
            aggCounts[k] = (aggCounts[k] || 0) + v;
          });
          Object.entries(data.summary.producer_totals || {}).forEach(([pt, v]) => {
            aggProducer[pt] = (aggProducer[pt] || 0) + v;
          });
          allUnknownLogs.push(...(data.unknown_logs || []));
        }
      }

      const totalAll = totalKnown + totalUnknown;
      const ratio = totalAll ? (totalUnknown / totalAll) * 100 : 0;

      setAnnotatedResults(results);
      setActiveIdx(0);
      setUnknownLogs(allUnknownLogs);
      setHasilDeteksi({
        total: totalKnown,
        unknown: totalUnknown,
        unknownLogCount: allUnknownLogs.length,
        bobotKg: Number(totalWeight.toFixed(4)),
        fps: 0,
        rasioUnknown: ratio.toFixed(1),
        rincian: Object.entries(aggCounts).map(([kelas, jumlah]) => ({
          kelas: kelas.replace(/_/g, " "),
          jumlah,
          gram: jumlah * 2,
        })),
        produsen: Object.entries(aggProducer).map(([pt, jumlah]) => ({
          pt,
          jumlah,
          kg: ((jumlah * 2) / 1000).toFixed(3),
        })),
        accuracy:
          labeledTotal > 0
            ? {
                correct: labeledCorrect,
                total: labeledTotal,
                pct: ((labeledCorrect / labeledTotal) * 100).toFixed(1),
              }
            : null,
      });

      simpanKeRiwayat(
        {
          total_known: totalKnown,
          unknown_count: totalUnknown,
          total_weight_kg: Number(totalWeight.toFixed(4)),
          counts: aggCounts,
          producer_totals: aggProducer,
        },
        selectedFiles.length > 1 ? `${selectedFiles.length} file/ZIP` : selectedFiles[0].name
      );
    } catch (err) {
      setApiError(`Gagal memproses deteksi (${API_BASE}). Detail: ${err.message}`);
    } finally {
      setIsProcessing(false);
      setProgressText("");
    }
  };

  const handlePrimaryAction = () => {
    if (metodeInput === "upload") return handleProsesUpload();
    if (metodeInput === "browser") return camActive ? stopBrowserCam() : startBrowserCam();
    if (metodeInput === "opencv") return cvRunning ? stopOpencvCam() : startOpencvCam();
  };

  const handleResetCounter = async () => {
    lastSavedCountRef.current = 0;
    setLiveAnnotatedUrl("");
    setHasilDeteksi(null);
    setProductLogs([]);
    setUnknownLogs([]);
    setLastDiag(null);
    setLiveFps(0);
    setAnnotatedResults([]);
    try {
      await fetch(`${API_BASE}/api/reset`, { method: "POST" });
    } catch {
      // Abaikan jika backend belum aktif
    }
  };

  const handleHapus = () => {
    previewUrls.forEach((u) => {
      if (u) URL.revokeObjectURL(u);
    });
    setSelectedFiles([]);
    setPreviewUrls([]);
    setAnnotatedResults([]);
    setActiveIdx(0);
    stopBrowserCam();
    stopOpencvCam();
    handleResetCounter();
  };

  const handleExportCsv = () => {
    const stamp = new Date().toISOString().replace(/[:T-]/g, "").slice(0, 14);
    if (productLogs.length > 0) {
      downloadCsvFile(
        ["waktu", "id_objek", "merek", "produsen_fmcg", "estimasi_bobot_gram", "confidence", "ood_score", "posisi_y"],
        productLogs,
        `data_produk_${stamp}.csv`
      );
      return;
    }
    if (annotatedResults.length > 0) {
      const rows = annotatedResults.map((item) => ({
        file: item.name,
        label_folder: item.expected || "-",
        prediksi: item.predicted || "-",
        produsen_fmcg: PRODUCER_FALLBACK[item.predicted] || "-",
        estimasi_bobot_gram: (item.summary?.total_known || 0) * 2,
        confidence: item.confidence ?? "",
        jumlah_objek: (item.summary?.total_known || 0) + (item.summary?.unknown_count || 0),
        unknown: item.summary?.unknown_count || 0,
        sesuai: item.expected ? (item.correct ? "Benar" : "Salah") : "-",
      }));
      downloadCsvFile(
        ["file", "label_folder", "prediksi", "produsen_fmcg", "estimasi_bobot_gram", "confidence", "jumlah_objek", "unknown", "sesuai"],
        rows,
        `hasil_deteksi_${stamp}.csv`
      );
    }
  };

  const getStatusLabel = () => {
    if (isProcessing) return `Mendeteksi ${progressText}`;
    if (metodeInput === "browser") {
      return camActive ? `LIVE${liveFps > 0 ? ` • ${liveFps} FPS` : ""}` : "Siap Streaming";
    }
    if (metodeInput === "opencv") {
      return cvRunning ? `OpenCV LIVE${liveFps > 0 ? ` • ${liveFps} FPS` : ""}` : "Menunggu Koneksi";
    }
    return selectedFiles.length ? `${selectedFiles.length} File Siap` : "Menunggu Input";
  };

  const currentAnnotated = annotatedResults[activeIdx];
  const currentPreview = currentAnnotated?.url || previewUrls[activeIdx] || "";
  const currentName = currentAnnotated
    ? `Hasil • ${currentAnnotated.name} → ${currentAnnotated.predicted} (${currentAnnotated.summary?.total_known || 0} sachet)`
    : selectedFiles[activeIdx]?.webkitRelativePath || selectedFiles[activeIdx]?.name || "";

  const diagHint =
    (camActive || cvRunning) && hasilDeteksi && hasilDeteksi.total === 0
      ? summarizeDiagHint(lastDiag, confidence, oodThreshold)
      : "";

  const topButtonLabel = () => {
    if (metodeInput === "upload") return isProcessing ? `Memproses ${progressText}...` : "Proses Deteksi";
    if (metodeInput === "browser") return camActive ? "■ Stop Kamera" : "▶ Start Kamera";
    return cvRunning ? "■ Stop OpenCV" : "▶ Start OpenCV";
  };

  return (
    <div className="sr-app">
      <main className="sr-main">
        <header className="sr-topbar">
          <div className="sr-topbar-left">
            <span className="dt-badge">EPR-Lens (SI-RESIK) • {modelPath}</span>
          </div>

          <div className="sr-topbar-actions">
            <button type="button" className="sr-btn-outline" onClick={() => navigate("/dashboard")}>
              ← Lihat Ringkasan Deteksi
            </button>
            <button
              type="button"
              className="sr-btn-primary"
              onClick={handlePrimaryAction}
              disabled={isProcessing || (metodeInput === "upload" && !selectedFiles.length)}
            >
              {topButtonLabel()}
            </button>
          </div>
        </header>

        <section className="sr-page-head">
          <div>
            <h2>EPR-Lens (SI-RESIK): Deteksi dan Counting Kemasan Sachet</h2>
            <p>
              Falsafah Hamemayu Hayuning Bawana • Mitra: DLHK Kabupaten Sidoarjo • Clean Inside, Green Outside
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
              <h2>Konfigurasi</h2>
              <p>Metode & ambang batas deteksi</p>
            </div>

            <div className="dt-group">
              <span className="dt-label">Mode Input</span>
              <div className="dt-method-list">
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "upload" ? "active" : ""}`}
                  onClick={() => setMetodeInput("upload")}
                >
                  Upload gambar / folder
                </button>
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "browser" ? "active" : ""}`}
                  onClick={() => setMetodeInput("browser")}
                >
                  Browser camera - Streamlit Cloud
                </button>
                <button
                  type="button"
                  className={`dt-method-btn ${metodeInput === "opencv" ? "active" : ""}`}
                  onClick={() => setMetodeInput("opencv")}
                >
                  OpenCV camera - local runtime
                </button>
              </div>
            </div>

            <div className="dt-group">
              <div className="dt-slider-meta">
                <span className="dt-label" style={{ display: "inline-flex", alignItems: "center" }}>Confidence threshold<HelpTip text="Batas minimum tingkat keyakinan model YOLOv8n (0.05–0.95) untuk menerima deteksi merek sachet. Nilai lebih rendah mendeteksi kemasan buram/miring, nilai lebih tinggi mengurangi salah deteksi." /></span>
                <strong>{confidence.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.95"
                step="0.01"
                value={confidence}
                onChange={(e) => setConfidence(parseFloat(e.target.value))}
                className="dt-range"
              />
            </div>

            <div className="dt-group">
              <span className="dt-label">Minimum area bbox</span>
              <div className="dt-stepper">
                <input
                  type="number"
                  value={minArea}
                  min="100"
                  max="100000"
                  step="100"
                  onChange={(e) => setMinArea(Number(e.target.value) || 100)}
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
                  <span className="dt-label" style={{ display: "inline-flex", alignItems: "center" }}>OOD threshold<HelpTip text="Ambang batas penyaring objek asing (OOD Guard berbasis embedding MobileNetV3-small). Objek dengan skor kemiripan di bawah batas ini ditolak sebagai Unknown agar benda luar daftar tidak ikut terhitung." /></span>
                  <strong>{oodThreshold.toFixed(2)}</strong>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="0.95"
                  step="0.01"
                  value={oodThreshold}
                  onChange={(e) => setOodThreshold(parseFloat(e.target.value))}
                  className="dt-range"
                />
              </div>
            )}

            {metodeInput !== "upload" && (
              <div className="dt-group">
                <div className="dt-slider-meta">
                  <span className="dt-label">Posisi garis counting (%)</span>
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
            )}
          </section>

          <section className="sr-card dt-upload-card">
            <div className="dt-card-head row">
              <div>
                <h2>
                  {metodeInput === "upload" && "Upload gambar / folder / ZIP"}
                  {metodeInput === "browser" && "Browser camera - WebRTC / Live"}
                  {metodeInput === "opencv" && "OpenCV camera - local runtime"}
                </h2>
                <p>
                  {metodeInput === "upload" && "Pilih satu/banyak gambar, satu folder, atau file .ZIP"}
                  {metodeInput === "browser" && "Kamera browser aktif otomatis dengan deteksi & counting real-time"}
                  {metodeInput === "opencv" && "Stream real-time langsung dari OpenCV backend lokal (models/best.onnx / .pt)"}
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
                    accept="image/*,.zip"
                    multiple
                    hidden
                    onChange={(e) => handleFiles(e.target.files)}
                  />
                  <input
                    ref={folderInputRef}
                    type="file"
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
                      <h3>Seret dan lepas gambar atau ZIP di sini</h3>
                      <p>
                        {selectedFiles.length
                          ? `${selectedFiles.length} file siap diproses (termasuk ZIP/folder)`
                          : "Bisa pilih banyak file sekaligus, folder berisi subfolder kelas, atau arsip .ZIP"}
                      </p>
                      <span className="dt-pick-btn">Pilih File / ZIP</span>
                    </div>
                  )}
                </div>

                {(annotatedResults.length > 1 || selectedFiles.length > 1) && (
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
                    {(annotatedResults.length > 0 ? annotatedResults : selectedFiles).map((item, idx) => {
                      const label = item.name || item.webkitRelativePath || `File ${idx + 1}`;
                      return (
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
                          {idx + 1}. {label.slice(-16)}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="dt-upload-actions">
                  <button
                    type="button"
                    className="sr-btn-primary"
                    onClick={handleProsesUpload}
                    disabled={isProcessing || !selectedFiles.length}
                  >
                    {isProcessing ? `Memproses ${progressText}...` : "Proses Deteksi"}
                  </button>
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={() => folderInputRef.current?.click()}
                  >
                    Pilih Folder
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
                    className={`dt-camera-video ${camActive ? "show" : ""}`} style={liveAnnotatedUrl ? { position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" } : { objectFit: "contain", background: "#111827" }}
                  />
                  {camActive && liveAnnotatedUrl && (
                    <img
                      src={liveAnnotatedUrl}
                      alt="Live deteksi kamera browser"
                      style={{ width: "100%", height: "100%", objectFit: "contain", background: "#111827", display: "block" }}
                    />
                  )}
                  {!liveAnnotatedUrl && (
                    <div className="dt-counting-line" style={{ top: `${countingLine}%` }}>
                      <span>Garis Counting ({countingLine}%)</span>
                    </div>
                  )}
                  {!camActive && (
                    <div className="dt-camera-placeholder">
                      <h3>Kamera Browser Belum Aktif</h3>
                      <p>Klik START untuk membuka webcam dan memulai deteksi otomatis seperti di Streamlit.</p>
                      {camError && <p className="dt-cam-error">{camError}</p>}
                    </div>
                  )}
                  {camActive && (
                    <div className="dt-live-badge" style={{ top: "auto", bottom: "12px", left: "12px" }}>
                      <i /> LIVE • Auto Detect{liveFps > 0 ? ` (${liveFps} FPS)` : ""}
                    </div>
                  )}
                </div>

                {diagHint && (
                  <p style={{ marginTop: "8px", fontSize: "0.82rem", color: "#92400e", background: "#fef3c7", padding: "8px 12px", borderRadius: "8px" }}>
                    {diagHint}
                  </p>
                )}

                <div className="dt-upload-actions" style={{ justifyContent: "space-between", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                    {!camActive ? (
                      <button type="button" className="dt-btn-danger" onClick={() => startBrowserCam()}>
                        START
                      </button>
                    ) : (
                      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                        <button type="button" className="sr-btn-primary" onClick={handleCaptureAndDetect} disabled={isCapturing}>
                          {isCapturing ? "Mendeteksi..." : "Capture & Deteksi"}
                        </button>
                        <button type="button" className="dt-btn-danger" onClick={stopBrowserCam}>
                        ■ STOP
                      </button>
                      </div>
                    )}
                    <button type="button" className="sr-btn-outline" onClick={handleResetCounter}>
                      Reset Counter
                    </button>
                  </div>

                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <select
                      aria-label="Select Device"
                      value={selectedDeviceId}
                      onChange={(e) => handleSelectDevice(e.target.value)}
                      className="dt-select"
                      style={{ maxWidth: "220px", padding: "6px 10px", fontSize: "0.85rem" }}
                    >
                      {videoDevices.length === 0 && <option value="">SELECT DEVICE</option>}
                      {videoDevices.map((d, i) => (
                        <option key={d.deviceId || i} value={d.deviceId}>
                          {d.label || `Kamera ${i + 1}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {capturedUrl && (
                  <div style={{ marginTop: "12px", border: "1px solid #d1d5db", borderRadius: "12px", padding: "10px", background: "#f9fafb" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <strong style={{ fontSize: "0.85rem" }}>Hasil Capture Terdeteksi</strong>
                      <button type="button" className="dt-toggle-chip" onClick={() => setCapturedUrl("")}>Tutup</button>
                    </div>
                    <img src={capturedUrl} alt="Hasil capture deteksi sachet" style={{ width: "100%", borderRadius: "8px", display: "block" }} />
                  </div>
                )}
            {metodeInput === "opencv" && (
              <>
                <div className="dt-cv-config">
                  <label htmlFor="cv-source">Camera index / Stream URL</label>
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
                      onClick={() => (cvRunning ? stopOpencvCam() : startOpencvCam())}
                    >
                      {cvRunning ? "Stop kamera" : "Start kamera"}
                    </button>
                    <button type="button" className="sr-btn-outline" onClick={handleResetCounter}>
                      Reset counter
                    </button>
                  </div>
                </div>

                <div className="dt-camera-stage cv">
                  {cvRunning ? (
                    <img
                      src={`${API_BASE}/api/opencv/stream?k=${cvStreamKey}`}
                      alt="Live stream OpenCV lokal"
                      style={{ width: "100%", height: "100%", objectFit: "contain", background: "#111827", display: "block" }}
                    />
                  ) : (
                    <>
                      <div className="dt-counting-line" style={{ top: `${countingLine}%` }}>
                        <span>Garis Counting ({countingLine}%)</span>
                      </div>
                      <div className="dt-camera-placeholder">
                        <h3>Siap Menghubungkan ke OpenCV Lokal</h3>
                        <p>Masukkan index kamera (0) lalu klik Start kamera untuk deteksi real-time backend.</p>
                      </div>
                    </>
                  )}
                </div>

                {diagHint && (
                  <p style={{ marginTop: "8px", fontSize: "0.82rem", color: "#92400e", background: "#fef3c7", padding: "8px 12px", borderRadius: "8px" }}>
                    {diagHint}
                  </p>
                )}
              </>
            )}
          </section>

          <aside className="dt-side-stack">
            <section className="sr-card">
              <div className="dt-card-head">
                <h2 style={{ display: "inline-flex", alignItems: "center" }}>Pilih Model YOLO<HelpTip align="right" text="Pilih bobot model inferensi: best.onnx (lebih cepat di CPU/real-time) atau best.pt (PyTorch standar)." /></h2>
                <p>{isSwitchingModel ? "Memuat model..." : "Bobot model aktif di backend"}</p>
              </div>
              <select
                className="dt-select"
                value={modelPath}
                disabled={isSwitchingModel || cvRunning}
                onChange={(e) => handleModelChange(e.target.value)}
              >
                {modelOptions.map((m) => (
                  <option key={m} value={m}>{`models/${m}`}</option>
                ))}
              </select>
            </section>

            <section className="sr-card">
              <div className="dt-card-head row">
                <div>
                  <h2>Kelas dikenali model</h2>
                  <p>{daftarKelas.length} kategori sachet aktif</p>
                </div>
                <button type="button" className="dt-toggle-chip" onClick={() => setShowKelas((s) => !s)}>
                  {showKelas ? "Tutup" : `Lihat (${daftarKelas.length})`}
                </button>
              </div>
              {showKelas && (
                <ul className="dt-class-list">
                  {daftarKelas.map((k, idx) => (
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
                {hasilDeteksi && <span className="dt-acc-pill" style={{ display: "inline-flex", alignItems: "center" }}>{hasilDeteksi.bobotKg} kg<HelpTip align="right" text="Konversi rata-rata 2 gram (0,002 kg) per sachet sesuai Bab II.3 Proposal EPR-Lens" /></span>}
              </div>

              {hasilDeteksi ? (
                <div className="dt-result-body">
                  <div className="dt-result-total">
                    <strong>{hasilDeteksi.total}</strong>
                    <span>
                      unit sachet • {hasilDeteksi.bobotKg} kg
                    </span>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", margin: "8px 0 10px", fontSize: "0.78rem" }}>
                    <div style={{ background: "#f3f4f6", padding: "6px 8px", borderRadius: "8px" }}>
                      Unknown (OOD): <strong>{hasilDeteksi.unknown}</strong>
                    </div>
                    <div style={{ background: "#f3f4f6", padding: "6px 8px", borderRadius: "8px" }}>
                      Rasio Unknown: <strong>{hasilDeteksi.rasioUnknown}%</strong>
                    </div>
                    <div style={{ background: "#f3f4f6", padding: "6px 8px", borderRadius: "8px" }}>
                      Kecepatan: <strong>{hasilDeteksi.fps > 0 ? `${hasilDeteksi.fps} FPS` : "Siap"}</strong>
                    </div>
                    <div style={{ background: "#f3f4f6", padding: "6px 8px", borderRadius: "8px" }}>
                      Log Unknown: <strong>{hasilDeteksi.unknownLogCount || 0}</strong>
                    </div>
                  </div>

                  {hasilDeteksi.accuracy && (
                    <div style={{ background: "#dcfce7", color: "#166534", padding: "6px 10px", borderRadius: "8px", fontSize: "0.8rem", marginBottom: "10px" }}>
                      Akurasi label: <strong>{hasilDeteksi.accuracy.correct}/{hasilDeteksi.accuracy.total} ({hasilDeteksi.accuracy.pct}%)</strong>
                    </div>
                  )}

                  {hasilDeteksi.rincian.length > 0 ? (
                    <div className="dt-result-items">
                      {hasilDeteksi.rincian.map((item) => (
                        <div className="dt-result-row" key={item.kelas}>
                          <span>{item.kelas}</span>
                          <strong>{item.jumlah} unit ({item.gram} g)</strong>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="dt-result-empty">Tidak ada sachet dikenali pada sesi ini.</p>
                  )}

                  {hasilDeteksi.produsen.length > 0 && (
                    <div className="dt-result-items" style={{ marginTop: "10px", borderTop: "1px solid #e5e7eb", paddingTop: "8px" }}>
                      <span style={{ fontSize: "0.75rem", opacity: 0.7, display: "block", marginBottom: "6px" }}>
                        Rekap Ketertelusuran EPR (4 PT)
                      </span>
                      {hasilDeteksi.produsen.map((p) => (
                        <div className="dt-result-row" key={p.pt}>
                          <span style={{ fontSize: "0.8rem" }}>{p.pt}</span>
                          <strong>{p.jumlah} ({p.kg} kg)</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "12px" }}>
                    {(productLogs.length > 0 || annotatedResults.length > 0) && (
                      <button type="button" className="sr-btn-primary" style={{ fontSize: "0.78rem", padding: "6px 10px" }} onClick={handleExportCsv}>
                        Download CSV
                      </button>
                    )}
                    {productLogs.length > 0 && (
                      <button type="button" className="dt-toggle-chip" onClick={() => setShowProductLogs((v) => !v)}>
                        {showProductLogs ? "Tutup Log Produk" : `Log Produk (${productLogs.length})`}
                      </button>
                    )}
                    {unknownLogs.length > 0 && (
                      <button type="button" className="dt-toggle-chip" onClick={() => setShowUnknownLogs((v) => !v)}>
                        {showUnknownLogs ? "Tutup Unknown" : `Log Unknown (${unknownLogs.length})`}
                      </button>
                    )}
                  </div>

                  {showProductLogs && productLogs.length > 0 && (
                    <div style={{ marginTop: "10px", maxHeight: "150px", overflowY: "auto", fontSize: "0.74rem", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "6px" }}>
                      {productLogs.slice(-10).reverse().map((row, i) => (
                        <div key={i} style={{ borderBottom: "1px solid #f3f4f6", padding: "3px 0" }}>
                          <strong>{row.merek}</strong> • ID {row.id_objek} • {row.waktu} • conf {row.confidence}
                        </div>
                      ))}
                    </div>
                  )}

                  {showUnknownLogs && unknownLogs.length > 0 && (
                    <div style={{ marginTop: "10px", maxHeight: "150px", overflowY: "auto", fontSize: "0.74rem", border: "1px solid #fecaca", background: "#fef2f2", borderRadius: "8px", padding: "6px" }}>
                      {unknownLogs.slice(-10).reverse().map((row, i) => (
                        <div key={i} style={{ borderBottom: "1px solid #fee2e2", padding: "3px 0" }}>
                          <strong>unknown</strong> • {row.reason} • conf {row.confidence}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="dt-result-empty">
                  Belum ada hasil. Unggah gambar/folder/ZIP atau aktifkan kamera untuk melihat ringkasan, bobot kg, dan rekap EPR 4 PT.
                </p>
              )}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
