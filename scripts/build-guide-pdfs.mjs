import { chromium } from 'playwright';
import { renderDocumentPdf } from './render-document-pdf.mjs';
import { access, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const slugs = ['15-fragor-infor-ett-molnbeslut', 'planera-en-molnflytt'];

// The build script passes the same arguments to Hugo and to this postprocessor.
function destination(args) {
  let directory = process.env.HUGO_PUBLISHDIR || 'public';
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--destination' || arg === '-d') directory = args[++i];
    else if (arg.startsWith('--destination=')) directory = arg.slice('--destination='.length);
    else if (arg.startsWith('-d')) directory = arg.slice(2).replace(/^=/, '');
  }
  return resolve(root, directory);
}

const output = destination(process.argv.slice(2));
const guides = [];
for (const slug of slugs) {
  // Hugo emits a locale directory in multihost mode and none for a single site.
  for (const prefix of ['sv', '']) {
    const site = join(output, prefix);
    const directory = join(site, 'vitbok', slug);
    try {
      await access(join(directory, 'index.html'));
    } catch (error) {
      if (error.code === 'ENOENT') continue;
      throw error;
    }
    const html = await readFile(join(directory, 'pdf.html'), 'utf8');
    guides.push({ site, html, path: join(directory, slug + '.pdf') });
    break;
  }
}

// The PRINT template supplies the canonical base for links. Serve only local assets
// so publication does not depend on the target domain already being online.
async function buildGuide(browser, guide) {
  const page = await browser.newPage({ serviceWorkers: 'block', javaScriptEnabled: false });
  const missing = [];
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    const file = resolve(guide.site, '.' + decodeURIComponent(url.pathname));
    if (file.startsWith(guide.site + sep) && /^\/(css|fonts|img)\//.test(url.pathname)) {
      try {
        return await route.fulfill({ path: file, headers: { 'Access-Control-Allow-Origin': '*' } });
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
    missing.push(url.pathname);
    await route.abort();
  });
  try {
    await page.emulateMedia({ media: 'print' });
    await page.setContent(guide.html);
    const meta = await page.evaluate(async () => {
      await document.fonts.ready;
      if (!document.querySelector('.pdf-content__body .guide-worksheet')
        || [...document.fonts].some(font => font.status === 'error')
        || [...document.images].some(image => !image.naturalWidth)
        || [...document.querySelectorAll('link[rel=stylesheet]')].some(link => !link.sheet)) {
        throw new Error('Incomplete guide or missing print resources');
      }
      return {
        title: document.querySelector('.pdf-cover h1').textContent.trim(),
        date: document.body.dataset.pdfDate,
        language: document.documentElement.lang,
      };
    });
    if (missing.length) throw new Error('Missing local guide assets: ' + missing.join(', '));
    const bytes = await renderDocumentPdf(page, meta);
    const temporaryPath = guide.path + '.' + process.pid + '.tmp';
    try {
      await writeFile(temporaryPath, bytes);
      await rename(temporaryPath, guide.path);
    } finally {
      await rm(temporaryPath, { force: true });
    }
    console.log('Generated ' + guide.path);
  } finally {
    await page.close();
  }
}

if (guides.length) {
  const browser = await chromium.launch();
  try {
    for (const guide of guides) await buildGuide(browser, guide);
  } finally {
    await browser.close();
  }
}
