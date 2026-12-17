import React from 'react';

const SessionBarChartCard = ({
  data = [],
  mode = 'harian',
  title = 'Riwayat Sesi Pagi & Sore',
  subtitle = '',
  actionLabel = '',
  onAction = null,
}) => {
  const maxVal = Math.max(10, ...data.flatMap((d) => [Number(d.pagi) || 0, Number(d.sore) || 0]));

  return (
    <div className="sr-panel-card sr-clean-chart-card">
      <div className="sr-card-mini-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p className="sr-donut-sub">{subtitle}</p>}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div className="sr-chart-legend" style={{ marginBottom: 0 }}>
            <span>
              <i className="dot-pagi" /> Sesi Pagi
            </span>
            <span>
              <i className="dot-sore" /> Sesi Sore
            </span>
          </div>

          {actionLabel && onAction && (
            <button type="button" className="sr-detail-btn" onClick={onAction}>
              {actionLabel} &rarr;
            </button>
          )}
        </div>
      </div>

      <div className="sr-clean-bars-grid">
        {data.map((item) => {
          const pagi = Number(item.pagi) || 0;
          const sore = Number(item.sore) || 0;
          return (
            <div key={item.label} className="sr-clean-col">
              <div className="sr-clean-bars-pair">
                <div className="sr-clean-bar-slot">
                  <span className="sr-clean-val">{pagi}</span>
                  <div className="sr-clean-track">
                    <div
                      className="sr-clean-fill is-pagi"
                      style={{
                        height: `${Math.max((pagi / maxVal) * 100, pagi > 0 ? 8 : 0)}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="sr-clean-bar-slot">
                  <span className="sr-clean-val">{sore}</span>
                  <div className="sr-clean-track">
                    <div
                      className="sr-clean-fill is-sore"
                      style={{
                        height: `${Math.max((sore / maxVal) * 100, sore > 0 ? 8 : 0)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
              <small className="sr-clean-label" title={item.label}>
                {mode === 'harian'
                  ? item.short || item.label
                  : item.label.replace(' 2026', '')}
              </small>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SessionBarChartCard;
