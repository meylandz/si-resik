import React, { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './CameraResizeOverlay.css';

const CameraResizeOverlay = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [videoContainer, setVideoContainer] = useState(null);

  const findVideoContainer = useCallback(() => {
    const video = document.querySelector('video');
    if (!video) return null;
    return video.parentElement || video;
  }, []);

  const findCameraStage = useCallback(() => {
    const video = document.querySelector('video');
    if (!video) return null;
    let curr = video.parentElement;
    for (let i = 0; i < 4 && curr; i++) {
      const hasCapture = Array.from(curr.querySelectorAll('button')).some((btn) =>
        /capture|hitung/i.test(btn.textContent || '')
      );
      if (hasCapture) return curr;
      curr = curr.parentElement;
    }
    return video.parentElement;
  }, []);

  useEffect(() => {
    const syncContainer = () => {
      const box = findVideoContainer();
      setVideoContainer(box);
      if (box) {
        box.classList.add('sr-cam-box-anchor');
      }
    };

    syncContainer();
    const observer = new MutationObserver(syncContainer);
    observer.observe(document.body, { childList: true, subtree: true });

    const handleFsChange = () => {
      if (!document.fullscreenElement) {
        const stage = findCameraStage();
        if (stage) stage.classList.remove('sr-cam-stage-expanded');
        setIsExpanded(false);
      }
    };

    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      observer.disconnect();
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [findVideoContainer, findCameraStage]);

  const handleToggleSize = async (e) => {
    e.stopPropagation();
    const stage = findCameraStage();
    if (!stage) return;

    const nextState = !isExpanded;

    if (nextState) {
      stage.classList.add('sr-cam-stage-expanded');
      setIsExpanded(true);
      if (stage.requestFullscreen && !document.fullscreenElement) {
        try {
          await stage.requestFullscreen();
        } catch {
          // Tetap pakai mode expanded CSS bila browser membatasi fullscreen
        }
      }
    } else {
      if (document.fullscreenElement && document.exitFullscreen) {
        try {
          await document.exitFullscreen();
        } catch {
          // abaikan
        }
      }
      stage.classList.remove('sr-cam-stage-expanded');
      setIsExpanded(false);
    }
  };

  if (!videoContainer) return null;

  return createPortal(
    <button
      type="button"
      className={`sr-inside-cam-toggle ${isExpanded ? 'is-expanded' : ''}`}
      onClick={handleToggleSize}
      title={isExpanded ? 'Minimize ukuran kamera' : 'Maximize ukuran kamera'}
      aria-label={isExpanded ? 'Minimize ukuran kamera' : 'Maximize ukuran kamera'}
    >
      {isExpanded ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 3 21 3 21 9" />
          <polyline points="9 21 3 21 3 15" />
          <line x1="21" y1="3" x2="14" y2="10" />
          <line x1="3" y1="21" x2="10" y2="14" />
        </svg>
      )}
    </button>,
    videoContainer
  );
};

export default CameraResizeOverlay;
