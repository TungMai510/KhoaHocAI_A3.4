# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

An interactive AI course for Vietnamese grade-4 students ("Khóa học AI lớp 4", Nhóm 7), built as a plain static website: hand-written HTML/CSS/vanilla JS, no package.json, no build step, no framework. All UI copy and project docs are in Vietnamese, so keep new student-facing text in Vietnamese at a grade-4 reading level. The pages are meant to be embedded as activities in the Azota LMS.

## Commands

Serve locally (this is what `XEM_THU.cmd` does). Entry point: http://127.0.0.1:8340/khoa_hoc.html

```powershell
python -m http.server 8340 --bind 127.0.0.1
```

Tests are custom Node scripts (Node 24, which has built-in `fetch`/`WebSocket`) that drive a separate headless Chrome over the DevTools Protocol. They need **both** the HTTP server on port 8340 **and** a QA Chrome with CDP on port 9340:

```powershell
& 'C:/Program Files/Google/Chrome/Application/chrome.exe' --headless=new --no-sandbox --in-process-gpu --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --no-first-run --remote-debugging-port=9340 --user-data-dir="$PWD/.preview/chrome-qa" about:blank

node tests/browser-qa.mjs   # Lesson 1 (index, hl1–hl3, 3D evidence model, Q1, clipboard)
node tests/course-qa.mjs    # Catalog + Lessons 3–4 (Q5–Q7, storage edge cases)
node tests/embed-qa.mjs     # Azota iframe/embed mode at 1000×540 and 390×540
```

- Each file is one suite. There is no per-test filter, so to run less, run a single file.
- The suites share one Chrome tab, so **run them one at a time, never in parallel**. A suite fails on its first failed `check(...)`, and any browser console error counts as a failure.
- Results and screenshots go to `.preview/` (git-ignored), e.g. `.preview/course-test-results.json`.
- Quick static checks used in this repo: `node --check <file>.js` and `git diff --check`.
- Nothing tests `bai-2/` automatically.

## Architecture

### Lesson 1: `index.html`, `hl1_kham_pha.html`, `hl2_mo_phong.html`, `hl3_luyen_tap.html`
All four pages load the single `app.js`, which branches on `<body data-page="home|explore|challenge|practice">`. `hl2` also loads `evidence-model.js` (exposes `window.createEvidenceModel`, a WebGL draggable 3D evidence object). It must fall back to a static image when WebGL is unavailable, and the tests check that fallback. Styling: `styles.css`.

### Lessons 3–4: `bai3_y_tuong.html` + `lesson3.js`, `bai4_cai_tien.html` + `lesson4.js`
These use `styles.css` plus `lesson-styles.css`. Data flows between them through `localStorage` key **`ai4.idea.v1`**: Lesson 3 (Q5 two ideas, Q6 four boxes: Vấn đề–Dữ liệu–Kết quả–Người sử dụng) writes it, and Lesson 4 can read it as optional context. Both pages have to keep working when storage is missing, corrupt, or blocked, and copying to the clipboard has a manual fallback. Text the user enters is rendered as text, never as HTML.

Lesson 4 (Q7) is a **scripted simulation, not a real AI**. It uses a fixed image set T1–T6 (`assets/test-*.svg`) with hard-coded per-image predictions. The baseline is 4/6 correct. The "clear images from many angles" improvement gives 5/6, with T5 still wrong. Irrelevant changes stay at 4/6. The correct-count totals are computed by comparing each image's prediction to its label, and they must not be described as student scores. Before/after runs must use the same IDs, images and order. Per-row data is illustrative and still waiting for review against the group's BT4.2 source document (see `DOI_CHIEU_BT4_2.md`).

### Azota embed mode: `azota-embed.js` / `azota-embed.css`
The five activity pages (hl1–hl3, bai3, bai4) load `azota-embed.js` **synchronously, before the deferred lesson scripts**. Embed mode turns on when the URL has `?embed=azota` or the page is inside an iframe. It sets `window.AzotaEmbed.active` and adds the `azota-embed` class on `<html>`. It also blocks links to other pages with a capture-phase listener, which covers links created later by lesson code. Same-page hash links still work. Finally it adds a "Mở rộng hoạt động ↗" link that opens the same activity in a new tab with `embed=azota`. Lesson code checks `AzotaEmbed.active`; for example, Lesson 4 skips reading the Lesson 3 storage when embedded. The embed code never touches the parent DOM and never resizes the iframe. `azota-preview.html` is a local mock iframe for testing, not real Azota. Opening a page directly without the parameter must keep the original navigation unchanged.

### Lesson 2: `bai-2/` ("Vườn học của Mít", a separate sub-app by another author)
This is the only part that loads code from CDNs: TensorFlow.js 4.22.0, @tensorflow-models/mobilenet 2.1.1, and three 0.170.0 via an importmap. Pieces:
- `classifier.js` (`Classifier.classify`): k=3 nearest-neighbour vote on L2-normalised MobileNet V2 embeddings. The vote count is not a calibrated probability.
- `workshop.js`: runs the 4-step flow and loads `samples/manifest.json`.
- `camera.js`: `getUserMedia` input.
- `robot-scene.js` (ES module, loads `mit.glb` and uses `robot-poses.mjs`) and `celebration.js`.

These modules are decoupled and talk only through `window` CustomEvents **`mitPose`** and **`mitFeedback`**. `samples/manifest.json` records the train/test split, seed, original filenames, CC BY 2.0 credits and SHA256 hashes, so keep it in sync with any change to the sample images. `KIEM-THU-MO-HINH.md` documents the held-out evaluation (32/40). Don't claim accuracy beyond what it reports.

## Project conventions (from the repo's notes)

- The Markdown files (`XEM_THU.md`, `AZOTA_NHUNG.md`, `DOI_CHIEU_BT4_2.md`, `bai-2/HO-SO-BAI-2.md`, `bai-2/KIEM-THU-MO-HINH.md`) are Vietnamese handoff/status reports. They record what was verified, on which viewport, and what is **still unconfirmed** (real Azota iframe/sandbox, real phones/Safari, official script alignment). Keep claims in them precise in the same way. Some test counts in them are out of date.
- Never modify the real Azota course or submit anything to it. The site does not send grades or answers anywhere; official grading happens in Azota.
- Keep existing URLs and the Lesson 1 flow stable, because they are already linked from Azota.
- Lesson content (objectives, questions, answers, simulated data) needs sign-off from the lesson owners named on the catalog cards. Mark unreviewed content as illustrative rather than presenting it as final.
