const STORAGE_KEY = "folio-library-v1";
const ACTIVE_BOOK_KEY = "folio-active-book";
const LIBRARY_SORT_KEY = "folio-library-sort";
const CATEGORIES_KEY = "folio-categories-v1";
const THEME_KEY = "folio-theme";
const FONT_KEY = "folio-font-size";
const HIDDEN_SAMPLE_KEY = "folio-sample-hidden";

const sampleBook = {
  id: "folio-sample",
  title: "The Last Lighthouse",
  author: "A short story for a quieter evening",
  source: "Folio original",
  readChapters: [false, false, false],
  manualUnreadChapters: [false, false, false],
  currentChapterIndex: 0,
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
  appShell: document.querySelector(".app-shell"),
  libraryPage: document.querySelector(".library-page"),
  libraryPageList: document.querySelector("#library-page-list"),
  overview: document.querySelector("#book-overview"),
  overviewBack: document.querySelector("#overview-back-button"),
  overviewTheme: document.querySelector("#overview-theme-button"),
  overviewCover: document.querySelector("#overview-cover"),
  overviewCoverTitle: document.querySelector("#overview-cover-title"),
  overviewTitle: document.querySelector("#overview-title"),
  overviewAuthor: document.querySelector("#overview-author"),
  overviewSource: document.querySelector("#overview-source"),
  overviewProgress: document.querySelector("#overview-progress"),
  overviewChapterCount: document.querySelector("#overview-chapter-count"),
  overviewChapterList: document.querySelector("#overview-chapter-list"),
  overviewCategoryOptions: document.querySelector("#overview-category-options"),
  overviewResume: document.querySelector("#overview-resume-button"),
  overviewResumeLabel: document.querySelector("#overview-resume-label"),
  libraryPageCount: document.querySelector("#library-page-count"),
  libraryPageImport: document.querySelector("#library-import-button"),
  libraryPageTheme: document.querySelector("#library-theme-button"),
  librarySearchToggle: document.querySelector("#library-search-toggle"),
  librarySearchField: document.querySelector("#library-search-field"),
  librarySearchLabel: document.querySelector("#library-search-field .visually-hidden"),
  librarySearchInput: document.querySelector("#library-search-input"),
  libraryCategoriesButton: document.querySelector("#library-categories-button"),
  libraryCategories: document.querySelector("#library-categories"),
  categoryManager: document.querySelector("#category-manager"),
  categoryCreateForm: document.querySelector("#category-create-form"),
  newCategoryName: document.querySelector("#new-category-name"),
  categoryManagerList: document.querySelector("#category-manager-list"),
  categoryManagerEmpty: document.querySelector("#category-manager-empty"),
  categoryAssignmentDialog: document.querySelector("#category-assignment-dialog"),
  categoryAssignmentForm: document.querySelector("#category-assignment-form"),
  categoryAssignmentDescription: document.querySelector("#category-assignment-description"),
  categoryAssignmentEmpty: document.querySelector("#category-assignment-empty"),
  categoryAssignmentManage: document.querySelector("#category-assignment-manage"),
  categoryAssignmentList: document.querySelector("#category-assignment-list"),
  categoryAssignmentSave: document.querySelector("#category-assignment-save"),
  librarySortToggle: document.querySelector("#library-sort-toggle"),
  libraryMoreToggle: document.querySelector("#library-more-toggle"),
  libraryMoreMenu: document.querySelector("#library-more-menu"),
  libraryEmptyState: document.querySelector("#library-empty-state"),
  libraryTabs: [...document.querySelectorAll("[data-library-tab]")],
  libraryBottomNav: document.querySelector(".library-bottom-nav"),
  librarySelectionBar: document.querySelector("#library-selection-bar"),
  librarySelectionCount: document.querySelector("#library-selection-count"),
  librarySelectionClose: document.querySelector("#library-selection-close"),
  coverInput: document.querySelector("#cover-file-input"),
  input: document.querySelector("#file-input"),
  importButton: document.querySelector("#import-button"),
  sidebarToggle: document.querySelector("#sidebar-toggle-button"),
  workspace: document.querySelector(".workspace"),
  mainContent: document.querySelector(".main-content"),
  sidebarImport: document.querySelector("#sidebar-import-button"),
  library: document.querySelector("#library-list"),
  bookCount: document.querySelector("#book-count"),
  mobileLibraryToggle: document.querySelector("#mobile-library-toggle"),
  librarySort: document.querySelector("#library-sort"),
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
  chapterActionMenu: document.querySelector("#chapter-action-menu"),
  sidebar: document.querySelector(".sidebar"),
  title: document.querySelector("#book-title"),
  readerBookTitle: document.querySelector("#reader-book-title"),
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
  readerThemeButton: document.querySelector("#reader-theme-button"),
  readerSaveButton: document.querySelector("#reader-save-button"),
  readerFontToggle: document.querySelector("#reader-font-toggle"),
  readerFontPopover: document.querySelector("#reader-font-popover"),
  decreaseFontDesktop: document.querySelector("#decrease-font-desktop"),
  increaseFontDesktop: document.querySelector("#increase-font-desktop"),
  increaseFont: document.querySelector("#increase-font"),
  decreaseFont: document.querySelector("#decrease-font")
};

let books = loadBooks();
let activeBookId = loadActiveBookId();
let librarySort = loadLibrarySort();
let navigationState = null;
let saveTimer;
let toastTimer;
let scrollFrame = false;
let fontSize = Number(localStorage.getItem(FONT_KEY)) || 17;
let libraryTab = "library";
let returnLibraryTab = "library";
let librarySearchQuery = "";
let librarySearchOpen = false;
let categories = loadCategories();
let activeCategoryId = "";
let selectedBookIds = new Set();
let longPressTimer;
let suppressLibraryClick = false;
let suppressedLibraryBookId = "";
let suppressLibraryClickTimer;
let suppressChapterClick = false;
let suppressedChapterId = "";
let suppressChapterClickTimer;
let chapterActionIndex = -1;
let activeChapterLink = null;

