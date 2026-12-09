import { PDFDocument, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

// Both publications use the same print format, fonts, logo, rules and pagination.
export async function renderDocumentPdf(page, { title, date: pdfDate, id: documentId, language = 'en' }) {
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(() => document.fonts.ready);
  const bytes = await page.pdf({
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: false,
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
  });
  const pageNumber = (n, total) => language === 'sv' ? `Sida ${n} av ${total}` : `Page ${n} of ${total}`;
  const pdf = await PDFDocument.load(bytes);
  pdf.registerFontkit(fontkit);
  const fontCandidates = [
    path.join(root, 'static', 'fonts', 'montserrat-400.ttf'),
    path.join(root, 'static', 'fonts', 'montserrat.ttf'),
  ];
  let fontBytes = null;
  for (const fontPath of fontCandidates) {
    try {
      fontBytes = await fs.readFile(fontPath);
      break;
    } catch {
      // Try the next font file.
    }
  }

  if (!fontBytes) {
    throw new Error(`No PDF font file found. Checked: ${fontCandidates.join(', ')}`);
  }

  const font = await pdf.embedFont(fontBytes);
  const logoBytes = await fs.readFile(path.join(root, 'static', 'img', 'logos', 'safespring', 'png', 'safespring_logotype_blue_png.png'));
  const logo = await pdf.embedPng(logoBytes);
  const pageCount = pdf.getPageCount();
  const blue = rgb(0, 0.40, 0.60);
  const coverPage = pdf.getPage(0);
  const { width: coverWidth } = coverPage.getSize();
  const coverRight = coverWidth - 79;
  const coverPageNumber = pageNumber(1, pageCount);
  const coverFooterSize = 7.5;

  coverPage.drawText(coverPageNumber, {
    x: coverRight - font.widthOfTextAtSize(coverPageNumber, coverFooterSize),
    y: 70,
    size: coverFooterSize,
    font,
    color: blue,
  });

  for (let index = 1; index < pageCount; index += 1) {
    const page = pdf.getPage(index);
    const { width } = page.getSize();
    const left = 70;
    const right = width - 70;
    const headerLineY = 762;
    const footerLineY = 66;
    const lineColor = rgb(0.78, 0.84, 0.86);
    const grey = rgb(0.55, 0.55, 0.55);
    const headerSize = 8.5;
    const footerSize = 8;
    const footer = pageNumber(index + 1, pageCount);
    const idFooter = documentId ? `ID: ${documentId}` : '';
    const logoWidth = 88;
    const logoHeight = logoWidth * (logo.height / logo.width);
    const logoX = right - logoWidth;
    const logoY = 779;
    const titleY = 771;
    const dateY = 770;
    const date = pdfDate ? `${language === 'sv' ? 'Datum' : 'Date'}: ${pdfDate}` : '';

    page.drawText(title, {
      x: left,
      y: titleY,
      size: headerSize,
      font,
      color: grey,
    });

    page.drawImage(logo, {
      x: logoX,
      y: logoY,
      width: logoWidth,
      height: logoHeight,
    });

    if (date) {
      page.drawText(date, {
        x: logoX + ((logoWidth - font.widthOfTextAtSize(date, headerSize)) / 2),
        y: dateY,
        size: headerSize,
        font,
        color: grey,
      });
    }

    page.drawLine({
      start: { x: left, y: headerLineY },
      end: { x: right, y: headerLineY },
      thickness: 0.45,
      color: lineColor,
    });

    page.drawLine({
      start: { x: left, y: footerLineY },
      end: { x: right, y: footerLineY },
      thickness: 0.45,
      color: lineColor,
    });

    page.drawText(footer, {
      x: (width - font.widthOfTextAtSize(footer, footerSize)) / 2,
      y: 46,
      size: footerSize,
      font,
      color: blue,
    });

    if (idFooter) {
      page.drawText(idFooter, {
        x: left,
        y: 46,
        size: footerSize,
        font,
        color: blue,
      });
    }
  }

  return pdf.save();
}
