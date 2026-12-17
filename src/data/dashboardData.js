export const PT_MAP = {
  'Kapal Api Special Mix': 'PT Kapal Api Global',
  'Good Day Cappuccino': 'PT Santos Jaya Abadi',
  'Luwak White Koffie': 'PT Javabica / Luwak',
  'Indocafe Coffeemix': 'PT Sari Incofood',
  'ABC Susu': 'PT Heinz ABC Indonesia',
  'Torabika Creamy Latte': 'PT Torabika Eka Semesta',
  'Luwak Kopi + Gula': 'PT Javabica / Luwak',
  'Lainnya': 'Produsen Lainnya / OOD',
};

export const PT_DONUT_FALLBACK = {
  'Kapal Api Special Mix': { pt: 'PT Kapal Api Global', pcs: 1460 },
  'Good Day Cappuccino': { pt: 'PT Santos Jaya Abadi', pcs: 922 },
  'Luwak White Koffie': { pt: 'PT Javabica / Luwak', pcs: 691 },
  'Indocafe Coffeemix': { pt: 'PT Sari Incofood', pcs: 312 },
  'ABC Susu': { pt: 'PT Heinz ABC Indonesia', pcs: 240 },
  'Torabika Creamy Latte': { pt: 'PT Torabika Eka Semesta', pcs: 120 },
  'Luwak Kopi + Gula': { pt: 'PT Javabica / Luwak', pcs: 57 },
  'Lainnya': { pt: 'Produsen Lainnya / OOD', pcs: 40 },
};

export const DONUT_COLORS = [
  '#1f472e',
  '#2e8b57',
  '#6baf5d',
  '#b57b3a',
  '#4a7c59',
  '#8c6239',
  '#5c8d76',
];

export const PRODUK_LIST = [
  { name: 'Kapal Api Special Mix', pcs: '1.460 pcs', pct: 38 },
  { name: 'Good Day Cappuccino', pcs: '922 pcs', pct: 24 },
  { name: 'Luwak White Koffie', pcs: '691 pcs', pct: 18 },
  { name: 'Indocafe Coffeemix', pcs: '312 pcs', pct: 8 },
  { name: 'ABC Susu', pcs: '240 pcs', pct: 6 },
  { name: 'Torabika Creamy Latte', pcs: '120 pcs', pct: 3 },
  { name: 'Luwak Kopi + Gula', pcs: '57 pcs', pct: 2 },
  { name: 'Lainnya', pcs: '40 pcs', pct: 1 },
];

