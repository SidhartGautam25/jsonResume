'use client'

import { useCallback, useLayoutEffect, useRef, useState, type ReactNode } from 'react';

// Exact A4 dimensions at the CSS standard 96px per inch (1in = 25.4mm)
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const A4_WIDTH_PX = (A4_WIDTH_MM * 96) / 25.4;
export const A4_HEIGHT_PX = (A4_HEIGHT_MM * 96) / 25.4;
export const A4_ASPECT_RATIO = A4_WIDTH_MM / A4_HEIGHT_MM;

type A4PreviewProps = {
  children: ReactNode;
  className?: string;
};

export function A4Preview({ children, className }: A4PreviewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number | null>(null);

  const updateScale = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const availableWidth = stage.clientWidth;
    const availableHeight = stage.clientHeight;
    if (availableWidth <= 0) {
      return;
    }

    const isStackedLayout = window.matchMedia('(max-width: 900px)').matches;
    const widthScale = availableWidth / A4_WIDTH_PX;
    const nextScale =
      isStackedLayout || availableHeight <= 0
        ? widthScale
        : Math.min(widthScale, availableHeight / A4_HEIGHT_PX);

    setScale(Math.max(0.05, nextScale));
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const observer = new ResizeObserver(() => {
      updateScale();
    });
    observer.observe(stage);

    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const handleMediaChange = () => updateScale();
    mediaQuery.addEventListener('change', handleMediaChange);

    const rafId = window.requestAnimationFrame(updateScale);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, [updateScale]);

  const effectiveScale = scale ?? 1;
  const scaledWidth = A4_WIDTH_PX * effectiveScale;
  const scaledHeight = A4_HEIGHT_PX * effectiveScale;

  return (
    <div ref={stageRef} className={`preview-stage${className ? ` ${className}` : ''}`}>
      <div
        className="preview-scale-box"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
          visibility: scale === null ? 'hidden' : 'visible',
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
  );
}
