import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlignJustify,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Highlighter,
  Landmark,
  List,
  Loader2,
  MessageSquare,
  Square,
  Underline,
  Volume2,
  X,
} from 'lucide-react'
import {
  findChapterGuide,
  getCachedChapterGuides,
  loadChapterGuidesForBook,
} from '../data/chapter_guides'
import { getEventsForVerse } from '../data/church_history'
import {
  getCachedChapterCommentary,
  hasChapterCommentary,
  loadChapterCommentary,
} from '../data/commentary'
import { getBookMeta } from '../data/nt_books'
import { usePersistentState } from '../hooks/usePersistentState'
import { useSpeechReader, type SpeechItem, type SpeechMode } from '../hooks/useSpeechReader'
import {
  AudiencePreset,
  ChapterGuide,
  DisplayMode,
  HighlightColor,
  ReaderViewStyle,
  ScriptureChapter,
  UserVerseState,
  VerseCommentary,
} from '../types'
import { StudyDrawer } from './StudyDrawer'

interface ReaderViewProps {
  bookCode: string
  chapterData?: ScriptureChapter
  loading: boolean
  loadError?: string
  selectedVerse: number | null
  drawerOpen: boolean
  displayMode: DisplayMode
  fontSizeStep: number
  audiencePreset: AudiencePreset
  savedStates: Record<string, UserVerseState>
  onSelectVerse: (verse: number | null) => void
  onOpenDrawer: () => void
  onCloseDrawer: () => void
  onNavigate: (bookCode: string, chapter: number, verse?: number, openDrawer?: boolean) => void
  onPrevChapter: () => void
  onNextChapter: () => void
  hasPrevChapter: boolean
  hasNextChapter: boolean
  onChangeAudiencePreset: (preset: AudiencePreset) => void
  onOpenHistoryView: (eventId?: string, bookCode?: string) => void
  onToggleBookmark: (bookCode: string, ch: number, v: number) => void
  onToggleUnderline: (bookCode: string, ch: number, v: number) => void
  onSetHighlight: (bookCode: string, ch: number, v: number, color: HighlightColor | undefined) => void
  onSaveNote: (bookCode: string, ch: number, v: number, note: string) => void
}

const HL_DOTS: { id: HighlightColor; label: string; color: string }[] = [
  { id: 'amber', label: '琥珀', color: '#DFB654' },
  { id: 'sage', label: '苔绿', color: '#74AD89' },
  { id: 'sky', label: '青灰', color: '#6E9FC8' },
  { id: 'rose', label: '暖粉', color: '#CE8683' },
]

