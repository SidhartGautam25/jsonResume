'use client'

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Preview } from './preview';
import {
  groupLineElements,
  groupRenderSections,
  isEmptySpacerElement,
  isLikelyHeadingGroup,
  type ParsedElement,
  type ParsedResume,
  type RenderColumn,
  type RenderSection,
} from '../utils/resumeLayout';

// Exact A4 dimensions at the CSS standard 96px per inch (1in = 25.4mm)
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;
export const A4_WIDTH_PX = (A4_WIDTH_MM * 96) / 25.4;
export const A4_HEIGHT_PX = (A4_HEIGHT_MM * 96) / 25.4;
export const A4_ASPECT_RATIO = A4_WIDTH_MM / A4_HEIGHT_MM;

const PAPER_PADDING_PX = 18;
const PAGE_SAFETY_PX = 2;

type ZoomMode = 'fit-width' | 'fit-page' | 'manual';

const MIN_ZOOM = 0.35;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.1;
const STAGE_PADDING_PX = 16;

type A4PreviewProps = {
  parsedJson: ParsedResume;
  className?: string;
  onCompile?: () => void;
  onUploadImage?: () => void;
  onExportYaml?: () => void;
  onDownloadPdf?: () => void;
  isDownloadingPdf?: boolean;
  onPagesChange?: (pages: RenderSection[][]) => void;
};

const measureBoxHeight = (element: HTMLElement | null): number => {
  if (!element) {
    return 0;
  }
  const rect = element.getBoundingClientRect();
  const cs = window.getComputedStyle(element);
  const marginTop = parseFloat(cs.marginTop) || 0;
  const marginBottom = parseFloat(cs.marginBottom) || 0;
  return rect.height + marginTop + marginBottom;
};

const measureVerticalChrome = (element: HTMLElement | null): number => {
  if (!element) {
    return 0;
  }
  const cs = window.getComputedStyle(element);
  return (
    (parseFloat(cs.paddingTop) || 0) +
    (parseFloat(cs.paddingBottom) || 0) +
    (parseFloat(cs.borderTopWidth) || 0) +
    (parseFloat(cs.borderBottomWidth) || 0)
  );
};

const appendElementsToPage = (page: RenderSection[], elements: ParsedElement[]) => {
  if (elements.length === 0) {
    return;
  }
  const previous = page[page.length - 1];
  if (previous?.type === 'elements') {
    previous.elements.push(...elements);
  } else {
    page.push({ type: 'elements', elements: [...elements] });
  }
};

