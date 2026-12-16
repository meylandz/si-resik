import React, { useEffect, useRef, useState } from 'react';
import './UploadModePanel.css';
import { simulateSachetDetection } from '../services/mockDetection';
import bgUpload from '../assets/bg-upload.png';

const UploadModePanel = ({
  selectedModel,
  confidence,
  minBboxArea,
  onDetectionComplete
}) => {
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMessage('Harap pilih file gambar (JPG, PNG, WEBP).');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextUrl = URL.createObjectURL(file);

    setSelectedFile(file);
    setPreviewUrl(nextUrl);
    setResult(null);
    onDetectionComplete?.(null);
    setStatusMessage(`File terpilih: ${file.name}`);
  };

  const onInputFileSelect = (e) => {
    const file = e.target.files?.[0];
    handleFileChange(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFileChange(file);
  };

  const handleProcessDetection = () => {
    if (!selectedFile) {
      setStatusMessage('Silakan unggah atau pilih gambar terlebih dahulu.');
      return;
    }

    setIsProcessing(true);
    setStatusMessage('Memproses deteksi (simulasi frontend)...');

    setTimeout(() => {
      const mockResult = simulateSachetDetection({
        fileName: selectedFile.name,
        modelId: selectedModel,
        confidence
      });

      setResult(mockResult);
      setIsProcessing(false);
      setStatusMessage(
        `${mockResult.totalDetected} bungkus sachet terdeteksi (${mockResult.inferenceMs} ms · min area ${minBboxArea}px).`
      );

      onDetectionComplete?.(mockResult, {
        fileName: selectedFile.name,
        count: mockResult.totalDetected,
        confidence,
        modelId: mockResult.modelId
      });
    }, 450);
  };

  const handleClearResult = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl('');
    setResult(null);
    setStatusMessage('');
    onDetectionComplete?.(null);
  };

  return (
    <div className="upload-panel-outer">
      <span className="upload-badge-top">
        <svg className="upload-badge-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z" />
        </svg>
        <span>Upload Gambar</span>
      </span>

      <div
        className={`upload-dropzone ${isDragging ? 'is-dragging' : ''} ${previewUrl ? 'has-preview' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <img
          src={bgUpload}
          alt=""
          className="upload-dropzone-bg-img"
          aria-hidden="true"
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={onInputFileSelect}
          className="upload-file-input"
        />

        <div className="upload-dropzone-inner">
          {!previewUrl ? (
            <div className="upload-empty-state">
              <svg
                className="upload-main-svg"
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                aria-hidden="true"
              >
                <path d="M44 48H12V16h36v26" strokeLinecap="square" />
                <circle cx="23" cy="26" r="3.5" fill="currentColor" stroke="none" />
                <path d="M12 42l12-12 9 9 6-6 9 9" strokeLinejoin="round" />
                <path d="M51 42v14M44 49h14" strokeWidth="3.6" strokeLinecap="square" />
              </svg>

              <p className="upload-drop-text">
                Seret dan lepas gambar di sini
                <br />
                <span>atau pilih file dari perangkat anda</span>
              </p>

              <button
                type="button"
                className="upload-choose-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <svg className="upload-btn-folder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
                  <path d="M7 12h12l-1.5 6H5.5L7 12z" />
                </svg>
                <span>Pilih File</span>
              </button>
            </div>
          ) : (
            <div className="upload-preview-stage">
              <div className="upload-image-frame">
                <img src={previewUrl} alt="Pratinjau unggahan sachet" />
                {result?.items?.map((det) => (
                  <div
                    key={det.id}
                    className="upload-bbox"
                    style={{
                      left: det.bbox.left,
                      top: det.bbox.top,
                      width: det.bbox.width,
                      height: det.bbox.height
                    }}
                  >
                    <span className="upload-bbox-label">
                      {det.label} ({(det.confidence * 100).toFixed(0)}%)
                    </span>
                  </div>
                ))}
              </div>

              <div className="upload-preview-meta">
                <p className="upload-filename">{selectedFile?.name}</p>
                <button
                  type="button"
                  className="upload-reselect-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Ganti Gambar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {statusMessage && (
        <p className="upload-status-text" role="status" aria-live="polite">
          {statusMessage}
        </p>
      )}

      <div className="upload-actions-row">
        <button
          type="button"
          className="upload-action-btn"
          onClick={handleProcessDetection}
          disabled={isProcessing}
        >
          <svg className="upload-action-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M16.5 16.5L21 21" strokeLinecap="round" />
            <circle cx="11" cy="11" r="2.5" />
          </svg>
          <span>{isProcessing ? 'Memproses...' : 'Proses Deteksi'}</span>
        </button>

        <button
          type="button"
          className="upload-action-btn"
          onClick={handleClearResult}
        >
          <svg className="upload-action-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v9h-2V9zm4 0h2v9h-2V9zM6 9h2v9H6V9z" />
            <path d="M6 7h12v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7z" opacity="0.85" />
          </svg>
          <span>Hapus Hasil</span>
        </button>
      </div>
    </div>
  );
};

export default UploadModePanel;