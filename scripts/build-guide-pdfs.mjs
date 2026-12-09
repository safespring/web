import { chromium } from 'playwright';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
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
    const directory = join(output, prefix, 'vitbok', slug);
    try {
      const html = await readFile(join(directory, 'index.html'), 'utf8');
      guides.push({ slug, html, path: join(directory, slug + '.pdf') });
      break;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
}

async function asset(relativePath, type) {
  const bytes = await readFile(join(root, 'static', relativePath));
  return 'data:' + type + ';base64,' + bytes.toString('base64');
}

const printStyles = `
  * { box-sizing: border-box; }
  body { margin: 0; color: #173c52; font: 11.25pt/1.37 Hind, sans-serif; }
  h1, h2, h3, h4 {
    font-family: Montserrat, sans-serif; font-weight: 600; line-height: 1.22;
    color: #195f8c; text-wrap: balance; break-after: avoid; break-inside: avoid;
  }
  h1 { margin: 0 0 4mm; font-size: 25pt; letter-spacing: -.5pt; }
  h2 { margin: 7mm 0 2.5mm; font-size: 16pt; }
  h3 { margin: 4.5mm 0 1.5mm; font-size: 12.5pt; }
  h4 { margin: 3mm 0 1mm; font-size: 11pt; }
  p, ol, ul { margin: 0 0 2.5mm; orphans: 3; widows: 3; }
  strong, b { font-weight: 600; }
  ul, ol { padding-left: 6mm; break-inside: avoid; }
  p:has(+ ul, + ol, + table) { break-after: avoid; }
  li { margin-bottom: 1mm; break-inside: avoid; }
  li::marker { color: #195f8c; }
  a { color: #12648c; text-underline-offset: 2px; overflow-wrap: anywhere; }
  .intro {
    margin-bottom: 6mm; padding-bottom: 5mm; border-bottom: 1.2pt solid #82cbd6;
    color: #184a66; font-size: 13pt; line-height: 1.4;
  }
  figure, table, blockquote, .guide-end { margin: 5mm 0; break-inside: avoid; }
  figure svg { display: block; width: 100%; height: auto; }
  figcaption { margin-top: 2mm; color: #425f72; font-size: 10pt; }
  table { width: 100%; border-collapse: collapse; font-size: 10.5pt; }
  th, td { padding: 1.8mm 2.5mm; text-align: left; border-bottom: 1px solid #c8dce4; }
  th { background: #e8f4f6; color: #164b69; }
  blockquote { background: #eaf5f8; padding: 3mm 5mm; border-left: 2pt solid #14758b; }
  blockquote p { margin: 0; }
  .guide-end { border-top: 1px solid #bad3df; padding-top: 3mm; }
  .guide-end p { margin-bottom: 1mm; }
  .guide-check { display: flex; align-items: flex-start; }
  .guide-check input { flex-shrink: 0; margin-top: .6mm; }

  /* Keep the cost table, its assumptions and its conclusion on one sheet. */
  body[data-guide="planera-en-molnflytt"] {
    font-size: 10.8pt; line-height: 1.32;
    h2 { margin: 5mm 0 2mm; }
    figure { max-width: 133mm; margin: 3mm auto; }
    table { margin: 3mm 0; }
    p { margin-bottom: 2mm; }
  }

  .guide-worksheet { break-before: page; font-size: 11pt; line-height: 1.32; }
  .guide-worksheet h2:first-child { margin-top: 0; }
  fieldset { border: 0; margin: 0; padding: 0; }
  legend { color: #195f8c; font-weight: 600; break-after: avoid; }
  label { display: block; margin: 1.8mm 0; break-inside: avoid; }
  input[type=checkbox] {
    appearance: none; display: inline-block; vertical-align: middle;
    width: 4mm; height: 4mm; margin: 0 2mm 0 0; border: 1pt solid #47778f;
  }
  .write-in {
    display: block; height: 8mm; margin: 0 0 2mm; break-before: avoid; break-inside: avoid;
    border-bottom: .75pt solid #a9c5d2;
  }
  .write-in.long { height: 16mm; }
  .write-in.long::before { content: ''; display: block; height: 8mm; border-bottom: .75pt solid #a9c5d2; }
`;

