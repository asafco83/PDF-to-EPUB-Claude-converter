# PDF → EPUB converter (Hebrew-first, with Claude)

Turns a scanned or digital PDF book into an EPUB e-book. It's built for Hebrew: right-to-left text, niqqud, and Hebrew typesetting. English pages work too.
<img width="1467" height="902" alt="image" src="https://github.com/user-attachments/assets/a46be316-623f-4bf6-b288-0297e3236f05" />


- **The text is read in your browser** by Tesseract, with page cleanup first: deskew, lighting fix, and dewarping of curved lines and margins. Digital PDFs use their own text layer.
- **Claude helps only where it's needed.** It checks the words Tesseract was unsure of. Words that are still unclear come to you for approval, grouped so one fix applies everywhere. Claude can also read whole pages, or the whole book.
- **Proofreading:** the scan sits beside the text. You can fix words with a niqqud keyboard, use find & replace (with undo), split and join paragraphs, set headings, lists, quotes and scene breaks, remove running headers, replace a bad page with a better scan, and more.
- **Export:** a valid EPUB 3 with right-to-left page direction, chapters and a table of contents, footnotes, pictures, an embedded Hebrew font, and your own cover image.

Everything stays in your browser. Books are saved in the browser's own storage (IndexedDB), and nothing is uploaded except the page images sent to Claude.

## Version

The version shows at the top of the app, next to "PDF → EPUB" (for example `v1.0.0`). Each release is listed in [CHANGELOG.md](CHANGELOG.md), and its commit message starts with the version. To check you're on the latest, compare the number in the app with the newest entry there.

## Two ways to run it

### A. Inside Claude: all features

The Claude features (checking unsure words, reading whole pages) only work when the page runs as a **Claude artifact** on claude.ai. The requests count toward your Claude plan's usage. No API key is needed.

1. In [claude.ai](https://claude.ai), open a chat that has this GitHub repo attached. Claude needs to be able to publish artifacts.
2. Ask Claude:
   > Publish this repo's files (index.html, app.js, lib/, fonts/) as an artifact, with the `sample` capability (images on) and the `downloads` capability.
3. Open the artifact. It's private to you until you share it.

### B. On your own computer: without Claude

All the reading, proofreading and export works. The Claude buttons just show that Claude isn't available. Browsers won't run this page from a double-clicked file, so it needs a tiny local web server.

1. **Install Python** from <https://www.python.org/downloads/>. On Windows, tick **"Add python.exe to PATH"** during setup.
2. **Download this repo:** green **Code** button → **Download ZIP**, then unzip it.
3. **Start the server.** Open Command Prompt (or Terminal) in the unzipped folder and run:
   ```
   py -m http.server 8000
   ```
   On macOS or Linux, use `python3 -m http.server 8000`.
4. **Open** <http://localhost:8000> in Chrome or Edge.

Keep the Command Prompt window open while you work. The exported EPUB downloads like any file.

You can also host it for free with **GitHub Pages**: repo **Settings → Pages → Deploy from a branch → `main` / root**, and open the address it gives you. This also runs without Claude.

## How to use

1. **Load:** choose the PDF, then set niqqud handling, how much Claude should help, and cleanup, dewarp, pictures and layout. The defaults suit most books.
2. **Recognize:** pages are read one by one. You can start proofreading before it finishes.
3. **Review:**
   - **Claude:** press **Fix all unsure** to send the queue to Claude, or **Read the whole book with Claude**.
   - **Approval list:** approve or fix what's left, and keep or remove the detected running headers.
   - **Your edits:** fix anything else in the text.
4. **Export:** set the title and author, and optionally a cover image, then build the EPUB.

The interface switches between Hebrew and English with the button at the top.

**Curved pages:** for badly curved phone photos, straighten them first with [DeWarp-books](https://github.com/asafco83/DeWarp-books). Then load the straightened PDF here with "Dewarp" turned off.

## Files

| Path | What it is |
|---|---|
| `index.html`, `app.js` | The app |
| `lib/pdf*.js` | pdf.js 3.11, for reading PDFs |
| `lib/tesseract.min.js`, `lib/worker.min.js`, `lib/core/` | Tesseract.js 5.1 (OCR). `worker.min.js` has a one-line patch so the bundled language files load offline. |
| `lib/lang/*.b64.txt` | Hebrew and English Tesseract models (tessdata_best, integer version), base64-encoded |
| `lib/opencv.js` | OpenCV.js 4.10, for deskew, dewarp, cleanup and picture detection |
| `lib/jszip.min.js` | JSZip, which packs the EPUB |
| `fonts/` | Frank Ruhl Libre, embedded in the EPUB |

The interface fonts load from Google Fonts. Without internet access the system fonts are used instead.

## Licenses of the included components

- **pdf.js:** Apache 2.0
- **Tesseract.js and tesseract.js-core:** Apache 2.0
- **Tesseract models:** Apache 2.0
- **OpenCV:** Apache 2.0
- **JSZip:** MIT or GPLv3 (dual)
- **Frank Ruhl Libre:** SIL Open Font License 1.1
