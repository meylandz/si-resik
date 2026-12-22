import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const mandalaAssets = import.meta.glob(
  '../../assets/*{cakra,merak,mandala}*.{png,webp,jpg,jpeg}',
  { eager: true, import: 'default' }
);
const MANDALA_SRC = Object.values(mandalaAssets)[0] || null;

const createCakraKresnaPlugin = (imgRef) => ({
  id: 'cakraKresnaOverlayPlugin',
  beforeDatasetsDraw(chart, _args, pluginOptions) {
    const meta = chart.getDatasetMeta(0);
    const arc = meta?.data?.[0];
    if (!arc) return;

    const { x, y, outerRadius } = arc.getProps(['x', 'y', 'outerRadius'], true);
    const { ctx } = chart;
    const img = imgRef.current;
    const teeth = pluginOptions?.teeth ?? 28;

    ctx.save();
    ctx.translate(x, y);

    // Opsional: tekstur mandala halus di belakang ring luar
    if (img && img.complete && img.naturalWidth > 0) {
      const rOuter = outerRadius + 24;
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, -rOuter, -rOuter, rOuter * 2, rOuter * 2);
      ctx.restore();
    }

    // Ring mahkota Cakra Kresna (gradasi emas -> hijau tua)
    const baseR = outerRadius + 4;
    const tipR = outerRadius + 20;

    for (let i = 0; i < teeth; i += 1) {
      const a0 = (i * Math.PI * 2) / teeth;
      const aMid = a0 + Math.PI / teeth;
      const a1 = ((i + 1) * Math.PI * 2) / teeth;
      const isMajor = i % 2 === 0;
      const rPeak = isMajor ? tipR : tipR - 5;

      const grad = ctx.createRadialGradient(0, 0, baseR - 2, 0, 0, rPeak);
      grad.addColorStop(0, '#c89b3c');
      grad.addColorStop(0.65, '#8a5624');
      grad.addColorStop(1, isMajor ? '#245236' : '#3d6f4e');

      ctx.beginPath();
      ctx.moveTo(Math.cos(a0) * baseR, Math.sin(a0) * baseR);
      ctx.lineTo(Math.cos(aMid) * rPeak, Math.sin(aMid) * rPeak);
      ctx.lineTo(Math.cos(a1) * baseR, Math.sin(a1) * baseR);
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(250, 247, 240, 0.55)';
      ctx.stroke();
    }

    ctx.restore();
  },
});

const PtDonutChartCard = ({
  donutData,
  title = 'Proporsi Produk per PT',
  subtitle = 'Klik salah satu PT untuk melihat rincian produknya',
  actionLabel = 'Data Per PT',
  onAction = null,
  onSelectPt = null,
  showItemDetailBtn = true,
}) => {
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const imgRef = useRef(null);
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    if (!MANDALA_SRC) return;
    const img = new Image();
    img.src = MANDALA_SRC;
    img.onload = () => {
      imgRef.current = img;
      setImgReady(true);
    };
  }, []);

  const cakraPlugin = useMemo(() => createCakraKresnaPlugin(imgRef), []);

  const items = donutData?.items || [];
  const total = donutData?.total || 0;

  const activeSlice =
    hoveredSlice !== null && items[hoveredSlice]
      ? items[hoveredSlice]
      : items[0] || null;

  const chartData = useMemo(
    () => ({
      labels: items.map((it) => it.pt),
      datasets: [
        {
          data: items.map((it) => Number(it.pcs) || 0),
          backgroundColor: items.map((it) => it.color),
          borderColor: '#faf7f0',
          borderWidth: 2,
          hoverOffset: 5,
        },
      ],
    }),
    [items]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      layout: { padding: 26 },
      onHover: (_event, elements) => {
        if (elements.length > 0) setHoveredSlice(elements[0].index);
      },
      onClick: (_event, elements) => {
        if (elements.length > 0 && typeof onSelectPt === 'function') {
          const picked = items[elements[0].index];
          if (picked) onSelectPt(picked.pt);
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const row = items[ctx.dataIndex];
              if (!row) return '';
              return ` ${Number(row.pcs).toLocaleString('id-ID')} pcs (${row.pct}%)`;
            },
          },
        },
        cakraKresnaOverlayPlugin: { teeth: 28 },
      },
    }),
    [items, onSelectPt]
  );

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

      <div className="sr-donut-body" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
        <div
          className="sr-donut-ring"
          style={{
            position: 'relative',
            width: 248,
            height: 248,
            background: 'transparent',
            flexShrink: 0,
          }}
        >
          <Doughnut
            key={imgReady ? 'cakra-img-ready' : 'cakra-img-base'}
            data={chartData}
            options={options}
            plugins={[cakraPlugin]}
          />
          <div className="sr-donut-hole" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <small>{activeSlice ? `${activeSlice.pct}%` : '100%'}</small>
            <strong>
              {activeSlice
                ? Number(activeSlice.pcs).toLocaleString('id-ID')
                : Number(total).toLocaleString('id-ID')}
            </strong>
            <span>
              {activeSlice
                ? activeSlice.pt.replace(/^PT\s+/i, '').slice(0, 14)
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
                <span>{Number(it.pcs).toLocaleString('id-ID')} pcs</span>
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