export const BAR_DATA_HARIAN = [
  {
    label: 'Sen, 14 Des 2026',
    short: 'Sen',
    pagi: 38,
    sore: 25,
    dominan: 'Kapal Api Special Mix',
    akurasi: '95.1%',
    status: 'Selesai',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 26, conf: '95.6%', ood: 'Lolos OOD' },
      { merek: 'Good Day Cappuccino', jumlah: 21, conf: '94.8%', ood: 'Lolos OOD' },
      { merek: 'Luwak White Koffie', jumlah: 16, conf: '94.9%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'Sel, 15 Des 2026',
    short: 'Sel',
    pagi: 52,
    sore: 40,
    dominan: 'Good Day Cappuccino',
    akurasi: '94.6%',
    status: 'Selesai',
    details: [
      { merek: 'Good Day Cappuccino', jumlah: 38, conf: '95.0%', ood: 'Lolos OOD' },
      { merek: 'Kapal Api Special Mix', jumlah: 32, conf: '94.5%', ood: 'Lolos OOD' },
      { merek: 'Indocafe Coffeemix', jumlah: 22, conf: '94.3%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'Rab, 16 Des 2026',
    short: 'Rab',
    pagi: 65,
    sore: 34,
    dominan: 'Kapal Api Special Mix',
    akurasi: '95.3%',
    status: 'Selesai',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 44, conf: '95.8%', ood: 'Lolos OOD' },
      { merek: 'Luwak White Koffie', jumlah: 30, conf: '95.1%', ood: 'Lolos OOD' },
      { merek: 'ABC Susu', jumlah: 25, conf: '95.0%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'Kam, 17 Des 2026',
    short: 'Kam',
    pagi: 54,
    sore: 42,
    dominan: 'Kapal Api Special Mix',
    akurasi: '94.9%',
    status: 'Berjalan',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 40, conf: '95.4%', ood: 'Lolos OOD' },
      { merek: 'Good Day Cappuccino', jumlah: 31, conf: '94.7%', ood: 'Lolos OOD' },
      { merek: 'Luwak White Koffie', jumlah: 25, conf: '94.6%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'Jum, 18 Des 2026',
    short: 'Jum',
    pagi: 51,
    sore: 37,
    dominan: 'Luwak White Koffie',
    akurasi: '94.4%',
    status: 'Terjadwal',
    details: [
      { merek: 'Luwak White Koffie', jumlah: 36, conf: '94.6%', ood: 'Lolos OOD' },
      { merek: 'Kapal Api Special Mix', jumlah: 31, conf: '94.2%', ood: 'Lolos OOD' },
      { merek: 'Torabika Creamy Latte', jumlah: 21, conf: '94.4%', ood: 'Lolos OOD' },
    ],
  },
];

export const BAR_DATA_BULANAN = [
  {
    label: 'Oktober 2026',
    short: 'Okt',
    pagi: 920,
    sore: 780,
    dominan: 'Kapal Api Special Mix',
    akurasi: '94.5%',
    status: 'Selesai',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 680, conf: '95.1%', ood: 'Lolos OOD' },
      { merek: 'Good Day Cappuccino', jumlah: 560, conf: '94.2%', ood: 'Lolos OOD' },
      { merek: 'Luwak White Koffie', jumlah: 460, conf: '94.2%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'November 2026',
    short: 'Nov',
    pagi: 1140,
    sore: 960,
    dominan: 'Kapal Api Special Mix',
    akurasi: '94.9%',
    status: 'Selesai',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 840, conf: '95.4%', ood: 'Lolos OOD' },
      { merek: 'Good Day Cappuccino', jumlah: 710, conf: '94.7%', ood: 'Lolos OOD' },
      { merek: 'Indocafe Coffeemix', jumlah: 550, conf: '94.6%', ood: 'Lolos OOD' },
    ],
  },
  {
    label: 'Desember 2026',
    short: 'Des',
    pagi: 890,
    sore: 745,
    dominan: 'Kapal Api Special Mix',
    akurasi: '95.1%',
    status: 'Berjalan',
    details: [
      { merek: 'Kapal Api Special Mix', jumlah: 650, conf: '95.6%', ood: 'Lolos OOD' },
      { merek: 'Luwak White Koffie', jumlah: 520, conf: '95.0%', ood: 'Lolos OOD' },
      { merek: 'ABC Susu', jumlah: 465, conf: '94.7%', ood: 'Lolos OOD' },
    ],
  },
];

export const DATASET_STORAGE_KEY = 'siresik_produk_dataset_v2';
export const HARIAN_STORAGE_KEY = 'siresik_saved_harian_rows_v1';

export const INITIAL_OOD_QUEUE = [
  {
    id: 'OOD-104',
    waktu: 'Kam, 17 Des 2026 - 16:42 WIB',
    lokasi: 'TPS3R Sidoarjo Kota',
    kemiripan: '38% (Asing)',
    jumlahTangkapan: 14,
    captures: [
      { frame: 'frame_164201.jpg', conf: '38.2%', note: 'Kemasan merah-hitam tidak dikenal' },
      { frame: 'frame_164205.jpg', conf: '36.9%', note: 'Sudut miring 45 deg' },
      { frame: 'frame_164212.jpg', conf: '39.4%', note: 'Pencahayaan terang' },
    ],
  },
];

