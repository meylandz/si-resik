import React, { useState } from 'react';

const PtDonutChartCard = ({
  donutData,
  title = 'Distribusi Produk per PT',
  subtitle = 'Proporsi jumlah produk & persentase tiap PT',
  actionLabel = '',
  onAction = null,
  onSelectPt = null,
  showItemDetailBtn = true,
}) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const items = donutData?.items || [];
  const total = donutData?.total || 0;

  const gradientStops = items
    .map((it) => `${it.color} ${it.startDeg}deg ${it.endDeg}deg`)
    .join(', ');

  const activeSlice =
    hoveredSlice !== null && items[hoveredSlice]
      ? items[hoveredSlice]
      : items[0] || null;

  return (
    <div className="sr-panel-card sr-donut-card">
      <div className="sr-card-mini-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="sr-donut-sub">{subtitle}</p>}
        </div>

        {actionLabel && onAction && (
          <button
            type="button"
            className="sr-detail-btn"
            onClick={() => onAction(activeSlice?.pt || '')}
          >
            {actionLabel} &rarr;
          </button>
        )}
      </div>

      <div className="sr-donut-body">
        <div
          className="sr-donut-ring"
          style={{
            background: `conic-gradient(${gradientStops || '#1f472e 0deg 360deg'})`,
          }}
        >
          <div className="sr-donut-hole">
            <small>{activeSlice ? `${activeSlice.pct}%` : '100%'}</small>
            <strong>
              {activeSlice
                ? activeSlice.pcs.toLocaleString('id-ID')
                : total.toLocaleString('id-ID')}
            </strong>
            <span style={{ maxWidth: '88%', lineHeight: 1.15, fontSize: '0.68rem', textAlign: 'center', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }} title={activeSlice?.pt || 'Total pcs'}>
              {activeSlice
                ? activeSlice.pt.replace(/^PT\s+/i, '')
                : 'Total pcs'}
            </span>
          </div>
        </div>

        <div className="sr-donut-legend">
          {items.map((it, idx) => (
            <div
              key={it.pt}
              className={`sr-donut-legend-item ${activeSlice?.pt === it.pt ? 'is-active' : ''}`}
              onMouseEnter={() => setHoveredSlice(idx)}
              onMouseLeave={() => setHoveredSlice(null)}
              onClick={() => onSelectPt && onSelectPt(it.pt)}
              role={onSelectPt ? 'button' : undefined}
              tabIndex={onSelectPt ? 0 : undefined}
              onKeyDown={(e) => {
                if (onSelectPt && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectPt(it.pt);
                }
              }}
            >
              <div className="sr-donut-legend-left">
                <span className="sr-donut-swatch" style={{ backgroundColor: it.color }} />
                <strong title={it.pt}>{it.pt}</strong>
              </div>
              <div className="sr-donut-legend-right">
                <span>{it.pcs.toLocaleString('id-ID')} pcs</span>
                <span className="sr-donut-pct-pill">{it.pct}%</span>
                {showItemDetailBtn && onSelectPt && (
                  <button
                    type="button"
                    className="sr-mini-pt-link"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPt(it.pt);
                    }}
                  >
                    Detail
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PtDonutChartCard;
