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
- Show the current chapter number at each chapter opening and mark the finished and next chapters at each chapter end.
- Navigate chapters from the sidebar and continue from saved reading progress. The desktop sidebar and reading pane scroll independently; on mobile, the chapter drawer scrolls independently while open. The mobile reader toolbar stays pinned at the top and can be hidden or shown by tapping the reading area.
- Open the app to a dark, cover-grid library with search and sorting. Switch between Library and History from the bottom navigation, or import books and change the reading theme from the options menu.
- Add or import a book directly from the floating Add button at the bottom of the Library.
- Keep the library header, category filters, and Library/History navigation fixed while scrolling the book list, even when the library contains many books.
- Create, rename, and delete library categories, assign or remove categories using the long-press book actions, and filter the library by category. Book overviews show assigned categories without editable controls. Removing a category never removes its books.
- Open a book from the library to view its title, cover, chapter list, and reading status before entering the reader. Choose a chapter directly or use Resume to return to the saved reading position. The reader back button and Android back navigation return to the chapter overview first.
- Long-press a library book to mark all chapters read or unread, upload a custom cover, or delete the book. Its cover badge shows the number of unread chapters. Long-press a chapter in the reader's chapter list to mark that chapter read or unread; finished chapters are marked automatically as you read.
- History groups recently opened books by day, with the most recently read book at the top, and shows the last chapter and reading time. Search history from its header and remove an entry without deleting its book.
- Read in a focused, full-screen mobile layout with a pinned toolbar, chapter list, text-size controls, and a bottom chapter-progress and reading-time bar. Use the reader's back arrow to return to the chapter overview, then back again to the library.
- On mobile, follow chapter progress and estimated remaining reading time in the bottom reader bar (estimated at 200 words per minute); the meter resets at each new chapter.
- Adjust text size and switch between light, sepia, and night reading themes.
- Keep imported text and reading progress in this browser's local storage. Documents are processed in your browser and are not uploaded to a server.

PDFs made from scanned images do not contain selectable text and are not supported yet. Browser storage has size limits; very large documents may not be saved.
