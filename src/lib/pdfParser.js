import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

/**
 * Extracts clean text from a PDF or TXT file strictly inside the browser.
 */
export async function extractTextFromStudyFile(file, { maxPages = 40, maxChars = 18_000 } = {}) {
  if (!file) {
    throw new Error('Please choose a PDF or TXT file first.');
  }

  const lowerName = String(file.name || '').toLowerCase();
  const isTxt = file.type === 'text/plain' || lowerName.endsWith('.txt') || lowerName.endsWith('.md');
  const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');

  if (!isTxt && !isPdf) {
    throw new Error('Please upload a PDF (.pdf) or plain text (.txt) study file.');
  }

  if (file.size > 20 * 1024 * 1024) {
    throw new Error('This file is larger than 20 MB. Please split or compress it first.');
  }

  if (isTxt) {
    const rawText = await file.text();
    const cleaned = normalizeStudyText(rawText).slice(0, maxChars);
    if (!cleaned) {
      throw new Error('The uploaded text file appears to be empty.');
    }
    return {
      fileName: file.name,
      pageCount: 1,
      charCount: cleaned.length,
      truncated: rawText.length > maxChars,
      text: cleaned,
      isScanned: false,
    };
  }

  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages || 0;
  const pagesToRead = Math.min(totalPages, maxPages);

  const chunks = [];
  let runningLength = 0;
  let truncated = totalPages > maxPages;

  for (let p = 1; p <= pagesToRead; p += 1) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item) => (typeof item?.str === 'string' ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();

    if (pageText) {
      const remaining = maxChars - runningLength;
      if (remaining <= 0) {
        truncated = true;
        break;
      }
      const slice = pageText.length > remaining ? pageText.slice(0, remaining) : pageText;
      if (pageText.length > remaining) truncated = true;
      chunks.push(`[Page ${p}]\n${slice}`);
      runningLength += slice.length;
    }
  }

  const combined = normalizeStudyText(chunks.join('\n\n'));
  const isScanned = combined.length < 40;

  return {
    fileName: file.name,
    pageCount: totalPages,
    charCount: combined.length,
    truncated,
    text: combined,
    isScanned,
  };
}

export function normalizeStudyText(raw) {
  return String(raw || '')
    .replace(/\u0000/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
