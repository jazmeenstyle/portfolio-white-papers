# Jazmin Jackson | White Papers & Presentations

Portfolio of consulting-style white papers and presentations on the fashion industry.

**Everything you will ever need to change lives in one file: `papers.js`.**
You never need to open `index.html`.

---

## Put it online (one time)

1. On GitHub, click **New repository**. Name it `white-papers`, set it to **Public**, click **Create repository**.
2. Click **uploading an existing file**. Drag in everything from this folder (`index.html`, `papers.js`, `README.md`, and the `papers` and `decks` folders). Click **Commit changes**.
3. Go to **Settings → Pages**. Under **Branch**, choose `main` and `/ (root)`, click **Save**.
4. In a minute or two the site is live at `https://YOUR-USERNAME.github.io/white-papers/`.

---

## Edit any text (tagline, intro, descriptions, contact links)

1. In your repository, click `papers.js`, then the **pencil icon** (Edit).
2. Change the words **between the quotation marks**. Leave the quotation marks, commas and brackets alone.
   - `tagline` = the line under your name
   - `intro` = your intro paragraphs (one pair of quotes per paragraph)
   - `email`, `linkedin`, `resume` = contact links (empty ones stay hidden)
   - In each paper block: `title`, `summary` (the description), `tags`, `date`, etc.
3. Click **Commit changes**. The site updates in about a minute.

Typing tip: if your text contains a double quote mark ("), type it as \" so it doesn't break the file. Apostrophes (') are fine.

---

## Add a new paper

**Step 1. Upload the files.**
- Save the paper as a PDF with a simple name: lowercase, hyphens, no spaces (e.g. `chanel-traceability-brief.pdf`).
- In the repository, open the `papers` folder → **Add file → Upload files** → drop the PDF in → **Commit changes**.
- If the paper has slides: export them as a PDF and upload to the `decks` folder.

**Step 2. Add the card.** Open `papers.js`, click the pencil, and paste this right after the line `const PAPERS = [`:

```js
  {
    type: "Executive Brief",
    title: "Your Title Here",
    org: "Company Name",
    date: "Month Year",
    summary: "One or two sentences describing the paper.",
    tags: ["Topic One", "Topic Two", "Topic Three"],
    pdf: "papers/your-file-name.pdf",
    deck: ""
  },
```

Fill it in. File paths must match the file names you uploaded exactly. Commit. The new card appears first.

- **Slides with the paper:** put the slides path in `deck`, e.g. `deck: "decks/chanel-traceability-slides.pdf"`. The card then shows two buttons: **Read the paper** and **View the slides**.
- **No slides:** leave it as `deck: ""`.

PDFs open in the reader's browser in a new tab; nobody has to download anything.

## Replace a paper with a new version

Upload the new PDF to the same folder **with exactly the same file name**. GitHub replaces the old one; no other change needed.