const computePaginatedPages = (
  measureRoot: HTMLElement,
  parsedJson: ParsedResume,
  sections: RenderSection[]
): RenderSection[][] => {
  if (sections.length === 0) {
    return [[]];
  }

  const contentNode = measureRoot.querySelector('.preview-content') as HTMLElement | null;
  if (!contentNode) {
    return [sections];
  }

  const bleedRaw = Number(parsedJson.pageStyles?.bleed ?? 0);
  const bleedPx = Number.isNaN(bleedRaw) ? 0 : bleedRaw;
  const effectiveSheetHeight = A4_HEIGHT_PX - PAPER_PADDING_PX * 2 + bleedPx * 2;
  const contentChromeY = measureVerticalChrome(contentNode);
  const innerPageHeight = Math.max(120, effectiveSheetHeight - contentChromeY - PAGE_SAFETY_PX);

  const pages: RenderSection[][] = [];
  let currentPage: RenderSection[] = [];
  let remaining = innerPageHeight;
  let pageHasContent = false;

  const commitPage = () => {
    pages.push(currentPage);
    currentPage = [];
    remaining = innerPageHeight;
    pageHasContent = false;
  };

  sections.forEach((section, sectionIndex) => {
    const sectionEl = contentNode.querySelector(
      `[data-measure-section="${sectionIndex}"]`
    ) as HTMLElement | null;

    if (section.type === 'elements') {
      const lineGroups = groupLineElements(section.elements);
      const groupEls = sectionEl
        ? Array.from(sectionEl.querySelectorAll(':scope > [data-measure-group]')) as HTMLElement[]
        : [];
      const groupHeights = lineGroups.map((_, gIdx) => measureBoxHeight(groupEls[gIdx] || null));

      for (let gIdx = 0; gIdx < lineGroups.length; gIdx += 1) {
        const lineGroup = lineGroups[gIdx];
        const groupHeight = groupHeights[gIdx];

        if (pageHasContent) {
          const nextHeight = gIdx + 1 < lineGroups.length ? groupHeights[gIdx + 1] : 0;
          const keepWithNext = isLikelyHeadingGroup(lineGroup) && gIdx + 1 < lineGroups.length;
          if (groupHeight > remaining || (keepWithNext && groupHeight + nextHeight > remaining)) {
            commitPage();
          }
        }

        appendElementsToPage(currentPage, lineGroup);
        remaining = Math.max(0, remaining - groupHeight);
        pageHasContent = true;
      }

      return;
    }

    // Multi-column section: slice each column independently across pages while keeping column shells aligned.
    const columnStates = section.columns.map((column) => {
      const colEl = sectionEl?.querySelector(
        `[data-measure-column="${CSS.escape(column.name)}"]`
      ) as HTMLElement | null;
      const colChromeY = measureVerticalChrome(colEl);
      const lineGroups = groupLineElements(column.elements);
      const groupEls = colEl
        ? Array.from(colEl.querySelectorAll(':scope > [data-measure-group]')) as HTMLElement[]
        : [];
      const nonEmptyIndices: number[] = [];
      const groupHeights = lineGroups.map((lineGroup, gIdx) => {
        const isSpacerOnly = lineGroup.every(isEmptySpacerElement);
        if (!isSpacerOnly) {
          nonEmptyIndices.push(gIdx);
        }
        return isSpacerOnly ? 0 : measureBoxHeight(groupEls[gIdx] || null);
      });

      return {
        column,
        colChromeY,
        lineGroups,
        groupHeights,
        nonEmptyIndices,
        cursor: 0,
      };
    });

    const hasRemainingContent = () =>
      columnStates.some((state) => state.nonEmptyIndices.some((idx) => idx >= state.cursor));

    if (!hasRemainingContent()) {
      currentPage.push(section);
      pageHasContent = true;
      return;
    }

    while (hasRemainingContent()) {
      const canAnyColumnStartHere = columnStates.some((state) => {
        const nextIdx = state.nonEmptyIndices.find((idx) => idx >= state.cursor);
        if (nextIdx === undefined) {
          return false;
        }
        return state.colChromeY + state.groupHeights[nextIdx] <= remaining;
      });

      if (pageHasContent && !canAnyColumnStartHere) {
        commitPage();
      }

      let maxSliceHeight = 0;
      const slicedColumns: RenderColumn[] = [];

      columnStates.forEach((state) => {
        const availableForCol = Math.max(0, remaining - state.colChromeY);
        const placedElements: ParsedElement[] = [];
        let usedHeight = 0;
        let placedNonEmpty = 0;
        const isFreshPage = !pageHasContent;

        while (state.cursor < state.lineGroups.length) {
          const lineGroup = state.lineGroups[state.cursor];
          const isSpacerOnly = lineGroup.every(isEmptySpacerElement);

          if (isSpacerOnly) {
            state.cursor += 1;
            continue;
          }

          const groupHeight = state.groupHeights[state.cursor];
          const nextNonEmptyIdx = state.nonEmptyIndices.find((idx) => idx > state.cursor);
          const nextHeight = nextNonEmptyIdx !== undefined ? state.groupHeights[nextNonEmptyIdx] : 0;
          const keepWithNext = isLikelyHeadingGroup(lineGroup) && nextNonEmptyIdx !== undefined;

          if (
            placedNonEmpty > 0 &&
            (usedHeight + groupHeight > availableForCol ||
              (keepWithNext && usedHeight + groupHeight + nextHeight > availableForCol))
          ) {
            break;
          }

          if (placedNonEmpty === 0 && !isFreshPage && groupHeight > availableForCol) {
            break;
          }

          placedElements.push(...lineGroup);
          usedHeight += groupHeight;
          placedNonEmpty += 1;
          state.cursor += 1;
        }

        if (placedNonEmpty > 0) {
          maxSliceHeight = Math.max(maxSliceHeight, state.colChromeY + usedHeight);
        }

        slicedColumns.push({
          name: state.column.name,
          width: state.column.width,
          styles: state.column.styles,
          elements: placedElements,
        });
      });

      const needsAnotherPage = hasRemainingContent();
      currentPage.push({
        type: 'columns',
        columns: slicedColumns,
        gap: section.gap,
        stretchRemaining: Boolean(section.stretchRemaining || needsAnotherPage),
      });
      pageHasContent = true;

      if (needsAnotherPage) {
        commitPage();
      } else {
        remaining = Math.max(0, remaining - maxSliceHeight);
      }
    }
  });

  if (currentPage.length > 0 || pages.length === 0) {
    pages.push(currentPage);
  }

  return pages;
};

