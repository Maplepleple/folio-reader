const STORAGE_KEY = "folio-library-v1";
const ACTIVE_BOOK_KEY = "folio-active-book";
const LIBRARY_SORT_KEY = "folio-library-sort";
const THEME_KEY = "folio-theme";
const FONT_KEY = "folio-font-size";

const sampleBook = {
  id: "folio-sample",
  title: "The Last Lighthouse",
  author: "A short story for a quieter evening",
  source: "Folio original",
  chapters: [
    {
      title: "The keeper's window",
      content: [
        "On the first night the light went out, Mara was making tea. She watched the dark sweep across the water and waited for the old machinery to catch its breath. It did not.",
        "Beyond the glass, the sea went on being itself: patient, immense, untroubled by the small human promise that a lamp on a cliff could keep anyone safe. Mara set down her cup and climbed the spiral stairs.",
        "At the top, the lamp was cold. In its polished brass she saw her own face, older than she expected, and behind it a whole dark coastline waiting for morning."
      ]
    },
    {
      title: "A light in the fog",
      content: [
        "By dawn, a boat had found its way into the cove. Its sail hung in torn ribbons, and a young man stood at the bow with one hand raised against the mist. Mara took the winding key from its hook.",
        "The boy told her he had followed the shore by listening. Bells from the harbor, gulls above the rocks, the hush of water where the cliffs bent inward. He had not needed a lamp, only a reason to keep going.",
        "That afternoon they opened the lantern room together. Dust turned slowly in the sun, and the great glass eye gave back a small, stubborn brightness."
      ]
    },
    {
      title: "The shore remembers",
      content: [
        "The light returned one careful turn at a time. It did not reach as far as it once had, but a fishing boat blinked its thanks from the horizon, and Mara felt something loosen in her chest.",
        "After that, the young man came back each spring. He brought stories from the places the sea had carried him, and Mara kept the lamp turning through storms and clear nights alike.",
        "Years later, people would say the lighthouse never went dark. Mara knew better. Some nights the light faltered. Some nights it was someone else's turn to tend it."
      ]
    }
  ],
  progress: 0
};

const elements = {
  input: document.querySelector("#file-input"),
  importButton: document.querySelector("#import-button"),
  sidebarToggle: document.querySelector("#sidebar-toggle-button"),
  workspace: document.querySelector(".workspace"),
  mainContent: document.querySelector(".main-content"),
  sidebarImport: document.querySelector("#sidebar-import-button"),
  library: document.querySelector("#library-list"),
  bookCount: document.querySelector("#book-count"),
  mobileLibraryToggle: document.querySelector("#mobile-library-toggle"),
  mobileLibraryDrawer: document.querySelector("#mobile-library-drawer"),
  mobileLibraryBackdrop: document.querySelector("#mobile-library-backdrop"),
  mobileLibraryClose: document.querySelector("#mobile-library-close"),
  mobileLibraryList: document.querySelector("#mobile-library-list"),
  mobileBookCount: document.querySelector("#mobile-book-count"),
  mobileLibraryTheme: document.querySelector("#mobile-library-theme"),
  librarySort: document.querySelector("#library-sort"),
  mobileLibraryImport: document.querySelector("#mobile-library-import"),
  chapterList: document.querySelector("#chapter-list"),
  chapterCount: document.querySelector("#chapter-count"),
  chapterBookTitle: document.querySelector("#chapter-book-title"),
  chapterReadingTitle: document.querySelector("#chapter-reading-title"),
  chapterReadingTime: document.querySelector("#chapter-reading-time"),
  chapterReadingTrack: document.querySelector(".chapter-reading-track"),
  chapterReadingFill: document.querySelector("#chapter-reading-fill"),
  currentChapterTitle: document.querySelector("#current-chapter-title"),
  mobileCurrentChapterTitle: document.querySelector("#mobile-current-chapter-title"),
  chapterMenuToggle: document.querySelector("#chapter-menu-toggle"),
  chapterDrawerClose: document.querySelector("#chapter-drawer-close"),
  chapterDrawerBackdrop: document.querySelector("#chapter-drawer-backdrop"),
  sidebar: document.querySelector(".sidebar"),
  title: document.querySelector("#book-title"),
  coverTitle: document.querySelector("#cover-title"),
  coverAuthor: document.querySelector("#cover-author"),
  byline: document.querySelector("#book-byline"),
  breadcrumb: document.querySelector("#breadcrumb-title"),
  content: document.querySelector("#book-content"),
  progressFill: document.querySelector("#progress-fill"),
  progressLabel: document.querySelector("#progress-label"),
  readingPosition: document.querySelector("#reading-position"),
  resumeButton: document.querySelector("#resume-button"),
  resumeLabel: document.querySelector("#resume-label"),
  toast: document.querySelector("#toast"),
  dropOverlay: document.querySelector("#drop-overlay"),
  themeButton: document.querySelector("#theme-button"),
  increaseFont: document.querySelector("#increase-font"),
  decreaseFont: document.querySelector("#decrease-font")
};

