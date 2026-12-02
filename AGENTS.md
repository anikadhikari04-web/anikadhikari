# Project Workflow & Default GitHub Repository

- **Default Git Repository:** `https://github.com/anikadhikari04-web/anikadhikari.git` (remote `origin`, branch `main`) inside `anik.newmake/` (`c:\Users\ashit\OneDrive\Documents\anik.newmake\anik.newmake`).
- **Required Post-Change Flow:**
  1. Make all website changes cleanly inside `anik.newmake/` (keeping the Vercel project at repository root).
  2. Verify locally first: run `npm run check` (`tsc --noEmit`), `npm run build`, and test visually/interactively on `http://localhost:5173`.
  3. Only after localhost verification passes with zero console/layout issues, stage, commit cleanly to `main`, and upload (`git push -u origin main`) to `https://github.com/anikadhikari04-web/anikadhikari.git`.
- **Never commit** `node_modules`, `dist`, `.env*`, or temporary verification scripts/folders.
