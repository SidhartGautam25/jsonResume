'use client'
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Editor } from "../comp/preview";
import { A4Preview } from "../comp/a4-preview";
import { parseCodeToJson } from '../utils/jsonParsing';
import { templates } from '../templates/registry';
import { SiteHeader } from "../comp/site-header";
import { convertToReactStyles } from "../utils/design";
import { getResumeIconSvgHtml } from "../utils/icons";
import {
  groupLineElements,
  groupRenderSections,
  type ParsedContentItem,
  type ParsedElement,
  type ParsedResume,
  type RenderSection,
} from "../utils/resumeLayout";

const UPLOADED_ASSETS_STORAGE_KEY = 'codeResume-uploaded-assets';
const SIDEBAR_OPEN_STORAGE_KEY = 'codeResume-sidebar-open';
const ASSET_TOKEN_PREFIX = '@asset:';

const formatYamlScalar = (value: unknown): string => {
  if (value === null || value === undefined) return 'null';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  const str = String(value);
  if (str === '') return '""';
  const needsQuotes =
    /^[\s\-?:,[\]{}#&*!|>'"%@`]|[\s:]$|\n|: |\s#|^(true|false|null|yes|no|on|off|~)$/i.test(str) ||
    /^-?\d+(\.\d+)?$/.test(str);
  return needsQuotes ? JSON.stringify(str) : str;
};

const toYaml = (value: unknown, indent = 0): string => {
  const pad = '  '.repeat(indent);

  if (Array.isArray(value)) {
    if (value.length === 0) return '[]';
    return value
      .map((item) => {
        if (item !== null && typeof item === 'object') {
          const nested = toYaml(item, indent + 1);
          if (nested === '{}' || nested === '[]') {
            return `${pad}- ${nested}`;
          }
          return `${pad}-\n${nested}`;
        }
        return `${pad}- ${formatYamlScalar(item)}`;
      })
      .join('\n');
  }

  if (value !== null && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return '{}';
    return entries
      .map(([key, item]) => {
        const safeKey = /^[A-Za-z_][A-Za-z0-9_-]*$/.test(key) ? key : JSON.stringify(key);
        if (item !== null && typeof item === 'object') {
          const nested = toYaml(item, indent + 1);
          if (nested === '{}' || nested === '[]') {
            return `${pad}${safeKey}: ${nested}`;
          }
          return `${pad}${safeKey}:\n${nested}`;
        }
        return `${pad}${safeKey}: ${formatYamlScalar(item)}`;
      })
      .join('\n');
  }

  return `${pad}${formatYamlScalar(value)}`;
};

const toKebabCase = (value: string) => value.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const styleObjectToString = (styles: Record<string, string>) =>
  Object.entries(styles)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => `${toKebabCase(key)}:${value}`)
    .join(';');

const toReactStyleMap = (
  styles?: Record<string, string | number | null | undefined>
): Record<string, string> =>
  convertToReactStyles((styles ?? {}) as unknown as Record<string, string>) as Record<string, string>;

const renderContentItem = (item: ParsedContentItem) => {
  if (item.type === 'text') return `<span>${escapeHtml(item.value || '')}</span>`;
  if (item.type === 'headline') return `<span class="preview-headline-inline">${escapeHtml(item.value || '')}</span>`;
  if (item.type === 'strong') return `<strong>${escapeHtml(item.value || '')}</strong>`;
  if (item.type === 'muted') return `<span class="preview-muted">${escapeHtml(item.value || '')}</span>`;
  if (item.type === 'badge') return `<span class="preview-badge">${escapeHtml(item.value || '')}</span>`;
  if (item.type === 'icon') return getResumeIconSvgHtml(item.value || '');
  if (item.type === 'dot') return `<span class="dot">•</span>`;
  if (item.type === 'pipe') return `<span class="preview-pipe">|</span>`;
  if (item.type === 'break') return '<br />';
  return '';
};

