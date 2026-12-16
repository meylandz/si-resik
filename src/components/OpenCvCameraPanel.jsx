import React, { useEffect, useRef, useState } from 'react';
import './OpenCvCameraPanel.css';
import { simulateSachetDetection } from '../services/mockDetection';

const OpenCvCameraPanel = ({
  selectedModel,
  confidence,
  minBboxArea,
  countingLinePos,
  onDetectionComplete
}) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const intervalRef = useRef(null);

  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [detections, setDetections] = useState([]);
  const [countedTotal, setCountedTotal] = useState(0);

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const stopCamera = (keepCount = true) => {
    stopPolling();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setDetections([]);
    if (!keepCount) {
      setCountedTotal(0);
    }
    onDetectionComplete?.(null);
  };

  useEffect(() => {
    return () => {
      stopCamera(false);
    };
  }, []);

  const runLocalFrameSimulation = () => {
    const mockDet = simulateSachetDetection({
      fileName: 'opencv-local-cam.jpg',
      modelId: selectedModel,
      confidence
    });

    const items = mockDet.items || [];
    setDetections(items);
    setCountedTotal((prev) => prev + items.length);
    setStatusMessage(
      `Kamera lokal aktif · ${items.length} objek terdeteksi (min area ${minBboxArea}px).`
    );
    onDetectionComplete?.(mockDet);
  };

  const handleStartCamera = async () => {
    if (isCameraActive) return;

    setCameraError('');
    setStatusMessage('Menghubungkan ke kamera lokal...');

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }

      setIsCameraActive(true);
      runLocalFrameSimulation();

      stopPolling();
      intervalRef.current = setInterval(() => {
        runLocalFrameSimulation();
      }, 2500);
    } catch {
      // Tetap bisa menampilkan simulasi preview jika akses webcam lokal diblokir
      setIsCameraActive(true);
      setCameraError(
        'Kamera lokal tidak dapat diakses langsung dari browser (gunakan backend OpenCV/Python lokal atau izinkan kamera).'
      );
      runLocalFrameSimulation();
    }
  };

  const handleStopCamera = () => {
    if (!isCameraActive && !streamRef.current) {
      setStatusMessage('Kamera sedang tidak aktif.');
      return;
    }
    stopCamera(true);
    setStatusMessage('Kamera lokal dihentikan.');
  };

  const handleResetCounter = () => {
    setCountedTotal(0);
    onDetectionComplete?.(null);
    setStatusMessage('Counter direset ke 0.');
  };

  return (
    <div className="opencv-wrap">
      <div className={`opencv-stage ${isCameraActive ? 'is-streaming' : ''}`}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`opencv-video ${isCameraActive && streamRef.current ? 'is-visible' : ''}`}
        />

        {isCameraActive && (
          <div className="opencv-counter-badge">
            Total Terhitung: <strong>{countedTotal}</strong>
          </div>
        )}

        {isCameraActive && (
          <div
            className="opencv-counting-line"
            style={{ top: `${countingLinePos * 100}%` }}
            aria-hidden="true"
          >
            <span>Garis Counting ({(countingLinePos * 100).toFixed(0)}%)</span>
          </div>
        )}

        {isCameraActive &&
          detections.map((det) => (
            <div
              key={det.id}
              className="opencv-bbox"
              style={{
                left: det.bbox.left,
                top: det.bbox.top,
                width: det.bbox.width,
                height: det.bbox.height
              }}
            >
              <span className="opencv-bbox-label">
                {det.label} ({(det.confidence * 100).toFixed(0)}%)
              </span>
            </div>
          ))}

        {(!isCameraActive || !streamRef.current) && (
          <div className="opencv-placeholder" aria-hidden="true">
            <svg
              className="opencv-icon"
              viewBox="0 0 72 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
            >
              <path
                d="M14 14a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v25H14V14z"
                strokeLinejoin="round"
              />
              <path
                d="M8 39h38v4a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3v-4z"
                strokeLinejoin="round"
              />
              <rect
                x="46"
                y="23"
                width="17"
                height="27"
                rx="3"
                fill="#b3bf77"
                stroke="currentColor"
              />
              <circle cx="54.5" cy="30" r="2.2" />
            </svg>
          </div>
        )}
      </div>

      {cameraError && (
        <p className="opencv-status-text is-error" role="alert">
          {cameraError}
        </p>
      )}

      {statusMessage && !cameraError && (
        <p className="opencv-status-text" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}

      <div className="opencv-controls">
        <button
          type="button"
          className="opencv-ctrl-btn"
          onClick={handleStartCamera}
        >
          Start Kamera
        </button>

        <button
          type="button"
          className="opencv-ctrl-btn"
          onClick={handleStopCamera}
        >
          Stop Kamera
        </button>

        <button
          type="button"
          className="opencv-ctrl-btn"
          onClick={handleResetCounter}
        >
          Reset Counter
        </button>
      </div>
    </div>
  );
};

export default OpenCvCameraPanel;