// Parse the saved HTML in an inert document. No site scripts or remote assets are needed.
async function renderGuide({ slug, html }) {
  const source = new DOMParser().parseFromString(html, 'text/html');
  const canonical = source.querySelector('link[rel="canonical"]').href;
  const hero = source.querySelector('.heading-default-single');
  const article = source.querySelector('.content-default-single');
  const tools = article.querySelector('.guide-tools');
  const end = article.querySelector('.guide-end');
  if (!tools || !end || !hero.querySelector('h1')) {
    throw new Error('Missing guide headings or print boundaries in ' + canonical);
  }

  document.documentElement.lang = 'sv';
  document.body.dataset.guide = slug;
  document.title = hero.querySelector('h1').textContent.trim();
  const heading = document.createElement('h1');
  heading.textContent = document.title;
  const intro = document.createElement('p');
  intro.className = 'intro';
  intro.textContent = hero.querySelector('p')?.textContent.trim() || source.querySelector('meta[name=description]').content;
  const range = source.createRange();
  range.setStartAfter(tools);
  range.setEndAfter(end);
  const content = range.cloneContents();
  content.querySelectorAll('script, style, button, iframe, .guide-screen-only').forEach(node => node.remove());
  for (const link of content.querySelectorAll('a[href]')) {
    link.href = new URL(link.getAttribute('href'), canonical).href;
  }
  for (const field of content.querySelectorAll('input:not([type=checkbox]), textarea, select')) {
    const blank = document.createElement('span');
    blank.className = field.matches('textarea') ? 'write-in long' : 'write-in';
    field.replaceWith(blank);
  }
  document.body.replaceChildren(heading, intro, content);
  await document.fonts.ready;
  if ([...document.fonts].some(font => font.status === 'error')) throw new Error('Failed to load local guide fonts');
}

async function buildGuides() {
  const logo = await asset('img/logos/safespring_logotype_blue_svg.svg', 'image/svg+xml');
  const fonts = await Promise.all([['Hind', 400], ['Hind', 600], ['Montserrat', 600]].map(async ([family, weight]) => {
    const url = await asset(`fonts/${family.toLowerCase()}-${weight}.woff2`, 'font/woff2');
    return `@font-face { font-family: ${family}; font-weight: ${weight}; src: url("${url}") format("woff2"); }`;
  }));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ serviceWorkers: 'block' });
    await page.route('**/*', route => route.abort());
    await page.emulateMedia({ media: 'print' });
    await page.addStyleTag({ content: fonts.join('\n') + printStyles });
    for (const guide of guides) {
      await page.evaluate(renderGuide, guide);
      const bytes = await page.pdf({
        format: 'A4',
        printBackground: true,
        tagged: true,
        outline: true,
        margin: { top: '24mm', bottom: '21mm', left: '21mm', right: '21mm' },
        displayHeaderFooter: true,
        headerTemplate: `<div style="width:100%;margin:5mm 21mm 0"><img src="${logo}" style="width:35mm"></div>`,
        footerTemplate: `<div style="display:flex;align-items:center;justify-content:space-between;width:100%;margin:0 21mm 4mm;border-top:1px solid #bfd4dc;padding-top:2mm;color:#195f8c;font:8pt sans-serif">
          <span class="title"></span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
        </div>`,
      });
      const temporaryPath = guide.path + '.' + process.pid + '.tmp';
      try {
        await writeFile(temporaryPath, bytes);
        await rename(temporaryPath, guide.path);
      } finally {
        await rm(temporaryPath, { force: true });
      }
      console.log('Generated ' + guide.path);
    }
  } finally {
    await browser.close();
  }
}

if (guides.length) await buildGuides();
