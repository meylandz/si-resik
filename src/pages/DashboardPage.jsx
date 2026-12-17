import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./DashboardPage.css";

const DATA_HARIAN = [
  { label: "Sen, 14 Des", pagi: 28, sore: 19 },
  { label: "Sel, 15 Des", pagi: 42, sore: 31 },
  { label: "Rab, 16 Des", pagi: 35, sore: 48 },
  { label: "Kam, 17 Des", pagi: 54, sore: 42 },
  { label: "Jum, 18 Des", pagi: 46, sore: 38 },
];

const DATA_BULANAN = [
  { label: "Agu 2026", pagi: 320, sore: 290 },
  { label: "Sep 2026", pagi: 410, sore: 350 },
  { label: "Okt 2026", pagi: 480, sore: 420 },
  { label: "Nov 2026", pagi: 530, sore: 490 },
  { label: "Des 2026", pagi: 610, sore: 540 },
];

const CLASS_COLORS = {
  Kapal_Api: "#1F472E",
  Good_Day: "#6BAF5D",
  Luwak_White_Coffe: "#B58A48",
  Kopi_Luwak: "#8A5624",
  Energen: "#4F775E",
  Torabika: "#A3B18A",
  Maxtea: "#C7B299",
};

const DEFAULT_DISTRIBUSI = [
  { nama: "Kapal Api", jumlah: 1460, persen: 38, warna: "#1F472E" },
  { nama: "Good Day", jumlah: 922, persen: 24, warna: "#6BAF5D" },
  { nama: "Luwak White Coffe", jumlah: 691, persen: 18, warna: "#B58A48" },
  { nama: "Kopi Luwak", jumlah: 312, persen: 8, warna: "#8A5624" },
  { nama: "Energen", jumlah: 240, persen: 6, warna: "#4F775E" },
  { nama: "Torabika", jumlah: 120, persen: 3, warna: "#A3B18A" },
  { nama: "Maxtea", jumlah: 97, persen: 3, warna: "#C7B299" },
];

const DEFAULT_LOG = [
  { id: "#024", tanggal: "Kam, 17 Des 2026", jam: "16:20 WIB", jumlah: 24, akurasi: "0.048 kg" },
  { id: "#023", tanggal: "Kam, 17 Des 2026", jam: "14:15 WIB", jumlah: 18, akurasi: "0.036 kg" },
  { id: "#022", tanggal: "Rab, 16 Des 2026", jam: "11:30 WIB", jumlah: 42, akurasi: "0.084 kg" },
  { id: "#021", tanggal: "Rab, 16 Des 2026", jam: "09:10 WIB", jumlah: 12, akurasi: "0.024 kg" },
];

