import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import './DashboardPage.css';
import './DashboardPages.css';
import {
  BAR_DATA_BULANAN,
  DATASET_STORAGE_KEY,
  INITIAL_OOD_QUEUE,
  aggregateRowsByLabel,
  buildDefaultProduk,
  buildPtDonutStats,
  downloadExcel,
  getHarianRows,
  toSlug,
} from '../data/dashboardData';
import SessionBarChartCard from '../components/charts/SessionBarChartCard';
import PtDonutChartCard from '../components/charts/PtDonutChartCard';

/* === IKON SVG VEKTOR TAJAM (BEBAS MASALAH ENCODING / FONT HILANG) === */
const IconCalendar = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const IconMapPin = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconDownload = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const IconFolder = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
  </svg>
);

const IconEdit = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const IconBolt = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const IconBuilding = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <line x1="9" y1="6" x2="9.01" y2="6" />
    <line x1="15" y1="6" x2="15.01" y2="6" />
    <line x1="9" y1="10" x2="9.01" y2="10" />
    <line x1="15" y1="10" x2="15.01" y2="10" />
    <line x1="9" y1="14" x2="9.01" y2="14" />
    <line x1="15" y1="14" x2="15.01" y2="14" />
    <path d="M9 22v-4h6v4" />
  </svg>
);

const IconCheck = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 4 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconArrowUpRight = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
);

const DASHBOARD_API_BASE = (import.meta?.env?.VITE_API_BASE || '').replace(/\/+$/, '');

