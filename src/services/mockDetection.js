export const YOLO_MODELS = [
  { id: 'yolov8s-sachet-v1', label: 'YOLOv8s Sachet (v1)' },
  { id: 'yolov8m-sachet-id', label: 'YOLOv8m Sachet ID (v2)' },
  { id: 'best-custom-lomba', label: 'Custom Best Weights' }
];

export const SAMPLE_CLASSES = [
  'Kopi Sachet',
  'Minuman Serbuk Buah',
  'Susu Sachet',
  'Kopi + Gula Sachet'
];

/**
 * Simulasi hasil deteksi di sisi frontend sebelum tersambung ke API Python/YOLO.
 */
export function simulateSachetDetection({ fileName, modelId, confidence }) {
  const count = Math.max(1, Math.min(5, (fileName.length % 4) + 1));
  const items = Array.from({ length: count }, (_, idx) => {
    const rawScore = Number(
      Math.min(0.97, Math.max(confidence, 0.56 + ((idx * 11 + fileName.length) % 38) / 100)).toFixed(2)
    );
    return {
      id: `${Date.now()}-${idx}`,
      label: SAMPLE_CLASSES[(idx + fileName.length) % SAMPLE_CLASSES.length],
      confidence: rawScore,
      bbox: {
        left: `${12 + ((idx * 21) % 55)}%`,
        top: `${16 + ((idx * 17) % 48)}%`,
        width: '22%',
        height: '28%'
      }
    };
  });

  return {
    modelId,
    threshold: confidence,
    totalDetected: items.length,
    inferenceMs: 140 + (fileName.length % 90),
    items
  };
}