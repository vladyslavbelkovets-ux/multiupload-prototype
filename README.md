# TheBestPDF — Multiupload (interactive prototype)

A standalone, click-through prototype of the **Multiupload** landing-hero flow,
ported pixel-by-pixel from the Figma file
[`Multiupload`](https://www.figma.com/design/AyKearmHjV9Pdk2m7q1hxD/Multiupload?node-id=20-30544)
(node `20:30544`). Built to validate the flow — it is **not** wired into the real
`tbp-fe-main` product.

## Run

```bash
npm install
npm run dev      # http://localhost:5178
```

## What it does

The hero upload card is a small state machine:

| State | What you see |
| --- | --- |
| **Empty** | Dashed dropzone, illustration, `Upload files` split button + source menu |
| **List — 1 file** | Files load **instantly** (no per-file progress). `Uploaded files: 1/20`, one row (thumbnail, name, size, **delete** only), `Add files`, CTA `Continue to Edit`. Fixed 460px card. |
| **List — 2+ files** | A **Merge into one PDF** / **Convert each file separately** mode selector, rows with **drag-to-reorder** + delete, CTA `Convert`. |
| **Processing** | On CTA press → default **progress modal** ("Your file is uploading NN%") over the dimmed page. |
| **Editor** | After the modal → full editor: top bar (Search/Print/Download/Done), tool row, OCR banner, document canvas, floating pager/zoom. The thumbnail sidebar **groups pages by source file** — each file gets a coloured, labelled, bordered box so it's obvious which pages belong to which file. `Done` returns to the list. |

- Drag-and-drop **or** click to upload. `From device` works; Google Drive / Dropbox / By URL are visual-only.
- Guards: only PDF/JPG/PNG, max 20 files, max 100 MB — rejections raise a toast.
- Everything is client-side; upload progress is simulated.

## Fidelity notes

- Colors, spacing and type are taken directly from the Figma nodes
  (primary `#3758f9`, text `#212e45` / `#4c5e7f`, card radius 24, dashed border 2px 4/4).
- The logo and the hero illustration are the **exact** SVG exports from Figma
  (`src/assets/`).
- Icons use **Material Symbols Rounded** — the same family the design uses.
- Reproduces the `@universe-forma/ui-pes` visual language with local components
  (no private-registry auth required).

## Structure

```
src/
├─ App.tsx                 # hero section + static backdrop
├─ index.css               # design tokens (@theme) + hero background
├─ assets/                 # Logo.tsx, DropIllustration.tsx (exact Figma SVGs)
├─ components/             # Button, Icon, Toast (ui-pes-style)
├─ landing/                # Header, HeroLeft, Backdrop (static)
├─ upload/                 # the upload flow
│  ├─ useUpload.ts         # reducer: flow (idle→list→processing→editor) + files[] + mode
│  ├─ UploadCard.tsx       # switches Dropzone / FileList
│  ├─ Dropzone.tsx  SourceMenu.tsx  FileList.tsx  FileRow.tsx  ModeSelector.tsx
│  ├─ ProgressModal.tsx    # "Your file is uploading NN%" (shown on CTA press)
│  └─ types.ts             # limits, validation, page-count helper
└─ editor/                 # the editor screen (after the progress modal)
   ├─ EditorScreen.tsx     # layout + active page + zoom + pager
   ├─ EditorToolbar.tsx    # top bar + tool row + OCR banner
   ├─ ThumbnailSidebar.tsx # pages grouped & colour-coded by source file
   ├─ DocPage.tsx          # placeholder document page
   └─ pages.ts             # builds page list + per-file colour groups
```