let books = loadBooks();
let activeBookId = loadActiveBookId();
let librarySort = loadLibrarySort();
let saveTimer;
let toastTimer;
let scrollFrame = false;
let fontSize = Number(localStorage.getItem(FONT_KEY)) || 17;

function loadBooks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) throw new Error("Saved library has an invalid format.");
    const validBooks = saved.filter(book => book && typeof book.id === "string" &&
      typeof book.title === "string" && Array.isArray(book.chapters) &&
      book.chapters.every(chapter => chapter && typeof chapter.title === "string" && Array.isArray(chapter.content)));
    if (validBooks.length !== saved.length) throw new Error("One or more saved books could not be read.");
    return [sampleBook, ...validBooks.filter(book => book.id !== sampleBook.id).map(book => ({
      ...book,
      addedAt: Number(book.addedAt) || 0,
      lastReadAt: Number(book.lastReadAt) || 0
    }))];
  } catch (error) {
    console.error("Could not load the saved library.", error);
    return [sampleBook];
  }
}

function loadLibrarySort() {
  try {
    const savedSort = localStorage.getItem(LIBRARY_SORT_KEY);
    return ["last-read", "date-added", "alphabetical"].includes(savedSort) ? savedSort : "last-read";
  } catch (error) {
    console.error("Could not restore the library sort preference.", error);
    return "last-read";
  }
}

function loadSidebarCollapsed() {
  try {
    return localStorage.getItem("folio-sidebar-collapsed") === "true";
  } catch (error) {
    console.error("Could not restore the sidebar preference.", error);
    return false;
  }
}

function setSidebarCollapsed(collapsed) {
  elements.workspace.classList.toggle("sidebar-collapsed", collapsed);
  elements.sidebarToggle.setAttribute("aria-expanded", String(!collapsed));
  elements.sidebarToggle.setAttribute("aria-label", collapsed ? "Show chapter sidebar" : "Hide chapter sidebar");
  elements.sidebarToggle.title = collapsed ? "Show chapter sidebar" : "Hide chapter sidebar";
  try {
    localStorage.setItem("folio-sidebar-collapsed", String(collapsed));
  } catch (error) {
    console.error("Could not save the sidebar preference.", error);
    showToast("Couldn't save the sidebar setting.");
  }
}

function sortedBooks() {
  return [...books].sort((a, b) => {
    if (librarySort === "alphabetical") return a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
    const field = librarySort === "date-added" ? "addedAt" : "lastReadAt";
    return (Number(b[field]) || 0) - (Number(a[field]) || 0) || a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
  });
}

function activeBook() {
  return books.find(book => book.id === activeBookId) || books[0];
}