const renderElementHtml = (element: ParsedElement) => {
  const style = styleObjectToString(toReactStyleMap(element.styles));
  const hangingIndent = element.styles?.hangingIndent;
  const hasBulletDot = (element.content || []).some((item) => item.type === 'dot');

  if (element.type === 'hr') {
    const hrStyle = `border:none;border-bottom-style:solid;width:100%;margin-top:1em;margin-bottom:1em;${style};border-color:${element.styles?.color || 'black'};`;
    return `<hr style="${hrStyle}" />`;
  }

  if (element.type === 'vr') {
    const barStyle = `${style};width:${element.styles?.width ? (/^\d+(\.\d+)?$/.test(String(element.styles.width)) ? `${element.styles.width}px` : element.styles.width) : '4px'};height:${element.styles?.height ? (/^\d+(\.\d+)?$/.test(String(element.styles.height)) ? `${element.styles.height}px` : element.styles.height) : '72px'};background-color:${element.styles?.color || '#111111'};flex-shrink:0;`;
    return `<div style="${barStyle}"></div>`;
  }

  if (element.type === 'img') {
    const imageStyle = style ? `display:block;max-width:100%;${style}` : 'display:block;max-width:100%;';
    const imageHtml = `<img src="${escapeHtml(element.src || '')}" alt="${escapeHtml(element.styles?.alt || 'Resume image')}" style="${imageStyle}" />`;
    if (element.url) {
      return `<a href="${escapeHtml(element.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">${imageHtml}</a>`;
    }
    return imageHtml;
  }

  const content = hangingIndent && hasBulletDot
    ? (() => {
        const dotIndex = element.content.findIndex((item) => item.type === 'dot');
        const beforeDot = element.content.slice(0, dotIndex).map(renderContentItem).join('');
        const afterDot = element.content.slice(dotIndex + 1).map(renderContentItem).join('');
        const indentValue = /^\d+(\.\d+)?$/.test(String(hangingIndent)) ? `${hangingIndent}px` : String(hangingIndent);
        return `<div class="preview-element preview-hanging-indent" style="${style}">${beforeDot ? `<div class="preview-inline-prefix">${beforeDot}</div>` : ''}<div class="preview-hanging-row"><span class="dot preview-hanging-dot" style="width:${indentValue};min-width:${indentValue}">•</span><div class="preview-hanging-text">${afterDot}</div></div></div>`;
      })()
    : `<div class="preview-element" style="${style}">${(element.content || []).map(renderContentItem).join('')}</div>`;

  if (element.url) {
    return `<a href="${escapeHtml(element.url)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit">${content}</a>`;
  }

  return content;
};

