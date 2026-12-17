import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './RingkasanDetailModal.css';

const STORAGE_KEY = 'siresik_saved_harian_rows_v1';

const INITIAL_ITEMS = [
  { id: 'item-1', merek: 'Kapal Api Special Mix', jumlah: 5, conf: '95.4%', ood: 'Lolos OOD' },
  { id: 'item-2', merek: 'Good Day Cappuccino', jumlah: 4, conf: '94.8%', ood: 'Lolos OOD' },
  { id: 'item-3', merek: 'Luwak White Koffie', jumlah: 3, conf: '94.1%', ood: 'Lolos OOD' },
];

const RingkasanDetailModal = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selectedIds, setSelectedIds] = useState(['item-1', 'item-2', 'item-3']);
  const [editingId, setEditingId] = useState(null);
  const [editMerek, setEditMerek] = useState('');
  const [editJumlah, setEditJumlah] = useState(1);

  const [sesi, setSesi] = useState('Sesi Pagi');
  const [tanggalLabel, setTanggalLabel] = useState('Kam, 17 Des 2026');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [statusBanner, setStatusBanner] = useState('');

  // Sinkronkan jumlah total di Ringkasan Hasil bila user mengedit/menghapus item
  const syncSummaryCount = useCallback((nextItems) => {
    const total = nextItems.reduce((sum, it) => sum + (Number(it.jumlah) || 0), 0);
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, div, span'));
    const ringkasanHeading = headings.find((el) => el.textContent?.trim() === 'Ringkasan Hasil');
    if (!ringkasanHeading) return;
    const card = ringkasanHeading.closest('section, article, div[class*="card"], div[class*="panel"]') || ringkasanHeading.parentElement;
    if (!card) return;
    const bigNum = Array.from(card.querySelectorAll('strong, span, div')).find(
      (n) => n.children.length === 0 && /^\d+$/.test((n.textContent || '').trim())
    );
    if (bigNum) {
      bigNum.textContent = String(total);
    }
  }, []);

  // Temukan area kartu Ringkasan Hasil untuk menyisipkan tombol "Lihat Detail"
  useEffect(() => {
    const locateSummary = () => {
      const candidates = Array.from(document.querySelectorAll('h2, h3, h4, div, span'));
      const titleEl = candidates.find(
        (el) => el.children.length === 0 && el.textContent?.trim() === 'Ringkasan Hasil'
      );
      if (!titleEl) {
        setAnchorEl(null);
        return;
      }
      const headerRow = titleEl.parentElement;
      if (headerRow) {
        headerRow.classList.add('sr-ringkasan-header-flex');
        setAnchorEl(headerRow);
      }
    };

    locateSummary();
    const obs = new MutationObserver(locateSummary);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, []);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setHasUnsavedChanges(true);
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === items.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((i) => i.id));
    }
    setHasUnsavedChanges(true);
  };

  const startEdit = (row) => {
    setEditingId(row.id);
    setEditMerek(row.merek);
    setEditJumlah(row.jumlah);
  };

  const saveEditRow = (id) => {
    const cleanMerek = editMerek.trim();
    const cleanJumlah = Math.max(0, parseInt(editJumlah, 10) || 0);
    if (!cleanMerek) return;

    const updated = items.map((it) =>
      it.id === id ? { ...it, merek: cleanMerek, jumlah: cleanJumlah } : it
    );
    setItems(updated);
    setEditingId(null);
    setHasUnsavedChanges(true);
    setStatusBanner('Perubahan diedit — klik "Simpan" untuk menyimpan permanen.');
  };

  const handleDeleteRow = (id) => {
    const updated = items.filter((it) => it.id !== id);
    setItems(updated);
    setSelectedIds((prev) => prev.filter((x) => x !== id));
    if (editingId === id) setEditingId(null);
    setHasUnsavedChanges(true);
    setStatusBanner('Item dihapus — klik "Simpan" untuk mengesahkan.');
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    const updated = items.filter((it) => !selectedIds.includes(it.id));
    setItems(updated);
    setSelectedIds([]);
    setHasUnsavedChanges(true);
    setStatusBanner('Item terpilih dihapus — klik "Simpan" untuk mengesahkan.');
  };

  // Tombol SIMPAN: mengesahkan perubahan & menyimpan snapshot ke localStorage
  const handleSave = () => {
    syncSummaryCount(items);
    const chosen = items.filter((it) => selectedIds.includes(it.id));
    localStorage.setItem(
      'siresik_ringkasan_saved_v1',
      JSON.stringify({ allItems: items, selectedIds, chosen, savedAt: new Date().toISOString() })
    );
    setHasUnsavedChanges(false);
    setStatusBanner('✓ Perubahan berhasil disimpan.');
  };

  // Tombol MASUKKAN KE TABEL DETEKSI HARIAN: hanya memasukkan data setelah tombol SIMPAN ditekan
  const handleInsertToDailyTable = () => {
    if (hasUnsavedChanges) {
      setStatusBanner('Silakan klik tombol "Simpan" terlebih dahulu sebelum memasukkan data ke tabel harian.');
      return;
    }

    const chosen = items.filter((it) => selectedIds.includes(it.id));
    const sourceRows = chosen.length > 0 ? chosen : items;
    if (sourceRows.length === 0) {
      setStatusBanner('Tidak ada data sachet untuk dimasukkan ke tabel harian.');
      return;
    }

    const totalChosen = sourceRows.reduce((sum, r) => sum + (Number(r.jumlah) || 0), 0);
    const dominant = [...sourceRows].sort((a, b) => b.jumlah - a.jumlah)[0]?.merek || 'Campuran';

    const existingRaw = localStorage.getItem(STORAGE_KEY);
    const existingRows = existingRaw ? JSON.parse(existingRaw) : [];

    const newTableRow = {
      label: `${tanggalLabel} (${sesi})`,
      short: tanggalLabel.split(',')[0] || 'Hari',
      pagi: sesi === 'Sesi Pagi' ? totalChosen : 0,
      sore: sesi === 'Sesi Sore' ? totalChosen : 0,
      dominan: dominant,
      akurasi: '94.8%',
      status: 'Terverifikasi',
      details: sourceRows.map((r) => ({
        merek: r.merek,
        jumlah: r.jumlah,
        conf: r.conf || '94.8%',
        ood: r.ood || 'Lolos OOD',
      })),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify([newTableRow, ...existingRows]));
    setStatusBanner(`✓ Berhasil dimasukkan ke Tabel Deteksi Harian (${totalChosen} pcs • ${sesi}).`);
  };

  const totalSelectedPcs = items
    .filter((it) => selectedIds.includes(it.id))
    .reduce((sum, it) => sum + (Number(it.jumlah) || 0), 0);

  return (
    <>
      {anchorEl &&
        createPortal(
          <button
            type="button"
            className="sr-ringkasan-detail-btn"
            onClick={() => {
              setStatusBanner('');
              setIsOpen(true);
            }}
          >
            Lihat Detail
          </button>,
          anchorEl
        )}

      {isOpen && (
        <div
          className="sr-rdm-backdrop"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="sr-rdm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="sr-rdm-head">
              <div>
                <span className="sr-rdm-eyebrow">RINGKASAN HASIL DETEKSI</span>
                <h3>Detail Sachet &amp; Masukkan ke Tabel Harian</h3>
              </div>
              <button
                type="button"
                className="sr-rdm-close"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup"
              >
                ×
              </button>
            </div>

            {statusBanner && (
              <div className={`sr-rdm-banner ${hasUnsavedChanges ? 'is-warn' : 'is-ok'}`}>
                {statusBanner}
              </div>
            )}

            <div className="sr-rdm-toolbar">
              <div className="sr-rdm-select-info">
                <label className="sr-rdm-check-all">
                  <input
                    type="checkbox"
                    checked={items.length > 0 && selectedIds.length === items.length}
                    onChange={toggleSelectAll}
                  />
                  <span>Pilih Semua ({selectedIds.length}/{items.length} • {totalSelectedPcs} pcs)</span>
                </label>
              </div>

              <div className="sr-rdm-target-inputs">
                <input
                  type="text"
                  value={tanggalLabel}
                  onChange={(e) => setTanggalLabel(e.target.value)}
                  placeholder="Hari / Tanggal"
                  aria-label="Hari atau Tanggal"
                />
                <select
                  value={sesi}
                  onChange={(e) => setSesi(e.target.value)}
                  aria-label="Pilih Sesi"
                >
                  <option value="Sesi Pagi">Sesi Pagi</option>
                  <option value="Sesi Sore">Sesi Sore</option>
                </select>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    className="sr-rdm-btn-danger-sm"
                    onClick={handleDeleteSelected}
                  >
                    Hapus Terpilih
                  </button>
                )}
              </div>
            </div>

            <div className="sr-rdm-table-wrap">
              <table className="sr-rdm-table">
                <thead>
                  <tr>
                    <th style={{ width: 42 }}>Pilih</th>
                    <th style={{ width: 44 }}>No</th>
                    <th>Nama Sachet</th>
                    <th style={{ width: 110 }}>Jumlah</th>
                    <th>Status</th>
                    <th style={{ width: 150 }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((row, idx) => {
                    const isEditing = editingId === row.id;
                    const isChecked = selectedIds.includes(row.id);
                    return (
                      <tr key={row.id} className={isChecked ? 'is-selected' : ''}>
                        <td>
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelect(row.id)}
                            aria-label={`Pilih ${row.merek}`}
                          />
                        </td>
                        <td>{idx + 1}</td>
                        <td>
                          {isEditing ? (
                            <input
                              type="text"
                              className="sr-rdm-inline-input"
                              value={editMerek}
                              onChange={(e) => setEditMerek(e.target.value)}
                            />
                          ) : (
                            <strong>{row.merek}</strong>
                          )}
                        </td>
                        <td>
                          {isEditing ? (
                            <input
                              type="number"
                              min="0"
                              className="sr-rdm-inline-num"
                              value={editJumlah}
                              onChange={(e) => setEditJumlah(e.target.value)}
                            />
                          ) : (
                            <span>{row.jumlah} pcs</span>
                          )}
                        </td>
                        <td>
                          <span className="sr-rdm-badge">{row.ood}</span>
                        </td>
                        <td className="sr-rdm-row-actions">
                          {isEditing ? (
                            <button
                              type="button"
                              className="sr-rdm-mini-save"
                              onClick={() => saveEditRow(row.id)}
                            >
                              OK
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="sr-rdm-mini-edit"
                              onClick={() => startEdit(row)}
                            >
                              Edit
                            </button>
                          )}
                          <button
                            type="button"
                            className="sr-rdm-mini-del"
                            onClick={() => handleDeleteRow(row.id)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {items.length === 0 && (
                    <tr>
                      <td colSpan={6} className="sr-rdm-empty">
                        Belum ada data sachet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="sr-rdm-footer">
              <button
                type="button"
                className="sr-rdm-btn-save"
                onClick={handleSave}
              >
                Simpan
              </button>
              <button
                type="button"
                className="sr-rdm-btn-insert"
                onClick={handleInsertToDailyTable}
              >
                Masukkan ke Tabel Deteksi Harian
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RingkasanDetailModal;