function loadBooks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) throw new Error("Saved library has an invalid format.");
    const validBooks = saved.filter(book => book && typeof book.id === "string" &&
      typeof book.title === "string" && Array.isArray(book.chapters) &&
      book.chapters.every(chapter => chapter && typeof chapter.title === "string" && Array.isArray(chapter.content)));
    if (validBooks.length !== saved.length) throw new Error("One or more saved books could not be read.");
    const savedSample = validBooks.find(book => book.id === sampleBook.id);
    const restoredSample = savedSample ? {
      ...sampleBook,
      readChapters: sampleBook.chapters.map((_, index) =>
        Array.isArray(savedSample.readChapters) && savedSample.readChapters[index] === true
      ),
      manualUnreadChapters: sampleBook.chapters.map((_, index) =>
        Array.isArray(savedSample.manualUnreadChapters) && savedSample.manualUnreadChapters[index] === true
      ),
      currentChapterIndex: Math.max(0, Math.min(sampleBook.chapters.length - 1, Number(savedSample.currentChapterIndex) || 0)),
      lastReadAt: Number(savedSample.lastReadAt) || 0,
      progress: Math.max(0, Math.min(1, Number(savedSample.progress) || 0)),
      coverImage: typeof savedSample.coverImage === "string" &&
        /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(savedSample.coverImage) ? savedSample.coverImage : ""
    } : sampleBook;
    const restoredBooks = validBooks.filter(book => book.id !== sampleBook.id).map(book => ({
      ...book,
      addedAt: Number(book.addedAt) || 0,
      lastReadAt: Number(book.lastReadAt) || 0,
      currentChapterIndex: Math.max(0, Math.min(book.chapters.length - 1, Number(book.currentChapterIndex) || 0)),
      readChapters: book.chapters.map((_, index) => Array.isArray(book.readChapters) && book.readChapters[index] === true),
      manualUnreadChapters: book.chapters.map((_, index) =>
        Array.isArray(book.manualUnreadChapters) && book.manualUnreadChapters[index] === true
      ),
      coverImage: typeof book.coverImage === "string" &&
        /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(book.coverImage) ? book.coverImage : ""
    }));
    return [
      ...(localStorage.getItem(HIDDEN_SAMPLE_KEY) === "true" ? [] : [restoredSample]),
      ...restoredBooks
    ];
  } catch (error) {
    console.error("Could not load the saved library.", error);
    return [sampleBook];
  }
}

function suppressNextChapterClick(chapterId) {
  suppressChapterClick = true;
  suppressedChapterId = chapterId;
  clearTimeout(suppressChapterClickTimer);
  suppressChapterClickTimer = setTimeout(() => {
    suppressChapterClick = false;
    suppressedChapterId = "";
  }, 750);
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

function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATEGORIES_KEY) || "[]");
    if (!Array.isArray(saved) || !saved.every(category =>
      category && typeof category.id === "string" && typeof category.name === "string"
    )) throw new Error("Saved categories have an invalid format.");
    return saved.map(category => ({ id: category.id, name: category.name.trim() })).filter(category => category.name);
  } catch (error) {
    console.error("Could not load saved categories.", error);
    return [];
  }
}

function saveCategories() {
  try {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  } catch (error) {
    console.error("Could not save your categories.", error);
    showToast("Couldn't save your categories.");
    return false;
  }
  return true;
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
    const timeFor = book => librarySort === "date-added"
      ? Number(book.addedAt) || 0
      : Number(book.lastReadAt) || Number(book.addedAt) || 0;
    return timeFor(b) - timeFor(a) || a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
  });
}

function activeBook() {
  return books.find(book => book.id === activeBookId) || books[0] || sampleBook;
}

function unreadChapterCount(book) {
  return book.chapters.reduce((count, _, index) => count + (book.readChapters?.[index] === true ? 0 : 1), 0);
}

function setChapterReadState(book, chapterIndex, isRead, manual = false) {
  if (!Array.isArray(book.readChapters) || book.readChapters.length !== book.chapters.length) {
    book.readChapters = book.chapters.map((_, index) => book.readChapters?.[index] === true);
  }
  if (!Array.isArray(book.manualUnreadChapters) || book.manualUnreadChapters.length !== book.chapters.length) {
    book.manualUnreadChapters = book.chapters.map((_, index) => book.manualUnreadChapters?.[index] === true);
  }
  book.readChapters[chapterIndex] = isRead;
  if (manual) book.manualUnreadChapters[chapterIndex] = !isRead;
}

function closeLibraryMore() {
  elements.libraryMoreMenu.hidden = true;
  elements.libraryMoreToggle.setAttribute("aria-expanded", "false");
}

function closeReaderFontMenu() {
  elements.readerFontToggle.setAttribute("aria-expanded", "false");
  elements.readerFontPopover.hidden = true;
}

function updateLibrarySelection() {
  const selecting = selectedBookIds.size > 0;
  elements.librarySelectionBar.hidden = !selecting;
  elements.libraryPageImport.hidden = selecting || libraryTab !== "library";
  elements.libraryPageList.classList.toggle("selection-mode", selecting);
  elements.libraryBottomNav?.classList.toggle("selection-hidden", selecting);
  elements.librarySelectionCount.textContent = String(selectedBookIds.size);
  if (selecting) {
    elements.libraryMoreMenu.hidden = true;
    elements.libraryMoreToggle.setAttribute("aria-expanded", "false");
  }
}

function selectBook(bookId, additive = false) {
  if (!additive) selectedBookIds.clear();
  selectedBookIds.add(bookId);
  renderLibraryPage();
  updateLibrarySelection();
}

function suppressNextLibraryClick(bookId) {
  suppressLibraryClick = true;
  suppressedLibraryBookId = bookId;
  clearTimeout(suppressLibraryClickTimer);
  suppressLibraryClickTimer = setTimeout(() => {
    suppressLibraryClick = false;
    suppressedLibraryBookId = "";
  }, 750);
}

function closeChapterActionMenu() {
  elements.chapterActionMenu.hidden = true;
  chapterActionIndex = -1;
}

function openChapterActionMenu(button) {
  const index = Number(button.dataset.chapterId.replace("chapter-", ""));
  if (!Number.isInteger(index) || !activeBook().chapters[index]) return;
  chapterActionIndex = index;
  const isRead = activeBook().readChapters?.[index] === true;
  elements.chapterActionMenu.querySelector("[data-chapter-action='read']").hidden = isRead;
  elements.chapterActionMenu.querySelector("[data-chapter-action='unread']").hidden = !isRead;
  elements.chapterActionMenu.style.left = `${Math.max(12, Math.min(button.getBoundingClientRect().left, window.innerWidth - 210))}px`;
  elements.chapterActionMenu.style.top = `${Math.max(12, Math.min(button.getBoundingClientRect().top, window.innerHeight - 110))}px`;
  elements.chapterActionMenu.hidden = false;
}

function setNavigationState(screen, bookId = activeBookId, tab = libraryTab, replace = false) {
  const state = { folio: true, screen, bookId, tab };
  if (replace) history.replaceState(state, "", location.href);
  else history.pushState(state, "", location.href);
  navigationState = state;
}

function showLibrary(tab = returnLibraryTab, navigationMode = "replace") {
  closeChapterMenu();
  closeReaderFontMenu();
  closeChapterActionMenu();
  selectedBookIds.clear();
  updateLibrarySelection();
  libraryTab = tab;
  returnLibraryTab = tab;
  librarySearchQuery = "";
  librarySearchOpen = false;
  elements.librarySearchField.hidden = true;
  elements.librarySearchToggle.setAttribute("aria-expanded", "false");
  elements.librarySearchInput.value = "";
  closeLibraryMore();
  renderLibraryPage();
  elements.appShell.classList.remove("reader-open");
  elements.appShell.classList.remove("book-overview-open");
  document.body.classList.remove("reader-controls-hidden");
  elements.mobileLibraryToggle.setAttribute("aria-label", "Back to your library");
  elements.mobileLibraryToggle.title = "Back to your library";
  document.title = "Folio — your reading room";
  window.scrollTo(0, 0);
  if (navigationMode !== "none") {
    setNavigationState("library", activeBookId, libraryTab, navigationMode === "replace");
  }
}

function goBackInApp() {
  if (navigationState?.screen === "library") return;
  if (history.state?.folio) history.back();
  else showLibrary(libraryTab, "replace");
}

