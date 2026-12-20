import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

export const runtime = 'nodejs';

const execFileAsync = promisify(execFile);

const MAX_HTML_BYTES = 25 * 1024 * 1024;
const PDF_TIMEOUT_MS = 25_000;

const CHROME_CANDIDATES = [
  process.env.CHROME_EXECUTABLE_PATH,
  process.env.PUPPETEER_EXECUTABLE_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
].filter((candidate): candidate is string => Boolean(candidate));

const findBrowserExecutable = () => CHROME_CANDIDATES.find((candidate) => existsSync(candidate)) ?? null;

const sanitizeFilename = (raw?: string) => {
  const base = (raw || 'resume.pdf')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/\.pdf$/i, '');
  return `${base || 'resume'}.pdf`;
};

const injectNoScriptCsp = (html: string) => {
  const cspMeta = `<meta http-equiv="Content-Security-Policy" content="script-src 'none';" />`;
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (match) => `${match}\n    ${cspMeta}`);
  }
  return `${cspMeta}\n${html}`;
};

export async function POST(request: Request) {
  let payload: { html?: unknown; filename?: unknown };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const html = typeof payload.html === 'string' ? payload.html : '';
  if (!html.trim()) {
    return Response.json({ error: 'Missing HTML content for PDF export.' }, { status: 400 });
  }

  if (Buffer.byteLength(html, 'utf8') > MAX_HTML_BYTES) {
    return Response.json({ error: 'Resume HTML payload is too large.' }, { status: 413 });
  }

  const executablePath = findBrowserExecutable();
  if (!executablePath) {
    return Response.json(
      { error: 'No Chromium browser (Chrome or Edge) was found on the server to render PDF.' },
      { status: 503 }
    );
  }

  const filename = sanitizeFilename(typeof payload.filename === 'string' ? payload.filename : undefined);
  const workDir = await mkdtemp(join(tmpdir(), 'coderesume-pdf-'));
  const htmlPath = join(workDir, 'resume.html');
  const pdfPath = join(workDir, 'resume.pdf');

  try {
    await writeFile(htmlPath, injectNoScriptCsp(html), 'utf8');

    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--no-first-run',
      '--no-default-browser-check',
      '--no-pdf-header-footer',
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ];

    await execFileAsync(executablePath, args, {
      timeout: PDF_TIMEOUT_MS,
      windowsHide: true,
    });

    const pdfBuffer = await readFile(pdfPath);
    if (pdfBuffer.length < 5 || pdfBuffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      return Response.json({ error: 'Browser did not produce a valid PDF file.' }, { status: 500 });
    }

    return new Response(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': String(pdfBuffer.length),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'PDF generation failed.';
    return Response.json({ error: message }, { status: 500 });
  } finally {
    await rm(workDir, { recursive: true, force: true }).catch(() => undefined);
  }
}
