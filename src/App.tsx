import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { BottomNav } from './components/BottomNav'
import { ChapterPickerModal } from './components/ChapterPickerModal'
import { Header, ThemeMode } from './components/Header'
import { ReaderView } from './components/ReaderView'
import { SearchModal } from './components/SearchModal'
import { ALL_BOOKS, getBookMeta } from './data/nt_books'
import { getCachedNtBook, loadNtBook } from './data/nt_loader'
import { usePersistentState } from './hooks/usePersistentState'
import {
  AppView,
  AudiencePreset,
  DisplayMode,
  HighlightColor,
  ScriptureBook,
  UserVerseState,
} from './types'

const ChurchHistoryView = lazy(() =>
  import('./components/ChurchHistoryView').then((m) => ({ default: m.ChurchHistoryView }))
)
const KnowledgeView = lazy(() =>
  import('./components/KnowledgeView').then((m) => ({ default: m.KnowledgeView }))
)
const ProgressView = lazy(() =>
  import('./components/ProgressView').then((m) => ({ default: m.ProgressView }))
)
const SavedView = lazy(() =>
  import('./components/SavedView').then((m) => ({ default: m.SavedView }))
)
const StandardsView = lazy(() =>
  import('./components/StandardsView').then((m) => ({ default: m.StandardsView }))
)

function ViewFallback() {
  return (
    <div
      className="py-20 text-center text-[13px]"
      style={{ color: 'var(--ink-muted)' }}
    >
      正在载入页面……
    </div>
  )
}

interface SavedLocation {
  bookCode: string
  chapter: number
  verse: number | null
}

