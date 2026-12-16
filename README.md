# Folio

Folio is a quiet, browser-based reading room for your own documents. Import a PDF, Word document (`.docx`), plain-text file, or Markdown file and read it in a comfortable, chapter-aware layout.

## Run it

Open `index.html` in a modern browser. No build step or account is required. PDF and Word import load their reading libraries from a CDN, so an internet connection is needed for those formats. Text and Markdown files work offline.

For browsers that restrict local-file behavior, serve the folder with any static file server, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Build the native mobile app

Folio uses Capacitor to package the existing reader as native Android and iOS apps.

1. Install Node.js 24 or later. The Android project has already been generated in `android/`. To build it, install Android Studio and an Android SDK (API 24 or later). To build iOS, use a Mac with Xcode.
2. From this project folder, install the app dependencies:

   ```powershell
   npm install
   ```

3. Sync the reader into the Android project and open it in Android Studio:

   ```powershell
   npm run cap:sync
   npm run cap:open:android
   ```

   Build and run the app on an emulator or connected device from Android Studio. For a fresh checkout without a generated Android project, use `npm run cap:add:android` instead.

4. On macOS, generate the iOS project with `npm run cap:add:ios`, then open it with `npm run cap:open:ios`. After changing reader files, run `npm run cap:sync` and rebuild from the native IDE.

The app keeps imported books and reading progress in the app's local storage on that device. PDF and Word imports use online reader libraries, so those imports require an internet connection. Android builds can be created on Windows; iOS builds require macOS and Xcode.

The Android reader disables pinch zoom to keep the reader layout stable; use the in-app text-size controls to adjust reading text. Light, sepia, and night themes are available.

## Features

- Import PDF, DOCX, TXT, and Markdown files, or drop a file into the page.
- Detect common chapter headings (Chapter, Part, Prologue, Epilogue, and related headings); documents without headings remain a single readable section.
- Navigate chapters from the sidebar and continue from saved reading progress. The desktop sidebar and reading pane scroll independently; on mobile, the chapter drawer scrolls independently while open. The mobile reader toolbar stays pinned at the top and can be hidden or shown by tapping the reading area.
- Open the app to a dark, cover-grid library with search and sorting. Switch between Library and History from the bottom navigation, or import books and change the reading theme from the options menu.
- Long-press a library book to mark all chapters read or unread, upload a custom cover, or delete the book. Its cover badge shows the number of unread chapters. Long-press a chapter in the reader's chapter list to mark that chapter read or unread; finished chapters are marked automatically as you read.
- History groups recently opened books by day and shows the last chapter and reading time. Remove an entry from history without deleting its book.
- Read in a focused, full-screen mobile layout with a pinned toolbar, chapter list, text-size controls, and a bottom chapter-progress and reading-time bar. Use the reader's back arrow to return to the library.
- On mobile, follow chapter progress and estimated remaining reading time in the bottom reader bar (estimated at 200 words per minute); the meter resets at each new chapter.
- Adjust text size and switch between light, sepia, and night reading themes.
- Keep imported text and reading progress in this browser's local storage. Documents are processed in your browser and are not uploaded to a server.

PDFs made from scanned images do not contain selectable text and are not supported yet. Browser storage has size limits; very large documents may not be saved.
