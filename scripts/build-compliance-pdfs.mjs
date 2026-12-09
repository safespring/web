import { chromium } from 'playwright';
import { renderDocumentPdf } from './render-document-pdf.mjs';
import { execFile, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const root = process.cwd();
const contentDir = path.join(root, 'content', 'compliance');
const complianceMetaPath = path.join(root, 'data', 'compliance_meta.json');
const outputDir = path.join(root, 'static', 'compliance', 'downloads');
const baseUrl = (process.env.COMPLIANCE_BASE_URL || 'http://localhost:1324').replace(/\/$/, '');
const serverUrl = new URL(baseUrl);
const execFileAsync = promisify(execFile);

function parseFrontMatter(source) {
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    return {};
  }

  const frontMatter = {};
  const lines = match[1].split('\n');
  let currentListKey = null;

  for (const line of lines) {
    const listItem = line.match(/^\s+-\s+(.+)\s*$/);
    if (currentListKey && listItem) {
      frontMatter[currentListKey].push(listItem[1].replace(/^["']|["']$/g, ''));
      continue;
    }

    const keyValue = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!keyValue) {
      currentListKey = null;
      continue;
    }

    const [, key, rawValue] = keyValue;
    const value = rawValue.trim();
    if (value === '') {
      frontMatter[key] = [];
      currentListKey = key;
      continue;
    }

    frontMatter[key] = value.replace(/^["']|["']$/g, '');
    currentListKey = null;
  }

  return frontMatter;
}

function toGitPath(filePath) {
  return path.relative(root, filePath).split(path.sep).join('/');
}

function getMajorVersion(rawVersion = '1.0') {
  const value = String(rawVersion || '1.0').trim().replace(/^v/i, '');
  return value.split('.')[0] || '1';
}

function getManualMinorVersion(rawVersion = '1.0') {
  const [, minor = '0'] = String(rawVersion || '1.0').trim().match(/^[^.]+\.([0-9]+)/) || [];
  return Number.parseInt(minor, 10) || 0;
}

function getBodySource(source) {
  const match = source.match(/^---\n[\s\S]*?\n---\n?/);
  return match ? source.slice(match[0].length) : source;
}

function normaliseDocumentText(source, frontMatter = parseFrontMatter(source)) {
  const parts = [];
  if (frontMatter.title) {
    parts.push(frontMatter.title);
  }
  if (frontMatter.intro) {
    parts.push(frontMatter.intro);
  }
  parts.push(getBodySource(source));

  return parts.join('\n')
    .replace(/\r\n/g, '\n')
    .replace(/```[\s\S]*?```/g, (block) => block.replace(/```[^\n]*\n?|```/g, '\n'))
    .replace(/\{#[^}]+\}/g, ' ')
    .replace(/\{\{[<%][\s\S]*?[>%]\}\}/g, ' ')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/[*_~>]+/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function getDocumentTextHash(source, frontMatter = parseFrontMatter(source)) {
  return createHash('sha1').update(normaliseDocumentText(source, frontMatter)).digest('hex');
}

async function getGitOutput(args) {
  try {
    const { stdout } = await execFileAsync('git', args, {
      cwd: root,
      maxBuffer: 10 * 1024 * 1024,
    });
    return stdout.trim();
  } catch {
    return '';
  }
}

async function getCommitSource(commit, gitPath) {
  return getGitOutput(['show', `${commit}:${gitPath}`]);
}

async function getCommitMajorVersion(commit, gitPath) {
  const source = await getCommitSource(commit, gitPath);
  if (!source) {
    return null;
  }

  return getMajorVersion(parseFrontMatter(source).pdfversion);
}

async function getCommitTextState(commit, gitPath) {
  const source = await getCommitSource(commit, gitPath);
  if (!source) {
    return null;
  }

  const frontMatter = parseFrontMatter(source);
  return {
    commit,
    majorVersion: getMajorVersion(frontMatter.pdfversion),
    textHash: getDocumentTextHash(source, frontMatter),
  };
}

async function getMajorTextHistory(gitPath, majorVersion) {
  const log = await getGitOutput(['log', '--follow', '--format=%H', '--', gitPath]);
  const commits = log.split('\n').filter(Boolean);
  const history = [];

  for (const commit of commits) {
    const state = await getCommitTextState(commit, gitPath);
    if (!state || state.majorVersion !== majorVersion) {
      break;
    }

    history.push(state);
  }

  return history.reverse();
}

async function buildComplianceMeta(doc) {
  const majorVersion = getMajorVersion(doc.frontMatter.pdfversion);
  const manualMinorVersion = getManualMinorVersion(doc.frontMatter.pdfversion);
  const latestCommit = await getGitOutput(['log', '-1', '--format=%H', '--', doc.gitPath]);
  const currentTextHash = getDocumentTextHash(doc.source, doc.frontMatter);
  const history = latestCommit ? await getMajorTextHistory(doc.gitPath, majorVersion) : [];
  let minorVersion = history.length > 0 ? 0 : manualMinorVersion;
  let previousTextHash = null;
  let latestTextCommit = null;

  for (const state of history) {
    if (previousTextHash === null) {
      previousTextHash = state.textHash;
      latestTextCommit = state.commit;
      continue;
    }

    if (state.textHash !== previousTextHash) {
      minorVersion += 1;
      previousTextHash = state.textHash;
      latestTextCommit = state.commit;
    }
  }

  const hasLocalTextChanges = previousTextHash !== null && currentTextHash !== previousTextHash;
  if (hasLocalTextChanges) {
    minorVersion += 1;
  }

  const idSource = latestTextCommit || latestCommit;
  const id = idSource
    ? `${idSource.slice(0, 12)}${hasLocalTextChanges ? '-dirty' : ''}`
    : `local-${currentTextHash.slice(0, 12)}`;

  return {
    id,
    version: `${majorVersion}.${minorVersion}`,
    majorVersion,
    updateCount: minorVersion,
    commit: latestTextCommit || latestCommit || null,
    dirty: hasLocalTextChanges,
  };
}

async function writeComplianceMeta(docs) {
  const meta = {};

  for (const doc of docs) {
    doc.meta = await buildComplianceMeta(doc);
    meta[doc.slug] = doc.meta;
  }

  await fs.mkdir(path.dirname(complianceMetaPath), { recursive: true });
  await fs.writeFile(complianceMetaPath, `${JSON.stringify(meta, null, 2)}\n`);
}

async function getComplianceDocs() {
  const files = await fs.readdir(contentDir);
  const docs = [];

  for (const file of files.sort()) {
    if (!file.endsWith('.md') || file.startsWith('_')) {
      continue;
    }

    const sourcePath = path.join(contentDir, file);
    const source = await fs.readFile(sourcePath, 'utf8');
    const frontMatter = parseFrontMatter(source);

    if (!frontMatter.downloadpdf) {
      continue;
    }

    const slug = file.replace(/\.md$/, '');
    docs.push({
      slug,
      title: frontMatter.title || slug,
      source,
      frontMatter,
      sourcePath,
      gitPath: toGitPath(sourcePath),
      downloadPath: frontMatter.downloadpdf,
      outputPath: path.join(root, 'static', frontMatter.downloadpdf.replace(/^\//, '')),
    });
  }

  return docs;
}

async function resolvePrintUrl(page, slug) {
  const candidates = [
    `${baseUrl}/compliance/${slug}/pdf.html`,
    `${baseUrl}/compliance/${slug}/pdf/`,
  ];

  for (const url of candidates) {
    const response = await page.goto(url, { waitUntil: 'networkidle' });
    if (response?.ok()) {
      return url;
    }
  }

  throw new Error(`No printable compliance URL returned 200 for ${slug}`);
}

async function isServerAvailable() {
  try {
    const response = await fetch(`${baseUrl}/compliance/`, { signal: AbortSignal.timeout(1500) });
    return response.ok;
  } catch {
    return false;
  }
}

async function waitForServer(process) {
  const startedAt = Date.now();
  let output = '';

  process.stdout.on('data', (chunk) => {
    output += chunk.toString();
  });

  process.stderr.on('data', (chunk) => {
    output += chunk.toString();
  });

  while (Date.now() - startedAt < 20_000) {
    if (await isServerAvailable()) {
      return;
    }

    if (process.exitCode !== null) {
      throw new Error(`Hugo server exited before becoming available.\n${output}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Timed out waiting for Hugo server at ${baseUrl}.\n${output}`);
}

async function ensureServer() {
  if (await isServerAvailable()) {
    return null;
  }

  const port = serverUrl.port || (serverUrl.protocol === 'https:' ? '443' : '80');
  const host = serverUrl.hostname || '127.0.0.1';
  const server = spawn('hugo', [
    'serve',
    '--bind',
    host,
    '--baseURL',
    `${baseUrl}/`,
    '--port',
    port,
    '--noBuildLock',
    '--disableFastRender',
  ], {
    cwd: root,
    stdio: ['ignore', 'pipe', 'pipe'],
  });

  await waitForServer(server);
  return server;
}

async function stopServer(server) {
  if (!server) {
    return;
  }

  server.kill('SIGTERM');
  await new Promise((resolve) => {
    server.once('exit', resolve);
    setTimeout(resolve, 3000);
  });
}

await fs.mkdir(outputDir, { recursive: true });

let server = null;
let browser = null;
try {
  const docs = await getComplianceDocs();
  if (docs.length === 0) {
    throw new Error('No compliance documents with downloadpdf front matter were found.');
  }

  await writeComplianceMeta(docs);
  server = await ensureServer();

  browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1122, height: 1587 },
    deviceScaleFactor: 1,
  });

  for (const doc of docs) {
    const url = await resolvePrintUrl(page, doc.slug);
    const pdfMeta = await page.evaluate(() => ({
      date: document.body.dataset.pdfDate || '',
      id: document.body.dataset.pdfId || '',
    }));
    const pdf = await renderDocumentPdf(page, {
      title: doc.title,
      date: pdfMeta.date,
      id: pdfMeta.id || doc.meta.id,
    });
    await fs.writeFile(doc.outputPath, pdf);

    const stats = await fs.stat(doc.outputPath);
    if (stats.size < 10_000) {
      throw new Error(`Generated PDF for ${doc.slug} is unexpectedly small (${stats.size} bytes).`);
    }

    console.log(`Generated ${doc.downloadPath} from ${url}`);
  }
} finally {
  if (browser) {
    await browser.close();
  }

  await stopServer(server);
}
