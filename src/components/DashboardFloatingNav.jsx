import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './DashboardFloatingNav.css';

const ICONS = {
  ringkasan: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
      <path d="M9 21v-6h6v6" />
    </svg>
  ),
  grafik: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 3v18h18" />
      <rect x="7" y="10" width="3" height="7" rx="1" />
      <rect x="12" y="6" width="3" height="11" rx="1" />
      <rect x="17" y="13" width="3" height="4" rx="1" />
    </svg>
  ),
  distribusi: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
      <path d="M22 12A10 10 0 0 0 12 2v10z" />
    </svg>
  ),
  log: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
};

const NAV_ITEMS = [
  { id: 'ringkasan', label: 'Ringkasan', path: '/dashboard' },
  { id: 'grafik', label: 'Grafik Riwayat', path: '/dashboard/grafik' },
  { id: 'distribusi', label: 'Produk & Dataset', path: '/dashboard/distribusi' },
  { id: 'log', label: 'Log Riwayat', path: '/dashboard/log' },
];

const DashboardFloatingNav = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  const handleItemClick = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <aside className="sr-dash-float-nav" aria-label="Navigasi Dashboard">
      <button
        type="button"
        className={`sr-glow-pill sr-glow-trigger ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="sr-glow-sparkles" aria-hidden="true" />
        <span className="sr-pill-left">
          <span className="sr-pill-icon" aria-hidden="true">☰</span>
          <span className="sr-pill-text">Navigasi Dashboard</span>
        </span>
        <span className="sr-pill-chevron" aria-hidden="true">⌄</span>
      </button>

      <div className={`sr-float-dropdown-list ${isOpen ? 'is-open' : ''}`}>
        {NAV_ITEMS.map((item, idx) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              type="button"
              style={{ '--item-index': idx }}
              className={`sr-glow-pill ${isActive ? 'is-active' : 'is-light'}`}
              onClick={() => handleItemClick(item.path)}
            >
              {isActive && <span className="sr-glow-sparkles" aria-hidden="true" />}
              <span className="sr-pill-left">
                <span className="sr-pill-icon" aria-hidden="true">{ICONS[item.id]}</span>
                <span className="sr-pill-text">{item.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="sr-status-float-badge" role="status">
        <span className="sr-status-check" aria-hidden="true">✓</span>
        <span>YOLOv8s &bull; OOD Guard Aktif</span>
      </div>
    </aside>
  );
};

export default DashboardFloatingNav;