function openLibrary() {
  closeChapterMenu();
  renderMobileLibrary();
  elements.mobileLibraryToggle.setAttribute("aria-expanded", "true");
  elements.mobileLibraryToggle.setAttribute("aria-label", "Library open");
  elements.mobileLibraryDrawer.setAttribute("aria-hidden", "false");
  elements.mobileLibraryBackdrop.classList.add("visible");
  elements.mobileLibraryDrawer.classList.add("visible");
  document.body.classList.add("mobile-library-open");
  elements.mobileLibraryClose.focus();
}

function closeLibrary({ restoreFocus = true } = {}) {
  elements.mobileLibraryToggle.setAttribute("aria-expanded", "false");
  elements.mobileLibraryToggle.setAttribute("aria-label", "Open your library");
  elements.mobileLibraryDrawer.setAttribute("aria-hidden", "true");
  elements.mobileLibraryBackdrop.classList.remove("visible");
  elements.mobileLibraryDrawer.classList.remove("visible");
  document.body.classList.remove("mobile-library-open");
  if (restoreFocus) elements.mobileLibraryToggle.focus();
}

function loadActiveBookId() {
  try {
    const savedId = localStorage.getItem(ACTIVE_BOOK_KEY);
    return books.some(book => book.id === savedId) ? savedId : books[0].id;
  } catch (error) {
    console.error("Could not restore the last opened book.", error);
    return books[0].id;
  }
}

function saveBooks() {
  try {
    const book = activeBook();
    book.lastReadAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books.filter(book => book.id !== sampleBook.id)));
    localStorage.setItem(ACTIVE_BOOK_KEY, activeBookId);
    document.querySelector(".save-status").setAttribute("aria-label", "Reading progress saved on this device");
  } catch (error) {
    console.error("Could not save your library.", error);
    showToast("Couldn't save this book. It may be too large for browser storage.");
  }
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function render() {
  const book = activeBook();
  elements.title.textContent = book.title;
  elements.coverTitle.textContent = book.title.toUpperCase();
  elements.coverAuthor.textContent = book.source === "Folio original" ? "A FOLIO ORIGINAL" : book.source || "YOUR BOOK";
  elements.byline.textContent = book.author || "Imported book";
  elements.breadcrumb.textContent = book.title;
  document.title = `${book.title} — Folio`;
  elements.bookCount.textContent = String(books.length);
  elements.mobileBookCount.textContent = String(books.length);
  elements.librarySort.value = librarySort;
  elements.chapterCount.textContent = `${book.chapters.length} ${book.chapters.length === 1 ? "chapter" : "chapters"}`;
  elements.chapterBookTitle.textContent = book.title;

  elements.library.innerHTML = books.map(item => `
    <button class="library-item ${item.id === book.id ? "active" : ""}" type="button" data-book-id="${safeText(item.id)}" aria-current="${item.id === book.id ? "true" : "false"}">
      <span class="mini-cover" aria-hidden="true"><span class="mini-sun"></span></span>
      <span><span class="library-item-title">${safeText(item.title)}</span><span class="library-item-subtitle">${safeText(item.source || "Your book")}</span></span>
    </button>`).join("");
  renderMobileLibrary();

  elements.chapterList.innerHTML = book.chapters.map((chapter, index) => `
    <button class="chapter-link" type="button" data-chapter-id="chapter-${index}" aria-current="false">
      <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
      <span>${safeText(chapter.title)}</span>
      <span class="chapter-current-badge">READING</span>
    </button>`).join("");

  elements.content.innerHTML = book.chapters.map((chapter, index) => `
    <section class="chapter-section" id="chapter-${index}" data-chapter-index="${index}" data-word-count="${chapter.content.join(" ").trim().split(/\s+/).filter(Boolean).length}">
      <span class="chapter-kicker">${index === 0 && book.chapters.length === 1 ? "YOUR BOOK" : `CHAPTER ${String(index + 1).padStart(2, "0")}`}</span>
      <h2>${safeText(chapter.title)}</h2>
      ${chapter.content.map(paragraph => `<p>${safeText(paragraph)}</p>`).join("")}
    </section>`).join("");

  const percent = Math.round((Number(book.progress) || 0) * 100);
  elements.progressFill.style.width = `${percent}%`;
  elements.progressLabel.textContent = `${percent}%`;
  elements.resumeLabel.textContent = percent > 0 ? "Continue reading" : "Start reading";
  elements.readingPosition.textContent = percent > 0 ? `You're ${percent}% of the way through` : "Ready when you are";
  document.documentElement.style.setProperty("--reader-font-size", `${fontSize}px`);
  updateActiveChapter();
}

