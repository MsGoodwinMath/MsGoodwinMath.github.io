# Algebra 3/4 Class Hub

This is the website for the class notebook and lesson videos. GitHub Pages publishes it automatically.

## Adding or changing things

**Easiest: use the Teacher hub** on the site (`/teacher/`). Lessons, notebook pages, titles and video links you change there show up right away. Nothing to upload here.

**When Claude sends you updated site files:**
1. On this page, select **Add file**, then **Upload files**.
2. Drag in the files or folders Claude sent. Files with the same name replace the old ones.
3. Select **Commit changes**. The site updates in a minute or two.

Don't delete `firebase-config.js`. It connects the site to the live notes.

## Page numbers (changed Dec 30, 2026)

The Unit 2 and Unit 4 dividers moved the notebook pages: old 40–91 are now 2 higher, and old 92–111 are now 4 higher. `pagenums.js` handles this.

- **IDs never change.** Page files, links (`?spread=56-57`) and saved ink keep the old numbers. People see the new ones.
- `notebook-config.json`, `lessons/lessons.json` and the files in `spreads/` and `lessons/files/` still hold the old numbers. Don't renumber them.
- `teacher/pacing-seed.json` and `teacher/pacing-scales.json` hold the new numbers.
- Uploads in the Notebook hub ask whether a file uses the new or old numbers. Files made from the current Canva notebook use the new ones.
