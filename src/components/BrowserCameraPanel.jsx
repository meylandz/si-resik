import React, { useEffect, useRef, useState } from 'react';
import './BrowserCameraPanel.css';
import { simulateSachetDetection } from '../services/mockDetection';

const BrowserCameraPanel = ({
  selectedModel,
  confidence,
  countingLinePos,
  onDetectionComplete
}) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [videoDevices, setVideoDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState('');
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [streamDetections, setStreamDetections] = useState([]);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setStreamDetections([]);
  };

  useEffect(() => {
    if (!navigator.mediaDevices?.enumerateDevices) return;

    const loadDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const cams = devices.filter((d) => d.kind === 'videoinput');
        setVideoDevices(cams);
        if (cams.length > 0 && !selectedDeviceId) {
          setSelectedDeviceId(cams[0].deviceId);
        }
      } catch {
        // Izin perangkat diminta saat tombol Start ditekan
      }
    };

    loadDevices();
  }, [selectedDeviceId]);

  useEffect(() => {
    return () => {
      stopCameraStream();
      onDetectionComplete?.(null);
    };
  }, []);

  const startCameraWithDevice = async (deviceId) => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Browser tidak mendukung akses kamera (WebRTC).');
      return;
    }

    try {
      setCameraError('');
      setStatusMessage('Menghubungkan ke kamera browser...');

      const constraints = {
        video: deviceId
          ? { deviceId: { exact: deviceId } }
          : { facingMode: 'environment' },
        audio: false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices.filter((d) => d.kind === 'videoinput');
      setVideoDevices(cams);
      if (cams.length > 0 && !deviceId) {
        setSelectedDeviceId(cams[0].deviceId);
      }

      setIsCameraActive(true);

      const mockStreamDet = simulateSachetDetection({
        fileName: 'webrtc-stream-frame.jpg',
        modelId: selectedModel,
        confidence
      });

      setStreamDetections(mockStreamDet.items || []);
      setStatusMessage(
        `Stream aktif · ${mockStreamDet.totalDetected} bungkus sachet terdeteksi secara real-time.`
      );
      onDetectionComplete?.(mockStreamDet);
    } catch {
      setIsCameraActive(false);
      setStreamDetections([]);
      setCameraError(
        'Gagal membuka kamera. Pastikan izin kamera diizinkan atau gunakan mode Upload gambar.'
      );
      setStatusMessage('');
      onDetectionComplete?.(null);
    }
  };

  const handleToggleCamera = () => {
    if (isCameraActive) {
      stopCameraStream();
      setStatusMessage('Stream kamera dihentikan.');
      onDetectionComplete?.(null);
      return;
    }
    startCameraWithDevice(selectedDeviceId);
  };

  const handleDeviceSelectChange = async (e) => {
    const nextId = e.target.value;
    setSelectedDeviceId(nextId);

    if (isCameraActive) {
      stopCameraStream();
      await startCameraWithDevice(nextId);
    }
  };

  return (
    <div className="bcam-wrap">
      <div className={`bcam-stage ${isCameraActive ? 'is-streaming' : ''}`}>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`bcam-video ${isCameraActive ? 'is-visible' : ''}`}
        />

        {isCameraActive && (
          <div
            className="bcam-counting-line"
            style={{ top: `${countingLinePos * 100}%` }}
            aria-hidden="true"
          >
            <span>Garis Counting ({(countingLinePos * 100).toFixed(0)}%)</span>
          </div>
        )}

        {isCameraActive &&
          streamDetections.map((det) => (
            <div
              key={det.id}
              className="bcam-bbox"
              style={{
                left: det.bbox.left,
                top: det.bbox.top,
                width: det.bbox.width,
                height: det.bbox.height
              }}
            >
              <span className="bcam-bbox-label">
                {det.label} ({(det.confidence * 100).toFixed(0)}%)
              </span>
            </div>
          ))}

        {!isCameraActive && (
          <div className="bcam-placeholder" aria-hidden="true">
            <svg
              className="bcam-icon"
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
        <p className="bcam-status-text is-error" role="alert">
          {cameraError}
        </p>
      )}

      {statusMessage && !cameraError && (
        <p className="bcam-status-text" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}

      <div className="bcam-controls">
        <button
          type="button"
          className={`bcam-start-btn ${isCameraActive ? 'is-stop' : ''}`}
          onClick={handleToggleCamera}
        >
          {isCameraActive ? 'Stop' : 'Start'}
        </button>

        <div className="bcam-select-device-wrap">
          <label htmlFor="webrtc-device-select" className="bcam-select-device-label">
            Select device
          </label>
          <select
            id="webrtc-device-select"
            value={selectedDeviceId}
            onChange={handleDeviceSelectChange}
            className="bcam-device-select"
            aria-label="Select camera device"
          >
            {videoDevices.length === 0 ? (
              <option value="">Default Browser Camera</option>
            ) : (
              videoDevices.map((cam, idx) => (
                <option key={cam.deviceId || idx} value={cam.deviceId}>
                  {cam.label || `Camera ${idx + 1}`}
                </option>
              ))
            )}
          </select>
        </div>
      </div>
    </div>
  );
};

export default BrowserCameraPanel;