function renderMobileLibrary() {
  elements.mobileBookCount.textContent = String(books.length);
  elements.mobileLibraryList.innerHTML = sortedBooks().map(item => {
    const percent = Math.round(Math.max(0, Math.min(1, Number(item.progress) || 0)) * 100);
    return `
      <button class="mobile-library-book ${item.id === activeBookId ? "active" : ""}" type="button" data-mobile-book-id="${safeText(item.id)}" aria-current="${item.id === activeBookId ? "true" : "false"}">
        <span class="mobile-library-cover" aria-hidden="true"><span></span></span>
        <span class="mobile-library-book-details">
          <span class="mobile-library-book-title">${safeText(item.title)}</span>
          <span class="mobile-library-book-source">${safeText(item.source || "Your book")}</span>
          <span class="mobile-library-progress" role="progressbar" aria-label="Reading progress for ${safeText(item.title)}" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
            <span class="mobile-library-progress-fill" style="width: ${percent}%"></span>
          </span>
          <span class="mobile-library-progress-label">${percent > 0 ? `${percent}% read` : "Not started"}</span>
        </span>
        ${item.id === activeBookId ? '<span class="mobile-library-reading-badge">OPEN</span>' : ""}
      </button>`;
  }).join("");
}

function updateActiveChapter() {
  const sections = [...elements.content.querySelectorAll(".chapter-section")];
  if (!sections.length) return;
  const target = window.matchMedia("(min-width: 701px)").matches
    ? elements.mainContent.getBoundingClientRect().top + elements.mainContent.clientHeight * 0.37
    : window.innerHeight * 0.37;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= target) current = section;
    else break;
  }
  if (current === sections[0] && sections[0].getBoundingClientRect().top > target) {
    current = sections.reduce((nearest, section) =>
      Math.abs(section.getBoundingClientRect().top - target) < Math.abs(nearest.getBoundingClientRect().top - target)
        ? section
        : nearest
    );
  }
  const currentTitle = activeBook().chapters[Number(current.dataset.chapterIndex)]?.title || current.querySelector("h2").textContent;
  const chapterIndex = Number(current.dataset.chapterIndex);
  const currentRect = current.getBoundingClientRect();
  const nextSection = sections[chapterIndex + 1];
  const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
  const scrollOrigin = usesReaderPane ? elements.mainContent.getBoundingClientRect().top : 0;
  const scrollPosition = usesReaderPane ? elements.mainContent.scrollTop : window.scrollY;
  const chapterStart = currentRect.top - scrollOrigin + scrollPosition;
  const chapterEnd = nextSection
    ? nextSection.getBoundingClientRect().top - scrollOrigin + scrollPosition
    : currentRect.bottom - scrollOrigin + scrollPosition;
  const chapterProgress = Math.max(0, Math.min(1,
    (scrollPosition - chapterStart) / Math.max(chapterEnd - chapterStart, 1)
  ));
  const chapterPercent = Math.round(chapterProgress * 100);
  const wordCount = Number(current.dataset.wordCount) || 0;
  const minutesLeft = Math.ceil(wordCount * (1 - chapterProgress) / 200);
  const chapterTitle = activeBook().chapters[chapterIndex]?.title || current.querySelector("h2").textContent;
  elements.chapterReadingTitle.textContent = `Chapter ${String(chapterIndex + 1).padStart(2, "0")} · ${chapterTitle}`;
  elements.chapterReadingTime.textContent = chapterProgress >= 1
    ? "Chapter complete"
    : `${Math.max(minutesLeft, 1)} min left`;
  elements.chapterReadingTrack.setAttribute("aria-valuenow", String(chapterPercent));
  elements.chapterReadingTrack.setAttribute("aria-valuetext", `${chapterPercent}% complete`);
  elements.chapterReadingFill.style.width = `${chapterPercent}%`;
  elements.currentChapterTitle.textContent = currentTitle;
  elements.mobileCurrentChapterTitle.textContent = currentTitle;
  elements.chapterMenuToggle.setAttribute("aria-label", `Toggle chapter menu. Currently reading: ${currentTitle}`);
  elements.chapterList.querySelectorAll(".chapter-link").forEach(link => {
    const active = link.dataset.chapterId === current.id;
    link.classList.toggle("active", active);
    link.setAttribute("aria-current", active ? "location" : "false");
  });
}

