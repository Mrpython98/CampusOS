# CampusOS

CampusOS is a static, browser-based college workspace. It needs no account, API key or server. Open the published GitHub Pages site to use it.

## Data and privacy

Records are saved in the current browser profile using local storage. They do not sync automatically. Anyone using the same browser profile can see them. Use Workspace settings to export and restore a JSON backup. Clearing site data removes the local records.

Study groups support manual JSON export and import for sharing messages. Share files only with people you trust. This is an offline exchange and does not provide live chat or account authentication.

## Features

Courses, assignments, calendar, grade and GPA tools, degree planning, notes, focus timer, study plans, budget and career tracking, and syllabus import are available. PDF text is parsed locally using the bundled PDF.js library. Scanned PDFs need text extraction elsewhere first.

## Hosting

Publish this directory as a static site. For GitHub Pages, select the repository's `main` branch and root directory in Settings → Pages. Keep `pdf.mjs` and `pdf.worker.mjs` beside `store.js`. PDF.js licensing is in `PDFJS-LICENSE.txt`.
