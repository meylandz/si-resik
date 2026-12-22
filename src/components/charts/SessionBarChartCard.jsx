import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const arrowShaftPlugin = {
  id: 'arrowShaftPlugin',
  afterDatasetsDraw(chart, _args, pluginOptions) {
    const { ctx, scales } = chart;
    const yScale = scales?.y;
    if (!yScale) return;

    const headScale = pluginOptions?.headScale ?? 1;

    chart.data.datasets.forEach((dataset, datasetIndex) => {
      if (dataset.showArrow === false) return;
      const meta = chart.getDatasetMeta(datasetIndex);
      if (meta.hidden) return;

      const isPagi = datasetIndex === 0;
      const shaftColor = isPagi ? '#244d33' : '#8a5624';
      const trimColor = isPagi ? '#c9a24b' : '#d8b36a';

      meta.data.forEach((barElement, i) => {
        const val = Number(dataset.data?.[i] ?? 0);
        if (val <= 0) return;

        const { x, base } = barElement.getProps(['x', 'base'], true);
        const yTip = yScale.getPixelForValue(val);
        const yBase = base;
        const height = Math.max(yBase - yTip, 14);

        const headLen = Math.min(24 * headScale, height * 0.42);
        const headHalfW = 11 * headScale;
        const shaftW = Math.max(3.5, 4.5 * headScale);
        const shaftTop = yTip + headLen * 0.55;

        ctx.save();

        // 1. Ekor bulu kecil di pangkal panah
        ctx.fillStyle = trimColor;
        ctx.strokeStyle = '#3b2b18';
        ctx.lineWidth = 0.8;
        [
          [-1, -1],
          [1, -1],
          [-1, -8],
          [1, -8],
        ].forEach(([dir, offsetY]) => {
          ctx.beginPath();
          ctx.moveTo(x, yBase + offsetY);
          ctx.lineTo(x + dir * 7 * headScale, yBase + offsetY - 5 * headScale);
          ctx.lineTo(x + dir * 2.5 * headScale, yBase + offsetY - 7 * headScale);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });

        // 2. Tangkai panah (proporsional dengan nilai data)
        ctx.fillStyle = shaftColor;
        ctx.fillRect(x - shaftW / 2, shaftTop, shaftW, Math.max(yBase - shaftTop - 2, 2));

        // 3. Kepala tombak / anak panah di puncak nilai
        ctx.beginPath();
        ctx.moveTo(x, yTip - 4 * headScale);
        ctx.lineTo(x + headHalfW * 0.65, yTip + headLen * 0.48);
        ctx.lineTo(x + headHalfW, yTip + headLen * 0.36);
        ctx.lineTo(x + headHalfW * 0.52, yTip + headLen * 0.78);
        ctx.lineTo(x, yTip + headLen * 0.62);
        ctx.lineTo(x - headHalfW * 0.52, yTip + headLen * 0.78);
        ctx.lineTo(x - headHalfW, yTip + headLen * 0.36);
        ctx.lineTo(x - headHalfW * 0.65, yTip + headLen * 0.48);
        ctx.closePath();

        ctx.fillStyle = isPagi ? '#2f5d3e' : '#9b642c';
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = trimColor;
        ctx.stroke();

        ctx.restore();
      });
    });
  },
};

const SessionBarChartCard = ({
  data = [],
  mode = 'harian',
  title = 'Tren Harian Sesi Pagi & Sore',
  subtitle = 'Ringkasan jumlah sachet terdeteksi per hari',
  actionLabel = 'Grafik & Tabel',
  onAction = null,
}) => {
  const labels = useMemo(
    () =>
      data.map((item) =>
        mode === 'harian'
          ? item.short || item.label
          : String(item.label || '').replace(' 2026', '')
      ),
    [data, mode]
  );

  const pagiValues = useMemo(
    () => data.map((item) => Number(item.pagi) || 0),
    [data]
  );

  const soreValues = useMemo(
    () => data.map((item) => Number(item.sore) || 0),
    [data]
  );

  const maxDataVal = useMemo(() => {
    const peak = Math.max(10, ...pagiValues, ...soreValues);
    return Math.ceil((peak * 1.18) / 10) * 10;
  }, [pagiValues, soreValues]);

  const chartData = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: 'Sesi Pagi',
          data: pagiValues,
          // Transparan di canvas utama karena digambar oleh arrowShaftPlugin
          backgroundColor: 'rgba(31, 71, 46, 0.01)',
          borderWidth: 0,
          barPercentage: 0.55,
          categoryPercentage: 0.72,
          showArrow: true,
        },
        {
          label: 'Sesi Sore',
          data: soreValues,
          backgroundColor: 'rgba(138, 86, 36, 0.01)',
          borderWidth: 0,
          barPercentage: 0.55,
          categoryPercentage: 0.72,
          showArrow: true,
        },
      ],
    }),
    [labels, pagiValues, soreValues]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      layout: { padding: { top: 14, right: 12, left: 4, bottom: 0 } },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => {
              const idx = items[0]?.dataIndex ?? 0;
              return data[idx]?.label || items[0]?.label || '';
            },
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y} pcs`,
          },
        },
        arrowShaftPlugin: { headScale: 0.95 },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#3f352b', font: { size: 12, weight: 600 } },
        },
        y: {
          beginAtZero: true,
          suggestedMax: maxDataVal,
          border: { display: false },
          grid: { color: 'rgba(31, 71, 46, 0.08)' },
          ticks: {
            stepSize: mode === 'harian' ? 10 : undefined,
            color: '#7a746a',
            font: { size: 11 },
          },
        },
      },
    }),
    [data, maxDataVal, mode]
  );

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
              <i className="dot-pagi" style={{ background: '#2f5d3e' }} /> Sesi Pagi
            </span>
            <span>
              <i className="dot-sore" style={{ background: '#9b642c' }} /> Sesi Sore
            </span>
          </div>

          {actionLabel && onAction && (
            <button type="button" className="sr-detail-btn" onClick={onAction}>
              {actionLabel} &rarr;
            </button>
          )}
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%', height: 245 }}>
        <Bar data={chartData} options={options} plugins={[arrowShaftPlugin]} />
      </div>
    </div>
  );
};

export default SessionBarChartCard;