function closeChapterMenu() {
  elements.sidebar.classList.remove("chapters-open");
  elements.chapterMenuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("chapter-menu-open");
  document.documentElement.classList.remove("chapter-menu-open");
}

function updateProgress() {
  scrollFrame = false;
  const book = activeBook();
  const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
  const scrollContainer = usesReaderPane ? elements.mainContent : document.documentElement;
  const scrollable = scrollContainer.scrollHeight - (usesReaderPane ? elements.mainContent.clientHeight : window.innerHeight);
  const scrollPosition = usesReaderPane ? elements.mainContent.scrollTop : window.scrollY;
  const progress = scrollable > 0 ? Math.max(0, Math.min(1, scrollPosition / scrollable)) : 0;
  book.progress = progress;
  book.lastReadAt = Date.now();
  const percent = Math.round(progress * 100);
  elements.progressFill.style.width = `${percent}%`;
  elements.progressLabel.textContent = `${percent}%`;
  elements.resumeLabel.textContent = percent > 0 ? "Continue reading" : "Start reading";
  elements.readingPosition.textContent = percent > 0 ? `You're ${percent}% of the way through` : "Ready when you are";
  renderMobileLibrary();
  updateActiveChapter();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveBooks, 500);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 3200);
}

function goToProgress() {
  const book = activeBook();
  const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
  const scrollContainer = usesReaderPane ? elements.mainContent : document.documentElement;
  const scrollable = scrollContainer.scrollHeight - (usesReaderPane ? elements.mainContent.clientHeight : window.innerHeight);
  if ((Number(book.progress) || 0) > 0 && scrollable > 0) {
    if (usesReaderPane) elements.mainContent.scrollTo({ top: scrollable * book.progress, behavior: "smooth" });
    else window.scrollTo({ top: scrollable * book.progress, behavior: "smooth" });
  } else {
    const firstChapter = document.querySelector("#chapter-0");
    if (firstChapter) scrollToChapter(firstChapter);
  }
}