export const toSlug = (text) =>
  (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const parsePcsNum = (pcsStr) => {
  if (typeof pcsStr === 'number') return pcsStr;
  const digits = String(pcsStr || '0').replace(/[^\d]/g, '');
  return parseInt(digits, 10) || 0;
};

export const buildDefaultProduk = () =>
  PRODUK_LIST.map((item, idx) => ({
    id: `prod-${idx + 1}`,
    name: item.name,
    pt: PT_MAP[item.name] || 'Produsen Lainnya',
    kategori: idx === 4 ? 'Susu / Cokelat Sachet' : 'Kopi Sachet',
    pcs: item.pcs,
    pct: item.pct,
    sampel: 120,
    status: 'Aktif di Model',
  }));

export const getHarianRows = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(HARIAN_STORAGE_KEY) || '[]');
    return Array.isArray(saved) && saved.length > 0
      ? [...saved, ...BAR_DATA_HARIAN]
      : BAR_DATA_HARIAN;
  } catch {
    return BAR_DATA_HARIAN;
  }
};

export const aggregateRowsByLabel = (rawSource) =>
  rawSource.reduce((acc, row) => {
    const existing = acc.find((item) => item.label === row.label);
    if (existing) {
      existing.pagi += Number(row.pagi) || 0;
      existing.sore += Number(row.sore) || 0;
      if (Array.isArray(row.details) && row.details.length > 0) {
        existing.details = row.details;
      }
    } else {
      acc.push({
        ...row,
        pagi: Number(row.pagi) || 0,
        sore: Number(row.sore) || 0,
        details: row.details || [],
      });
    }
    return acc;
  }, []);

export const buildPtDonutStats = (customProdukList = null) => {
  const ptMap = {};

  const listToUse = Array.isArray(customProdukList)
    ? customProdukList
    : (() => {
        try {
          const savedDataset = JSON.parse(localStorage.getItem(DATASET_STORAGE_KEY) || 'null');
          return Array.isArray(savedDataset) && savedDataset.length > 0 ? savedDataset : null;
        } catch {
          return null;
        }
      })();

  if (listToUse && listToUse.length > 0) {
    listToUse.forEach((item) => {
      const ptName = item.pt || PT_DONUT_FALLBACK[item.name]?.pt || 'Produsen Lainnya';
      const val = parsePcsNum(item.pcs) || Number(item.sampel) || 0;
      ptMap[ptName] = (ptMap[ptName] || 0) + val;
    });
  }

  if (Object.keys(ptMap).length === 0) {
    Object.values(PT_DONUT_FALLBACK).forEach(({ pt, pcs }) => {
      ptMap[pt] = (ptMap[pt] || 0) + pcs;
    });
  }

  const entries = Object.entries(ptMap)
    .filter(([, val]) => val > 0)
    .sort((a, b) => b[1] - a[1]);

  const total = entries.reduce((sum, [, v]) => sum + v, 0) || 1;
  let currentDeg = 0;

  return {
    total,
    items: entries.map(([pt, pcs], idx) => {
      const pct = Number(((pcs / total) * 100).toFixed(1));
      const sweep = (pcs / total) * 360;
      const startDeg = currentDeg;
      const endDeg = currentDeg + sweep;
      currentDeg = endDeg;
      return {
        pt,
        pcs,
        pct,
        startDeg,
        endDeg,
        color: DONUT_COLORS[idx % DONUT_COLORS.length],
      };
    }),
  };
};

export const downloadExcel = (filename, title, headers, rows) => {
  const esc = (v) =>
    String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  const html = `<html><head><meta charset="UTF-8"/></head><body><h3>${esc(
    title
  )}</h3><table border="1"><thead><tr>${headers
    .map((h) => `<th>${esc(h)}</th>`)
    .join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table></body></html>`;
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};