const renderHtmlDocument = (parsedJson: ParsedResume, paginatedPages?: RenderSection[][] | null) => {
  const renderLineGroups = (elements: ParsedElement[]) => {
    const groupedLines = groupLineElements(elements);

    const justifyContentMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      between: 'space-between',
      around: 'space-around',
    };
    const alignItemsMap: Record<string, string> = {
      start: 'flex-start',
      center: 'center',
      end: 'flex-end',
      baseline: 'baseline',
    };

    return groupedLines.map((lineGroup) => {
      if (lineGroup.length === 1) {
        return renderElementHtml(lineGroup[0]);
      }

      const lineLayout = lineGroup.find((element) => element.layout)?.layout || 'between';
      const lineGap = lineGroup.find((element) => element.gap)?.gap || '0';
      const lineAlign = lineGroup.find((element) => element.styles?.columnAlign)?.styles?.columnAlign || 'baseline';
      const normalizedGap = /^\d+(\.\d+)?$/.test(String(lineGap)) ? `${lineGap}px` : lineGap;

      return `<div style="display:flex;justify-content:${justifyContentMap[lineLayout] || 'space-between'};align-items:${alignItemsMap[lineAlign] || 'baseline'};gap:${normalizedGap};flex-wrap:wrap">${lineGroup.map(renderElementHtml).join('')}</div>`;
    }).join('');
  };

  const renderSectionsHtml = (sections: RenderSection[]) =>
    sections.map((section) => {
      if (section.type === 'columns') {
        const normalizedGap = /^\d+(\.\d+)?$/.test(String(section.gap)) ? `${section.gap}px` : section.gap;
        const hasRemainingHeight =
          Boolean(section.stretchRemaining) ||
          section.columns.some((column) =>
            column.elements.some((element) => element.styles?.height === 'remaining')
          );
        const columnsHtml = section.columns.map((column) => {
          const width = column.width || '1fr';
          const normalizedWidth = /^\d+(\.\d+)?$/.test(String(width)) ? `${width}px` : width;
          const isFixedWidth = /^\d+(\.\d+)?(px)?$/.test(String(width));
          const containerStyle = styleObjectToString(toReactStyleMap({
            backgroundColor: column.styles.backgroundColor || '',
            padding: column.styles.padding || '',
            paddingTop: column.styles.paddingTop || '',
            paddingBottom: column.styles.paddingBottom || '',
            paddingLeft: column.styles.paddingLeft || '',
            paddingRight: column.styles.paddingRight || '',
            borderWidth: column.styles.borderWidth || '',
            borderColor: column.styles.borderColor || '',
            borderRadius: column.styles.borderRadius || '',
          }));
          const columnStyle = width === '1fr'
            ? `flex:1;min-width:0;display:flex;flex-direction:column;${containerStyle}`
            : isFixedWidth
              ? `width:${normalizedWidth};min-width:0;flex-shrink:0;display:flex;flex-direction:column;${containerStyle}`
              : `flex-basis:${normalizedWidth};min-width:0;flex-shrink:1;display:flex;flex-direction:column;${containerStyle}`;
          return `<div style="${columnStyle}">${renderLineGroups(column.elements)}</div>`;
        }).join('');
        return `<div style="display:flex;align-items:stretch;gap:${normalizedGap};${hasRemainingHeight ? 'flex:1;min-height:0;' : ''}">${columnsHtml}</div>`;
      }

      return renderLineGroups(section.elements);
    }).join('');

  const pagesToRender =
    paginatedPages && paginatedPages.length > 0
      ? paginatedPages
      : [groupRenderSections(parsedJson.elements)];
  const pageStyle = styleObjectToString(toReactStyleMap(parsedJson.pageStyles));
  const pagesHtml = pagesToRender
    .map(
      (sections) =>
        `<div class="page"><div class="preview-content" style="${pageStyle}">${renderSectionsHtml(sections)}</div></div>`
    )
    .join('\n    ');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>codeResume export</title>
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body { margin: 0; padding: 32px; background: #e2e8f0; font-family: Arial, sans-serif; display: flex; flex-direction: column; align-items: center; gap: 24px; }
      .page { width: 210mm; height: 297mm; margin: 0 auto; background: white; padding: 18px; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.12); }
      .preview-content { color: #111827; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.45; display: flex; flex-direction: column; flex: 1; min-height: 0; }
      .preview-element .dot { margin-right: 8px; font-weight: 700; }
      .preview-muted { color: #64748b; }
      .preview-headline-inline { display:inline-block; font-family: Arial, Helvetica, sans-serif; font-size: 22px; font-weight: 700; line-height: 1.1; margin-bottom: 4px; }
      .preview-badge { display: inline-block; padding: 4px 10px; margin-right: 8px; margin-bottom: 6px; border-radius: 999px; background: #e2e8f0; color: #0f172a; font-size: 12px; font-weight: 600; }
      .preview-pipe { color: #94a3b8; margin: 0 8px; }
      .preview-hanging-row { display:flex; align-items:flex-start; }
      .preview-hanging-dot { display:inline-block; flex-shrink:0; }
      .preview-hanging-text { flex:1; min-width:0; }
      strong { font-weight: 700; }
      @media print {
        @page {
          margin: 0;
          size: A4 portrait;
        }
        html, body {
          width: 210mm !important;
          height: auto !important;
          margin: 0 !important;
          padding: 0 !important;
          display: block !important;
          background: white !important;
          overflow: visible !important;
        }
        .page {
          width: 210mm !important;
          height: 297mm !important;
          min-height: 297mm !important;
          max-width: none !important;
          margin: 0 !important;
          padding: 18px !important;
          box-sizing: border-box !important;
          box-shadow: none !important;
          overflow: hidden !important;
          break-after: page;
          page-break-after: always;
        }
        .page:last-child {
          break-after: auto;
          page-break-after: auto;
        }
        .preview-content {
          flex: 1;
          min-height: 0;
          box-sizing: border-box !important;
        }
        html, body, .page, .preview-content, .preview-content * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    </style>
  </head>
  <body>
    ${pagesHtml}
  </body>
</html>`;
};

function EditorContent() {
  const searchParams = useSearchParams();
  const templateKey = searchParams.get('template') || 'full';

  const initialCode = templates[templateKey as keyof typeof templates] || templates.full;
  const [uploadedAssets, setUploadedAssets] = useState<Record<string, string>>(() => {
    if (typeof window === 'undefined') {
      return {};
    }

    try {
      const storedValue = window.localStorage.getItem(UPLOADED_ASSETS_STORAGE_KEY);
      return storedValue ? JSON.parse(storedValue) as Record<string, string> : {};
    } catch {
      return {};
    }
  });
  const initialParsedJson = parseCodeToJson(initialCode, uploadedAssets);

  const [code, setCode] = useState(initialCode);
  const [parsedJson, setParsedJson] = useState<ParsedResume>(initialParsedJson);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    try {
      return window.localStorage.getItem(SIDEBAR_OPEN_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const paginatedPagesRef = useRef<RenderSection[][] | null>(null);
  const handlePagesChange = useCallback((pages: RenderSection[][]) => {
    paginatedPagesRef.current = pages;
  }, []);

  useEffect(() => {
    window.localStorage.setItem(UPLOADED_ASSETS_STORAGE_KEY, JSON.stringify(uploadedAssets));
  }, [uploadedAssets]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SIDEBAR_OPEN_STORAGE_KEY, String(isSidebarOpen));
    } catch {
      // ignore storage quota errors
    }
  }, [isSidebarOpen]);

  const compileCode = (nextCode: string, assetMap: Record<string, string> = uploadedAssets) => {
    const result = parseCodeToJson(nextCode, assetMap) as ParsedResume;
    paginatedPagesRef.current = null;
    setParsedJson(result);
    return result;
  };

  const waitForNextPaint = () =>
    new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => resolve());
      });
    });

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const handleCompile = () => {
    compileCode(code);
  };

  const handleExportYaml = () => {
    const result = compileCode(code);
    downloadFile('resume.yaml', `${toYaml(result)}\n`, 'application/x-yaml;charset=utf-8');
  };

  const handleExportPdf = async () => {
    if (isExportingPdf) {
      return;
    }

    const result = compileCode(code);
    setPdfError(null);
    setIsExportingPdf(true);

    try {
      await waitForNextPaint();
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          html: renderHtmlDocument(result, paginatedPagesRef.current),
          filename: 'resume.pdf',
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({})) as { error?: string };
        throw new Error(errorBody.error || 'Failed to generate PDF.');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'resume.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to generate PDF.';
      setPdfError(message);
    } finally {
      setIsExportingPdf(false);
    }
  };

  const createImageVariableName = () => {
    let imageIndex = 1;

    while (
      Object.prototype.hasOwnProperty.call(uploadedAssets, `img${imageIndex}`) ||
      new RegExp(`declare\\s+img${imageIndex}\\s*=`).test(code)
    ) {
      imageIndex += 1;
    }

    return `img${imageIndex}`;
  };

  const handleOpenImageUpload = () => {
    imageInputRef.current?.click();
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        return;
      }

      const variableName = createImageVariableName();
      const nextAssets = {
        ...uploadedAssets,
        [variableName]: result,
      };
      const declarationLine = `declare ${variableName}="${ASSET_TOKEN_PREFIX}${variableName}"`;
      const lines = code.split('\n');
      let declarationInsertIndex = 0;

      while (declarationInsertIndex < lines.length && lines[declarationInsertIndex].trim().startsWith('declare ')) {
        declarationInsertIndex += 1;
      }

      lines.splice(declarationInsertIndex, 0, declarationLine, '');
      const updatedCode = `${lines.join('\n').replace(/\s*$/, '')}\n`;
      setUploadedAssets(nextAssets);
      setCode(updatedCode);
      compileCode(updatedCode, nextAssets);
      event.target.value = '';
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="app-root editor-app-root">
      <div className={`editor-layout-wrapper${isSidebarOpen ? '' : ' sidebar-collapsed'}`}>
        {isSidebarOpen ? (
          <aside className="editor-sidebar">
            <button
              type="button"
              className="editor-sidebar-link editor-sidebar-toggle"
              onClick={() => setIsSidebarOpen(false)}
              title="Hide sidebar"
              aria-label="Hide sidebar"
            >
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
            </button>
            <Link href="/" className="editor-sidebar-link" title="Home">
              <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            </Link>
            <Link href="/templates" className="editor-sidebar-link" title="Templates">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            </Link>
            <Link href="/docs" className="editor-sidebar-link" title="Documentation">
              <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </Link>
          </aside>
        ) : (
          <button
            type="button"
            className="sidebar-toggle-fab"
            onClick={() => setIsSidebarOpen(true)}
            title="Show navigation sidebar"
            aria-label="Show navigation sidebar"
          >
            <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
          </button>
        )}

        <div className="grid editor-grid">
          <div className="panel panel-left editor-panel">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
            <div className="editor-wrap">
              <Editor code={code} setCode={setCode} />
            </div>
          </div>

          <div className="panel panel-right preview-panel">
            {pdfError ? (
              <div className="preview-error-banner" role="alert">
                <span>{pdfError}</span>
                <button type="button" onClick={() => setPdfError(null)} aria-label="Dismiss error">
                  ×
                </button>
              </div>
            ) : null}
            <A4Preview
              parsedJson={parsedJson}
              onCompile={handleCompile}
              onUploadImage={handleOpenImageUpload}
              onExportYaml={handleExportYaml}
              onDownloadPdf={handleExportPdf}
              isDownloadingPdf={isExportingPdf}
              onPagesChange={handlePagesChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={<div style={{ color: 'white', padding: '50px' }}>Loading Editor...</div>}>
      <EditorContent />
    </Suspense>
  );
}
