'use client'

import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

// Exact A4 dimensions at the CSS standard 96px per inch (1in = 25.4mm)
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const A4_WIDTH_PX = (A4_WIDTH_MM * 96) / 25.4;
export const A4_HEIGHT_PX = (A4_HEIGHT_MM * 96) / 25.4;
export const A4_ASPECT_RATIO = A4_WIDTH_MM / A4_HEIGHT_MM;

type ZoomMode = 'fit-width' | 'fit-page' | 'manual';

const MIN_ZOOM = 0.35;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.1;
const STAGE_PADDING_PX = 16;

type A4PreviewProps = {
  children: ReactNode;
  className?: string;
  onDownloadPdf?: () => void;
  isDownloadingPdf?: boolean;
};

export function A4Preview({
  children,
  className,
  onDownloadPdf,
  isDownloadingPdf = false,
}: A4PreviewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [zoomMode, setZoomMode] = useState<ZoomMode>('fit-width');
  const [manualZoom, setManualZoom] = useState<number>(1);
  const [computedScale, setComputedScale] = useState<number | null>(null);

  const computeScaleForMode = useCallback(
    (mode: ZoomMode, manual: number) => {
      const stage = stageRef.current;
      if (!stage) {
        return null;
      }

      const availableWidth = stage.clientWidth - STAGE_PADDING_PX * 2;
      const availableHeight = stage.clientHeight - STAGE_PADDING_PX * 2;
      if (availableWidth <= 0) {
        return null;
      }

      if (mode === 'manual') {
        return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, manual));
      }

      const widthScale = availableWidth / A4_WIDTH_PX;
      const isStackedLayout = window.matchMedia('(max-width: 900px)').matches;

      if (mode === 'fit-width' || isStackedLayout || availableHeight <= 0) {
        return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, widthScale));
      }

      return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.min(widthScale, availableHeight / A4_HEIGHT_PX)));
    },
    []
  );

  const syncScale = useCallback(() => {
    const nextScale = computeScaleForMode(zoomMode, manualZoom);
    if (nextScale !== null) {
      setComputedScale(nextScale);
    }
  }, [computeScaleForMode, zoomMode, manualZoom]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const observer = new ResizeObserver(() => {
      syncScale();
    });
    observer.observe(stage);

    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const handleMediaChange = () => syncScale();
    mediaQuery.addEventListener('change', handleMediaChange);

    const rafId = window.requestAnimationFrame(syncScale);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [syncScale]);

  const effectiveScale = computedScale ?? 1;
  const scaledWidth = A4_WIDTH_PX * effectiveScale;
  const scaledHeight = A4_HEIGHT_PX * effectiveScale;
  const percentLabel = Math.round(effectiveScale * 100);

  const handleZoomOut = () => {
    const nextZoom = Math.max(MIN_ZOOM, Math.round((effectiveScale - ZOOM_STEP) * 100) / 100);
    setZoomMode('manual');
    setManualZoom(nextZoom);
    setComputedScale(nextZoom);
  };

  const handleZoomIn = () => {
    const nextZoom = Math.min(MAX_ZOOM, Math.round((effectiveScale + ZOOM_STEP) * 100) / 100);
    setZoomMode('manual');
    setManualZoom(nextZoom);
    setComputedScale(nextZoom);
  };

  const handleZoomSelect = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.target.value;
    if (value === 'fit-width' || value === 'fit-page') {
      setZoomMode(value);
      const nextScale = computeScaleForMode(value, manualZoom);
      if (nextScale !== null) {
        setComputedScale(nextScale);
      }
      return;
    }

    const numericZoom = Number(value);
    if (!Number.isNaN(numericZoom)) {
      setZoomMode('manual');
      setManualZoom(numericZoom);
      setComputedScale(numericZoom);
    }
  };

  const selectValue = zoomMode === 'manual' ? String(manualZoom) : zoomMode;

  return (
    <div className={`preview-shell${className ? ` ${className}` : ''}`}>
      <div className="preview-toolbar">
        <div className="preview-zoom-group" aria-label="Preview zoom controls">
          <button
            type="button"
            className="preview-tool-btn"
            onClick={handleZoomOut}
            title="Zoom out"
            aria-label="Zoom out"
            disabled={effectiveScale <= MIN_ZOOM}
          >
            −
          </button>
          <select
            className="preview-zoom-select"
            value={selectValue}
            onChange={handleZoomSelect}
            aria-label="Zoom level"
          >
            <option value="fit-width">Fit width ({percentLabel}%)</option>
            <option value="fit-page">Fit page</option>
            <option value="0.5">50%</option>
            <option value="0.75">75%</option>
            <option value="0.9">90%</option>
            <option value="1">100%</option>
            <option value="1.25">125%</option>
            <option value="1.5">150%</option>
            {zoomMode === 'manual' &&
            !['0.5', '0.75', '0.9', '1', '1.25', '1.5'].includes(String(manualZoom)) ? (
              <option value={String(manualZoom)}>{percentLabel}%</option>
            ) : null}
          </select>
          <button
            type="button"
            className="preview-tool-btn"
            onClick={handleZoomIn}
            title="Zoom in"
            aria-label="Zoom in"
            disabled={effectiveScale >= MAX_ZOOM}
          >
            +
          </button>
        </div>

        <div className="preview-toolbar-actions">
          <span className="preview-page-badge">A4</span>
          {onDownloadPdf ? (
            <button
              type="button"
              className="preview-download-btn"
              onClick={onDownloadPdf}
              disabled={isDownloadingPdf}
              title="Download A4 PDF"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{isDownloadingPdf ? 'Downloading...' : 'Download PDF'}</span>
            </button>
          ) : null}
        </div>
      </div>

      <div ref={stageRef} className="preview-stage">
        <div
          className="preview-scale-box"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
            visibility: computedScale === null ? 'hidden' : 'visible',
          }}
        >
          <div
            className="paper print-paper"
            style={{
              transform: `scale(${effectiveScale})`,
              transformOrigin: 'top left',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