function restoreNavigationState(state) {
  if (!state?.folio || !["library", "overview", "reader"].includes(state.screen)) {
    showLibrary(libraryTab, "replace");
    return;
  }
  const book = books.find(item => item.id === state.bookId);
  if (book) activeBookId = book.id;
  libraryTab = state.tab === "history" ? "history" : "library";
  returnLibraryTab = libraryTab;
  navigationState = state;
  if (state.screen === "reader" && book) {
    openBook(book.id, null, false);
  } else if (state.screen === "overview" && book) {
    showBookOverview(book.id, false);
  } else {
    showLibrary(libraryTab, "none");
  }
}

function loadActiveBookId() {
  try {
    const savedId = localStorage.getItem(ACTIVE_BOOK_KEY);
    return books.some(book => book.id === savedId) ? savedId : books[0]?.id || sampleBook.id;
  } catch (error) {
    console.error("Could not restore the last opened book.", error);
    return books[0]?.id || sampleBook.id;
  }
}

function saveBooks() {
  try {
    const book = activeBook();
    if (elements.appShell.classList.contains("reader-open")) book.lastReadAt = Date.now();
    if (!books.some(item => item.id === sampleBook.id)) localStorage.setItem(HIDDEN_SAMPLE_KEY, "true");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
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
  const cover = document.querySelector("#book-cover");
  cover.style.backgroundImage = book.coverImage ? `url("${book.coverImage}")` : "";
  cover.classList.toggle("has-uploaded-cover", Boolean(book.coverImage));
  elements.coverAuthor.textContent = book.source === "Folio original" ? "A FOLIO ORIGINAL" : book.source || "YOUR BOOK";
  elements.byline.textContent = book.author || "Imported book";
  elements.breadcrumb.textContent = book.title;
  elements.readerBookTitle.textContent = book.title;
  document.title = `${book.title} — Folio`;
  elements.bookCount.textContent = String(books.length);
  elements.libraryPageCount.textContent = String(books.length);
  elements.librarySort.value = librarySort;
  elements.chapterCount.textContent = `${book.chapters.length} ${book.chapters.length === 1 ? "chapter" : "chapters"}`;
  elements.chapterBookTitle.textContent = book.title;

  elements.library.innerHTML = books.map(item => `
    <button class="library-item ${item.id === book.id ? "active" : ""}" type="button" data-book-id="${safeText(item.id)}" aria-current="${item.id === book.id ? "true" : "false"}">
      <span class="mini-cover" aria-hidden="true"><span class="mini-sun"></span></span>
      <span><span class="library-item-title">${safeText(item.title)}</span><span class="library-item-subtitle">${safeText(item.source || "Your book")}</span></span>
    </button>`).join("");
  renderLibraryPage();

  if (!Array.isArray(book.readChapters) || book.readChapters.length !== book.chapters.length) {
    book.readChapters = book.chapters.map((_, index) => book.readChapters?.[index] === true);
  }
  if (!Array.isArray(book.manualUnreadChapters) || book.manualUnreadChapters.length !== book.chapters.length) {
    book.manualUnreadChapters = book.chapters.map((_, index) => book.manualUnreadChapters?.[index] === true);
  }
  elements.chapterList.innerHTML = book.chapters.map((chapter, index) => `
    <button class="chapter-link ${book.readChapters[index] ? "is-read" : ""}" type="button" data-chapter-id="chapter-${index}" aria-current="false">
      <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
      <span>${safeText(chapter.title)}</span>
      <span class="chapter-current-badge">READING</span>
      <span class="chapter-read-badge" aria-label="${book.readChapters[index] ? "Read" : "Unread"}">${book.readChapters[index] ? "✓" : ""}</span>
    </button>`).join("");
  activeChapterLink = null;
  renderBookOverview(book);

  elements.content.innerHTML = book.chapters.map((chapter, index) => `
    <section class="chapter-section" id="chapter-${index}" data-chapter-index="${index}" data-word-count="${chapter.content.join(" ").trim().split(/\s+/).filter(Boolean).length}">
      <div class="chapter-boundary chapter-boundary-start" aria-label="Current: Chapter ${index + 1} of ${book.chapters.length}">
        <span class="chapter-boundary-label">Current:</span>
        <strong>Chapter ${index + 1}</strong>
        <span class="chapter-boundary-detail">of ${book.chapters.length}</span>
      </div>
      <span class="chapter-kicker">${index === 0 && book.chapters.length === 1 ? "YOUR BOOK" : `CHAPTER ${String(index + 1).padStart(2, "0")}`}</span>
      <h2>${safeText(chapter.title)}</h2>
      ${chapter.content.map(paragraph => `<p>${safeText(paragraph)}</p>`).join("")}
      <div class="chapter-boundary chapter-boundary-end">
        <div class="chapter-boundary-entry">
          <span class="chapter-boundary-label">Finished:</span>
          <strong>Chapter ${index + 1}</strong>
        </div>
        ${index + 1 < book.chapters.length ? `
          <div class="chapter-boundary-entry">
            <span class="chapter-boundary-label">Next:</span>
            <strong>Chapter ${index + 2}</strong>
            <span class="chapter-boundary-detail">${safeText(book.chapters[index + 1].title)}</span>
          </div>` : `
          <div class="chapter-boundary-entry chapter-boundary-book-end">
            <span class="chapter-boundary-detail">You've reached the end of this book.</span>
          </div>`}
      </div>
    </section>`).join("");

  const percent = Math.round((Number(book.progress) || 0) * 100);
  elements.progressFill.style.width = `${percent}%`;
  elements.progressLabel.textContent = `${percent}%`;
  elements.resumeLabel.textContent = percent > 0 ? "Continue reading" : "Start reading";
  elements.readingPosition.textContent = percent > 0 ? `You're ${percent}% of the way through` : "Ready when you are";
  document.documentElement.style.setProperty("--reader-font-size", `${fontSize}px`);
  updateActiveChapter();
}

function renderBookOverview(book) {
  const progress = Math.round((Number(book.progress) || 0) * 100);
  const currentChapterIndex = Number.isInteger(book.currentChapterIndex)
    ? Math.max(0, Math.min(book.currentChapterIndex, book.chapters.length - 1))
    : 0;
  elements.overviewTitle.textContent = book.title;
  elements.overviewCoverTitle.textContent = book.title;
  elements.overviewCover.style.backgroundImage = book.coverImage ? `url("${book.coverImage}")` : "";
  elements.overviewCover.classList.toggle("has-uploaded-cover", Boolean(book.coverImage));
  elements.overviewAuthor.textContent = book.author || "Imported book";
  elements.overviewSource.textContent = book.source || "Your library";
  const hasResumePoint = progress > 0 || currentChapterIndex > 0;
  elements.overviewProgress.textContent = hasResumePoint
    ? `Last reading · ${book.chapters[currentChapterIndex]?.title || "Chapter 1"}${progress > 0 ? ` · ${progress}% complete` : ""}`
    : "Ready when you are";
  elements.overviewChapterCount.textContent = `${book.chapters.length} ${book.chapters.length === 1 ? "chapter" : "chapters"}`;
  elements.overviewResumeLabel.textContent = hasResumePoint ? "Resume" : "Start reading";
  const assignedCategories = categories.filter(category => book.categoryIds?.includes(category.id));
  elements.overviewCategoryOptions.innerHTML = assignedCategories.length
    ? assignedCategories.map(category => `<span class="overview-category-chip">${safeText(category.name)}</span>`).join("")
    : `<span class="overview-category-empty">No categories assigned</span>`;
  elements.overviewChapterList.innerHTML = book.chapters.map((chapter, index) => {
    const isCurrent = index === currentChapterIndex && (progress > 0 || currentChapterIndex > 0);
    const isRead = book.readChapters?.[index] === true;
    return `
      <button class="overview-chapter ${isRead ? "is-read" : ""} ${isCurrent ? "is-current" : ""}" type="button" data-overview-chapter="${index}" aria-current="${isCurrent ? "location" : "false"}">
        <span class="overview-chapter-status" aria-hidden="true">${isRead ? "✓" : isCurrent ? "●" : ""}</span>
        <span class="overview-chapter-copy">
          <span class="overview-chapter-title">${safeText(chapter.title)}</span>
          <span class="overview-chapter-subtitle">${isCurrent ? "Current chapter" : isRead ? "Read" : `Chapter ${index + 1}`}</span>
        </span>
        <span class="overview-chapter-arrow" aria-hidden="true">›</span>
      </button>`;
  }).join("");
}

function renderLibraryPage() {
  elements.libraryPageCount.textContent = String(books.length);
  const historyView = libraryTab === "history";
  const query = librarySearchQuery.trim().toLocaleLowerCase();
  const booksForView = historyView
    ? [...books].sort((a, b) => (Number(b.lastReadAt) || 0) - (Number(a.lastReadAt) || 0))
    : sortedBooks();
  const visibleBooks = booksForView.filter(item =>
    (!historyView || Number(item.lastReadAt) > 0) &&
    (historyView || !activeCategoryId || item.categoryIds?.includes(activeCategoryId)) &&
    (!query || `${item.title} ${item.author || ""} ${item.source || ""}`.toLocaleLowerCase().includes(query))
  );
  elements.libraryPageImport.hidden = historyView || selectedBookIds.size > 0;
  const sortLabels = { "last-read": "last read", "date-added": "date added", alphabetical: "title" };
  document.querySelector("#library-page-title").textContent = historyView ? "History" : "Library";
  elements.librarySearchToggle.setAttribute("aria-label", historyView ? "Search history" : "Search your library");
  elements.librarySearchLabel.textContent = historyView ? "Search history" : "Search books";
  elements.librarySearchInput.placeholder = historyView ? "Search history" : "Search books";
  elements.libraryCategoriesButton.hidden = historyView;
  elements.libraryCategories.hidden = historyView;
  elements.librarySortToggle.hidden = historyView;
  elements.libraryMoreToggle.hidden = historyView;
  if (historyView) closeLibraryMore();
  elements.libraryCategories.innerHTML = categories.length
    ? `<button class="library-category-filter ${activeCategoryId ? "" : "active"}" type="button" data-category-filter="">All books</button>${categories.map(category => `
      <button class="library-category-filter ${activeCategoryId === category.id ? "active" : ""}" type="button" data-category-filter="${safeText(category.id)}">${safeText(category.name)}</button>`).join("")}`
    : `<span class="library-categories-empty">Add categories to organize and filter your books.</span>`;
  elements.librarySortToggle.setAttribute("aria-label", `Sort library by ${sortLabels[librarySort]}`);
  elements.libraryTabs.forEach(tab => {
    const active = tab.dataset.libraryTab === libraryTab;
    tab.classList.toggle("active", active);
    if (active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  elements.libraryEmptyState.hidden = visibleBooks.length > 0;
  elements.libraryEmptyState.textContent = query
    ? "No books match your search."
    : historyView ? "Books you open will appear here."
      : activeCategoryId ? `No books are assigned to ${categories.find(category => category.id === activeCategoryId)?.name || "this category"}.`
        : "Your library is empty. Import a book to get started.";
  if (historyView) {
    elements.libraryPageList.classList.add("history-list");
    elements.libraryPageList.innerHTML = renderHistory(visibleBooks);
    return;
  }
  elements.libraryPageList.classList.remove("history-list");
  elements.libraryPageList.innerHTML = visibleBooks.map((item, index) => {
    const remaining = unreadChapterCount(item);
    const coverStyle = item.coverImage ? ` style="background-image: url('${safeText(item.coverImage)}')"` : "";
    return `
      <button class="library-page-book ${selectedBookIds.has(item.id) ? "selected" : ""}" type="button" data-library-book-id="${safeText(item.id)}" aria-label="${selectedBookIds.has(item.id) ? "Selected " : "Open "}${safeText(item.title)}">
        <span class="library-page-cover cover-art-${index % 6 + 1}${item.coverImage ? " has-uploaded-cover" : ""}"${coverStyle} aria-hidden="true">
          <span class="library-page-chapter-count">${remaining}</span>
          <span class="library-page-cover-title">${safeText(item.title)}</span>
        </span>
      </button>`;
  }).join("");
}

function renderCategoryManager() {
  elements.categoryManagerEmpty.hidden = categories.length > 0;
  elements.categoryManagerList.innerHTML = categories.map(category => `
    <form class="category-manager-row" data-category-id="${safeText(category.id)}">
      <input type="text" name="category-name" aria-label="Category name" maxlength="40" value="${safeText(category.name)}" required>
      <button type="submit" class="category-save-button">Save</button>
      <button type="button" class="category-delete-button" data-delete-category="${safeText(category.id)}">Delete</button>
    </form>`).join("");
}

function openCategoryManager() {
  closeLibraryMore();
  renderCategoryManager();
  elements.categoryManager.showModal();
}

function openCategoryAssignment() {
  const selectedBooks = books.filter(book => selectedBookIds.has(book.id));
  if (!selectedBooks.length) {
    showToast("Select a book in your library first.");
    return;
  }
  elements.categoryAssignmentDescription.textContent = `Choose categories for ${selectedBooks.length} selected ${selectedBooks.length === 1 ? "book" : "books"}. Uncheck a category to remove it.`;
  elements.categoryAssignmentEmpty.hidden = categories.length > 0;
  elements.categoryAssignmentManage.hidden = categories.length > 0;
  elements.categoryAssignmentList.hidden = categories.length === 0;
  elements.categoryAssignmentSave.hidden = categories.length === 0;
  elements.categoryAssignmentList.innerHTML = categories.map(category => `
    <label class="category-assignment-option">
      <input type="checkbox" data-category-assignment="${safeText(category.id)}">
      <span>${safeText(category.name)}</span>
    </label>`).join("");
  for (const input of elements.categoryAssignmentList.querySelectorAll("[data-category-assignment]")) {
    const categoryId = input.dataset.categoryAssignment;
    const assignedCount = selectedBooks.filter(book => book.categoryIds?.includes(categoryId)).length;
    input.checked = assignedCount === selectedBooks.length;
    input.indeterminate = assignedCount > 0 && assignedCount < selectedBooks.length;
    input.addEventListener("change", () => {
      input.dataset.touched = "true";
    });
  }
  elements.categoryAssignmentDialog.showModal();
}

function normalizeCategoryName(value) {
  return value.trim().replace(/\s+/g, " ");
}

function addCategory(value) {
  const name = normalizeCategoryName(value);
  if (!name) {
    showToast("Enter a category name.");
    return false;
  }
  if (categories.some(category => category.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    showToast("That category already exists.");
    return false;
  }
  const category = { id: `category-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name };
  categories.push(category);
  if (!saveCategories()) {
    categories.pop();
    return false;
  }
  renderCategoryManager();
  renderLibraryPage();
  renderBookOverview(activeBook());
  showToast(`“${name}” category added.`);
  return true;
}

function renameCategory(categoryId, value) {
  const category = categories.find(item => item.id === categoryId);
  if (!category) return;
  const name = normalizeCategoryName(value);
  if (!name) {
    showToast("Enter a category name.");
    return;
  }
  if (categories.some(item => item.id !== categoryId && item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
    showToast("That category already exists.");
    return;
  }
  const previousName = category.name;
  category.name = name;
  if (!saveCategories()) {
    category.name = previousName;
    return;
  }
  renderCategoryManager();
  renderLibraryPage();
  renderBookOverview(activeBook());
  showToast("Category renamed.");
}

function deleteCategory(categoryId) {
  const category = categories.find(item => item.id === categoryId);
  if (!category) return;
  if (!window.confirm(`Delete the “${category.name}” category? Books in it will remain in your library.`)) return;
  const previousCategories = categories;
  const previousAssignments = books.map(book => [
    book,
    Array.isArray(book.categoryIds) ? [...book.categoryIds] : undefined
  ]);
  categories = categories.filter(item => item.id !== categoryId);
  books.forEach(book => {
    if (Array.isArray(book.categoryIds)) book.categoryIds = book.categoryIds.filter(id => id !== categoryId);
  });
  if (activeCategoryId === categoryId) activeCategoryId = "";
  if (!saveCategories()) {
    categories = previousCategories;
    previousAssignments.forEach(([book, categoryIds]) => { book.categoryIds = categoryIds; });
    return;
  }
  saveBooks();
  renderCategoryManager();
  renderLibraryPage();
  renderBookOverview(activeBook());
  showToast(`“${category.name}” category deleted.`);
}

function historyDayLabel(timestamp, now = new Date()) {
  const date = new Date(timestamp);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diff = Math.round((today - day) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  return new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: date.getFullYear() === now.getFullYear() ? undefined : "numeric" }).format(date);
}

function renderHistory(historyBooks) {
  const grouped = new Map();
  for (const book of historyBooks) {
    const timestamp = Number(book.lastReadAt) || 0;
    const label = historyDayLabel(timestamp);
    if (!grouped.has(label)) grouped.set(label, []);
    grouped.get(label).push(book);
  }
  return [...grouped].map(([label, dayBooks]) => `
    <section class="history-day-group">
      <h2>${safeText(label)}</h2>
      ${dayBooks.map((book, index) => {
        const chapterIndex = Math.max(0, Math.min(book.chapters.length - 1, Number(book.currentChapterIndex) || 0));
        const chapterTitle = book.chapters[chapterIndex]?.title || "Not started";
        const time = Number(book.lastReadAt)
          ? new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date(book.lastReadAt))
          : "";
        const coverStyle = book.coverImage ? ` style="background-image: url('${safeText(book.coverImage)}')"` : "";
        return `
          <article class="history-book-row">
            <button type="button" class="history-book-open" data-library-book-id="${safeText(book.id)}" aria-label="Continue ${safeText(book.title)}, ${safeText(chapterTitle)}">
              <span class="history-cover cover-art-${index % 6 + 1}${book.coverImage ? " has-uploaded-cover" : ""}"${coverStyle} aria-hidden="true"></span>
              <span class="history-book-copy">
                <strong>${safeText(book.title)}</strong>
                <span>${safeText(chapterTitle)}${time ? ` · ${safeText(time)}` : ""}</span>
              </span>
            </button>
            <button type="button" class="history-remove-button" data-history-remove="${safeText(book.id)}" aria-label="Remove ${safeText(book.title)} from history" title="Remove from history">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18m-2 0-.9 14H5.9L5 6m4 0V4h6v2m-5 4v6m4-6v6"></path></svg>
            </button>
          </article>`;
      }).join("")}
    </section>`).join("");
}

function updateActiveChapter() {
  const sections = elements.content.children;
  if (!sections.length) return;
  const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
  const target = usesReaderPane
    ? elements.mainContent.getBoundingClientRect().top + elements.mainContent.clientHeight * 0.37
    : window.innerHeight * 0.37;
  let low = 0;
  let high = sections.length - 1;
  let currentIndex = 0;
  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (sections[middle].getBoundingClientRect().top <= target) {
      currentIndex = middle;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }
  const current = sections[currentIndex];
  const book = activeBook();
  const chapterIndex = Number(current.dataset.chapterIndex);
  const currentRect = current.getBoundingClientRect();
  const nextSection = sections[chapterIndex + 1];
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
  const currentTitle = book.chapters[chapterIndex]?.title || current.querySelector("h2").textContent;
  elements.chapterReadingTitle.textContent = `Chapter ${chapterIndex + 1} of ${book.chapters.length} · ${currentTitle}`;
  elements.chapterReadingTime.textContent = chapterProgress >= 1
    ? "Chapter complete"
    : `${Math.max(minutesLeft, 1)} min left`;
  elements.chapterReadingTrack.setAttribute("aria-valuenow", String(chapterPercent));
  elements.chapterReadingTrack.setAttribute("aria-valuetext", `${chapterPercent}% complete`);
  elements.chapterReadingFill.style.width = `${chapterPercent}%`;
  elements.currentChapterTitle.textContent = currentTitle;
  elements.mobileCurrentChapterTitle.textContent = currentTitle;
  elements.chapterMenuToggle.setAttribute("aria-label", `Toggle chapter menu. Currently reading: ${currentTitle}`);
  let chapterStateChanged = false;
  if (elements.appShell.classList.contains("reader-open")) {
    const previousIndex = Number.isInteger(book.currentChapterIndex) ? book.currentChapterIndex : 0;
    if (chapterIndex > previousIndex) {
      for (let index = previousIndex; index < chapterIndex; index++) {
        if (book.readChapters[index] !== true) {
          setChapterReadState(book, index, true);
          chapterStateChanged = true;
        }
        if (book.manualUnreadChapters[index]) {
          book.manualUnreadChapters[index] = false;
          chapterStateChanged = true;
        }
      }
    }
    if (book.currentChapterIndex !== chapterIndex) {
      book.currentChapterIndex = chapterIndex;
      chapterStateChanged = true;
    }
    if (chapterProgress >= 0.95 && book.readChapters[chapterIndex] !== true && !book.manualUnreadChapters[chapterIndex]) {
      setChapterReadState(book, chapterIndex, true);
      chapterStateChanged = true;
    }
  }
  const currentLink = elements.chapterList.querySelector(`[data-chapter-id="${current.id}"]`);
  if (activeChapterLink !== currentLink) {
    activeChapterLink?.classList.remove("active");
    activeChapterLink?.setAttribute("aria-current", "false");
    currentLink?.classList.add("active");
    currentLink?.setAttribute("aria-current", "location");
    activeChapterLink = currentLink;
  }
  if (chapterStateChanged) {
    elements.chapterList.querySelectorAll(".chapter-link").forEach(link => {
      const index = Number(link.dataset.chapterId.replace("chapter-", ""));
      link.classList.toggle("is-read", book.readChapters[index] === true);
      const isRead = book.readChapters[index] === true;
      const badge = link.querySelector(".chapter-read-badge");
      badge.textContent = isRead ? "✓" : "";
      badge.setAttribute("aria-label", isRead ? "Read" : "Unread");
    });
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveBooks, 500);
  }
}

function closeChapterMenu() {
  elements.sidebar.classList.remove("chapters-open");
  elements.chapterMenuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("chapter-menu-open");
  document.documentElement.classList.remove("chapter-menu-open");
}

function updateProgress() {
  scrollFrame = false;
  if (!elements.appShell.classList.contains("reader-open")) return;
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
    const chapterIndex = Number.isInteger(book.currentChapterIndex) ? book.currentChapterIndex : 0;
    const chapter = document.querySelector(`#chapter-${chapterIndex}`);
    if (chapter) scrollToChapter(chapter);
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

function openBook(bookId, chapterIndex = null, pushNavigation = true) {
  const book = books.find(item => item.id === bookId);
  if (!book) return;
  if (pushNavigation && (navigationState?.screen !== "overview" || navigationState.bookId !== bookId)) {
    setNavigationState("overview", bookId, libraryTab);
  }
  if (pushNavigation) setNavigationState("reader", bookId, libraryTab);
  returnLibraryTab = libraryTab;
  closeChapterMenu();
  closeChapterActionMenu();
  selectedBookIds.clear();
  updateLibrarySelection();
  if (bookId !== activeBookId) {
    activeBook().lastReadAt = Date.now();
    activeBookId = bookId;
  }
  book.lastReadAt = Date.now();
  render();
  elements.appShell.classList.remove("book-overview-open");
  elements.appShell.classList.add("reader-open");
  elements.mobileLibraryToggle.setAttribute("aria-label", "Back to chapters");
  elements.mobileLibraryToggle.title = "Back to chapters";
  document.title = `${book.title} — Folio`;
  saveBooks();
  elements.mainContent.scrollTop = 0;
  window.scrollTo(0, 0);
  requestAnimationFrame(() => {
    updateActiveChapter();
    const usesReaderPane = window.matchMedia("(min-width: 701px)").matches;
    const scrollable = usesReaderPane
      ? elements.mainContent.scrollHeight - elements.mainContent.clientHeight
      : document.documentElement.scrollHeight - window.innerHeight;
    if (Number.isInteger(chapterIndex) && book.chapters[chapterIndex]) {
      book.currentChapterIndex = chapterIndex;
      const section = document.querySelector(`#chapter-${chapterIndex}`);
      if (section) scrollToChapter(section);
    } else if (book.progress && scrollable > 0) {
      if (usesReaderPane) elements.mainContent.scrollTop = scrollable * book.progress;
      else window.scrollTo(0, scrollable * book.progress);
    } else if (book.currentChapterIndex > 0) {
      const section = document.querySelector(`#chapter-${book.currentChapterIndex}`);
      if (section) scrollToChapter(section);
    }
  });
}

function showBookOverview(bookId, pushNavigation = true) {
  const book = books.find(item => item.id === bookId);
  if (!book) return;
  if (pushNavigation) setNavigationState("overview", bookId, libraryTab);
  else navigationState = { folio: true, screen: "overview", bookId, tab: libraryTab };
  returnLibraryTab = libraryTab;
  closeChapterMenu();
  closeChapterActionMenu();
  closeReaderFontMenu();
  selectedBookIds.clear();
  updateLibrarySelection();
  activeBookId = book.id;
  render();
  elements.appShell.classList.remove("reader-open");
  elements.appShell.classList.add("book-overview-open");
  document.body.classList.remove("reader-controls-hidden");
  document.title = `${book.title} — Folio`;
  saveBooks();
  window.scrollTo(0, 0);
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
      categoryIds: [],
      progress: 0,
      addedAt: Date.now(),
      lastReadAt: 0
    };
    books.push(book);
    activeBookId = book.id;
    libraryTab = "library";
    returnLibraryTab = "library";
    activeCategoryId = "";
    render();
    showLibrary();
    saveBooks();
    showToast(`“${title}” was added to your library.`);
  } catch (error) {
    console.error("Could not import document.", error);
    showToast(error.message || "Couldn't read this file. Please try another document.");
  }
}

function chooseFile() {
  elements.input.click();
}

async function saveCoverImage(file) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file for the book cover.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Cover images must be 10 MB or smaller.");
  if (selectedBookIds.size === 0) throw new Error("Select a book before uploading a cover.");
  const book = books.find(item => item.id === [...selectedBookIds][0]);
  if (!book) throw new Error("The selected book is no longer in your library.");
  const image = await createImageBitmap(file);
  try {
    const maxWidth = 900;
    const maxHeight = 1400;
    const scale = Math.min(1, maxWidth / image.width, maxHeight / image.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Your device couldn't prepare this cover image.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    book.coverImage = canvas.toDataURL("image/jpeg", 0.84);
  } finally {
    image.close();
  }
  saveBooks();
  renderLibraryPage();
  selectedBookIds.clear();
  updateLibrarySelection();
  showToast(`Cover updated for “${book.title}”.`);
}

function updateSelectedBooksReadState(isRead) {
  let updated = 0;
  for (const bookId of selectedBookIds) {
    const book = books.find(item => item.id === bookId);
    if (!book) continue;
    book.readChapters = book.chapters.map(() => isRead);
    book.manualUnreadChapters = book.chapters.map(() => !isRead);
    updated++;
  }
  saveBooks();
  selectedBookIds.clear();
  renderLibraryPage();
  updateLibrarySelection();
  showToast(`${updated} ${updated === 1 ? "book" : "books"} marked all ${isRead ? "read" : "unread"}.`);
}

function markChapterReadState(chapterIndex, isRead) {
  const book = activeBook();
  if (!book.chapters[chapterIndex]) return;
  setChapterReadState(book, chapterIndex, isRead, true);
  const link = elements.chapterList.querySelector(`[data-chapter-id="chapter-${chapterIndex}"]`);
  if (link) {
    link.classList.toggle("is-read", isRead);
    const badge = link.querySelector(".chapter-read-badge");
    badge.textContent = isRead ? "✓" : "";
    badge.setAttribute("aria-label", isRead ? "Read" : "Unread");
  }
  closeChapterActionMenu();
  closeChapterMenu();
  renderLibraryPage();
  saveBooks();
  showToast(`${book.chapters[chapterIndex].title} marked as ${isRead ? "read" : "unread"}.`);
}

function deleteSelectedBooks() {
  const removableBooks = [...selectedBookIds].filter(bookId => books.some(book => book.id === bookId));
  if (!removableBooks.length) {
    showToast("Select a book in your library to delete it.");
    return;
  }
  if (!window.confirm(`Delete ${removableBooks.length} selected ${removableBooks.length === 1 ? "book" : "books"}? This can't be undone.`)) return;
  books = books.filter(book => !removableBooks.includes(book.id));
  if (removableBooks.includes(activeBookId)) activeBookId = books[0]?.id || sampleBook.id;
  selectedBookIds.clear();
  saveBooks();
  render();
  renderLibraryPage();
  updateLibrarySelection();
  showToast(`${removableBooks.length} ${removableBooks.length === 1 ? "book" : "books"} deleted.`);
}

elements.libraryPageImport.addEventListener("click", chooseFile);
elements.libraryPageTheme.addEventListener("click", cycleTheme);
elements.readerThemeButton.addEventListener("click", () => {
  closeReaderFontMenu();
  cycleTheme();
});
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
  goBackInApp();
});
elements.librarySort.addEventListener("change", () => {
  librarySort = elements.librarySort.value;
  try {
    localStorage.setItem(LIBRARY_SORT_KEY, librarySort);
  } catch (error) {
    console.error("Could not save the library sort preference.", error);
    showToast("Couldn't save your sort preference.");
  }
  renderLibraryPage();
});
elements.libraryPageList.addEventListener("click", event => {
  const removeHistory = event.target.closest("[data-history-remove]");
  if (removeHistory) {
    const book = books.find(item => item.id === removeHistory.dataset.historyRemove);
    if (book) {
      book.lastReadAt = 0;
      saveBooks();
      renderLibraryPage();
    }
    return;
  }
  const button = event.target.closest("[data-library-book-id]");
  if (suppressLibraryClick) {
    const shouldSuppress = button?.dataset.libraryBookId === suppressedLibraryBookId;
    suppressLibraryClick = false;
    suppressedLibraryBookId = "";
    clearTimeout(suppressLibraryClickTimer);
    if (shouldSuppress) {
      event.preventDefault();
      return;
    }
  }
  if (!button) return;
  if (selectedBookIds.size) {
    const bookId = button.dataset.libraryBookId;
    if (selectedBookIds.has(bookId)) selectedBookIds.delete(bookId);
    else selectedBookIds.add(bookId);
    renderLibraryPage();
    updateLibrarySelection();
    return;
  }
  if (button.dataset.libraryBookId) {
    if (libraryTab === "history") openBook(button.dataset.libraryBookId);
    else showBookOverview(button.dataset.libraryBookId);
  }
});
elements.overviewBack.addEventListener("click", goBackInApp);
elements.overviewTheme.addEventListener("click", cycleTheme);
elements.overviewResume.addEventListener("click", () => {
  const book = activeBook();
  const hasResumePoint = (Number(book.progress) || 0) > 0 || book.currentChapterIndex > 0;
  openBook(activeBookId, hasResumePoint ? null : 0);
});
elements.overviewChapterList.addEventListener("click", event => {
  const button = event.target.closest("[data-overview-chapter]");
  if (!button) return;
  openBook(activeBookId, Number(button.dataset.overviewChapter));
});
elements.libraryCategories.addEventListener("click", event => {
  const button = event.target.closest("[data-category-filter]");
  if (!button) return;
  activeCategoryId = button.dataset.categoryFilter || "";
  renderLibraryPage();
});
elements.categoryCreateForm.addEventListener("submit", event => {
  event.preventDefault();
  if (addCategory(elements.newCategoryName.value)) elements.newCategoryName.value = "";
});
elements.categoryManagerList.addEventListener("submit", event => {
  const form = event.target.closest("[data-category-id]");
  if (!form) return;
  event.preventDefault();
  renameCategory(form.dataset.categoryId, form.elements.namedItem("category-name").value);
});
elements.categoryManagerList.addEventListener("click", event => {
  const button = event.target.closest("[data-delete-category]");
  if (button) deleteCategory(button.dataset.deleteCategory);
});
elements.libraryCategoriesButton.addEventListener("click", openCategoryManager);
elements.categoryAssignmentManage.addEventListener("click", () => {
  elements.categoryAssignmentDialog.close();
  openCategoryManager();
});
elements.categoryAssignmentDialog.querySelectorAll("[data-category-assignment-cancel]").forEach(button => {
  button.addEventListener("click", () => elements.categoryAssignmentDialog.close());
});
elements.categoryAssignmentForm.addEventListener("submit", event => {
  event.preventDefault();
  const selectedBooks = books.filter(book => selectedBookIds.has(book.id));
  const changedCategories = [...elements.categoryAssignmentList.querySelectorAll("[data-category-assignment][data-touched='true']")];
  if (!selectedBooks.length || !changedCategories.length) {
    elements.categoryAssignmentDialog.close();
    return;
  }
  for (const book of selectedBooks) {
    const assignments = new Set(Array.isArray(book.categoryIds) ? book.categoryIds : []);
    for (const input of changedCategories) {
      if (input.checked) assignments.add(input.dataset.categoryAssignment);
      else assignments.delete(input.dataset.categoryAssignment);
    }
    book.categoryIds = [...assignments];
  }
  elements.categoryAssignmentDialog.close();
  saveBooks();
  selectedBookIds.clear();
  renderLibraryPage();
  updateLibrarySelection();
  showToast(`Categories updated for ${selectedBooks.length} ${selectedBooks.length === 1 ? "book" : "books"}.`);
});
elements.libraryPageList.addEventListener("pointerdown", event => {
  if (libraryTab !== "library") return;
  const button = event.target.closest("[data-library-book-id]");
  if (!button || event.button > 0) return;
  clearTimeout(longPressTimer);
  longPressTimer = setTimeout(() => {
    suppressNextLibraryClick(button.dataset.libraryBookId);
    selectBook(button.dataset.libraryBookId);
  }, 520);
});
["pointerup", "pointercancel", "pointerleave"].forEach(type =>
  elements.libraryPageList.addEventListener(type, () => clearTimeout(longPressTimer))
);
elements.libraryPageList.addEventListener("contextmenu", event => {
  if (libraryTab !== "library") return;
  const button = event.target.closest("[data-library-book-id]");
  if (!button) return;
  event.preventDefault();
  suppressNextLibraryClick(button.dataset.libraryBookId);
  selectBook(button.dataset.libraryBookId);
});
elements.librarySelectionClose.addEventListener("click", () => {
  selectedBookIds.clear();
  renderLibraryPage();
  updateLibrarySelection();
});
elements.librarySelectionBar.addEventListener("click", event => {
  const action = event.target.closest("[data-selection-action]")?.dataset.selectionAction;
  if (action === "read") updateSelectedBooksReadState(true);
  if (action === "unread") updateSelectedBooksReadState(false);
  if (action === "cover") {
    if (selectedBookIds.size !== 1) {
      showToast("Select one book at a time to upload a cover.");
      return;
    }
    elements.coverInput.click();
  }
  if (action === "categories") openCategoryAssignment();
  if (action === "delete") deleteSelectedBooks();
});
elements.coverInput.addEventListener("change", async event => {
  const [file] = event.target.files;
  if (!file) return;
  try {
    await saveCoverImage(file);
  } catch (error) {
    console.error("Could not save the selected cover image.", error);
    showToast(error.message || "Couldn't use that cover image.");
  } finally {
    event.target.value = "";
  }
});
elements.libraryTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    libraryTab = tab.dataset.libraryTab;
    if (navigationState?.screen !== "library" || navigationState.tab !== libraryTab) {
      setNavigationState("library", activeBookId, libraryTab);
    }
    renderLibraryPage();
    window.scrollTo(0, 0);
  });
});
elements.librarySearchToggle.addEventListener("click", () => {
  librarySearchOpen = !librarySearchOpen;
  elements.librarySearchField.hidden = !librarySearchOpen;
  elements.librarySearchToggle.setAttribute("aria-expanded", String(librarySearchOpen));
  if (librarySearchOpen) elements.librarySearchInput.focus();
  else {
    librarySearchQuery = "";
    elements.librarySearchInput.value = "";
    renderLibraryPage();
  }
});
elements.librarySearchInput.addEventListener("input", () => {
  librarySearchQuery = elements.librarySearchInput.value;
  renderLibraryPage();
});
elements.librarySortToggle.addEventListener("click", () => {
  const sortOptions = ["last-read", "date-added", "alphabetical"];
  librarySort = sortOptions[(sortOptions.indexOf(librarySort) + 1) % sortOptions.length];
  const labels = { "last-read": "last read", "date-added": "date added", alphabetical: "title" };
  elements.librarySortToggle.setAttribute("aria-label", `Sort library by ${labels[librarySort]}`);
  try {
    localStorage.setItem(LIBRARY_SORT_KEY, librarySort);
  } catch (error) {
    console.error("Could not save the library sort preference.", error);
    showToast("Couldn't save your sort preference.");
  }
  renderLibraryPage();
  showToast(`Sorted by ${labels[librarySort]}`);
});
elements.libraryMoreToggle.addEventListener("click", () => {
  const isExpanded = elements.libraryMoreToggle.getAttribute("aria-expanded") === "true";
  elements.libraryMoreMenu.hidden = isExpanded;
  elements.libraryMoreToggle.setAttribute("aria-expanded", String(!isExpanded));
});
elements.libraryMoreMenu.addEventListener("click", event => {
  const action = event.target.closest("[data-library-action]")?.dataset.libraryAction;
  closeLibraryMore();
  if (action === "theme") cycleTheme();
});
elements.readerSaveButton.addEventListener("click", () => {
  saveBooks();
  showToast("Reading progress saved on this device.");
});
elements.readerFontToggle.addEventListener("click", () => {
  const isExpanded = elements.readerFontToggle.getAttribute("aria-expanded") === "true";
  elements.readerFontToggle.setAttribute("aria-expanded", String(!isExpanded));
  elements.readerFontPopover.hidden = isExpanded;
});
document.addEventListener("click", event => {
  if (!event.target.closest("#library-page-list")) {
    suppressLibraryClick = false;
    suppressedLibraryBookId = "";
    clearTimeout(suppressLibraryClickTimer);
  }
  if (!event.target.closest(".library-page-actions")) closeLibraryMore();
  if (!event.target.closest(".reader-tools")) {
    closeReaderFontMenu();
  }
  if (!event.target.closest("#chapter-action-menu, #chapter-list")) closeChapterActionMenu();
  if (!event.target.closest("#chapter-list")) {
    suppressChapterClick = false;
    suppressedChapterId = "";
    clearTimeout(suppressChapterClickTimer);
  }
});
elements.sidebarToggle.addEventListener("click", () => {
  const isCollapsed = elements.workspace.classList.contains("sidebar-collapsed");
  setSidebarCollapsed(!isCollapsed);
});
elements.chapterList.addEventListener("click", event => {
  const button = event.target.closest("[data-chapter-id]");
  if (suppressChapterClick && button?.dataset.chapterId === suppressedChapterId) {
    suppressChapterClick = false;
    suppressedChapterId = "";
    clearTimeout(suppressChapterClickTimer);
    event.preventDefault();
    return;
  }
  suppressChapterClick = false;
  suppressedChapterId = "";
  clearTimeout(suppressChapterClickTimer);
  if (button) {
    const section = document.getElementById(button.dataset.chapterId);
    if (section) scrollToChapter(section);
    closeChapterMenu();
  }
});
elements.chapterList.addEventListener("pointerdown", event => {
  const button = event.target.closest("[data-chapter-id]");
  if (!button || event.button > 0) return;
  clearTimeout(longPressTimer);
  longPressTimer = setTimeout(() => {
    suppressNextChapterClick(button.dataset.chapterId);
    openChapterActionMenu(button);
  }, 520);
});
["pointerup", "pointercancel", "pointerleave"].forEach(type =>
  elements.chapterList.addEventListener(type, () => clearTimeout(longPressTimer))
);
elements.chapterList.addEventListener("contextmenu", event => {
  const button = event.target.closest("[data-chapter-id]");
  if (!button) return;
  event.preventDefault();
  suppressNextChapterClick(button.dataset.chapterId);
  openChapterActionMenu(button);
});
elements.chapterActionMenu.addEventListener("click", event => {
  const action = event.target.closest("[data-chapter-action]")?.dataset.chapterAction;
  if (action === "read") markChapterReadState(chapterActionIndex, true);
  if (action === "unread") markChapterReadState(chapterActionIndex, false);
});
elements.chapterMenuToggle.addEventListener("click", () => {
  closeReaderFontMenu();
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
  if (event.key === "Escape") {
    closeChapterActionMenu();
    if (selectedBookIds.size) {
      selectedBookIds.clear();
      renderLibraryPage();
      updateLibrarySelection();
    }
  }
});
elements.resumeButton.addEventListener("click", goToProgress);
window.addEventListener("popstate", event => restoreNavigationState(event.state));
window.folioHandleBack = () => {
  if (elements.chapterMenuToggle.getAttribute("aria-expanded") === "true") {
    closeChapterMenu();
    return true;
  }
  if (!elements.categoryAssignmentDialog.open && elements.categoryManager.open) {
    elements.categoryManager.close();
    return true;
  }
  if (elements.categoryAssignmentDialog.open) {
    elements.categoryAssignmentDialog.close();
    return true;
  }
  if (elements.chapterActionMenu.hidden === false) {
    closeChapterActionMenu();
    return true;
  }
  if (selectedBookIds.size) {
    selectedBookIds.clear();
    renderLibraryPage();
    updateLibrarySelection();
    return true;
  }
  if (navigationState?.screen !== "library" && history.state?.folio) {
    history.back();
    return true;
  }
  return false;
};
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
  localStorage.setItem(THEME_KEY, next || "theme-light");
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
elements.increaseFontDesktop.addEventListener("click", () => elements.increaseFont.click());
elements.decreaseFontDesktop.addEventListener("click", () => elements.decreaseFont.click());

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
} else if (!savedTheme || savedTheme === "light") {
  document.body.classList.add("theme-dark");
  document.documentElement.classList.add("theme-dark");
}
setSidebarCollapsed(loadSidebarCollapsed());
window.addEventListener("beforeunload", saveBooks);
render();
showLibrary();
