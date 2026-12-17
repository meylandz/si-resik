import React, { useState } from 'react';
import './ProfilPage.css';

const ProfilPage = () => {
  const [profile, setProfile] = useState({
    nama: 'Operator TPS3R Sidoarjo',
    email: 'operator@siresik.id',
    instansi: 'DLHK Kabupaten Sidoarjo',
    peran: 'Auditor Lapangan',
  });

  const [settings, setSettings] = useState({
    notifikasiEmail: true,
    simpanRiwayatOtomatis: true,
    bahasa: 'id',
  });

  const [savedNotice, setSavedNotice] = useState('');

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setSavedNotice('Perubahan profil dan pengaturan berhasil disimpan.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <main className="profil-page">
      <div className="profil-container">
        <header className="profil-header">
          <h1>Profil Pengguna</h1>
          <p>Kelola informasi akun, data instansi, dan pengaturan dasar aplikasi SI-RESIK.</p>
        </header>

        <div className="profil-grid">
          {/* Kartu Informasi Akun */}
          <section className="profil-card account-summary">
            <div className="avatar-circle" aria-hidden="true">
              {profile.nama.charAt(0).toUpperCase()}
            </div>
            <h2>{profile.nama}</h2>
            <p className="account-role">{profile.peran}</p>
            <div className="account-meta">
              <div><span>Email</span><strong>{profile.email}</strong></div>
              <div><span>Instansi</span><strong>{profile.instansi}</strong></div>
            </div>
          </section>

          {/* Form Edit Profil & Pengaturan Dasar */}
          <form className="profil-card profil-form" onSubmit={handleProfileSubmit}>
            <h2>Edit Profil</h2>
            <div className="form-group">
              <label htmlFor="nama">Nama Lengkap</label>
              <input
                id="nama"
                type="text"
                value={profile.nama}
                onChange={(e) => setProfile({ ...profile, nama: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="instansi">Instansi / Lokasi Tugas</label>
              <input
                id="instansi"
                type="text"
                value={profile.instansi}
                onChange={(e) => setProfile({ ...profile, instansi: e.target.value })}
              />
            </div>

            <hr className="profil-divider" />

            <h2>Pengaturan Dasar</h2>
            <label className="toggle-row">
              <input
                type="checkbox"
                checked={settings.notifikasiEmail}
                onChange={(e) => setSettings({ ...settings, notifikasiEmail: e.target.checked })}
              />
              <span>Aktifkan notifikasi laporan audit via email</span>
            </label>

            <label className="toggle-row">
              <input
                type="checkbox"
                checked={settings.simpanRiwayatOtomatis}
                onChange={(e) => setSettings({ ...settings, simpanRiwayatOtomatis: e.target.checked })}
              />
              <span>Simpan riwayat deteksi secara otomatis</span>
            </label>

            <div className="form-group">
              <label htmlFor="bahasa">Bahasa Antarmuka</label>
              <select
                id="bahasa"
                value={settings.bahasa}
                onChange={(e) => setSettings({ ...settings, bahasa: e.target.value })}
              >
                <option value="id">Bahasa Indonesia</option>
                <option value="jv">Bahasa Jawa</option>
                <option value="en">English</option>
              </select>
            </div>

            {savedNotice && <p className="saved-notice">{savedNotice}</p>}

            <button type="submit" className="btn-save-profil">
              Simpan Perubahan
            </button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default ProfilPage;
