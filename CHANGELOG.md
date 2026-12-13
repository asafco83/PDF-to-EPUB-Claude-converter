# Changelog

The version shows at the top of the app, next to "PDF → EPUB". Every change to the app gets a new version here, and its commit message starts with the version (`v1.0.1: …`).

## 1.0.0 — 2026-12-13

First versioned release:

- **Reading:**
  - Tesseract OCR in the browser, for Hebrew and English.
  - Page cleanup: deskew, lighting fix, dewarping of rows and margins, and automatic upscaling decided from sample pages in the middle of the book.
  - Digital PDFs use their own text layer, with right-to-left order repaired.
  - Words the OCR skipped are found and read again.
- **Claude:**
  - Checks the words Tesseract was unsure of; doubtful ones get a second, enlarged look.
  - Can read whole pages, or the whole book, with several requests at once (backing off automatically when Claude is busy) and pause/resume on usage limits.
- **Approval list:**
  - Words that are the same, with or without a prefix (ו ב כ ל מ ש ה), are grouped, and you can leave some forms out.
  - Readings that agree in 3 or more places are approved automatically.
  - Shows Claude's confidence.
  - A niqqud keyboard.
- **Proofreading:**
  - Find & replace across the book, matching niqqud exactly or ignoring it, with saved undo.
  - Split paragraphs with Enter, join them with "part of previous paragraph", insert scene breaks.
  - Paragraphs continue across pages automatically.
  - Replace a bad page with another scan.
  - Text size control.
- **Layout:**
  - Headings, lists, indented quotes, verse, centered lines and scene breaks.
  - Running headers detected by repetition across pages and sent to the approval list.
  - Footnotes.
  - Pictures extracted, with a margin kept around shaded drawings.
- **Export:**
  - EPUB 3 with right-to-left page direction, chapters, table of contents, footnotes and pictures sized as in the print.
  - Embedded Hebrew font and a custom cover.
  - Downloads normally when the app runs outside Claude.
- Hebrew and English interface.
