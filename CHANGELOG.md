# Changelog

The version shows at the top of the app, next to "PDF → EPUB". Every change to the app gets a new version here, and its commit message starts with the version (`v1.0.1: …`).

## 1.1.22 — 2026-12-24

Plays, in the Export step's chapter list:

- Each act line now shows the scene and place lines under it, e.g. "תמונה שתיים – הרכבת להוגוורטס", so repeated "מערכה ראשונה" rows can be told apart.
- A scene that opens without repeating its act gets a row of its own.

## 1.1.21 — 2026-12-20

- In proofreading, a page picked by typing its number always opens at its top, whether it comes before or after the current page.
- The back button still opens the page before at its end.

## 1.1.20 — 2026-12-20

- In proofreading, moving to the next page opens the text at its top.
- Moving back opens the page before at its end, so reading runs on across the page turn.
- Edits on the same page keep the scroll where it was.

## 1.1.19 — 2026-12-20

- In plays, changing a block's type in proofreading now redraws it at once.
- Its bracketed notes turn gray and small, and its colors follow the new type.
- Characters' names in it get their stars.

## 1.1.18 — 2026-12-19

Plays: the table of contents now lists acts with their scenes under them.

- **Scene entries:** each scene is named by its scene and place lines, e.g. "תמונה שתים־עשרה – משרד הקסמים, חדר האספות הגדול".
  - These are the subheading and centered lines right under the act line.
- **Grouping:**
  - Scenes that repeat the same act line are grouped under one act.
  - A scene that opens with only its scene line, without repeating the act, starts its own part under the current act.
- **Readers:** both the EPUB 3 contents and the older NCX contents are nested.

## 1.1.17 — 2026-12-19

- In proofreading, a block marked "part of the previous paragraph" at the top of a page now looks like the block it joins on the page before: paragraph, speaker, text or stage direction.
- This covers its colors, its indent and its notes in brackets.
- This matches how it comes out in the EPUB.

## 1.1.16 — 2026-12-19

Plays: characters' names in stage directions and bracketed notes now get `**` around them in the text itself, so they are bold by default and can be edited.

- **Which names:**
  - A name counts once it appears as a speaker at least twice.
  - A name with a Hebrew prefix letter is marked too, for example ל**רוז**.
- **Editing:**
  - Each name is added once per block. If you remove the stars, they don't come back.
  - A name made of unsure words waits until it is fixed.
- **EPUB:** names are no longer bolded behind the scenes. Only the stars decide.

## 1.1.15 — 2026-12-19

- In the live text, words wrapped in `**` turn bold as soon as you leave the paragraph. You no longer have to wait for the page to redraw.

## 1.1.14 — 2026-12-19

- In plays, a speaker's text is now set in regular weight, in the EPUB and in proofreading. It is still indented under the speaker's name.
- Only the name is semi-bold.
- Words marked `**like this**` stand out as bold inside the text.

## 1.1.13 — 2026-12-19

Text typed between double asterisks, like `**this**`, now comes out bold in the EPUB, without the asterisks.

- It shows bold in proofreading too, where the asterisks stay visible so they can be edited.
- A single asterisk is left alone.
- So are footnote markers and scene breaks.

## 1.1.12 — 2026-12-19

Plays: "part of the previous paragraph" always joins the block just before and takes its kind.

- **On the same page:**
  - A speaker's line now counts as the block before.
  - Before, the join skipped the speaker and joined the text to the previous character's speech.
- **Across a page turn:** the block joins the last block of the page before, whatever its kind, a running header left as text aside.

## 1.1.11 — 2026-12-19

Empty lines between stanzas, in songs inside a speech and in poems:

- **Proofreading:**
  - In a block kept line by line, Enter adds a line break, and pressing it twice leaves an empty line.
  - Deleting the empty line joins the stanzas again.
- **Reading the page:**
  - Without Claude, a wider gap between two lines of a song is kept as an empty line.
  - When Claude reads the page, it marks the empty line too.
- **EPUB:** the empty line is kept.

## 1.1.10 — 2026-12-18

- In plays, stage directions now read gray in proofreading wherever they stand, approved or not. This covers direction blocks and notes in brackets inside a speaker's name or text.
- Unsure words keep their red or amber.

## 1.1.9 — 2026-12-18

- In plays, a note in brackets inside a speaker's text now takes the stage-direction color (light gray) while it waits for approval.

## 1.1.8 — 2026-12-18

- In plays, the unapproved words of a stage direction are now light gray. Words in a centered block are now teal.

## 1.1.7 — 2026-12-18

- In plays, proofreading no longer colors whole blocks.
- Words that Claude fixed and that you haven't approved yet take their block's color instead of green:
  - Speaker is blue.
  - Text stays green.
  - Stage direction is purple.
  - Centered is gray.

## 1.1.6 — 2026-12-18

- In proofreading, stage directions in plays no longer have a background color. Only the purple stripe marks them now.

## 1.1.5 — 2026-12-18

Plays, in proofreading:

- Each kind of block has its own color, so a wrong kind stands out:
  - Speaker is blue.
  - Text is yellow.
  - Stage direction is purple.
  - Centered is teal.
- Notes in brackets inside a speaker's text are set the way the EPUB sets them: regular weight and smaller.
- If a bracket wasn't read, its note stays bold, so a missing bracket is easy to spot.

## 1.1.4 — 2026-12-16

Plays:

- "Centered" is now in the block menu, after "Stage direction".
- **Reading the page:** centered lines that aren't a short title become a centered paragraph.
  - A one-line stage direction that only looks centered stays a direction, because it starts where directions start.
  - The short last line of a paragraph also stays part of its paragraph.
- **Claude:** when it reads whole pages, it can mark centered paragraphs too.

## 1.1.3 — 2026-12-14

Plays:

- Speech or a stage direction that runs on from the page before is now linked to it automatically, shown as "part of the previous paragraph" in proofreading.
- A speech carries on as speech, and a direction carries on as a direction.
- Choosing "part of the previous paragraph" at the top of a page keeps the block a speech or a direction. Before, it turned the block into a plain paragraph and joined it to the wrong place.
- A running header left as text is no longer what a page's first paragraph gets joined to.
- Subheadings (scene titles) are centered, in the EPUB and in proofreading.

## 1.1.2 — 2026-12-13

- Page numbers in wide page margins are now caught as headers/footers, including a number misread with a letter (like "2ב").
- A header line at the top or bottom of the page that carries a page number is caught the same way.
- A lone speck read as a dot no longer becomes a block of its own.
- In play mode, these no longer turn into stage directions.

## 1.1.1 — 2026-12-13

- The "Speech" block type is now called "Text" ("טקסט" in Hebrew), so it doesn't look so much like "Speaker" ("דובר").

## 1.1.0 — 2026-12-13

Play mode, for scanned plays:

- A new load option, **Play (speaker, speech and stage directions)**.
- **Reading the layout:**
  - Speakers are found by their name lines standing furthest out, with the speech indented under them.
  - Stage directions are found by their deeper indent.
  - Centered lines stay act and scene titles.
  - Full-width opening text counts as a direction.
- **Claude:** when Claude reads whole pages, it returns speaker, speech and direction blocks, keeping line breaks inside songs.
- **Proofreading:** three new block types (Speaker, Speech, Stage direction) in the menu.
- **EPUB:**
  - The speaker's name is semi-bold.
  - Speech is bold and indented under the name.
  - Directions are smaller and indented further, with the characters' names in bold.
  - Notes in brackets are set lighter.
  - A speech cut by a page turn is joined back together.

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
