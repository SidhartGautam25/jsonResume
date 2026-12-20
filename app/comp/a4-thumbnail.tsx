'use client'

import { useLayoutEffect, useRef, useState } from 'react';
import { Preview } from './preview';
import { A4_HEIGHT_PX, A4_WIDTH_PX } from './a4-preview';
import type { ParsedResume } from '../utils/resumeLayout';

type A4ThumbnailProps = {
  parsedJson: ParsedResume;
  className?: string;
};

export function A4Thumbnail({ parsedJson, className }: A4ThumbnailProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(0.42);

  useLayoutEffect(() => {
    const node = wrapRef.current;
    if (!node) {
      return;
    }

    const update = () => {
      const width = node.clientWidth;
      if (width > 0) {
        setScale(width / A4_WIDTH_PX);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={`a4-thumbnail-wrap${className ? ` ${className}` : ''}`}>
      <div
        className="a4-thumbnail-paper"
        style={{
          width: `${A4_WIDTH_PX}px`,
          height: `${A4_HEIGHT_PX}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <Preview parsedJson={parsedJson} disableLinks={true} />
      </div>
    </div>
  );
}
