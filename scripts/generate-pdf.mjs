import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const outputPublicPdf = path.join(
  projectRoot,
  'public',
  'bodhuboron-pritibhoj-nimantranpatra.pdf'
);
const outputDistPdf = path.join(
  projectRoot,
  'dist',
  'bodhuboron-pritibhoj-nimantranpatra.pdf'
);

function findBrowserExecutable() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('Could not find Chrome or Edge executable to generate PDF.');
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      server.close((err) => {
        if (err) reject(err);
        else resolve(addr.port);
      });
    });
    server.on('error', reject);
  });
}

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for preview server at ${url}`);
}

async function main() {
  const browserPath = findBrowserExecutable();
  const port = await getFreePort();
  const previewUrl = `http://127.0.0.1:${port}/?pdf=1`;

  const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
  const previewProc = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
    {
      cwd: projectRoot,
      stdio: 'pipe',
    }
  );

  try {
    await waitForServer(`http://127.0.0.1:${port}/`);
    fs.mkdirSync(path.dirname(outputPublicPdf), { recursive: true });

    const userDataDir = path.join(projectRoot, '.pdf-chrome-profile');
    fs.rmSync(userDataDir, { recursive: true, force: true });

    const args = [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--virtual-time-budget=3500',
      `--user-data-dir=${userDataDir}`,
      `--print-to-pdf=${outputPublicPdf}`,
      previewUrl,
    ];

    const result = spawnSync(browserPath, args, {
      cwd: projectRoot,
      encoding: 'utf-8',
      timeout: 30000,
    });

    fs.rmSync(userDataDir, { recursive: true, force: true });

    if (result.status !== 0 || !fs.existsSync(outputPublicPdf)) {
      throw new Error(
        `PDF generation failed (exit ${result.status}): ${result.stderr || result.stdout}`
      );
    }

    if (fs.existsSync(path.join(projectRoot, 'dist'))) {
      fs.copyFileSync(outputPublicPdf, outputDistPdf);
    }

    const stats = fs.statSync(outputPublicPdf);
    console.log(`Generated A4 PDF: ${outputPublicPdf} (${stats.size} bytes)`);
  } finally {
    previewProc.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