export function ReaderView({
  bookCode,
  chapterData,
  loading,
  loadError,
  selectedVerse,
  drawerOpen,
  displayMode,
  fontSizeStep,
  audiencePreset,
  savedStates,
  onSelectVerse,
  onOpenDrawer,
  onCloseDrawer,
  onNavigate,
  onPrevChapter,
  onNextChapter,
  hasPrevChapter,
  hasNextChapter,
  onChangeAudiencePreset,
  onOpenHistoryView,
  onToggleBookmark,
  onToggleUnderline,
  onSetHighlight,
  onSaveNote,
}: ReaderViewProps) {
  const book = getBookMeta(bookCode)
  const chapterNum = chapterData?.chapter ?? 1
  const [bookGuides, setBookGuides] = useState<ChapterGuide[] | undefined>(() =>
    getCachedChapterGuides(bookCode)
  )
  const [viewStyle, setViewStyle] = usePersistentState<ReaderViewStyle>('bi_view_style', 'verse')
  const [speechMode, setSpeechMode] = usePersistentState<SpeechMode>('bi_speech_mode', 'bilingual')
  const speech = useSpeechReader()

  useEffect(() => {
    let alive = true
    const cached = getCachedChapterGuides(bookCode)
    if (cached) {
      setBookGuides(cached)
      return
    }
    loadChapterGuidesForBook(bookCode)
      .then((list) => {
        if (alive) setBookGuides(list)
      })
      .catch(() => {
        if (alive) setBookGuides([])
      })
    return () => {
      alive = false
    }
  }, [bookCode])

  useEffect(() => {
    speech.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookCode, chapterNum])

  const chapterGuide = useMemo(
    () => findChapterGuide(bookGuides, chapterNum),
    [bookGuides, chapterNum]
  )

  const [guideExpanded, setGuideExpanded] = useState(false)
  const [noteOpenVerse, setNoteOpenVerse] = useState<number | null>(null)
  const [noteDraft, setNoteDraft] = useState('')
  const [copiedVerse, setCopiedVerse] = useState<number | null>(null)
  const [savedToastVerse, setSavedToastVerse] = useState<number | null>(null)
  const savedToastTimerRef = useRef<number | null>(null)
  const [chapterCommentary, setChapterCommentary] = useState<Map<number, VerseCommentary>>(
    () => getCachedChapterCommentary(bookCode, chapterNum) ?? new Map()
  )

  const flashSaved = (verseNumber: number) => {
    setSavedToastVerse(verseNumber)
    if (savedToastTimerRef.current) {
      window.clearTimeout(savedToastTimerRef.current)
    }
    savedToastTimerRef.current = window.setTimeout(() => {
      setSavedToastVerse(null)
    }, 1500)
  }

  useEffect(() => {
    return () => {
      if (savedToastTimerRef.current) {
        window.clearTimeout(savedToastTimerRef.current)
      }
    }
  }, [])

  const verseRefs = useRef<Record<number, HTMLDivElement | null>>({})

  useEffect(() => {
    let cancelled = false
    if (!hasChapterCommentary(bookCode, chapterNum)) {
      setChapterCommentary(new Map())
      return
    }
    const cached = getCachedChapterCommentary(bookCode, chapterNum)
    if (cached) {
      setChapterCommentary(cached)
      return
    }
    loadChapterCommentary(bookCode, chapterNum).then((map) => {
      if (!cancelled) setChapterCommentary(map)
    })
    return () => {
      cancelled = true
    }
  }, [bookCode, chapterNum])

  useEffect(() => {
    if (selectedVerse && verseRefs.current[selectedVerse]) {
      verseRefs.current[selectedVerse]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      })
    }
  }, [bookCode, chapterNum, selectedVerse])

  // Clear inline quick-note editor when switching selected verse
  useEffect(() => {
    if (noteOpenVerse !== selectedVerse) {
      setNoteOpenVerse(null)
    }
  }, [selectedVerse, noteOpenVerse])

  const zhSizeClass =
    fontSizeStep === -1
      ? 'text-[16.5px] leading-[1.82]'
      : fontSizeStep === 0
      ? 'text-[18.5px] leading-[1.88]'
      : fontSizeStep === 1
      ? 'text-[20.5px] leading-[1.9]'
      : 'text-[22.5px] leading-[1.92]'

  const enSizeClass =
    fontSizeStep === -1
      ? 'text-[13px] leading-[1.64]'
      : fontSizeStep === 0
      ? 'text-[14.2px] leading-[1.68]'
      : fontSizeStep === 1
      ? 'text-[15.5px] leading-[1.72]'
      : 'text-[16.8px] leading-[1.74]'

  const activeVerseObj = chapterData?.verses.find((v) => v.verse === selectedVerse) ?? null
  const activeCommentary = activeVerseObj
    ? chapterCommentary.get(activeVerseObj.verse)
    : undefined

  const getVerseKey = (ch: number, v: number) => `${bookCode}:${ch}:${v}`

  const handleVerseClick = (verseNumber: number) => {
    // 核心交互规则：点一下只划线 + 显示标注提示，不立刻弹出研读内容！
    if (selectedVerse === verseNumber) {
      onSelectVerse(null)
      onCloseDrawer()
    } else {
      onSelectVerse(verseNumber)
      // 保持抽屉收起，由用户主动点击「查看研读」才展开内容
      if (drawerOpen) {
        onCloseDrawer()
      }
    }
  }

  const handleCopyVerse = (verseNumber: number, zh: string, en: string) => {
    const text = `${book.bookNameZh} ${chapterNum}:${verseNumber}\n${zh}\n${en}`
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopiedVerse(verseNumber)
    setTimeout(() => setCopiedVerse(null), 1500)
  }

  const chapterCompletedCount = useMemo(() => {
    if (!chapterData) return 0
    return chapterData.verses.filter((v) => chapterCommentary.has(v.verse)).length
  }, [chapterData, chapterCommentary])

  const activeVerseIdx = useMemo(() => {
    if (!chapterData || selectedVerse === null) return -1
    return chapterData.verses.findIndex((v) => v.verse === selectedVerse)
  }, [chapterData, selectedVerse])

  const canPrevVerse = activeVerseIdx > 0 || hasPrevChapter
  const canNextVerse =
    (chapterData ? activeVerseIdx >= 0 && activeVerseIdx < chapterData.verses.length - 1 : false) ||
    hasNextChapter

  const handlePrevVerse = () => {
    if (!chapterData) return
    if (activeVerseIdx > 0) {
      onNavigate(bookCode, chapterNum, chapterData.verses[activeVerseIdx - 1].verse, true)
    } else if (hasPrevChapter) {
      if (chapterNum > 1) {
        onNavigate(bookCode, chapterNum - 1, 1, true)
      } else {
        onPrevChapter()
      }
    }
  }

  const handleNextVerse = () => {
    if (!chapterData) return
    if (activeVerseIdx >= 0 && activeVerseIdx < chapterData.verses.length - 1) {
      onNavigate(bookCode, chapterNum, chapterData.verses[activeVerseIdx + 1].verse, true)
    } else if (hasNextChapter) {
      if (chapterNum < book.totalChapters) {
        onNavigate(bookCode, chapterNum + 1, 1, true)
      } else {
        onNextChapter()
      }
    }
  }

  const buildSpeechQueue = (mode: SpeechMode, fromVerse?: number | null): SpeechItem[] => {
    if (!chapterData) return []
    const startIdx =
      fromVerse != null
        ? Math.max(0, chapterData.verses.findIndex((v) => v.verse === fromVerse))
        : activeVerseIdx >= 0
          ? activeVerseIdx
          : 0
    const cleanZh = (t?: string) => {
      const s = t?.trim() ?? ''
      return s && s !== '并入上节' ? s : ''
    }
    const cleanEn = (t?: string) => t?.trim() ?? ''
    const items: SpeechItem[] = []
    for (const v of chapterData.verses.slice(startIdx)) {
      const zh = cleanZh(v.zh)
      const en = cleanEn(v.en)
      if (mode === 'zh') {
        if (zh) items.push({ verse: v.verse, lang: 'zh', text: zh })
      } else if (mode === 'en') {
        if (en) items.push({ verse: v.verse, lang: 'en', text: en })
      } else {
        if (zh) items.push({ verse: v.verse, lang: 'zh', text: zh })
        if (en) items.push({ verse: v.verse, lang: 'en', text: en })
      }
    }
    return items
  }

  const speechModeLabel = (mode: SpeechMode) =>
    mode === 'zh' ? '中文' : mode === 'en' ? '英文' : '中英逐节交替'

  const handleToggleSpeech = () => {
    if (speech.speaking) {
      speech.stop()
      return
    }
    const items = buildSpeechQueue(speechMode)
    speech.play(items, speechMode)
  }

  const handleChangeSpeechMode = (next: SpeechMode) => {
    setSpeechMode(next)
    if (speech.speaking) {
      const items = buildSpeechQueue(next, speech.activeVerse)
      speech.play(items, next)
    }
  }

  return (
    <div className="max-w-[1440px] mx-auto flex items-start relative">
      {/* Main reading pane */}
      <main
        className={`flex-1 min-w-0 px-4 sm:px-8 pt-6 pb-safe-nav transition-all ${
          drawerOpen ? 'max-w-[820px] mx-auto' : 'max-w-[780px] mx-auto'
        }`}
      >
        {/* Book / Chapter Heading */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span
                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {book.category}
              </span>
              <span className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                {book.bookNameEn} · 第 {chapterNum} / {book.totalChapters} 章
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div
                className="h-7 rounded-md border inline-flex items-center p-0.5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setViewStyle('verse')}
                  className="h-full px-1.5 rounded text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: viewStyle === 'verse' ? 'var(--accent-soft)' : 'transparent',
                    color: viewStyle === 'verse' ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                  title="逐节对照排版"
                >
                  <List className="w-3 h-3" /> 逐节
                </button>
                <button
                  type="button"
                  onClick={() => setViewStyle('paragraph')}
                  className="h-full px-1.5 rounded text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: viewStyle === 'paragraph' ? 'var(--accent-soft)' : 'transparent',
                    color: viewStyle === 'paragraph' ? 'var(--accent)' : 'var(--ink-muted)',
                  }}
                  title="连续段落阅读"
                >
                  <AlignJustify className="w-3 h-3" /> 段落
                </button>
              </div>

              <div
                className="h-7 rounded-md border inline-flex items-center p-0.5 gap-0.5"
                style={{
                  backgroundColor: speech.speaking ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: speech.speaking ? 'var(--accent)' : 'var(--border-hairline)',
                }}
                role="group"
                aria-label="朗读控制与语言模式"
              >
                <button
                  type="button"
                  onClick={handleToggleSpeech}
                  className="h-full px-1.5 rounded text-[12px] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: speech.speaking ? 'var(--accent)' : 'transparent',
                    color: speech.speaking ? '#FFF' : 'var(--ink-secondary)',
                  }}
                  title={
                    speech.speaking
                      ? `停止朗读（当前：${speechModeLabel(speech.mode)}）`
                      : `开始朗读本章（${speechModeLabel(speechMode)}）`
                  }
                >
                  {speech.speaking ? <Square className="w-2.5 h-2.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{speech.speaking ? '停止' : '朗读'}</span>
                </button>
                <span
                  className="w-px h-3.5 shrink-0"
                  style={{ backgroundColor: 'var(--border-hairline)' }}
                  aria-hidden="true"
                />
                {(
                  [
                    { id: 'zh', label: '中', title: '朗读中文（和合本）' },
                    { id: 'en', label: '英', title: '朗读英文（WEB）' },
                    { id: 'bilingual', label: '中英', title: '逐节交替朗读中文与英文' },
                  ] as const
                ).map((opt) => {
                  const active = speechMode === opt.id
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleChangeSpeechMode(opt.id)}
                      aria-pressed={active}
                      className="h-full px-1.5 rounded text-[11px] font-medium inline-flex items-center cursor-pointer whitespace-nowrap transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--ink-muted)',
                      }}
                      title={opt.title}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>

              <div className="inline-flex items-center gap-1.5">
                <button
                  onClick={onPrevChapter}
                  disabled={!hasPrevChapter}
                  className="h-7 px-2 rounded-md border text-[12px] inline-flex items-center gap-0.5 disabled:opacity-35 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> 上一章
                </button>
                <button
                  onClick={onNextChapter}
                  disabled={!hasNextChapter}
                  className="h-7 px-2 rounded-md border text-[12px] inline-flex items-center gap-0.5 disabled:opacity-35 cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  下一章 <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <h1 className="font-editorial text-[30px] sm:text-[36px] font-semibold tracking-[0.06em] leading-tight m-0">
            {book.bookNameZh} · 第 {chapterNum} 章
          </h1>
          {chapterGuide ? (
            <p className="text-[14px] mt-1.5 mb-0" style={{ color: 'var(--ink-secondary)' }}>
              {chapterGuide.title} — {chapterGuide.subtitle}
            </p>
          ) : (
            <p className="text-[13.5px] mt-1.5 mb-0" style={{ color: 'var(--ink-secondary)' }}>
              {book.theme}
            </p>
          )}

          {speech.error && (
            <div
              className="mt-2 px-3 py-1.5 rounded-lg border text-[12px]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-muted)',
              }}
              role="status"
            >
              {speech.error}
            </div>
          )}

          {/* Collapsible Guide Card */}
          <div
            className="mt-4 rounded-xl border overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              onClick={() => setGuideExpanded((x) => !x)}
              className="w-full px-4 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                <span className="text-[13px] font-medium">
                  {chapterGuide ? '本章导读与分段大纲' : `${book.bookNameZh} 书卷导读与背景`}
                </span>
                {chapterCompletedCount > 0 && (
                  <span
                    className="text-[10.5px] px-1.5 py-0.5 rounded tabular-nums"
                    style={{ backgroundColor: 'var(--sage-bg)', color: 'var(--sage-ink)' }}
                  >
                  <span className="text-[11px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                    {book.totalChapters} 章
                  </span>
                  </span>
                )}
              </div>
              <span className="text-[12px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
                {guideExpanded ? '收起' : '展开'}
              </span>
            </button>

            <div className="accordion-body" data-open={guideExpanded}>
              <div className="accordion-inner">
                <div
                  className="px-4 pb-4 pt-2 border-t text-[13px] leading-[1.7] space-y-2.5"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  {chapterGuide ? (
                    <>
                      <p className="m-0">{chapterGuide.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {chapterGuide.outline.map((p, idx) => (
                          <button
                            key={idx}
                            onClick={() => onNavigate(bookCode, chapterNum, p.startVerse, false)}
                            className="text-[11.5px] px-2 py-1 rounded-md border cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-canvas)',
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--ink-secondary)',
                            }}
                          >
                            {p.startVerse}–{p.endVerse} · {p.title}
                          </button>
                        ))}
                      </div>
                      <p className="m-0 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                        背景提示：{chapterGuide.backgroundNote}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="m-0">{book.summary}</p>
                      <p className="m-0 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                        {book.author} · {book.dateWritten}
                      </p>
                      <div className="space-y-1">
                        {book.outline.map((line, i) => (
                          <div key={i} className="text-[12px]">· {line}</div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading / Error */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center gap-3" style={{ color: 'var(--ink-muted)' }}>
            <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--accent)' }} />
            <span className="text-[13px]">正在载入《{book.bookNameZh}》中英双语经文……</span>
          </div>
        )}

        {loadError && !loading && (
          <div
            className="p-5 rounded-xl border text-[13.5px]"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-secondary)',
            }}
          >
            加载书卷失败：{loadError}
          </div>
        )}

        {/* Speech error toast */}
        {speech.error && (
          <div
            className="mb-4 px-3 py-2 rounded-lg border text-[12px]"
            style={{
              backgroundColor: 'var(--history-bg)',
              borderColor: 'var(--history-border)',
              color: 'var(--history-ink)',
            }}
          >
            {speech.error}
          </div>
        )}

        {/* Scripture verses */}
        {!loading && !loadError && chapterData && viewStyle === 'paragraph' && (
          <div className="space-y-5">
            {(chapterGuide?.outline.length
              ? chapterGuide.outline
              : [{ startVerse: 1, endVerse: chapterData.verses[chapterData.verses.length - 1]?.verse ?? 1, title: '' }]
            ).map((sec, sIdx) => {
              const secVerses = chapterData.verses.filter(
                (v) => v.verse >= sec.startVerse && v.verse <= sec.endVerse
              )
              if (secVerses.length === 0) return null
              const useEn = displayMode === 'en'
              return (
                <section key={sIdx} className="space-y-2">
                  {sec.title && (
                    <div className="pt-2 flex items-center gap-2">
                      <span
                        className="text-[12.5px] font-semibold tracking-wide"
                        style={{ color: 'var(--accent)' }}
                      >
                        {sec.title}
                      </span>
                      <span className="flex-1 h-px" style={{ backgroundColor: 'var(--border-hairline)' }} />
                    </div>
                  )}
                  <p className={`m-0 ${useEn ? `font-scripture-en ${enSizeClass}` : `font-scripture-zh ${zhSizeClass}`}`}>
                    {secVerses.map((v) => {
                      const state = savedStates[getVerseKey(chapterNum, v.verse)]
                      const isSelected = selectedVerse === v.verse
                      const isSpeakingZh = speech.activeVerse === v.verse && speech.activeLang === 'zh'
                      const isSpeakingEn = speech.activeVerse === v.verse && speech.activeLang === 'en'
                      const isSpeaking = useEn ? isSpeakingEn : isSpeakingZh || (speech.activeVerse === v.verse && !speech.activeLang)
                      const hlClass = state?.highlight ? `verse-hl-${state.highlight}` : ''
                      const text = useEn ? v.en : v.zh
                      return (
                        <span
                          key={v.verse}
                          onClick={() => {
                            onSelectVerse(v.verse)
                            onOpenDrawer()
                          }}
                          className={`rounded px-0.5 cursor-pointer transition-colors ${hlClass} ${
                            state?.underlined ? 'underline decoration-2 underline-offset-4' : ''
                          }`}
                          style={{
                            backgroundColor: isSelected
                              ? 'var(--bg-selected)'
                              : isSpeaking
                              ? 'var(--accent-soft)'
                              : undefined,
                          }}
                          title={`${book.shortNameZh} ${chapterNum}:${v.verse}（点击打开研读）`}
                        >
                          <sup
                            className="text-[10.5px] font-semibold mr-1 select-none tabular-nums"
                            style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-muted)' }}
                          >
                            {v.verse}
                          </sup>
                          {text}{' '}
                        </span>
                      )
                    })}
                  </p>
                  {displayMode === 'bilingual' && (
                    <p
                      className={`m-0 font-scripture-en ${enSizeClass}`}
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {secVerses.map((v) => {
                        const isSpeakingEn = speech.activeVerse === v.verse && speech.activeLang === 'en'
                        return (
                        <span
                          key={v.verse}
                          onClick={() => {
                            onSelectVerse(v.verse)
                            onOpenDrawer()
                          }}
                          className="cursor-pointer hover:underline decoration-dotted rounded px-0.5 transition-colors"
                          style={{
                            backgroundColor: isSpeakingEn ? 'var(--accent-soft)' : undefined,
                          }}
                        >
                          <sup className="text-[9.5px] mr-0.5 tabular-nums opacity-70">{v.verse}</sup>
                          {v.en}{' '}
                        </span>
                        )
                      })}
                    </p>
                  )}
                </section>
              )
            })}
          </div>
        )}

        {!loading && !loadError && chapterData && viewStyle === 'verse' && (
          <div className="space-y-1">
            {chapterData.verses.map((v) => {
              const pericope = chapterGuide?.outline.find((p) => p.startVerse === v.verse)
              const isSelected = selectedVerse === v.verse
              const isSpeakingVerse = speech.activeVerse === v.verse
              const isSpeakingZh = isSpeakingVerse && speech.activeLang === 'zh'
              const isSpeakingEn = isSpeakingVerse && speech.activeLang === 'en'
              const state = savedStates[getVerseKey(chapterNum, v.verse)]
              const hasCommentary = chapterCommentary.has(v.verse)
              const verseEvents = getEventsForVerse(bookCode, chapterNum, v.verse)
              const hlClass = state?.highlight ? `verse-hl-${state.highlight}` : ''
              const isNoteOpen = noteOpenVerse === v.verse

              return (
                <div key={v.verse} ref={(el) => { verseRefs.current[v.verse] = el }}>
                  {pericope && (
                    <div className="pt-6 pb-2 flex items-center gap-2">
                      <span
                        className="text-[12.5px] font-semibold tracking-wide"
                        style={{ color: 'var(--accent)' }}
                      >
                        {pericope.title}
                      </span>
                      <span
                        className="flex-1 h-px"
                        style={{ backgroundColor: 'var(--border-hairline)' }}
                      />
                    </div>
                  )}

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => handleVerseClick(v.verse)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handleVerseClick(v.verse)
                      }
                    }}
                    className={`group rounded-xl px-3 sm:px-3.5 py-2.5 transition-colors cursor-pointer outline-none ${hlClass}`}
                    style={{
                      backgroundColor: state?.highlight
                        ? undefined
                        : isSelected
                        ? 'var(--bg-selected)'
                        : isSpeakingVerse
                        ? 'var(--accent-soft)'
                        : 'transparent',
                      boxShadow: isSelected
                        ? 'inset 0 0 0 1.5px var(--accent)'
                        : isSpeakingVerse
                        ? 'inset 0 0 0 1px var(--border-strong)'
                        : undefined,
                    }}
                    aria-pressed={isSelected}
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className="w-6 shrink-0 pt-1 text-[11.5px] font-medium tabular-nums select-none text-right"
                        style={{
                          color: isSelected || isSpeakingVerse ? 'var(--accent)' : 'var(--ink-muted)',
                        }}
                      >
                        {v.verse}
                      </span>

                      <div className="flex-1 min-w-0 space-y-1">
                        {displayMode !== 'en' && (
                          <p
                            className={`font-scripture-zh m-0 rounded px-0.5 transition-colors ${zhSizeClass} ${
                              state?.underlined ? 'verse-underlined-zh' : ''
                            }`}
                            style={{
                              color: 'var(--ink-primary)',
                              fontWeight: isSpeakingZh ? 600 : undefined,
                            }}
                          >
                            {v.zh || (
                              <span className="text-[13px] italic" style={{ color: 'var(--ink-muted)' }}>
                                （和合本将本节并入相邻节号，详见版本分节说明）
                              </span>
                            )}
                          </p>
                        )}

                        {displayMode !== 'zh' && (
                          <p
                            className={`font-scripture-en m-0 rounded px-0.5 transition-colors ${enSizeClass} ${
                              state?.underlined ? 'verse-underlined-en' : ''
                            }`}
                            style={{
                              color:
                                displayMode === 'en' || isSpeakingEn
                                  ? 'var(--ink-primary)'
                                  : 'var(--ink-secondary)',
                              fontWeight: isSpeakingEn ? 500 : undefined,
                            }}
                          >
                            {v.en || (
                              <span className="text-[12px] italic" style={{ color: 'var(--ink-muted)' }}>
                                (WEB omits or relocates this verse number; see textual note.)
                              </span>
                            )}
                          </p>
                        )}

                        {/* Subtle indicators when NOT selected */}
                        {!isSelected && (state?.underlined || state?.bookmarked || state?.note || verseEvents.length > 0 || v.textualNote) && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {verseEvents.length > 0 && (
                              <span
                                className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-1"
                                style={{
                                  backgroundColor: 'var(--history-bg)',
                                  color: 'var(--history-ink)',
                                }}
                              >
                                <Landmark className="w-2.5 h-2.5" />
                                教会历史著名事件
                              </span>
                            )}
                            {state?.underlined && (
                              <span
                                className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }}
                              >
                                <Underline className="w-2.5 h-2.5" />
                                已划线
                              </span>
                            )}
                            {state?.bookmarked && (
                              <span
                                className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }}
                              >
                                <Bookmark className="w-2.5 h-2.5" fill="currentColor" />
                                已书签
                              </span>
                            )}
                            {state?.note && (
                              <span
                                className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"
                                style={{
                                  backgroundColor: 'var(--bg-subtle)',
                                  color: 'var(--ink-secondary)',
                                }}
                              >
                                <MessageSquare className="w-2.5 h-2.5" />
                                有笔记
                              </span>
                            )}
                            {v.textualNote && (
                              <span
                                className="text-[10.5px] px-1.5 py-0.5 rounded"
                                style={{
                                  backgroundColor: 'var(--bg-subtle)',
                                  color: 'var(--ink-muted)',
                                }}
                              >
                                抄本/分节注
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Inline Annotation Prompt Bar — appears on 1st click WITHOUT auto-opening drawer */}
                  {isSelected && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1.5 mb-3 ml-8 sm:ml-10 p-2.5 sm:p-3 rounded-xl border animate-prompt-pop space-y-2.5"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        boxShadow: 'var(--shadow-bar)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11.5px] min-w-0">
                          <span className="font-semibold inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                            <BookOpen className="w-3.5 h-3.5" />
                            已选中 · {book.shortNameZh} {chapterNum}:{v.verse}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded text-[10.5px]"
                            style={{
                              backgroundColor: hasCommentary ? 'var(--sage-bg)' : 'var(--bg-subtle)',
                              color: hasCommentary ? 'var(--sage-ink)' : 'var(--ink-muted)',
                            }}
                          >
                            {hasCommentary ? '研读注释' : '书卷导读'}
                          </span>
                          <span
                            className="px-1.5 py-0.5 rounded text-[10.5px]"
                            style={{
                              backgroundColor: verseEvents.length > 0 ? 'var(--history-bg)' : 'var(--bg-subtle)',
                              color: verseEvents.length > 0 ? 'var(--history-ink)' : 'var(--ink-muted)',
                            }}
                          >
                            {verseEvents.length > 0
                              ? `教会历史著名事件 · ${verseEvents.length} 项`
                              : '教会历史著名事件：待补充'}
                          </span>
                          {savedToastVerse === v.verse && (
                            <span
                              className="px-1.5 py-0.5 rounded text-[10.5px] font-medium inline-flex items-center gap-0.5"
                              style={{
                                backgroundColor: 'var(--sage-bg)',
                                color: 'var(--sage-ink)',
                              }}
                            >
                              <Check className="w-2.5 h-2.5" /> 已自动保存
                            </span>
                          )}
                        </div>

                        <button
                          onClick={() => {
                            onSelectVerse(null)
                            onCloseDrawer()
                          }}
                          className="p-1 rounded hover:opacity-70 cursor-pointer"
                          style={{ color: 'var(--ink-muted)' }}
                          title="收起操作栏"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          onClick={onOpenDrawer}
                          className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white inline-flex items-center gap-1.5 cursor-pointer"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          查看研读
                        </button>

                        <button
                          onClick={() => {
                            onToggleUnderline(bookCode, chapterNum, v.verse)
                            flashSaved(v.verse)
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[12px] font-medium border inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: state?.underlined ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                            borderColor: state?.underlined ? 'var(--accent)' : 'var(--border-hairline)',
                            color: state?.underlined ? 'var(--accent)' : 'var(--ink-primary)',
                          }}
                          aria-pressed={Boolean(state?.underlined)}
                        >
                          <Underline className="w-3.5 h-3.5" />
                          {state?.underlined ? '取消划线' : '标注划线'}
                        </button>

                        {verseEvents.length > 0 && (
                          <button
                            onClick={() => onOpenHistoryView(verseEvents[0].id, bookCode)}
                            className="px-2.5 py-1.5 rounded-lg text-[12px] font-medium border inline-flex items-center gap-1 cursor-pointer"
                            style={{
                              backgroundColor: 'var(--history-bg)',
                              borderColor: 'var(--history-border)',
                              color: 'var(--history-ink)',
                            }}
                          >
                            <Landmark className="w-3.5 h-3.5" />
                            查看历史事件
                          </button>
                        )}

                        <button
                          onClick={() => {
                            onToggleBookmark(bookCode, chapterNum, v.verse)
                            flashSaved(v.verse)
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[12px] border inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: state?.bookmarked ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                            borderColor: state?.bookmarked ? 'var(--accent)' : 'var(--border-hairline)',
                            color: state?.bookmarked ? 'var(--accent)' : 'var(--ink-secondary)',
                          }}
                        >
                          <Bookmark
                            className="w-3.5 h-3.5"
                            fill={state?.bookmarked ? 'currentColor' : 'none'}
                          />
                          {state?.bookmarked ? '已书签' : '书签'}
                        </button>

                        <button
                          onClick={() => {
                            if (isNoteOpen) {
                              setNoteOpenVerse(null)
                            } else {
                              setNoteDraft(state?.note ?? '')
                              setNoteOpenVerse(v.verse)
                            }
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[12px] border inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: state?.note || isNoteOpen ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                            borderColor: 'var(--border-hairline)',
                            color: state?.note || isNoteOpen ? 'var(--accent)' : 'var(--ink-secondary)',
                          }}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          {state?.note ? '编辑笔记' : '记笔记'}
                        </button>

                        <button
                          onClick={() => handleCopyVerse(v.verse, v.zh, v.en)}
                          className="px-2.5 py-1.5 rounded-lg text-[12px] border inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {copiedVerse === v.verse ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> 已复制
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> 复制
                            </>
                          )}
                        </button>

                        <div
                          className="flex items-center gap-1 pl-1.5 ml-0.5 border-l"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <Highlighter className="w-3.5 h-3.5 mr-0.5" style={{ color: 'var(--ink-muted)' }} />
                          {HL_DOTS.map((d) => {
                            const active = state?.highlight === d.id
                            return (
                              <button
                                key={d.id}
                                onClick={() => {
                                  onSetHighlight(bookCode, chapterNum, v.verse, active ? undefined : d.id)
                                  flashSaved(v.verse)
                                }}
                                className="w-5 h-5 rounded-full border-2 cursor-pointer transition-transform hover:scale-110"
                                style={{
                                  backgroundColor: d.color,
                                  borderColor: active ? 'var(--ink-primary)' : 'transparent',
                                }}
                                title={active ? `取消${d.label}高亮` : `${d.label}高亮`}
                                aria-label={active ? `取消${d.label}高亮` : `${d.label}高亮`}
                                aria-pressed={active}
                              />
                            )
                          })}
                          {state?.highlight && (
                            <button
                              onClick={() => {
                                onSetHighlight(bookCode, chapterNum, v.verse, undefined)
                                flashSaved(v.verse)
                              }}
                              className="w-5 h-5 rounded-full inline-flex items-center justify-center border cursor-pointer ml-0.5"
                              style={{
                                borderColor: 'var(--border-strong)',
                                color: 'var(--ink-muted)',
                                backgroundColor: 'var(--bg-canvas)',
                              }}
                              title="清除背景色"
                              aria-label="清除背景色"
                            >
                              <X className="w-2.5 h-2.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {isNoteOpen && (
                        <div
                          className="pt-2 border-t space-y-2"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <textarea
                            value={noteDraft}
                            onChange={(e) => setNoteDraft(e.target.value)}
                            rows={2}
                            placeholder={`记录对 ${book.shortNameZh} ${chapterNum}:${v.verse} 的默想或标注……`}
                            className="w-full rounded-lg border px-2.5 py-1.5 text-[12.5px] leading-[1.6] outline-none resize-y"
                            style={{
                              backgroundColor: 'var(--bg-canvas)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--ink-primary)',
                            }}
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setNoteOpenVerse(null)}
                              className="px-2.5 py-1 rounded text-[11.5px] cursor-pointer"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              关闭
                            </button>
                            <button
                              onClick={() => {
                                onSaveNote(bookCode, chapterNum, v.verse, noteDraft.trim())
                                setNoteOpenVerse(null)
                                flashSaved(v.verse)
                              }}
                              className="px-3 py-1 rounded text-[11.5px] font-medium text-white cursor-pointer"
                              style={{ backgroundColor: 'var(--accent)' }}
                            >
                              保存标注
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Footer chapter navigation */}
        {!loading && !loadError && (
          <div
            className="mt-10 pt-5 border-t flex items-center justify-between gap-3"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              onClick={onPrevChapter}
              disabled={!hasPrevChapter}
              className="px-4 py-2 rounded-xl border text-[13px] font-medium inline-flex items-center gap-1.5 disabled:opacity-35 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronLeft className="w-4 h-4" /> 上一章
            </button>
            <span className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
              {book.bookNameZh} 第 {chapterNum} 章
            </span>
            <button
              onClick={onNextChapter}
              disabled={!hasNextChapter}
              className="px-4 py-2 rounded-xl border text-[13px] font-medium inline-flex items-center gap-1.5 disabled:opacity-35 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            >
              下一章 <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </main>

      {/* Study Drawer — only opens when user explicitly clicks 「查看研读」 */}
      {activeVerseObj && (
        <StudyDrawer
          open={drawerOpen}
          bookCode={bookCode}
          chapter={chapterNum}
          verse={activeVerseObj}
          commentary={activeCommentary}
          chapterGuide={chapterGuide}
          audiencePreset={audiencePreset}
          verseState={savedStates[getVerseKey(chapterNum, activeVerseObj.verse)]}
          canPrevVerse={canPrevVerse}
          canNextVerse={canNextVerse}
          onPrevVerse={handlePrevVerse}
          onNextVerse={handleNextVerse}
          onClose={onCloseDrawer}
          onChangeAudiencePreset={onChangeAudiencePreset}
          onJumpToCrossRef={(targetBook, ch, v) => onNavigate(targetBook, ch, v, true)}
          onOpenHistoryView={onOpenHistoryView}
          onToggleBookmark={() => onToggleBookmark(bookCode, chapterNum, activeVerseObj.verse)}
          onToggleUnderline={() => onToggleUnderline(bookCode, chapterNum, activeVerseObj.verse)}
          onSetHighlight={(color) => onSetHighlight(bookCode, chapterNum, activeVerseObj.verse, color)}
          onSaveNote={(note) => onSaveNote(bookCode, chapterNum, activeVerseObj.verse, note)}
        />
      )}
    </div>
  )
}