const fetchDashboardSummary = async () => {
  try {
    const res = await fetch(`${DASHBOARD_API_BASE}/api/dashboard/summary`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
};
/* 0. LAYOUT UTAMA DASHBOARD (/dashboard/*) */
export const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [lokasi, setLokasi] = useState('TPS3R Kureksari Mekarsari');
  const [exportOpen, setExportOpen] = useState(false);

  const handleExportRekap = (tipe) => {
    setExportOpen(false);
    const source = tipe === 'harian' ? getHarianRows() : BAR_DATA_BULANAN;
    const headers = [
      'No',
      tipe === 'harian' ? 'Hari / Tanggal' : 'Periode Bulan',
      'Lokasi',
      'Sesi Pagi (pcs)',
      'Sesi Sore (pcs)',
      'Total (pcs)',
      'Merek Dominan',
      'Akurasi',
      'Status',
    ];
    const rows = source.map((r, idx) => [
      idx + 1,
      r.label,
      lokasi,
      r.pagi,
      r.sore,
      (Number(r.pagi) || 0) + (Number(r.sore) || 0),
      r.dominan,
      r.akurasi,
      r.status,
    ]);
    downloadExcel(
      `Rekap-Deteksi-SIRESIK-${tipe}.xls`,
      `Rekap Riwayat Deteksi SI-RESIK (${tipe.toUpperCase()} - ${lokasi})`,
      headers,
      rows
    );
  };

  const p = location.pathname;
  const isRingkasan = p === '/dashboard' || p === '/dashboard/';
  const isGrafik = p.startsWith('/dashboard/grafik');
  const isDistribusi = p.startsWith('/dashboard/distribusi');
  const isLog = p.startsWith('/dashboard/log');

  return (
    <div className="sr-app">
      <main className="sr-main">
        <div className="sr-dash-topbar">
          <div className="sr-dash-topbar-left">
            <span className="sr-dash-date-pill">
              <IconCalendar />
              <span>{new Date().toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </span>
            <label className="sr-location-pill">
              <span className="sr-location-icon">
                <IconMapPin />
              </span>
              <select
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
                aria-label="Pilih lokasi pemantauan"
              >
                <option value="Semua TPS3R Sidoarjo">Semua TPS3R Sidoarjo</option>
                <option value="TPS3R Sidoarjo Kota">TPS3R Sidoarjo Kota</option>
                <option value="TPA Griyo Mulyo Jabon">TPA Griyo Mulyo Jabon</option>
              </select>
            </label>
          </div>

          <nav className="sr-pill-navbar" aria-label="Submenu Dashboard">
            <button
              type="button"
              className={isRingkasan ? 'active' : ''}
              onClick={() => navigate('/dashboard')}
            >
              Ringkasan
            </button>
            <button
              type="button"
              className={isGrafik ? 'active' : ''}
              onClick={() => navigate('/dashboard/grafik')}
            >
              Grafik Riwayat
            </button>
            <button
              type="button"
              className={isDistribusi ? 'active' : ''}
              onClick={() => navigate('/dashboard/distribusi')}
            >
              Produk &amp; Dataset
            </button>
            <button
              type="button"
              className={isLog ? 'active' : ''}
              onClick={() => navigate('/dashboard/log')}
            >
              Log Riwayat
            </button>
          </nav>

          <div className="sr-dash-topbar-actions">
            <div className="sr-export-dropdown-wrap">
              <button
                type="button"
                className="sr-btn-outline"
                onClick={() => setExportOpen((prev) => !prev)}
              >
                <IconDownload />
                <span>Export Excel</span>
              </button>
              {exportOpen && (
                <div className="sr-export-dropdown-menu">
                  <button type="button" onClick={() => handleExportRekap('harian')}>
                    Export Rekap Harian (.xls)
                  </button>
                  <button type="button" onClick={() => handleExportRekap('bulanan')}>
                    Export Rekap Bulanan (.xls)
                  </button>
                </div>
              )}
            </div>

            <Link to="/deteksi" className="sr-btn-solid">
              + Mulai Deteksi
            </Link>
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  );
};

/* 1. HALAMAN: RINGKASAN DETEKSI (KPI + PREVIEW RINGKAS 2 GRAFIK) */
export const DashboardRingkasanPage = () => {
  const navigate = useNavigate();
  const donutData = buildPtDonutStats();
  const topPt = donutData.items[0];
  const previewBars = aggregateRowsByLabel(getHarianRows());

  const goToPtTab = (ptName = '') => {
    const cleanPt = ptName || '';
    localStorage.setItem(
      'siresik_target_pt_tab_v1',
      JSON.stringify({ tab: 'per-pt', pt: cleanPt })
    );
    navigate(
      `/dashboard/distribusi?tab=per-pt${
        cleanPt ? `&pt=${encodeURIComponent(cleanPt)}` : ''
      }`
    );
  };

  return (
    <section className="sr-dash-page">
      <header className="sr-dash-header sr-dash-header-row">
        <div>
          <h1>Ringkasan Deteksi</h1>
          <p>
            Ikhtisar eksekutif hasil deteksi sachet kemasan, akurasi YOLOv8s &amp;
            proporsi perusahaan (PT)
          </p>
        </div>
      </header>

      <div className="sr-kpi-grid sr-kpi-compact">
        <Link to="/dashboard/grafik" className="sr-kpi-card is-primary">
          <div className="sr-kpi-top">
            <span>Total Sachet Terdeteksi</span>
            <span className="sr-kpi-arrow">
              <IconArrowUpRight />
            </span>
          </div>
          <strong>{donutData.total.toLocaleString('id-ID')} pcs</strong>
          <small>+14.2% dibanding periode sebelumnya</small>
        </Link>

        <Link to="/deteksi" className="sr-kpi-card">
          <div className="sr-kpi-top">
            <span>Akurasi Model YOLOv8s</span>
            <span className="sr-kpi-arrow">
              <IconArrowUpRight />
            </span>
          </div>
          <strong>94.8%</strong>
          <small>OOD Guard aktif menyaring kemasan asing</small>
        </Link>

        <Link to="/dashboard/distribusi?tab=per-pt" className="sr-kpi-card">
          <div className="sr-kpi-top">
            <span>PT Terbanyak</span>
            <span className="sr-kpi-arrow">
              <IconArrowUpRight />
            </span>
          </div>
          <strong>{topPt ? `${topPt.pct}%` : '38.0%'}</strong>
          <small>
            {topPt
              ? `${topPt.pt} (${topPt.pcs.toLocaleString('id-ID')} pcs)`
              : 'PT Kapal Api Global'}
          </small>
        </Link>

        <Link to="/dashboard/log" className="sr-kpi-card">
          <div className="sr-kpi-top">
            <span>Sesi &amp; Log Audit</span>
            <span className="sr-kpi-arrow">
              <IconArrowUpRight />
            </span>
          </div>
          <strong>{previewBars.length} Hari</strong>
          <small>Klik untuk melihat log riwayat lengkap</small>
        </Link>
      </div>

      <div className="sr-analytics-split">
        <SessionBarChartCard
          data={previewBars}
          mode="harian"
          title="Tren Harian Sesi Pagi & Sore"
          subtitle="Ringkasan jumlah sachet terdeteksi per hari"
          actionLabel="Grafik & Tabel"
          onAction={() => navigate('/dashboard/grafik')}
        />

        <PtDonutChartCard
          donutData={donutData}
          title="Proporsi Produk per PT"
          subtitle="Klik salah satu PT untuk melihat rincian produknya"
          actionLabel="Data Per PT"
          onAction={goToPtTab}
          onSelectPt={goToPtTab}
        />
      </div>
    </section>
  );
};

/* 2. HALAMAN: GRAFIK RIWAYAT & TABEL VERIFIKASI HARIAN/BULANAN */
export const DashboardGrafikPage = () => {
  const [mode, setMode] = useState('harian');
  const [selectedRow, setSelectedRow] = useState(null);

  const rawSource = mode === 'harian' ? getHarianRows() : BAR_DATA_BULANAN;
  const data = aggregateRowsByLabel(rawSource);

  const totalPagi = data.reduce((sum, d) => sum + d.pagi, 0);
  const totalSore = data.reduce((sum, d) => sum + d.sore, 0);
  const grandTotal = totalPagi + totalSore;

  const handleExportDetailRow = (row) => {
    const safeName = row.label.replace(/[^a-zA-Z0-9]+/g, '-');
    const headers = [
      'No',
      'Periode',
      'Nama Sachet',
      'Jumlah Terverifikasi (pcs)',
      'Confidence',
      'Status Verifikasi',
    ];
    const rows = (row.details || []).map((item, idx) => [
      idx + 1,
      row.label,
      item.merek,
      item.jumlah,
      item.conf,
      item.ood,
    ]);
    downloadExcel(
      `Detail-Verifikasi-${safeName}.xls`,
      `Detail Sachet Terverifikasi SI-RESIK - ${row.label}`,
      headers,
      rows
    );
  };

  return (
    <section className="sr-dash-page">
      <header className="sr-dash-header sr-dash-header-row">
        <div>
          <h1>Riwayat Deteksi</h1>
          <p>
            Analisis deret waktu jumlah sachet Sesi Pagi &amp; Sore beserta tabel
            verifikasi harian/bulanan
          </p>
        </div>
        <div className="sr-toggle-pills">
          <button
            type="button"
            className={mode === 'harian' ? 'is-active' : ''}
            onClick={() => setMode('harian')}
          >
            Hari / Tanggal
          </button>
          <button
            type="button"
            className={mode === 'bulanan' ? 'is-active' : ''}
            onClick={() => setMode('bulanan')}
          >
            Bulanan
          </button>
        </div>
      </header>

      <SessionBarChartCard
        data={data}
        mode={mode}
        title={`Grafik Sesi Pagi & Sore (${mode === 'harian' ? 'Harian' : 'Bulanan'})`}
        subtitle="Perbandingan volume kemasan sachet terdeteksi antar sesi"
      />

      <div className="sr-panel-card sr-table-card">
        <div className="sr-table-head">
          <div>
            <h3>
              Tabel Data Riwayat Deteksi ({mode === 'harian' ? 'Harian' : 'Bulanan'})
            </h3>
            <p>
              Klik tombol Lihat Detail untuk memeriksa &amp; mengekspor Excel daftar
              sachet terverifikasi
            </p>
          </div>
          <span className="sr-table-total-badge">
            Total: <strong>{grandTotal.toLocaleString('id-ID')} sachet</strong>
          </span>
        </div>

        <div className="sr-table-wrap">
          <table className="sr-data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>{mode === 'harian' ? 'Hari / Tanggal' : 'Periode Bulan'}</th>
                <th>Sesi Pagi</th>
                <th>Sesi Sore</th>
                <th>Total Sachet</th>
                <th>Merek Dominan</th>
                <th>Akurasi</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={row.label}>
                  <td className="sr-td-num">{idx + 1}</td>
                  <td className="sr-td-strong">{row.label}</td>
                  <td>
                    <span className="sr-pill-pagi">{row.pagi} pcs</span>
                  </td>
                  <td>
                    <span className="sr-pill-sore">{row.sore} pcs</span>
                  </td>
                  <td className="sr-td-strong">
                    {(row.pagi + row.sore).toLocaleString('id-ID')} pcs
                  </td>
                  <td>{row.dominan}</td>
                  <td>{row.akurasi}</td>
                  <td>
                    <span
                      className={`sr-status-pill ${
                        row.status === 'Berjalan' ? 'is-running' : ''
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="sr-detail-btn"
                      onClick={() => setSelectedRow(row)}
                    >
                      Lihat Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={2}>Total Keseluruhan</td>
                <td>{totalPagi.toLocaleString('id-ID')} pcs</td>
                <td>{totalSore.toLocaleString('id-ID')} pcs</td>
                <td>{grandTotal.toLocaleString('id-ID')} pcs</td>
                <td colSpan={4}>Rata-rata Akurasi YOLOv8s: 94.8%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {selectedRow && (
        <div
          className="sr-verify-backdrop"
          onClick={() => setSelectedRow(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="sr-verify-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sr-verify-head">
              <div>
                <span className="sr-verify-eyebrow">
                  RINCIAN VERIFIKASI YOLOv8s &bull; OOD GUARD
                </span>
                <h3>Detail Sachet Terverifikasi &mdash; {selectedRow.label}</h3>
              </div>
              <button
                type="button"
                className="sr-verify-close"
                onClick={() => setSelectedRow(null)}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            <div className="sr-verify-summary">
              <span>
                Sesi Pagi: <strong>{selectedRow.pagi} pcs</strong>
              </span>
              <span>
                Sesi Sore: <strong>{selectedRow.sore} pcs</strong>
              </span>
              <span>
                Total Terverifikasi:{' '}
                <strong>
                  {(selectedRow.pagi + selectedRow.sore).toLocaleString('id-ID')} pcs
                </strong>
              </span>
            </div>

            <div className="sr-table-wrap">
              <table className="sr-data-table">
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama Sachet</th>
                    <th>Jumlah Terverifikasi</th>
                    <th>Confidence</th>
                    <th>Verifikasi</th>
                  </tr>
                </thead>
                <tbody>
                  {(selectedRow.details || []).map((item, i) => (
                    <tr key={item.merek}>
                      <td className="sr-td-num">{i + 1}</td>
                      <td className="sr-td-strong">{item.merek}</td>
                      <td>{item.jumlah.toLocaleString('id-ID')} pcs</td>
                      <td>{item.conf}</td>
                      <td>
                        <span className="sr-status-pill">
                          <IconCheck />
                          {item.ood}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="sr-verify-footer">
              <button
                type="button"
                className="sr-btn-solid"
                onClick={() => handleExportDetailRow(selectedRow)}
              >
                <IconDownload />
                <span>Export Excel Detail (.xls)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/* 3. HALAMAN: PRODUK, DISTRIBUSI PER PT & DATASET */
export const DashboardDistribusiPage = () => {
  const [activeTab, setActiveTab] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'per-pt') return 'per-pt';
    try {
      const savedTarget = JSON.parse(
        localStorage.getItem('siresik_target_pt_tab_v1') || 'null'
      );
      if (savedTarget?.tab === 'per-pt') return 'per-pt';
    } catch {
      // abaikan
    }
    return 'produk';
  });

  const [datasetRoot, setDatasetRoot] = useState(
    () => localStorage.getItem('siresik_dataset_root') || 'C:\\si-resik\\datasets'
  );
  const [dirHandle, setDirHandle] = useState(null);
  const [editingRoot, setEditingRoot] = useState(false);
  const [tempRoot, setTempRoot] = useState(datasetRoot);

  const [produkList, setProdukList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DATASET_STORAGE_KEY) || 'null');
      return Array.isArray(saved) && saved.length > 0 ? saved : buildDefaultProduk();
    } catch {
      return buildDefaultProduk();
    }
  });

  const [detailCollection, setDetailCollection] = useState(null);
  const [activePtName, setActivePtName] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const ptParam = params.get('pt');
    if (ptParam) return ptParam;
    try {
      const savedTarget = JSON.parse(
        localStorage.getItem('siresik_target_pt_tab_v1') || 'null'
      );
      localStorage.removeItem('siresik_target_pt_tab_v1');
      return savedTarget?.pt || null;
    } catch {
      return null;
    }
  });

  const [detailTarget, setDetailTarget] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    pt: '',
    kategori: '',
    sampel: 0,
    folderPath: '',
  });
  const [detailSavedNotice, setDetailSavedNotice] = useState('');

  const [oodQueue, setOodQueue] = useState(INITIAL_OOD_QUEUE);
  const [oodLabels, setOodLabels] = useState({});
  const [oodPtInputs, setOodPtInputs] = useState({});
  const [selectedOod, setSelectedOod] = useState(null);
  const [copiedPath, setCopiedPath] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [namaProduk, setNamaProduk] = useState('');
  const [asalPt, setAsalPt] = useState('PT Kapal Api Global');
  const [kategori, setKategori] = useState('Kopi Sachet');
  const [files, setFiles] = useState([]);
  const [savingFiles, setSavingFiles] = useState(false);

  const [isTraining, setIsTraining] = useState(false);
  const [trainProgress, setTrainProgress] = useState(0);

    const [liveSummary, setLiveSummary] = useState(null);
  useEffect(() => {
    let active = true;
    const load = () => {
      fetchDashboardSummary().then((data) => {
        if (active && data) setLiveSummary(data);
      });
    };
    load();
    const timer = setInterval(load, 5000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);
  const pendingCount = produkList.filter((p) => p.status === 'Menunggu Training').length;

  const groupedByPt = produkList.reduce((acc, item) => {
    const ptName = item.pt || 'Produsen Lainnya';
    if (!acc[ptName]) acc[ptName] = [];
    acc[ptName].push(item);
    return acc;
  }, {});

  const ptEntries = Object.entries(groupedByPt);
  const CLASS_TO_PT = {
  Kapal_Api: 'PT Kapal Api Global',
  Good_Day: 'PT Santos Jaya Abadi',
  Luwak_White_Coffe: 'PT Javabica / Luwak',
  Kopi_Luwak: 'PT Javabica / Luwak',
  Indocafe: 'PT Sari Incofood',
  Torabika: 'PT Torabika Eka Semesta',
  Energen: 'PT Mayora Indah Tbk',
  Maxtea: 'PT Sari Incofood',
};

const baseDonutData = buildPtDonutStats(produkList);
const liveDonutData = (() => {
  if (!liveSummary) {
    return { total: 0, items: [] };
  }
  if (!liveSummary.total_detected || liveSummary.total_detected <= 0) {
    return { total: 0, items: [] };
  }
  const counts = liveSummary.counts_by_class || {};
  const ptTotals = {};
  Object.entries(counts).forEach(([cls, rawVal]) => {
    const val = Number(rawVal) || 0;
    if (val <= 0) return;
    const pt = CLASS_TO_PT[cls] || 'Produsen Lainnya / OOD';
    ptTotals[pt] = (ptTotals[pt] || 0) + val;
  });
  const total = Object.values(ptTotals).reduce((a, b) => a + b, 0);
  if (total <= 0) return baseDonutData;

  const palette = ['#1b4332', '#2d6a4f', '#40916c', '#52b788', '#74c69d', '#95d5b2', '#b7e4c7'];
  let deg = 0;
  const items = Object.entries(ptTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([pt, pcs], idx) => {
      const pct = Number(((pcs / total) * 100).toFixed(1));
      const sliceDeg = (pcs / total) * 360;
      const startDeg = deg;
      deg += sliceDeg;
      return { pt, pcs, pct, color: palette[idx % palette.length], startDeg, endDeg: deg };
    });
  return { total, items };
})();

  const updateDatasetRoot = (newPath) => {
    const clean = newPath.trim().replace(/[\\/]+$/, '');
    if (!clean) return;
    setDatasetRoot(clean);
    setTempRoot(clean);
    localStorage.setItem('siresik_dataset_root', clean);
  };

  const handlePickFolder = async () => {
    if (!window.showDirectoryPicker) {
      setEditingRoot(true);
      return;
    }
    try {
      const handle = await window.showDirectoryPicker({ mode: 'readwrite' });
      setDirHandle(handle);
      updateDatasetRoot(handle.name);
    } catch (err) {
      if (err.name !== 'AbortError') console.error(err);
    }
  };

  const handleCopyPath = (path) => {
    navigator.clipboard?.writeText(path);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(''), 2000);
  };

  const handleAddProduk = async (e) => {
    e.preventDefault();
    if (!namaProduk.trim()) return;

    const cleanName = namaProduk.trim();
    const cleanPt = asalPt.trim() || 'Produsen Lainnya';
    const slug = toSlug(cleanName);

    if (dirHandle && files.length > 0) {
      try {
        setSavingFiles(true);
        const classesDir = await dirHandle.getDirectoryHandle('classes', {
          create: true,
        });
        const ptDir = await classesDir.getDirectoryHandle(toSlug(cleanPt), {
          create: true,
        });
        const productDir = await ptDir.getDirectoryHandle(slug, { create: true });

        for (const file of files) {
          const fileHandle = await productDir.getFileHandle(file.name, {
            create: true,
          });
          const writable = await fileHandle.createWritable();
          await writable.write(file);
          await writable.close();
        }
      } catch (err) {
        console.error(err);
      } finally {
        setSavingFiles(false);
      }
    }

    const newItem = {
      id: `prod-${Date.now()}`,
      name: cleanName,
      pt: cleanPt,
      kategori,
      pcs: '0 pcs',
      pct: 0,
      sampel: files.length || 15,
      status: 'Menunggu Training',
    };

    const nextList = [newItem, ...produkList];
    setProdukList(nextList);
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(nextList));
    setNamaProduk('');
    setFiles([]);
    setShowModal(false);
    setActiveTab('produk');
  };

  const handleOpenCollectionDetail = (item) => {
    const related = produkList.filter(
      (p) => p.id === item.id || p.kategori === item.kategori || p.pt === item.pt
    );
    setDetailCollection({
      title: `Produk Terkait - ${item.name}`,
      subtitle: `Kategori: ${
        item.kategori || 'Kemasan Sachet'
      } | Klik salah satu produk untuk melihat detailnya`,
      products: related.length > 0 ? related : [item],
    });
  };

    const getLiveCountForProduct = (productName) => {
    const counts = liveSummary?.counts_by_class || {};
    const lower = String(productName || '').toLowerCase();
    let matched = 0;
    if (lower.includes('kapal api')) matched = Number(counts.Kapal_Api || 0);
    else if (lower.includes('good day')) matched = Number(counts.Good_Day || 0);
    else if (lower.includes('white koff') || lower.includes('white coff')) matched = Number(counts.Luwak_White_Coffe || 0);
    else if (lower.includes('kopi luwak') || lower.includes('luwak kopi')) matched = Number(counts.Kopi_Luwak || 0);
    else if (lower.includes('indocafe')) matched = Number(counts.Indocafe || 0);
    else if (lower.includes('torabika')) matched = Number(counts.Torabika || 0);
    else if (lower.includes('energen')) matched = Number(counts.Energen || 0);
    else if (lower.includes('maxtea')) matched = Number(counts.Maxtea || 0);
    const total = Number(liveSummary?.total_detected || 0);
    const pct = total > 0 ? Number(((matched / total) * 100).toFixed(1)) : 0;
    return { pcs: matched, pct };
  };
  const openProductDetail = (item) => {
    setDetailCollection(null);
    setDetailTarget(item);
    setDetailSavedNotice('');
    setEditForm({
      name: item.name,
      pt: item.pt || 'Produsen Lainnya',
      kategori: item.kategori || 'Kemasan Sachet',
      sampel: item.sampel ?? 0,
      folderPath:
        item.customFolderPath ||
        `${datasetRoot}\\classes\\${toSlug(item.pt || 'produsen')}\\${toSlug(
          item.name
        )}`,
    });
  };

  const handleSaveDetailChanges = (e) => {
    e.preventDefault();
    if (!detailTarget || !editForm.name.trim()) return;

    const updatedList = produkList.map((p) =>
      p.id === detailTarget.id
        ? {
            ...p,
            name: editForm.name.trim(),
            pt: editForm.pt.trim() || 'Produsen Lainnya',
            kategori: editForm.kategori,
            sampel: Math.max(0, parseInt(editForm.sampel, 10) || 0),
            customFolderPath: editForm.folderPath.trim(),
          }
        : p
    );

    setProdukList(updatedList);
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(updatedList));
    setDetailTarget((prev) =>
      prev
        ? {
            ...prev,
            name: editForm.name.trim(),
            pt: editForm.pt.trim() || 'Produsen Lainnya',
            kategori: editForm.kategori,
            sampel: Math.max(0, parseInt(editForm.sampel, 10) || 0),
            customFolderPath: editForm.folderPath.trim(),
          }
        : null
    );
    setDetailSavedNotice('Perubahan detail produk berhasil disimpan.');
  };

  const handleDeleteFromDetail = () => {
    if (!detailTarget) return;
    const ok = window.confirm(`Hapus produk "${detailTarget.name}" dari dataset?`);
    if (!ok) return;

    const nextList = produkList.filter((p) => p.id !== detailTarget.id);
    setProdukList(nextList);
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(nextList));
    setDetailTarget(null);
  };

  const handlePromoteOod = (oodItem) => {
    const label = (oodLabels[oodItem.id] || '').trim();
    if (!label) {
      alert('Masukkan nama merek/produk terlebih dahulu.');
      return;
    }
    const ptName =
      (oodPtInputs[oodItem.id] || 'Produsen Lainnya').trim() || 'Produsen Lainnya';

    const newItem = {
      id: `prod-${Date.now()}`,
      name: label,
      pt: ptName,
      kategori: 'Hasil OOD Guard',
      pcs: `${oodItem.jumlahTangkapan} pcs`,
      pct: 1,
      sampel: oodItem.jumlahTangkapan,
      status: 'Menunggu Training',
    };

    const nextList = [newItem, ...produkList];
    setProdukList(nextList);
    localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(nextList));
    setOodQueue((prev) => prev.filter((item) => item.id !== oodItem.id));
    setSelectedOod(null);
    setActiveTab('produk');
  };

  const handleDismissOod = (id) => {
    const ok = window.confirm(`Hapus antrean tangkapan ${id} dari OOD Guard?`);
    if (!ok) return;
    setOodQueue((prev) => prev.filter((item) => item.id !== id));
    if (selectedOod?.id === id) setSelectedOod(null);
  };

  const handleRetrainModel = () => {
    if (isTraining || pendingCount === 0) return;
    setIsTraining(true);
    setTrainProgress(12);

    const timer = setInterval(() => {
      setTrainProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setProdukList((list) => {
            const updated = list.map((p) =>
              p.status === 'Menunggu Training'
                ? { ...p, status: 'Aktif di Model' }
                : p
            );
            localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(updated));
            return updated;
          });
          setIsTraining(false);
          return 100;
        }
        return prev + 22;
      });
    }, 550);
  };

  const activePtProducts = activePtName ? groupedByPt[activePtName] || [] : [];
  const activePtCategories = Array.from(
    new Set(activePtProducts.map((p) => p.kategori || 'Kemasan Sachet'))
  );

  return (
    <section className="sr-dash-page">
      <header className="sr-dash-header sr-dash-header-row">
        <div>
          <h1>Produk &amp; Dataset ({produkList.length} Kelas)</h1>
          <p>
            Kelola master produk kemasan, distribusi produsen (PT), lokasi folder
            dataset lokal, dan antrean OOD Guard
          </p>
        </div>
        <button
          type="button"
          className="sr-btn-solid"
          onClick={() => setShowModal(true)}
        >
          + Tambah Produk &amp; Dataset
        </button>
      </header>

      <div
        style={{
          marginBottom: 12,
          padding: '8px 14px',
          borderRadius: 10,
          fontSize: '0.84rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          background: liveSummary ? '#dcfce7' : '#fef3c7',
          color: liveSummary ? '#166534' : '#92400e',
          border: `1px solid ${liveSummary ? '#86efac' : '#fcd34d'}`,
        }}
      >
        <strong>{liveSummary ? '● Backend Terhubung' : '○ Backend Offline (Data Lokal)'}</strong>
        {liveSummary && (
          <>
            <span>|</span>
            <span>OOD Threshold: <strong>{liveSummary.ood_threshold}</strong></span>
            <span>|</span>
            <span>Deteksi Sesi: <strong>{liveSummary.total_detected} pcs</strong></span>
            <span>|</span>
            <span>{liveSummary.total_detected > 0 ? 'Grafik: Real-Time' : 'Grafik: Baseline Lokal'}</span>
          </>
        )}
      </div>

      <div style={{ marginBottom: 18 }}>
        <PtDonutChartCard
          donutData={liveDonutData}
          title="Distribusi Produk per PT"
          subtitle="Proporsi jumlah kemasan & persentase tiap PT pada dataset aktif"
          actionLabel="Tab Per PT"
          onAction={() => setActiveTab('per-pt')}
          onSelectPt={(pt) => {
            setActiveTab('per-pt');
            setActivePtName(pt);
          }}
        />
      </div>

      <div className="sr-folder-picker-bar">
        <div className="sr-folder-picker-info">
          <span className="sr-folder-picker-label">
            Lokasi Penyimpanan Dataset{' '}
            {dirHandle ? ' - Terhubung ke Folder Lokal' : ''}
          </span>
          {editingRoot ? (
            <div className="sr-folder-edit-row">
              <input
                type="text"
                value={tempRoot}
                onChange={(e) => setTempRoot(e.target.value)}
                placeholder="Contoh: C:\si-resik\datasets"
              />
              <button
                type="button"
                className="sr-btn-solid sr-btn-sm"
                onClick={() => {
                  updateDatasetRoot(tempRoot);
                  setDirHandle(null);
                  setEditingRoot(false);
                }}
              >
                Simpan
              </button>
              <button
                type="button"
                className="sr-btn-outline sr-btn-sm"
                onClick={() => {
                  setTempRoot(datasetRoot);
                  setEditingRoot(false);
                }}
              >
                Batal
              </button>
            </div>
          ) : (
            <div className="sr-folder-path-display">
              <code>{datasetRoot}</code>
              <button
                type="button"
                className="sr-path-chip"
                onClick={() => handleCopyPath(datasetRoot)}
              >
                {copiedPath === datasetRoot ? (
                  <>
                    <IconCheck />
                    Disalin
                  </>
                ) : (
                  'Salin Path'
                )}
              </button>
            </div>
          )}
        </div>

        <div className="sr-folder-picker-actions">
          <button
            type="button"
            className="sr-btn-solid sr-btn-sm"
            onClick={handlePickFolder}
          >
            <IconFolder />
            <span>Pilih Folder...</span>
          </button>
          <button
            type="button"
            className="sr-btn-outline sr-btn-sm"
            onClick={() => setEditingRoot((prev) => !prev)}
          >
            <IconEdit />
            <span>Ubah Path Manual</span>
          </button>
        </div>
      </div>

      <div className="sr-subtabs-bar">
        <div className="sr-toggle-pills">
          <button
            type="button"
            className={activeTab === 'produk' ? 'is-active' : ''}
            onClick={() => {
              setActiveTab('produk');
              setActivePtName(null);
            }}
          >
            Daftar Produk ({produkList.length})
          </button>
          <button
            type="button"
            className={activeTab === 'per-pt' ? 'is-active' : ''}
            onClick={() => setActiveTab('per-pt')}
          >
            Per PT ({ptEntries.length})
          </button>
          <button
            type="button"
            className={activeTab === 'ood' ? 'is-active' : ''}
            onClick={() => setActiveTab('ood')}
          >
            Antrean OOD Guard ({oodQueue.length})
          </button>
        </div>
      </div>

      {(pendingCount > 0 || isTraining) && (
        <div className="sr-retrain-banner">
          <div className="sr-retrain-info">
            <strong>
              {isTraining
                ? `Sedang melatih ulang model YOLOv8s... (${Math.min(
                    trainProgress,
                    100
                  )}%)`
                : `${pendingCount} produk baru siap dilatih ke model YOLOv8s`}
            </strong>
            <p>
              {isTraining
                ? 'Menyesuaikan bobot deteksi & memperbarui kelas pada endpoint AI.'
                : 'Jalankan fine-tuning agar kamera deteksi langsung mengenali kemasan baru tersebut.'}
            </p>
            {isTraining && (
              <div className="sr-retrain-track">
                <div
                  className="sr-retrain-fill"
                  style={{ width: `${Math.min(trainProgress, 100)}%` }}
                />
              </div>
            )}
          </div>
          <button
            type="button"
            className="sr-btn-solid"
            onClick={handleRetrainModel}
            disabled={isTraining}
          >
            <IconBolt />
            <span>{isTraining ? 'Memproses...' : 'Latih Ulang Model'}</span>
          </button>
        </div>
      )}

      {activeTab === 'produk' && (
        <div className="sr-panel-card sr-dist-list">
          {produkList.map((item) => (
            <div key={item.id} className="sr-dist-row sr-dist-row-clean">
              <div className="sr-dist-meta">
                <div className="sr-dist-title-wrap">
                  <button
                    type="button"
                    className="sr-product-link-btn"
                    onClick={() => openProductDetail(item)}
                  >
                    {item.name}
                  </button>
                  <span
                    className={`sr-model-badge ${
                      item.status === 'Menunggu Training' ? 'is-pending' : 'is-active'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <button
                  type="button"
                  className="sr-detail-btn"
                  onClick={() => handleOpenCollectionDetail(item)}
                >
                  Lihat Detail
                </button>
              </div>

              <div className="sr-dist-track">
                <div className="sr-dist-fill" style={{ width: `${getLiveCountForProduct(item.name).pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'per-pt' && (
        <div className="sr-panel-card sr-per-pt-panel">
          {!activePtName ? (
            <div className="sr-pt-cards-grid">
              {ptEntries.map(([ptName, items]) => (
                <button
                  key={ptName}
                  type="button"
                  className="sr-pt-selector-card"
                  onClick={() => setActivePtName(ptName)}
                >
                  <div className="sr-pt-selector-top">
                    <span className="sr-pt-icon" style={{ color: '#1f472e' }}>
                      <IconBuilding />
                    </span>
                    <span className="sr-pt-count-pill">{items.length} Produk</span>
                  </div>
                  <strong>{ptName}</strong>
                  <small>
                    Klik untuk melihat kategori &amp; produk dari PT ini &rarr;
                  </small>
                </button>
              ))}
            </div>
          ) : (
            <div className="sr-pt-drilldown">
              <div className="sr-pt-drilldown-head">
                <button
                  type="button"
                  className="sr-btn-outline sr-btn-sm"
                  onClick={() => setActivePtName(null)}
                >
                  &larr; Kembali ke Daftar PT
                </button>
                <div>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <IconBuilding />
                    <span>{activePtName}</span>
                  </h3>
                  <p>
                    Kategori &amp; produk yang terdaftar di bawah PT ini &mdash;
                    klik produk untuk membuka detail
                  </p>
                </div>
              </div>

              <div className="sr-pt-categories-wrap">
                {activePtCategories.map((catName) => {
                  const catProducts = activePtProducts.filter(
                    (p) => (p.kategori || 'Kemasan Sachet') === catName
                  );
                  return (
                    <div key={catName} className="sr-pt-category-block">
                      <div className="sr-pt-category-title">
                        <span>
                          Kategori: <strong>{catName}</strong>
                        </span>
                        <small>{catProducts.length} produk</small>
                      </div>

                      <div className="sr-pt-product-list">
                        {catProducts.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            className="sr-pt-product-item-btn"
                            onClick={() => openProductDetail(prod)}
                          >
                            <div>
                              <strong>{prod.name}</strong>
                              <small>
                                {prod.pcs} ({prod.pct}%)
                              </small>
                            </div>
                            <span
                              className={`sr-model-badge ${
                                prod.status === 'Menunggu Training'
                                  ? 'is-pending'
                                  : 'is-active'
                              }`}
                            >
                              {prod.status} &bull; Detail &rarr;
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'ood' && (
        <div className="sr-panel-card sr-ood-list">
          {oodQueue.length === 0 ? (
            <p className="sr-empty">
              Tidak ada kemasan asing di antrean OOD Guard saat ini.
            </p>
          ) : (
            oodQueue.map((item) => (
              <div key={item.id} className="sr-ood-card">
                <div className="sr-ood-meta">
                  <span className="sr-model-badge is-pending">
                    {item.id} &bull; {item.kemiripan}
                  </span>
                  <h4>{item.jumlahTangkapan} tangkapan kemasan belum dikenal</h4>
                  <p>
                    {item.waktu} &bull; {item.lokasi}
                  </p>
                </div>

                <div className="sr-ood-actions">
                  <button
                    type="button"
                    className="sr-detail-btn"
                    onClick={() => setSelectedOod(item)}
                  >
                    Lihat Detail Tangkapan
                  </button>
                  <input
                    type="text"
                    placeholder="Nama produk..."
                    value={oodLabels[item.id] || ''}
                    onChange={(e) =>
                      setOodLabels((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                  />
                  <input
                    type="text"
                    placeholder="Asal PT (opsional)..."
                    value={oodPtInputs[item.id] || ''}
                    onChange={(e) =>
                      setOodPtInputs((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                  />
                  <button
                    type="button"
                    className="sr-btn-solid"
                    onClick={() => handlePromoteOod(item)}
                  >
                    + Masukkan ke Dataset
                  </button>
                  <button
                    type="button"
                    className="sr-delete-chip"
                    onClick={() => handleDismissOod(item.id)}
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {detailCollection && (
        <div
          className="sr-verify-backdrop"
          onClick={() => setDetailCollection(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="sr-verify-modal sr-dataset-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sr-verify-head">
              <div>
                <span className="sr-verify-eyebrow">DAFTAR PRODUK</span>
                <h3>{detailCollection.title}</h3>
                <p className="sr-sub-hint">{detailCollection.subtitle}</p>
              </div>
              <button
                type="button"
                className="sr-verify-close"
                onClick={() => setDetailCollection(null)}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            <div className="sr-collection-product-list">
              {detailCollection.products.map((prod) => (
                <button
                  key={prod.id}
                  type="button"
                  className="sr-collection-prod-btn"
                  onClick={() => openProductDetail(prod)}
                >
                  <div>
                    <strong>{prod.name}</strong>
                    <small>
                      {prod.pt} &bull; {prod.kategori}
                    </small>
                  </div>
                  <span className="sr-detail-btn">Buka Detail &rarr;</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {detailTarget && (
        <div
          className="sr-verify-backdrop"
          onClick={() => setDetailTarget(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="sr-verify-modal sr-dataset-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sr-verify-head">
              <div>
                <span className="sr-verify-eyebrow">
                  DETAIL PRODUK &amp; DATASET
                </span>
                <h3>{detailTarget.name}</h3>
              </div>
              <button
                type="button"
                className="sr-verify-close"
                onClick={() => setDetailTarget(null)}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            {detailSavedNotice && (
              <div className="sr-rdm-banner is-ok" style={{ marginBottom: 12 }}>
                <IconCheck />
                {detailSavedNotice}
              </div>
            )}

            <div className="sr-verify-summary">
              <span>
                Terdeteksi:{' '}
                <strong>
                  {detailTarget.pcs} ({detailTarget.pct}%)
                </strong>
              </span>
              <span>
                Status: <strong>{detailTarget.status}</strong>
              </span>
            </div>

            <form className="sr-dataset-form" onSubmit={handleSaveDetailChanges}>
              <label className="sr-form-field">
                <span>Nama Produk / Merek</span>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </label>

              <label className="sr-form-field">
                <span>Asal Perusahaan (PT)</span>
                <input
                  type="text"
                  required
                  value={editForm.pt}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, pt: e.target.value }))
                  }
                />
              </label>

              <label className="sr-form-field">
                <span>Kategori Produk</span>
                <select
                  value={editForm.kategori}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, kategori: e.target.value }))
                  }
                >
                  <option value="Kopi Sachet">Kopi Sachet</option>
                  <option value="Minuman Serbuk">Minuman Serbuk</option>
                  <option value="Susu / Cokelat Sachet">
                    Susu / Cokelat Sachet
                  </option>
                  <option value="Kemasan Sachet">Kemasan Sachet</option>
                  <option value="Hasil OOD Guard">Hasil OOD Guard</option>
                </select>
              </label>

              <label className="sr-form-field">
                <span>Jumlah Foto Sampel Dataset</span>
                <input
                  type="number"
                  min="0"
                  value={editForm.sampel}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, sampel: e.target.value }))
                  }
                />
              </label>

              <label className="sr-form-field">
                <span>Lokasi Penyimpanan Folder</span>
                <div className="sr-detail-folder-row">
                  <input
                    type="text"
                    value={editForm.folderPath}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        folderPath: e.target.value,
                      }))
                    }
                  />
                  <button
                    type="button"
                    className="sr-path-chip"
                    onClick={() => handleCopyPath(editForm.folderPath)}
                  >
                    {copiedPath === editForm.folderPath ? (
                      <>
                        <IconCheck />
                        Disalin
                      </>
                    ) : (
                      'Salin'
                    )}
                  </button>
                </div>
              </label>

              <div className="sr-detail-modal-actions">
                <button
                  type="button"
                  className="sr-delete-chip"
                  onClick={handleDeleteFromDetail}
                >
                  Hapus Produk
                </button>
                <div className="sr-form-actions">
                  <button
                    type="button"
                    className="sr-btn-outline"
                    onClick={() => setDetailTarget(null)}
                  >
                    Tutup
                  </button>
                  <button type="submit" className="sr-btn-solid">
                    Simpan
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedOod && (
        <div
          className="sr-verify-backdrop"
          onClick={() => setSelectedOod(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="sr-verify-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sr-verify-head">
              <div>
                <span className="sr-verify-eyebrow">
                  PRATINJAU TANGKAPAN OOD GUARD
                </span>
                <h3>
                  Detail Tangkapan {selectedOod.id} ({selectedOod.jumlahTangkapan}{' '}
                  Frame)
                </h3>
              </div>
              <button
                type="button"
                className="sr-verify-close"
                onClick={() => setSelectedOod(null)}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            <div className="sr-verify-summary">
              <span>
                Lokasi: <strong>{selectedOod.lokasi}</strong>
              </span>
              <span>
                Skor Kemiripan: <strong>{selectedOod.kemiripan}</strong>
              </span>
            </div>

            <div className="sr-ood-gallery">
              {selectedOod.captures.map((cap) => (
                <div key={cap.frame} className="sr-ood-thumb">
                  <div className="sr-ood-thumb-box">
                    <span>[Crop OOD]</span>
                    <small>{cap.frame}</small>
                  </div>
                  <div className="sr-ood-thumb-meta">
                    <strong>Conf: {cap.conf}</strong>
                    <p>{cap.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="sr-verify-footer sr-form-actions">
              <button
                type="button"
                className="sr-delete-chip"
                onClick={() => handleDismissOod(selectedOod.id)}
              >
                Hapus Antrean
              </button>
              <button
                type="button"
                className="sr-btn-outline"
                onClick={() => setSelectedOod(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div
          className="sr-verify-backdrop"
          onClick={() => setShowModal(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="sr-verify-modal sr-dataset-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sr-verify-head">
              <div>
                <span className="sr-verify-eyebrow">KELOLA DATASET YOLOv8s</span>
                <h3>Tambah Produk &amp; Foto Sampel</h3>
              </div>
              <button
                type="button"
                className="sr-verify-close"
                onClick={() => setShowModal(false)}
                aria-label="Tutup"
              >
                &times;
              </button>
            </div>

            <form className="sr-dataset-form" onSubmit={handleAddProduk}>
              <label className="sr-form-field">
                <span>Nama Merek / Produk Sachet</span>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Nescafe Classic Sachet"
                  value={namaProduk}
                  onChange={(e) => setNamaProduk(e.target.value)}
                />
              </label>

              <label className="sr-form-field">
                <span>Asal Perusahaan (PT)</span>
                <input
                  type="text"
                  required
                  placeholder="Contoh: PT Nestle Indonesia"
                  value={asalPt}
                  onChange={(e) => setAsalPt(e.target.value)}
                />
              </label>

              <label className="sr-form-field">
                <span>Kategori Kemasan</span>
                <select
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                >
                  <option value="Kopi Sachet">Kopi Sachet</option>
                  <option value="Minuman Serbuk">Minuman Serbuk</option>
                  <option value="Susu / Cokelat Sachet">
                    Susu / Cokelat Sachet
                  </option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </label>

              <label className="sr-form-field">
                <span>Upload Foto Sampel (Disarankan 10-30 foto)</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  required
                  onChange={(e) => setFiles(Array.from(e.target.files || []))}
                  className="sr-file-input"
                />
                {files.length > 0 && (
                  <small className="sr-file-info">
                    <IconCheck />
                    {files.length} foto sampel siap disimpan ke folder{' '}
                    {datasetRoot}\classes\{toSlug(asalPt)}\
                    {toSlug(namaProduk || 'produk')}
                  </small>
                )}
              </label>

              <div className="sr-verify-footer sr-form-actions">
                <button
                  type="button"
                  className="sr-btn-outline"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="sr-btn-solid"
                  disabled={savingFiles}
                >
                  {savingFiles ? 'Menyimpan...' : 'Simpan ke Antrean Training'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

/* 4. HALAMAN: LOG RIWAYAT */
export const DashboardLogPage = () => {
  const [query, setQuery] = useState('');
  const logs = getHarianRows().filter((row) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      row.label.toLowerCase().includes(q) ||
      (row.dominan || '').toLowerCase().includes(q) ||
      (row.status || '').toLowerCase().includes(q)
    );
  });

  return (
    <section className="sr-dash-page">
      <header className="sr-dash-header sr-dash-header-row">
        <div>
          <h1>Log Riwayat Deteksi</h1>
          <p>
            Catatan aktivitas deteksi harian, sesi pagi &amp; sore, serta
            verifikasi OOD Guard
          </p>
        </div>
        <input
          type="search"
          className="sr-search-input"
          placeholder="Cari tanggal atau merek..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>

      <div className="sr-panel-card">
        <div className="sr-log-list">
          {logs.map((row, idx) => {
            const total = (Number(row.pagi) || 0) + (Number(row.sore) || 0);
            return (
              <div key={`${row.label}-${idx}`} className="sr-log-row">
                <div>
                  <strong>{row.label}</strong>
                  <p>
                    Pagi: {row.pagi} pcs &bull; Sore: {row.sore} pcs &bull;
                    Dominan: {row.dominan}
                  </p>
                </div>
                <div className="sr-log-metrics">
                  <span className="sr-log-count">
                    {total.toLocaleString('id-ID')} pcs
                  </span>
                  <span className="sr-log-acc">{row.akurasi}</span>
                </div>
              </div>
            );
          })}
          {logs.length === 0 && (
            <p className="sr-empty">
              Tidak ada log riwayat yang cocok dengan pencarian.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export const DashboardRiwayatPage = DashboardLogPage;