function scrollToChapter(section) {
  if (window.matchMedia("(min-width: 701px)").matches) {
    const mainTop = elements.mainContent.getBoundingClientRect().top;
    const sectionTop = section.getBoundingClientRect().top;
    elements.mainContent.scrollTo({
      top: elements.mainContent.scrollTop + sectionTop - mainTop - 20,
      behavior: "smooth"
    });
  } else {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function activateBook(bookId) {
  if (bookId === activeBookId) return;
  const previousBook = activeBook();
  previousBook.lastReadAt = Date.now();
  activeBookId = bookId;
  activeBook().lastReadAt = Date.now();
  render();
  saveBooks();
  if (window.matchMedia("(min-width: 701px)").matches) elements.mainContent.scrollTop = 0;
  else window.scrollTo(0, 0);
  requestAnimationFrame(() => {
    const book = activeBook();
    const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
    const scrollable = usesReaderPane
      ? elements.mainContent.scrollHeight - elements.mainContent.clientHeight
      : document.documentElement.scrollHeight - window.innerHeight;
    if (book.progress && scrollable > 0) {
      if (usesReaderPane) elements.mainContent.scrollTop = scrollable * book.progress;
      else window.scrollTo(0, scrollable * book.progress);
    }
  });
}

function detectChapters(text) {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  const headingPattern = /^\s*(?:(?:chapter|chap\.?)\s+(?:(?:\d+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten)(?:\s*[:.\-–—]\s*|\s+)?(?:.*)?)|(?:part|book)\s+(?:\d+|[ivxlcdm]+|one|two|three|four|five|six|seven|eight|nine|ten)(?:\s*[:.\-–—]\s*|\s+)?(?:.*)|prologue|epilogue|foreword|preface|afterword|introduction|conclusion)\s*$/i;
  const headings = [];
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (trimmed && trimmed.length < 100 && headingPattern.test(trimmed)) headings.push({ index, title: trimmed });
  });

  if (!headings.length) {
    const paragraphs = text.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
    return [{ title: "Full text", content: paragraphs.length ? paragraphs : [text.trim()] }];
  }

  const result = [];
  const before = lines.slice(0, headings[0].index).join("\n").trim();
  if (before) result.push({ title: "Introduction", content: splitParagraphs(before) });
  headings.forEach((heading, index) => {
    const end = index + 1 < headings.length ? headings[index + 1].index : lines.length;
    const content = splitParagraphs(lines.slice(heading.index + 1, end).join("\n"));
    result.push({ title: heading.title, content: content.length ? content : [""] });
  });
  return result;
}

function splitParagraphs(text) {
  return text.replace(/[ \t]+\n/g, "\n").split(/\n\s*\n/).map(part => part.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
}

async function loadScript(url) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${url}"]`);
    if (existing?.dataset.loaded === "true") return resolve();
    if (existing) {
      existing.addEventListener("load", resolve, { once: true });
      existing.addEventListener("error", () => reject(new Error("A document reader library could not be loaded.")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = url;
    script.async = true;
    script.onload = () => { script.dataset.loaded = "true"; resolve(); };
    script.onerror = () => { script.remove(); reject(new Error("A document reader library could not be loaded. Check your internet connection and try again.")); };
    document.head.append(script);
  });
}

async function readPdf(file) {
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
  if (!window.pdfjsLib) throw new Error("PDF reader could not be initialized.");
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const data = new Uint8Array(await file.arrayBuffer());
  const pdf = await window.pdfjsLib.getDocument({ data }).promise;
  const pages = [];
  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const text = await page.getTextContent();
    let lastY = null;
    const lines = [];
    for (const item of text.items) {
      if (!("str" in item)) continue;
      const y = item.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 3) {
        const gap = Math.abs(y - lastY);
        lines.push(gap > Math.max(12, (item.height || 10) * 1.5) ? "\n\n" : "\n");
      }
      else if (lines.length && !lines[lines.length - 1].endsWith("\n")) lines.push(" ");
      lines.push(item.str);
      lastY = y;
    }
    pages.push(lines.join(""));
  }
  const result = pages.join("\n\n").trim();
  if (!result) throw new Error("This PDF has no selectable text. Scanned pages need OCR, which Folio does not support yet.");
  return result;
}

async function readDocx(file) {
  await loadScript("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js");
  if (!window.mammoth) throw new Error("Word document reader could not be initialized.");
  const result = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  if (!result.value.trim()) throw new Error("No readable text was found in this Word document.");
  return result.value;
}