function buildSmoothPath(points) {
  if (!points.length) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const cx = (p0.x + p1.x) / 2;
    d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [periode, setPeriode] = useState("harian");
  const [hoveredIdx, setHoveredIdx] = useState(3);
  const [searchQuery, setSearchQuery] = useState("");
  const [timerRunning, setTimerRunning] = useState(true);
  const [seconds, setSeconds] = useState(5048);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("siresik_history") || "[]");
      if (Array.isArray(saved)) setHistory(saved);
    } catch {
      setHistory([]);
    }
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const hasRealData = history.length > 0;

  const { totalResidu, totalBobotKg, totalSesi, distribusi, logList, latestSession } = useMemo(() => {
    if (!hasRealData) {
      return {
        totalResidu: 3842,
        totalBobotKg: 7.684,
        totalSesi: 128,
        distribusi: DEFAULT_DISTRIBUSI,
        logList: DEFAULT_LOG,
        latestSession: {
          id: "#024",
          total: 12,
          timestamp: "16:20 – 16:55 WIB",
          chips: [
            { nama: "Kapal Api", jumlah: 5 },
            { nama: "Good Day", jumlah: 4 },
            { nama: "Luwak", jumlah: 3 },
          ],
        },
      };
    }

    let residu = 0;
    let bobot = 0;
    const countsMap = {};

    history.forEach((entry) => {
      residu += Number(entry.total_known || 0);
      bobot += Number(entry.total_weight_kg || 0);
      Object.entries(entry.counts || {}).forEach(([cls, qty]) => {
        if (cls === "Indocafe") return;
        countsMap[cls] = (countsMap[cls] || 0) + Number(qty || 0);
      });
    });

    const totalCounts = Object.values(countsMap).reduce((a, b) => a + b, 0) || 1;
    const dist = Object.entries(countsMap)
      .sort((a, b) => b[1] - a[1])
      .map(([cls, qty]) => ({
        nama: cls.replace(/_/g, " "),
        jumlah: qty,
        persen: Math.round((qty / totalCounts) * 1000) / 10,
        warna: CLASS_COLORS[cls] || "#4F775E",
      }));

    const logs = history.slice(0, 10).map((entry, idx) => ({
      id: `#${String(history.length - idx).padStart(3, "0")}`,
      tanggal: entry.timestamp || "-",
      jam: entry.sumber || "Upload",
      jumlah: Number(entry.total_known || 0),
      akurasi: `${Number(entry.total_weight_kg || 0).toFixed(3)} kg`,
    }));

    const latest = history[0];
    const latestChips = Object.entries(latest.counts || {})
      .filter(([cls]) => cls !== "Indocafe")
      .slice(0, 3)
      .map(([cls, qty]) => ({ nama: cls.replace(/_/g, " "), jumlah: qty }));

    return {
      totalResidu: residu,
      totalBobotKg: bobot,
      totalSesi: history.length,
      distribusi: dist.length ? dist : DEFAULT_DISTRIBUSI,
      logList: logs,
      latestSession: {
        id: `#${String(history.length).padStart(3, "0")}`,
        total: Number(latest.total_known || 0),
        timestamp: latest.timestamp || "-",
        chips: latestChips,
      },
    };
  }, [history, hasRealData]);

  const formatTimer = (total) => {
    const h = String(Math.floor(total / 3600)).padStart(2, "0");
    const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
    const s = String(total % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  const handleExportCSV = () => {
    const header = "ID Sesi,Waktu/Tanggal,Sumber,Jumlah Sachet,Estimasi Bobot\n";
    const rows = logList
      .map((r) => `${r.id},"${r.tanggal}","${r.jam}",${r.jumlah},"${r.akurasi}"`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `riwayat-deteksi-siresik-${periode}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const chartData = periode === "harian" ? DATA_HARIAN : DATA_BULANAN;
  const maxVal = Math.max(...chartData.flatMap((d) => [d.pagi, d.sore])) * 1.2;
  const svgW = 540;
  const svgH = 190;
  const padX = 36;
  const padTop = 20;
  const padBottom = 34;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padTop - padBottom;

  const getPoints = (key) =>
    chartData.map((d, i) => ({
      x: padX + (i / (chartData.length - 1)) * plotW,
      y: padTop + plotH - (d[key] / maxVal) * plotH,
      val: d[key],
      label: d.label,
    }));

  const pagiPts = getPoints("pagi");
  const sorePts = getPoints("sore");
  const pagiPath = buildSmoothPath(pagiPts);
  const sorePath = buildSmoothPath(sorePts);
  const activePt = chartData[hoveredIdx] || chartData[chartData.length - 1];

  const filteredLog = logList.filter(
    (item) =>
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tanggal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.jam.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="sr-app">
      <main className="sr-main">
        <header className="sr-topbar">
          <div className="sr-topbar-left">
            <div className="sr-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7268" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Cari sesi atau tanggal..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="sr-topbar-actions">
            <button className="sr-btn-outline" onClick={handleExportCSV}>
              ↓ Export CSV
            </button>
            <button
              className="sr-btn-primary"
              onClick={() => navigate("/deteksi")}
            >
              + Mulai Deteksi Baru
            </button>
          </div>
        </header>

        <section className="sr-page-head">
          <div>
            <h2>Ringkasan Deteksi</h2>
            <p>
              Sistem cerdas berbasis AI untuk audit dan perhitungan residu
              kemasan sachet di Sidoarjo
            </p>
          </div>
          <span className="sr-date-badge">
            {hasRealData ? "Data Live (localStorage)" : "Mode Demo (Belum ada deteksi)"}
          </span>
        </section>

        <section className="sr-kpi-grid">
          <article className="sr-card sr-card-featured">
            <div className="sr-kpi-top">
              <span>Total Residu</span>
              <span className="sr-pill-icon">↗</span>
            </div>
            <div className="sr-kpi-value">{totalResidu.toLocaleString("id-ID")}</div>
            <p className="sr-kpi-note">
              Estimasi bobot: {totalBobotKg.toFixed(3)} kg (2g/sachet)
            </p>
          </article>

          <article className="sr-card">
            <div className="sr-kpi-top">
              <span>Model Aktif</span>
              <span className="sr-pill-icon light">↗</span>
            </div>
            <div className="sr-kpi-value">YOLOv8</div>
            <p className="sr-kpi-note">OOD Guard Aktif • FastAPI</p>
          </article>

          <article className="sr-card">
            <div className="sr-kpi-top">
              <span>Sesi Audit</span>
              <span className="sr-pill-icon light">↗</span>
            </div>
            <div className="sr-kpi-value">{totalSesi}</div>
            <p className="sr-kpi-note">
              {hasRealData ? "Tersimpan di browser" : "Sesi terdata di TPS3R"}
            </p>
          </article>

          <article className="sr-card">
            <div className="sr-kpi-top">
              <span>Merek Teridentifikasi</span>
              <span className="sr-pill-icon light">↗</span>
            </div>
            <div className="sr-kpi-value">7 Jenis</div>
            <p className="sr-kpi-note">Kapal Api, Good Day, Luwak, dll.</p>
          </article>
        </section>

        <section className="sr-mid-grid">
          <article className="sr-card sr-chart-card">
            <div className="sr-card-header">
              <div>
                <h3>Grafik Riwayat Deteksi</h3>
                <p className="sr-card-sub">
                  Perbandingan jumlah sachet terdeteksi Sesi Pagi & Sore
                </p>
              </div>
              <div className="sr-toggle">
                <button
                  className={periode === "harian" ? "active" : ""}
                  onClick={() => {
                    setPeriode("harian");
                    setHoveredIdx(3);
                  }}
                >
                  Hari / Tanggal
                </button>
                <button
                  className={periode === "bulanan" ? "active" : ""}
                  onClick={() => {
                    setPeriode("bulanan");
                    setHoveredIdx(4);
                  }}
                >
                  Bulanan
                </button>
              </div>
            </div>

            <div className="sr-chart-legend">
              <span>
                <i style={{ background: "#6BAF5D" }} /> Sesi Pagi
              </span>
              <span>
                <i style={{ background: "#B58A48" }} /> Sesi Sore
              </span>
              <span className="sr-tooltip-inline">
                <strong>{activePt.label}:</strong> {activePt.pagi} pagi •{" "}
                {activePt.sore} sore
              </span>
            </div>

            <div className="sr-svg-wrap">
              <svg viewBox={`0 0 ${svgW} ${svgH}`} className="sr-line-svg">
                <defs>
                  <linearGradient id="gradPagi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6BAF5D" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#6BAF5D" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="gradSore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B58A48" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#B58A48" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                  const y = padTop + plotH * t;
                  return (
                    <line
                      key={i}
                      x1={padX}
                      y1={y}
                      x2={svgW - padX}
                      y2={y}
                      stroke="#E5DFD3"
                      strokeDasharray="4 4"
                    />
                  );
                })}

                <path
                  d={`${pagiPath} L ${pagiPts[pagiPts.length - 1].x} ${padTop + plotH} L ${pagiPts[0].x} ${padTop + plotH} Z`}
                  fill="url(#gradPagi)"
                />
                <path
                  d={`${sorePath} L ${sorePts[sorePts.length - 1].x} ${padTop + plotH} L ${sorePts[0].x} ${padTop + plotH} Z`}
                  fill="url(#gradSore)"
                />

                <path d={pagiPath} fill="none" stroke="#6BAF5D" strokeWidth="3" strokeLinecap="round" />
                <path d={sorePath} fill="none" stroke="#B58A48" strokeWidth="3" strokeLinecap="round" />

                {pagiPts.map((pt, i) => (
                  <g
                    key={i}
                    className="sr-chart-point"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onClick={() => setHoveredIdx(i)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredIdx === i ? 6 : 4}
                      fill="#FFFFFF"
                      stroke="#6BAF5D"
                      strokeWidth="3"
                    />
                    <circle
                      cx={sorePts[i].x}
                      cy={sorePts[i].y}
                      r={hoveredIdx === i ? 6 : 4}
                      fill="#FFFFFF"
                      stroke="#B58A48"
                      strokeWidth="3"
                    />
                    <text
                      x={pt.x}
                      y={svgH - 10}
                      textAnchor="middle"
                      fill={hoveredIdx === i ? "#1F472E" : "#7A746A"}
                      fontWeight={hoveredIdx === i ? "700" : "500"}
                      fontSize="11"
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </article>

          <article className="sr-card sr-session-card">
            <div className="sr-card-header">
              <h3>Sesi Deteksi Terakhir</h3>
              <span className="sr-status-pill">Aktif</span>
            </div>

            <div className="sr-sachet-shelf">
              {latestSession.chips.length > 0 ? (
                latestSession.chips.map((c) => (
                  <div className="sr-sachet-chip" key={c.nama}>
                    <span>{c.nama}</span>
                    <strong>{c.jumlah} pcs</strong>
                  </div>
                ))
              ) : (
                <div className="sr-sachet-chip">
                  <span>Belum ada</span>
                  <strong>0 pcs</strong>
                </div>
              )}
            </div>

            <div className="sr-session-info">
              <strong>Sesi Aktif {latestSession.id}</strong>
              <span>
                {latestSession.total} Sachet Terdeteksi • {latestSession.timestamp}
              </span>
            </div>

            <button
              className="sr-btn-primary full"
              onClick={() => navigate("/deteksi")}
            >
              Lihat Detail Sesi →
            </button>
          </article>
        </section>

        <section className="sr-bot-grid">
          <article className="sr-card">
            <div className="sr-card-header">
              <h3>Distribusi 7 Kelas Produk</h3>
            </div>
            <div className="sr-dist-list">
              {distribusi.map((item) => (
                <div className="sr-dist-row" key={item.nama}>
                  <div className="sr-dist-meta">
                    <span className="sr-dist-name">{item.nama}</span>
                    <span className="sr-dist-val">
                      {item.jumlah.toLocaleString("id-ID")} pcs ({item.persen}%)
                    </span>
                  </div>
                  <div className="sr-progress-track">
                    <div
                      className="sr-progress-fill"
                      style={{ width: `${item.persen}%`, background: item.warna }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="sr-card">
            <div className="sr-card-header">
              <h3>Log Riwayat Terbaru</h3>
            </div>
            <div className="sr-log-list">
              {filteredLog.map((log) => (
                <div className="sr-log-item" key={log.id}>
                  <div>
                    <strong>Sesi {log.id}</strong>
                    <p>
                      {log.tanggal} • {log.jam}
                    </p>
                  </div>
                  <div className="sr-log-right">
                    <span className="sr-log-count">{log.jumlah} sachet</span>
                    <span className="sr-log-acc">{log.akurasi}</span>
                  </div>
                </div>
              ))}
              {filteredLog.length === 0 && (
                <p className="sr-empty">Tidak ada sesi yang cocok.</p>
              )}
            </div>
          </article>

          <article className="sr-card sr-timer-card">
            <span className="sr-timer-label">Waktu Sesi Aktif</span>
            <div className="sr-timer-clock">{formatTimer(seconds)}</div>
            <p className="sr-timer-sub">Model: YOLOv8 Running</p>
            <div className="sr-timer-btns">
              <button onClick={() => setTimerRunning((r) => !r)}>
                {timerRunning ? "⏸ Jeda" : "▶ Lanjut"}
              </button>
              <button
                className="reset"
                onClick={() => {
                  setTimerRunning(false);
                  setSeconds(0);
                }}
              >
                ↺ Reset
              </button>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}