export function A4Preview({
  parsedJson,
  className,
  onCompile,
  onUploadImage,
  onExportYaml,
  onDownloadPdf,
  isDownloadingPdf = false,
  onPagesChange,
}: A4PreviewProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const pageBoxRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [zoomMode, setZoomMode] = useState<ZoomMode>('fit-width');
  const [manualZoom, setManualZoom] = useState<number>(1);
  const [computedScale, setComputedScale] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const sourceSections = useMemo(
    () => groupRenderSections(parsedJson?.elements || []),
    [parsedJson]
  );

  const [paginatedPages, setPaginatedPages] = useState<RenderSection[][]>(() => [sourceSections]);

  const computeScaleForMode = useCallback((mode: ZoomMode, manual: number) => {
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

    return Math.min(
      MAX_ZOOM,
      Math.max(MIN_ZOOM, Math.min(widthScale, availableHeight / A4_HEIGHT_PX))
    );
  }, []);

  const syncScale = useCallback(() => {
    const nextScale = computeScaleForMode(zoomMode, manualZoom);
    if (nextScale !== null) {
      setComputedScale(nextScale);
    }
  }, [computeScaleForMode, zoomMode, manualZoom]);

  const runPagination = useCallback(() => {
    const measureRoot = measureRef.current;
    if (!measureRoot) {
      return;
    }
    const nextPages = computePaginatedPages(measureRoot, parsedJson, sourceSections);
    setPaginatedPages(nextPages);
    onPagesChange?.(nextPages);
    setCurrentPage((prev) => Math.min(Math.max(1, prev), nextPages.length));
  }, [parsedJson, sourceSections, onPagesChange]);

  useLayoutEffect(() => {
    const rafId = window.requestAnimationFrame(runPagination);
    let cancelled = false;

    const measureRoot = measureRef.current;
    const images = measureRoot ? Array.from(measureRoot.querySelectorAll('img')) : [];
    const handleAssetReady = () => {
      if (!cancelled) {
        runPagination();
      }
    };

    images.forEach((img) => {
      if (!img.complete) {
        img.addEventListener('load', handleAssetReady);
        img.addEventListener('error', handleAssetReady);
      }
    });

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(handleAssetReady).catch(() => undefined);
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      images.forEach((img) => {
        img.removeEventListener('load', handleAssetReady);
        img.removeEventListener('error', handleAssetReady);
      });
    };
  }, [runPagination]);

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

  const handleStageScroll = () => {
    const stage = stageRef.current;
    if (!stage || paginatedPages.length <= 1) {
      setCurrentPage(1);
      return;
    }

    const stageRect = stage.getBoundingClientRect();
    const probeY = stageRect.top + stageRect.height * 0.35;
    let activePage = 1;

    for (let idx = 0; idx < paginatedPages.length; idx += 1) {
      const box = pageBoxRefs.current[idx];
      if (!box) {
        continue;
      }
      const rect = box.getBoundingClientRect();
      if (rect.top <= probeY) {
        activePage = idx + 1;
      }
    }

    setCurrentPage(activePage);
  };

  const effectiveScale = computedScale ?? 1;
  const scaledWidth = A4_WIDTH_PX * effectiveScale;
  const scaledHeight = A4_HEIGHT_PX * effectiveScale;
  const percentLabel = Math.round(effectiveScale * 100);
  const totalPages = paginatedPages.length;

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
          <span className="preview-page-badge" title="Current page / Total A4 pages">
            {currentPage}/{totalPages}
          </span>
          {onCompile ? (
            <button
              type="button"
              className="preview-action-btn preview-compile-btn"
              onClick={onCompile}
              title="Compile resume"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              <span>Compile</span>
            </button>
          ) : null}
          {onUploadImage ? (
            <button
              type="button"
              className="preview-action-btn"
              onClick={onUploadImage}
              title="Upload Image"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Image</span>
            </button>
          ) : null}
          {onExportYaml ? (
            <button
              type="button"
              className="preview-action-btn"
              onClick={onExportYaml}
              title="Export YAML"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              <span>Export YAML</span>
            </button>
          ) : null}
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
              <span>{isDownloadingPdf ? 'Saving...' : 'PDF'}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Hidden canonical A4 measurement container for exact multi-page breaks */}
      <div
        ref={measureRef}
        className="preview-measure-root"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-100000px',
          top: 0,
          width: `${A4_WIDTH_PX}px`,
          padding: `${PAPER_PADDING_PX}px`,
          boxSizing: 'border-box',
          visibility: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <Preview parsedJson={parsedJson} sections={sourceSections} wrapMeasureGroups={true} disableLinks={true} />
      </div>

      <div ref={stageRef} className="preview-stage" onScroll={handleStageScroll}>
        <div
          className="preview-pages-stack"
          style={{
            visibility: computedScale === null ? 'hidden' : 'visible',
          }}
        >
          {paginatedPages.map((pageSections, pageIndex) => (
            <div
              key={pageIndex}
              ref={(node) => {
                pageBoxRefs.current[pageIndex] = node;
              }}
              className="preview-scale-box"
              style={{
                width: `${scaledWidth}px`,
                height: `${scaledHeight}px`,
              }}
            >
              <div
                className="paper print-paper"
                style={{
                  transform: `scale(${effectiveScale})`,
                  transformOrigin: 'top left',
                }}
              >
                <Preview parsedJson={parsedJson} sections={pageSections} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