async function importFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  let text;
  try {
    if (extension === "pdf") text = await readPdf(file);
    else if (extension === "docx") text = await readDocx(file);
    else if (["txt", "md"].includes(extension)) text = await file.text();
    else throw new Error("Choose a PDF, Word (.docx), text (.txt), or Markdown (.md) file.");
    if (!text.trim()) throw new Error("This file appears to be empty.");

    const title = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Untitled book";
    const chapters = detectChapters(text);
    const book = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      author: "Imported from your device",
      source: extension.toUpperCase(),
      chapters,
      progress: 0,
      addedAt: Date.now(),
      lastReadAt: Date.now()
    };
    books.push(book);
    activeBookId = book.id;
    saveBooks();
    render();
    if (window.matchMedia("(min-width: 701px)").matches) elements.mainContent.scrollTop = 0;
    else window.scrollTo(0, 0);
    showToast(`“${title}” is ready to read.`);
  } catch (error) {
    console.error("Could not import document.", error);
    showToast(error.message || "Couldn't read this file. Please try another document.");
  }
}

function chooseFile() {
  elements.input.click();
}

elements.importButton.addEventListener("click", chooseFile);
elements.sidebarImport.addEventListener("click", chooseFile);
elements.input.addEventListener("change", event => {
  const [file] = event.target.files;
  if (file) importFile(file);
  event.target.value = "";
});
elements.library.addEventListener("click", event => {
  const button = event.target.closest("[data-book-id]");
  if (button) activateBook(button.dataset.bookId);
});
elements.mobileLibraryToggle.addEventListener("click", () => {
  const isExpanded = elements.mobileLibraryToggle.getAttribute("aria-expanded") === "true";
  if (isExpanded) closeLibrary();
  else openLibrary();
});
elements.mobileLibraryClose.addEventListener("click", () => closeLibrary());
elements.mobileLibraryBackdrop.addEventListener("click", () => closeLibrary());
elements.mobileLibraryImport.addEventListener("click", () => {
  closeLibrary({ restoreFocus: false });
  chooseFile();
});
elements.librarySort.addEventListener("change", () => {
  librarySort = elements.librarySort.value;
  try {
    localStorage.setItem(LIBRARY_SORT_KEY, librarySort);
  } catch (error) {
    console.error("Could not save the library sort preference.", error);
    showToast("Couldn't save your sort preference.");
  }
  renderMobileLibrary();
});
elements.mobileLibraryList.addEventListener("click", event => {
  const button = event.target.closest("[data-mobile-book-id]");
  if (!button) return;
  const bookId = button.dataset.mobileBookId;
  if (bookId !== activeBookId) activateBook(bookId);
  closeLibrary({ restoreFocus: false });
});
elements.sidebarToggle.addEventListener("click", () => {
  const isCollapsed = elements.workspace.classList.contains("sidebar-collapsed");
  setSidebarCollapsed(!isCollapsed);
});
elements.chapterList.addEventListener("click", event => {
  const button = event.target.closest("[data-chapter-id]");
  if (button) {
    const section = document.getElementById(button.dataset.chapterId);
    if (section) scrollToChapter(section);
    closeChapterMenu();
  }
});
elements.chapterMenuToggle.addEventListener("click", () => {
  const isExpanded = elements.chapterMenuToggle.getAttribute("aria-expanded") === "true";
  elements.chapterMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
  elements.sidebar.classList.toggle("chapters-open", !isExpanded);
  const lockReader = !isExpanded && window.matchMedia("(max-width: 700px)").matches;
  document.body.classList.toggle("chapter-menu-open", lockReader);
  document.documentElement.classList.toggle("chapter-menu-open", lockReader);
});
elements.chapterDrawerClose.addEventListener("click", closeChapterMenu);
elements.chapterDrawerBackdrop.addEventListener("click", closeChapterMenu);
elements.mainContent.addEventListener("click", event => {
  if (!window.matchMedia("(max-width: 700px)").matches ||
      event.target.closest("button, a, input, select, textarea, .reader-toolbar")) return;
  document.body.classList.toggle("reader-controls-hidden");
});
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && elements.chapterMenuToggle.getAttribute("aria-expanded") === "true") {
    closeChapterMenu();
    elements.chapterMenuToggle.focus();
  }
  if (event.key === "Escape" && elements.mobileLibraryToggle.getAttribute("aria-expanded") === "true") {
    closeLibrary();
  }
});
elements.resumeButton.addEventListener("click", goToProgress);
function scheduleProgressUpdate() {
  if (!scrollFrame) {
    scrollFrame = true;
    requestAnimationFrame(updateProgress);
  }
}
window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
elements.mainContent.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
window.addEventListener("resize", () => {
  updateActiveChapter();
  if (window.matchMedia("(min-width: 701px)").matches) {
    document.body.classList.remove("reader-controls-hidden");
    if (elements.chapterMenuToggle.getAttribute("aria-expanded") === "true") closeChapterMenu();
  }
});