export function App() {
  const [theme, setTheme] = usePersistentState<ThemeMode>('bi_theme', 'light')
  const [fontSizeStep, setFontSizeStep] = usePersistentState<number>('bi_font_step', 0)
  const [displayMode, setDisplayMode] = usePersistentState<DisplayMode>('bi_display_mode', 'bilingual')
  const [audiencePreset, setAudiencePreset] = usePersistentState<AudiencePreset>(
    'bi_audience',
    'believer'
  )
  const [savedStates, setSavedStates] = usePersistentState<Record<string, UserVerseState>>(
    'bi_saved_verses',
    {}
  )
  const [location, setLocation] = usePersistentState<SavedLocation>('bi_nt_location', {
    bookCode: 'GEN',
    chapter: 1,
    verse: 1,
  })

  const [currentView, setCurrentView] = usePersistentState<AppView>('bi_last_view', 'reader')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [chapterPickerOpen, setChapterPickerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [pendingHistoryTarget, setPendingHistoryTarget] = useState<{
    eventId?: string
    bookCode?: string
  }>({})

  const [loadedBook, setLoadedBook] = useState<ScriptureBook | undefined>(() =>
    getCachedNtBook(location.bookCode)
  )
  const [bookLoading, setBookLoading] = useState(false)
  const [bookError, setBookError] = useState<string | undefined>(undefined)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [currentView])

  // Load current NT book lazily
  useEffect(() => {
    let active = true
    const cached = getCachedNtBook(location.bookCode)
    if (cached) {
      setLoadedBook(cached)
      setBookLoading(false)
      setBookError(undefined)
      return
    }
    setBookLoading(true)
    setBookError(undefined)
    loadNtBook(location.bookCode)
      .then((book) => {
        if (!active) return
        setLoadedBook(book)
        setBookLoading(false)
      })
      .catch((err) => {
        if (!active) return
        setBookError(err instanceof Error ? err.message : String(err))
        setBookLoading(false)
      })
    return () => {
      active = false
    }
  }, [location.bookCode])

  // Keyboard shortcuts
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      } else if (e.key === 'Escape') {
        setSearchOpen(false)
        setChapterPickerOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const bookMeta = getBookMeta(location.bookCode)
  const currentBookIdx = ALL_BOOKS.findIndex((b) => b.bookCode === bookMeta.bookCode)

  const chapterData = useMemo(() => {
    if (!loadedBook || loadedBook.meta.bookCode !== bookMeta.bookCode) return undefined
    return (
      loadedBook.chapters.find((c) => c.chapter === location.chapter) ??
      loadedBook.chapters[0]
    )
  }, [loadedBook, bookMeta.bookCode, location.chapter])

  const savedCount = useMemo(
    () =>
      Object.values(savedStates).filter(
        (s) => s.bookmarked || s.underlined || s.highlight || s.note
      ).length,
    [savedStates]
  )

  const updateVerseState = (
    bookCode: string,
    chapter: number,
    verse: number,
    patch: (prev: UserVerseState) => UserVerseState
  ) => {
    const key = `${bookCode}:${chapter}:${verse}`
    setSavedStates((prev) => {
      // Check legacy John key if present
      const legacyKey = bookCode === 'JHN' ? `${chapter}:${verse}` : null
      const base = prev[key] ?? (legacyKey ? prev[legacyKey] : undefined) ?? {}
      const next = patch(base)
      const copy = { ...prev }
      if (legacyKey && copy[legacyKey]) {
        delete copy[legacyKey]
      }
      const hasAny = Boolean(next.bookmarked || next.underlined || next.highlight || next.note)
      if (!hasAny) {
        delete copy[key]
        return copy
      }
      copy[key] = { ...next, updatedAt: new Date().toISOString() }
      return copy
    })
  }

  /**
   * 跨书卷跳转：默认只将目标经节划线选中并显示标注提示栏（不强制立刻弹出研读抽屉），
   * 除非调用方显式传入 openDrawer = true（例如抽屉内部的交叉引用跳转）。
   */
  const handleNavigate = (
    bookCode: string,
    chapter: number,
    verse: number | null = null,
    openStudyDrawer = false
  ) => {
    setLocation({ bookCode, chapter, verse })
    setDrawerOpen(openStudyDrawer && verse !== null)
    setCurrentView('reader')
    if (verse === null) {
      window.scrollTo({ top: 0 })
    }
  }

  const hasPrevChapter = location.chapter > 1 || currentBookIdx > 0
  const hasNextChapter =
    location.chapter < bookMeta.totalChapters || currentBookIdx < ALL_BOOKS.length - 1

  const handlePrevChapter = () => {
    if (location.chapter > 1) {
      handleNavigate(bookMeta.bookCode, location.chapter - 1, null, false)
    } else if (currentBookIdx > 0) {
      const prevBook = ALL_BOOKS[currentBookIdx - 1]
      handleNavigate(prevBook.bookCode, prevBook.totalChapters, null, false)
    }
  }

  const handleNextChapter = () => {
    if (location.chapter < bookMeta.totalChapters) {
      handleNavigate(bookMeta.bookCode, location.chapter + 1, null, false)
    } else if (currentBookIdx < ALL_BOOKS.length - 1) {
      const nextBook = ALL_BOOKS[currentBookIdx + 1]
      handleNavigate(nextBook.bookCode, 1, null, false)
    }
  }

  const handleOpenHistoryView = useCallback((eventId?: string, bookCode?: string) => {
    setPendingHistoryTarget({ eventId, bookCode })
    setDrawerOpen(false)
    setCurrentView('history')
  }, [])

  const clearPendingHistory = useCallback(() => {
    setPendingHistoryTarget({})
  }, [])

  return (
    <div className="min-h-screen">
      <Header
        bookNameZh={bookMeta.bookNameZh}
        currentChapter={location.chapter}
        currentView={currentView}
        theme={theme}
        fontSizeStep={fontSizeStep}
        displayMode={displayMode}
        savedCount={savedCount}
        onChangeView={(view) => {
          setDrawerOpen(false)
          setCurrentView(view)
        }}
        onOpenChapterPicker={() => setChapterPickerOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onChangeTheme={setTheme}
        onChangeFontSize={setFontSizeStep}
        onChangeDisplayMode={setDisplayMode}
      />

      {currentView === 'reader' && (
        <ReaderView
          bookCode={bookMeta.bookCode}
          chapterData={chapterData}
          loading={bookLoading}
          loadError={bookError}
          selectedVerse={location.verse}
          drawerOpen={drawerOpen}
          displayMode={displayMode}
          fontSizeStep={fontSizeStep}
          audiencePreset={audiencePreset}
          savedStates={savedStates}
          onSelectVerse={(verse) =>
            setLocation((prev) => ({ ...prev, verse }))
          }
          onOpenDrawer={() => setDrawerOpen(true)}
          onCloseDrawer={() => setDrawerOpen(false)}
          onNavigate={handleNavigate}
          onPrevChapter={handlePrevChapter}
          onNextChapter={handleNextChapter}
          hasPrevChapter={hasPrevChapter}
          hasNextChapter={hasNextChapter}
          onChangeAudiencePreset={setAudiencePreset}
          onOpenHistoryView={handleOpenHistoryView}
          onToggleBookmark={(b, ch, v) =>
            updateVerseState(b, ch, v, (prev) => ({ ...prev, bookmarked: !prev.bookmarked }))
          }
          onToggleUnderline={(b, ch, v) =>
            updateVerseState(b, ch, v, (prev) => ({ ...prev, underlined: !prev.underlined }))
          }
          onSetHighlight={(b, ch, v, color: HighlightColor | undefined) =>
            updateVerseState(b, ch, v, (prev) => ({ ...prev, highlight: color }))
          }
          onSaveNote={(b, ch, v, note) =>
            updateVerseState(b, ch, v, (prev) => ({ ...prev, note: note || undefined }))
          }
        />
      )}

      {currentView === 'history' && (
        <Suspense fallback={<ViewFallback />}>
          <ChurchHistoryView
            initialEventId={pendingHistoryTarget.eventId}
            initialBookFilter={pendingHistoryTarget.bookCode}
            onClearInitial={clearPendingHistory}
            onJumpToVerse={(b, ch, v) => handleNavigate(b, ch, v, false)}
          />
        </Suspense>
      )}

      {currentView === 'saved' && (
        <Suspense fallback={<ViewFallback />}>
          <SavedView
            savedStates={savedStates}
            onOpenVerse={(b, ch, v) => handleNavigate(b, ch, v, false)}
            onRemoveBookmark={(b, ch, v) =>
              updateVerseState(b, ch, v, (prev) => ({ ...prev, bookmarked: false }))
            }
            onRemoveUnderline={(b, ch, v) =>
              updateVerseState(b, ch, v, (prev) => ({ ...prev, underlined: false }))
            }
            onRemoveHighlight={(b, ch, v) =>
              updateVerseState(b, ch, v, (prev) => ({ ...prev, highlight: undefined }))
            }
            onRemoveNote={(b, ch, v) =>
              updateVerseState(b, ch, v, (prev) => ({ ...prev, note: undefined }))
            }
          />
        </Suspense>
      )}

      {currentView === 'knowledge' && (
        <Suspense fallback={<ViewFallback />}>
          <KnowledgeView
            onNavigate={(b: string, ch: number, v: number | null) =>
              handleNavigate(b, ch, v ?? null, false)
            }
          />
        </Suspense>
      )}

      {currentView === 'progress' && (
        <Suspense fallback={<ViewFallback />}>
          <ProgressView
            onOpenBook={(b, ch = 1, v) => handleNavigate(b, ch, v ?? null, false)}
            onOpenHistoryForBook={(b) => handleOpenHistoryView(undefined, b)}
          />
        </Suspense>
      )}

      {currentView === 'standards' && (
        <Suspense fallback={<ViewFallback />}>
          <StandardsView
            onJumpToVerse={(b, ch, v) => handleNavigate(b, ch, v, false)}
            onOpenHistory={() => handleOpenHistoryView()}
          />
        </Suspense>
      )}

      <BottomNav
        currentView={currentView}
        savedCount={savedCount}
        onChangeView={(view) => {
          setDrawerOpen(false)
          setCurrentView(view)
        }}
      />

      <ChapterPickerModal
        open={chapterPickerOpen}
        currentBookCode={bookMeta.bookCode}
        currentChapter={location.chapter}
        onSelect={(b, ch) => handleNavigate(b, ch, null, false)}
        onClose={() => setChapterPickerOpen(false)}
      />

      <SearchModal
        open={searchOpen}
        currentBookCode={bookMeta.bookCode}
        savedStates={savedStates}
        onSelectVerse={(b, ch, v) => handleNavigate(b, ch, v, false)}
        onOpenHistoryEvent={(eventId) => handleOpenHistoryView(eventId)}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  )
}

export default App