elements.themeButton.addEventListener("click", () => {
  cycleTheme();
});
elements.mobileLibraryTheme.addEventListener("click", () => {
  cycleTheme();
});

function cycleTheme() {
  const themes = ["", "theme-sepia", "theme-dark"];
  const current = document.body.classList.contains("theme-sepia") ? 1
    : document.body.classList.contains("theme-dark") ? 2 : 0;
  const next = themes[(current + 1) % themes.length];
  document.body.classList.remove("theme-sepia", "theme-dark");
  document.documentElement.classList.remove("theme-sepia", "theme-dark");
  if (next) {
    document.body.classList.add(next);
    document.documentElement.classList.add(next);
  }
  localStorage.setItem(THEME_KEY, next || "light");
  showToast(`${next === "theme-sepia" ? "Sepia" : next === "theme-dark" ? "Night" : "Light"} reading theme`);
}
elements.increaseFont.addEventListener("click", () => {
  fontSize = Math.min(25, fontSize + 1);
  localStorage.setItem(FONT_KEY, String(fontSize));
  document.documentElement.style.setProperty("--reader-font-size", `${fontSize}px`);
});
elements.decreaseFont.addEventListener("click", () => {
  fontSize = Math.max(13, fontSize - 1);
  localStorage.setItem(FONT_KEY, String(fontSize));
  document.documentElement.style.setProperty("--reader-font-size", `${fontSize}px`);
});

let dragCounter = 0;
window.addEventListener("dragenter", event => {
  event.preventDefault();
  dragCounter++;
  elements.dropOverlay.classList.add("visible");
});
window.addEventListener("dragover", event => event.preventDefault());
window.addEventListener("dragleave", event => {
  event.preventDefault();
  dragCounter = Math.max(0, dragCounter - 1);
  if (dragCounter === 0) elements.dropOverlay.classList.remove("visible");
});
window.addEventListener("drop", event => {
  event.preventDefault();
  dragCounter = 0;
  elements.dropOverlay.classList.remove("visible");
  const [file] = event.dataTransfer.files;
  if (file) importFile(file);
});

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme === "theme-sepia" || savedTheme === "theme-dark") {
  document.body.classList.add(savedTheme);
  document.documentElement.classList.add(savedTheme);
}
setSidebarCollapsed(loadSidebarCollapsed());
window.addEventListener("beforeunload", saveBooks);
render();
if (activeBook().progress > 0) {
  requestAnimationFrame(() => {
    const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
    const scrollable = usesReaderPane
      ? elements.mainContent.scrollHeight - elements.mainContent.clientHeight
      : document.documentElement.scrollHeight - window.innerHeight;
    if (usesReaderPane) elements.mainContent.scrollTop = scrollable * activeBook().progress;
    else window.scrollTo(0, scrollable * activeBook().progress);
    updateActiveChapter();
  });
}
