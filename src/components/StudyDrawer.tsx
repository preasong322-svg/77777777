import { useEffect, useMemo, useState } from 'react'
import {
  Bookmark,
  BookMarked,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileText,
  Highlighter,
  Landmark,
  Layers,
  MessageSquare,
  Underline,
  X,
} from 'lucide-react'
import { getEventsForVerse } from '../data/church_history'
import { TOTAL_COMMENTARY_CHAPTERS, TOTAL_COMMENTARY_VERSES } from '../data/commentary'
import { loadEnrichmentForBook, mergeCrossRefs, mergeKeyTerms } from '../data/enrichment'
import { AVAILABLE_BOOK_CODE_SET, getBookMeta } from '../data/nt_books'
import {
  findPericopeHistoricalBg,
  formatPericopeRange,
  isCrossChapterPericope,
  isPericopeStart,
  loadHistoricalBgForBook,
  type LoadedHistoricalBg,
} from '../data/historical_bg'
import { buildStudyCardText } from '../utils/studyExport'
import {
  AudiencePreset,
  BookEnrichment,
  ChapterGuide,
  ChurchHistoryEvent,
  HighlightColor,
  ScriptureVerse,
  UserVerseState,
  VerseCommentary,
} from '../types'

interface StudyDrawerProps {
  open: boolean
  bookCode: string
  chapter: number
  verse: ScriptureVerse
  commentary?: VerseCommentary
  chapterGuide?: ChapterGuide
  audiencePreset: AudiencePreset
  verseState?: UserVerseState
  canPrevVerse?: boolean
  canNextVerse?: boolean
  onPrevVerse?: () => void
  onNextVerse?: () => void
  onClose: () => void
  onChangeAudiencePreset: (preset: AudiencePreset) => void
  onJumpToCrossRef: (bookCode: string, chapter: number, verse: number) => void
  onOpenHistoryView: (eventId?: string, bookCode?: string) => void
  onToggleBookmark: () => void
  onToggleUnderline: () => void
  onSetHighlight: (color: HighlightColor | undefined) => void
  onSaveNote: (note: string) => void
}

const HIGHLIGHT_OPTIONS: { id: HighlightColor; label: string; dot: string }[] = [
  { id: 'amber', label: '琥珀', dot: '#DFB654' },
  { id: 'sage', label: '苔绿', dot: '#74AD89' },
  { id: 'sky', label: '青灰', dot: '#6E9FC8' },
  { id: 'rose', label: '暖粉', dot: '#CE8683' },
]

function AccordionSection({
  title,
  badge,
  badgeTone = 'history',
  open,
  onToggle,
  children,
}: {
  title: string
  badge?: string
  badgeTone?: 'history' | 'neutral' | 'accent'
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  const badgeStyle =
    badge === '待补充'
      ? { backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }
      : badgeTone === 'neutral'
      ? {
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--ink-muted)',
          border: '1px solid var(--border-hairline)',
        }
      : badgeTone === 'accent'
      ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
      : { backgroundColor: 'var(--history-bg)', color: 'var(--history-ink)' }

  return (
    <div
      className="border rounded-xl overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <button
        onClick={onToggle}
        className="w-full px-3.5 py-2.5 flex items-center justify-between text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[13px] font-semibold truncate">{title}</span>
          {badge && (
            <span
              className="text-[10.5px] px-1.5 py-0.5 rounded shrink-0"
              style={badgeStyle}
            >
              {badge}
            </span>
          )}
        </div>
        <ChevronDown
          className="w-4 h-4 shrink-0 transition-transform"
          style={{
            color: 'var(--ink-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>
      <div className="accordion-body" data-open={open}>
        <div className="accordion-inner">
          <div
            className="px-3.5 pb-3.5 pt-1 text-[13px] leading-[1.72] space-y-2.5 border-t"
            style={{
              color: 'var(--ink-secondary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export function StudyDrawer({
  open,
  bookCode,
  chapter,
  verse,
  commentary,
  chapterGuide,
  audiencePreset,
  verseState,
  canPrevVerse = false,
  canNextVerse = false,
  onPrevVerse,
  onNextVerse,
  onClose,
  onChangeAudiencePreset,
  onJumpToCrossRef,
  onOpenHistoryView,
  onToggleBookmark,
  onToggleUnderline,
  onSetHighlight,
  onSaveNote,
}: StudyDrawerProps) {
  const book = getBookMeta(bookCode)
  const linkedEvents = useMemo(
    () => getEventsForVerse(bookCode, chapter, verse.verse),
    [bookCode, chapter, verse.verse]
  )

  const [copied, setCopied] = useState(false)
  const [copiedCard, setCopiedCard] = useState(false)
  const [noteDraft, setNoteDraft] = useState(verseState?.note ?? '')
  const [noteSavedTick, setNoteSavedTick] = useState(false)
  const [loadedHistory, setLoadedHistory] = useState<LoadedHistoricalBg>({
    pericopes: [],
    verseNotes: {},
  })
  const [enrichment, setEnrichment] = useState<BookEnrichment>({})

  useEffect(() => {
    let alive = true
    loadHistoricalBgForBook(bookCode)
      .then((data) => {
        if (alive) setLoadedHistory(data)
      })
      .catch(() => {
        if (alive) setLoadedHistory({ pericopes: [], verseNotes: {} })
      })
    loadEnrichmentForBook(bookCode)
      .then((data) => {
        if (alive) setEnrichment(data)
      })
      .catch(() => {
        if (alive) setEnrichment({})
      })
    return () => {
      alive = false
    }
  }, [bookCode])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey) return
      if (e.key === 'ArrowLeft' && canPrevVerse && onPrevVerse) {
        e.preventDefault()
        onPrevVerse()
      } else if (e.key === 'ArrowRight' && canNextVerse && onNextVerse) {
        e.preventDefault()
        onNextVerse()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, canPrevVerse, canNextVerse, onPrevVerse, onNextVerse])

  const pericopeHistory = useMemo(
    () => findPericopeHistoricalBg(loadedHistory.pericopes, chapter, verse.verse),
    [loadedHistory.pericopes, chapter, verse.verse]
  )

  const verseKeyStr = `${chapter}:${verse.verse}`
  const dedicatedHistoricalBg =
    commentary?.historicalBg ?? loadedHistory.verseNotes[verseKeyStr]

  const mergedKeyTerms = useMemo(
    () => mergeKeyTerms(commentary?.keyTerms, enrichment.keyTerms?.[verseKeyStr]),
    [commentary?.keyTerms, enrichment.keyTerms, verseKeyStr]
  )

  const mergedCrossRefs = useMemo(
    () => mergeCrossRefs(commentary?.crossRefs, enrichment.otRefs?.[verseKeyStr]),
    [commentary?.crossRefs, enrichment.otRefs, verseKeyStr]
  )

  const verseSources = enrichment.sources?.[verseKeyStr]

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    core: true,
    context: audiencePreset !== 'believer',
    historyBg: audiencePreset !== 'believer',
    terms: audiencePreset === 'pastor',
    theology: audiencePreset !== 'believer',
    history: true,
    cross: false,
    deep: audiencePreset === 'pastor',
    guide: !commentary,
    note: Boolean(verseState?.note),
  })

  useEffect(() => {
    setNoteDraft(verseState?.note ?? '')
  }, [bookCode, chapter, verse.verse, verseState?.note])

  useEffect(() => {
    setOpenSections((prev) => ({
      ...prev,
      core: true,
      context: audiencePreset !== 'believer',
      historyBg: audiencePreset !== 'believer',
      terms: audiencePreset === 'pastor',
      theology: audiencePreset !== 'believer',
      history: true,
      deep: audiencePreset === 'pastor',
      guide: !commentary,
    }))
  }, [audiencePreset, commentary, bookCode, chapter, verse.verse])

  if (!open) return null

  const toggle = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }))

  const handleCopy = () => {
    const text = `${book.bookNameZh} ${chapter}:${verse.verse}\n${verse.zh}\n${verse.en}`
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const handleCopyCard = () => {
    const card = buildStudyCardText({
      bookNameZh: book.bookNameZh,
      bookNameEn: book.bookNameEn,
      chapter,
      verse,
      commentary,
      keyTerms: mergedKeyTerms,
      crossRefs: mergedCrossRefs,
      dedicatedHistoricalBg,
      pericopeHistory,
      sources: verseSources,
      userNote: verseState?.note,
    })
    navigator.clipboard?.writeText(card).catch(() => {})
    setCopiedCard(true)
    setTimeout(() => setCopiedCard(false), 1600)
  }

  const handleSaveNote = () => {
    onSaveNote(noteDraft.trim())
    setNoteSavedTick(true)
    setTimeout(() => setNoteSavedTick(false), 1400)
  }

  // Merge inline commentary churchHistory with global CHURCH_HISTORY_EVENTS without duplicates
  const inlineOnlyHistory =
    commentary?.churchHistory &&
    !linkedEvents.some((e) => e.id === commentary.churchHistory?.eventId)
      ? commentary.churchHistory
      : undefined
  const hasFamousEvent = linkedEvents.length > 0 || Boolean(inlineOnlyHistory)

  const audienceItems: { id: AudiencePreset; label: string }[] = [
    { id: 'believer', label: '信徒阅读' },
    { id: 'leader', label: '小组带领' },
    { id: 'pastor', label: '牧者备课' },
  ]

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className="lg:hidden fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] animate-fade-in"
        onClick={onClose}
      />

      <aside
        aria-label="经节研读面板"
        className="fixed lg:sticky bottom-0 lg:top-14 inset-x-0 lg:inset-auto z-50 lg:z-20 w-full lg:w-[410px] xl:w-[450px] shrink-0 max-h-[86vh] lg:max-h-[calc(100vh-56px)] flex flex-col border-t lg:border-t-0 lg:border-l rounded-t-2xl lg:rounded-none drawer-slide-up"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-drawer)',
        }}
      >
        {/* Top bar */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold tracking-tight truncate">
                {book.bookNameZh} {chapter}:{verse.verse}
              </h2>
              <span
                className="text-[10.5px] px-1.5 py-0.5 rounded font-medium shrink-0"
                style={{
                  backgroundColor: commentary ? 'var(--sage-bg)' : 'var(--bg-subtle)',
                  color: commentary ? 'var(--sage-ink)' : 'var(--ink-muted)',
                }}
              >
                {commentary ? '研读注释' : '书卷导读'}
              </span>
            </div>
            <p className="text-[11.5px] truncate" style={{ color: 'var(--ink-muted)' }}>
              {book.bookNameEn} {chapter}:{verse.verse} · 和合本 + WEB
            </p>
          </div>

          <div className="flex items-center gap-1">
            {onPrevVerse && (
              <button
                type="button"
                onClick={onPrevVerse}
                disabled={!canPrevVerse}
                className="w-7 h-7 rounded-lg flex items-center justify-center border cursor-pointer disabled:opacity-30 shrink-0"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
                title="上一节（Alt + ←）"
                aria-label="上一节"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            )}
            {onNextVerse && (
              <button
                type="button"
                onClick={onNextVerse}
                disabled={!canNextVerse}
                className="w-7 h-7 rounded-lg flex items-center justify-center border cursor-pointer disabled:opacity-30 shrink-0"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
                title="下一节（Alt + →）"
                aria-label="下一节"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer shrink-0 ml-0.5"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
              aria-label="收起研读面板"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick controls */}
        <div
          className="px-4 py-2 border-b flex flex-wrap items-center justify-between gap-2 shrink-0"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="flex items-center gap-1">
            {audienceItems.map((item) => {
              const active = audiencePreset === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeAudiencePreset(item.id)}
                  className="px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={onToggleUnderline}
              className="p-1.5 rounded-md cursor-pointer inline-flex items-center gap-1 text-[11px]"
              style={{
                backgroundColor: verseState?.underlined ? 'var(--accent-soft)' : 'transparent',
                color: verseState?.underlined ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
              title={verseState?.underlined ? '取消划线（自动保存）' : '标注划线（自动保存）'}
              aria-label={verseState?.underlined ? '取消划线' : '标注划线'}
            >
              <Underline className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onToggleBookmark}
              className="p-1.5 rounded-md cursor-pointer"
              style={{
                backgroundColor: verseState?.bookmarked ? 'var(--accent-soft)' : 'transparent',
                color: verseState?.bookmarked ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
              title="书签"
            >
              <Bookmark
                className="w-3.5 h-3.5"
                fill={verseState?.bookmarked ? 'currentColor' : 'none'}
              />
            </button>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-md cursor-pointer"
              style={{ color: 'var(--ink-secondary)' }}
              title="复制经文"
              aria-label="复制经文"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handleCopyCard}
              className="px-2 py-1 rounded-md cursor-pointer inline-flex items-center gap-1 text-[11px] font-medium border"
              style={{
                backgroundColor: copiedCard ? 'var(--sage-bg)' : 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: copiedCard ? 'var(--sage-ink)' : 'var(--accent)',
              }}
              title="复制整节研读卡（含注释、原文、背景与交叉引用）"
            >
              {copiedCard ? <Check className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
              <span>{copiedCard ? '已复制' : '研读卡'}</span>
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-4 py-3.5 space-y-3 pb-safe-nav lg:pb-6">
          {/* Highlight bar */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1.5 text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
              <Highlighter className="w-3.5 h-3.5" />
              <span>荧光高亮</span>
            </div>
            <div className="flex items-center gap-1.5">
              {HIGHLIGHT_OPTIONS.map((opt) => {
                const selected = verseState?.highlight === opt.id
                return (
                  <button
                    key={opt.id}
                    onClick={() => onSetHighlight(selected ? undefined : opt.id)}
                    className="w-5 h-5 rounded-full border-2 cursor-pointer transition-transform hover:scale-110"
                    style={{
                      backgroundColor: opt.dot,
                      borderColor: selected ? 'var(--ink-primary)' : 'transparent',
                    }}
                    title={selected ? `取消${opt.label}高亮` : `${opt.label}高亮`}
                    aria-label={`${opt.label}高亮`}
                  />
                )
              })}
            </div>
          </div>

          {/* Verse quote preview */}
          <div
            className="p-3.5 rounded-xl border space-y-1.5"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {verse.zh ? (
              <p className="font-scripture-zh text-[15px] leading-[1.7] m-0">
                {verse.zh}
              </p>
            ) : (
              <p className="text-[12.5px] italic m-0" style={{ color: 'var(--ink-muted)' }}>
                （和合本未单列本节号，详见下方版本分节说明）
              </p>
            )}
            {verse.en && (
              <p
                className="font-scripture-en text-[12.5px] leading-[1.6] m-0"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {verse.en}
              </p>
            )}
            {verse.textualNote && (
              <p
                className="text-[11.5px] leading-[1.55] pt-1.5 border-t m-0"
                style={{
                  color: 'var(--history-ink)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {verse.textualNote}
              </p>
            )}
          </div>

          {/* 10-item commentary (if hand-crafted for this verse) */}
          {commentary ? (
            <>
              <AccordionSection
                title="核心意思与通俗解释"
                open={openSections.core}
                onToggle={() => toggle('core')}
              >
                <div>
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                    01 经文核心意思
                  </div>
                  <p className="m-0 font-medium" style={{ color: 'var(--ink-primary)' }}>
                    {commentary.coreMeaning}
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                    02 通俗解释
                  </div>
                  <p className="m-0">{commentary.plainExplanation}</p>
                </div>
                <div>
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                    08 生活应用
                  </div>
                  <p className="m-0">{commentary.application}</p>
                </div>
              </AccordionSection>

              <AccordionSection
                title="上下文分析"
                open={openSections.context}
                onToggle={() => toggle('context')}
              >
                <div>
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--accent)' }}>
                    03 上下文分析
                  </div>
                  <p className="m-0">{commentary.context}</p>
                </div>
              </AccordionSection>

              {(dedicatedHistoricalBg || pericopeHistory) && (() => {
                const compactRange = pericopeHistory
                  ? formatPericopeRange(pericopeHistory)
                  : undefined
                const fullRange = pericopeHistory
                  ? formatPericopeRange(pericopeHistory, book.shortNameZh)
                  : undefined
                const crossCh = pericopeHistory
                  ? isCrossChapterPericope(pericopeHistory)
                  : false
                const atStart = pericopeHistory
                  ? isPericopeStart(pericopeHistory, chapter, verse.verse)
                  : true
                const sameChapterCount =
                  pericopeHistory && !crossCh
                    ? pericopeHistory.verseEnd - pericopeHistory.verseStart + 1
                    : undefined
                const headerBadge = dedicatedHistoricalBg
                  ? compactRange
                    ? `含专述 · ${compactRange}`
                    : '本节专述'
                  : crossCh && compactRange
                  ? `跨章 ${compactRange}`
                  : compactRange
                const headerTone = dedicatedHistoricalBg ? 'accent' : 'neutral'

                return (
                  <AccordionSection
                    title="历史文化背景"
                    badge={headerBadge}
                    badgeTone={headerTone}
                    open={openSections.historyBg}
                    onToggle={() => toggle('historyBg')}
                  >
                    {dedicatedHistoricalBg && (
                      <div
                        className="p-2.5 rounded-lg border-l-2 space-y-1"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          borderLeftColor: 'var(--accent)',
                        }}
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className="text-[11px] font-semibold"
                            style={{ color: 'var(--accent)' }}
                          >
                            04 本节考据专述
                          </span>
                        </div>
                        <p
                          className="m-0 text-[12.5px] leading-[1.68]"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {dedicatedHistoricalBg}
                        </p>
                      </div>
                    )}

                    {pericopeHistory && (
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="text-[11px] font-semibold"
                            style={{ color: 'var(--accent)' }}
                          >
                            {dedicatedHistoricalBg ? '所属历史背景' : '04 历史文化背景'}
                          </span>
                          {crossCh && (
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                color: 'var(--accent)',
                              }}
                            >
                              跨章共享
                            </span>
                          )}
                          {!atStart && (
                            <span
                              className="text-[10px] px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: 'var(--bg-canvas)',
                                color: 'var(--ink-muted)',
                                border: '1px solid var(--border-hairline)',
                              }}
                            >
                              同段背景
                            </span>
                          )}
                        </div>
                        <div
                          className="text-[12px] font-medium"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {pericopeHistory.label}
                        </div>
                        <p className="m-0">{pericopeHistory.text}</p>
                        <div
                          className="pt-2 mt-2 border-t flex flex-wrap items-center justify-between gap-2 text-[11px]"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            color: 'var(--ink-muted)',
                          }}
                        >
                          <span>
                            {crossCh
                              ? `跨章覆盖 ${fullRange}（本段共跨多章共享）`
                              : sameChapterCount && sameChapterCount > 1
                              ? `本段涵盖 ${fullRange}（共 ${sameChapterCount} 节共享此背景）`
                              : `本段涵盖 ${fullRange}`}
                          </span>
                          {!atStart && (
                            <button
                              type="button"
                              onClick={() =>
                                onJumpToCrossRef(
                                  bookCode,
                                  pericopeHistory.chapter,
                                  pericopeHistory.verseStart
                                )
                              }
                              className="inline-flex items-center gap-0.5 font-medium cursor-pointer hover:underline"
                              style={{ color: 'var(--accent)' }}
                            >
                              跳至首节 ({pericopeHistory.chapter}:{pericopeHistory.verseStart})
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </AccordionSection>
                )
              })()}

              {mergedKeyTerms.length > 0 && (
                <AccordionSection
                  title={`原文关键词（${mergedKeyTerms.length}）`}
                  open={openSections.terms}
                  onToggle={() => toggle('terms')}
                >
                  <div className="space-y-2.5">
                    {mergedKeyTerms.map((kt, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 rounded-lg border"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        <div className="flex flex-wrap items-baseline gap-2 mb-1">
                          <span className="font-original text-[16px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                            {kt.original}
                          </span>
                          <span className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                            {kt.transliteration}
                          </span>
                          <span
                            className="text-[10.5px] px-1.5 py-0.5 rounded"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                          >
                            {kt.englishTerm}
                          </span>
                        </div>
                        <div className="text-[12.5px] font-medium mb-0.5" style={{ color: 'var(--ink-primary)' }}>
                          {kt.gloss}
                        </div>
                        <p className="m-0 text-[12px] leading-[1.6]">{kt.note}</p>
                      </div>
                    ))}
                  </div>
                </AccordionSection>
              )}

              <AccordionSection
                title="神学意义"
                open={openSections.theology}
                onToggle={() => toggle('theology')}
              >
                <p className="m-0">{commentary.theology}</p>
              </AccordionSection>

              <AccordionSection
                title={`交叉引用（${mergedCrossRefs.length}）`}
                open={openSections.cross}
                onToggle={() => toggle('cross')}
              >
                <div className="space-y-2">
                  {mergedCrossRefs.map((cr, idx) => (
                    <div
                      key={idx}
                      className="flex items-start justify-between gap-2 p-2 rounded-lg"
                      style={{ backgroundColor: 'var(--bg-canvas)' }}
                    >
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                          {cr.ref}
                        </div>
                        <div className="text-[12px] leading-[1.55]">{cr.summary}</div>
                      </div>
                      {cr.chapter && cr.verse && AVAILABLE_BOOK_CODE_SET.has(cr.bookCode ?? bookCode) && (
                        <button
                          onClick={() => onJumpToCrossRef(cr.bookCode ?? bookCode, cr.chapter!, cr.verse!)}
                          className="shrink-0 text-[11px] px-2 py-1 rounded border flex items-center gap-0.5 cursor-pointer"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--accent)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                        >
                          跳转 <ChevronRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </AccordionSection>

              <AccordionSection
                title="深入研读（牧者 / 带领者参考）"
                open={openSections.deep}
                onToggle={() => toggle('deep')}
              >
                <p className="m-0">{commentary.deepStudy}</p>
                {verseSources && verseSources.length > 0 && (
                  <div
                    className="mt-2.5 pt-2 border-t flex items-start gap-1.5 text-[11.5px]"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <BookMarked className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>
                      <strong style={{ color: 'var(--ink-secondary)' }}>参考释经文献：</strong>
                      {verseSources.join('；')}
                    </span>
                  </div>
                )}
              </AccordionSection>
            </>
          ) : (
            <AccordionSection
              title={`${book.bookNameZh} 书卷导读与当前章节`}
              open={openSections.guide}
              onToggle={() => toggle('guide')}
            >
              <p className="m-0">
                <strong style={{ color: 'var(--ink-primary)' }}>核心主题：</strong>
                {book.theme}
              </p>
              <p className="m-0">{book.summary}</p>
              <p className="m-0 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                {book.author} · {book.dateWritten}
              </p>
              {chapterGuide && (
                <div
                  className="p-2.5 rounded-lg border space-y-1"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div className="text-[12px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    第 {chapter} 章：{chapterGuide.title}
                  </div>
                  <p className="m-0 text-[12px]">{chapterGuide.summary}</p>
                </div>
              )}
              <div
                className="text-[11.5px] p-2.5 rounded-lg flex items-start gap-2"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-muted)' }}
              >
                <Layers className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>
                  新约 27 卷与旧约 8 卷（创世记、出埃及记、利未记、民数记、申命记、约书亚记、士师记、路得记）中英双语经文与书卷导读已全部上线；本节逐节精写注释待后续批次补齐（目前已累计完成 {TOTAL_COMMENTARY_CHAPTERS} 章共 {TOTAL_COMMENTARY_VERSES} 节独立精写）。下方「教会历史著名事件」与划线、高亮、笔记已可完整使用。
                </span>
              </div>
            </AccordionSection>
          )}

          {/* 10. 教会历史著名事件 —— ALWAYS SHOWN (with explicit 「待补充」 when not compiled) */}
          <AccordionSection
            title="教会历史著名事件"
            badge={hasFamousEvent ? `已收录 ${linkedEvents.length || 1} 项` : '待补充'}
            open={openSections.history}
            onToggle={() => toggle('history')}
          >
            {hasFamousEvent ? (
              <div className="space-y-3">
                {linkedEvents.map((ev: ChurchHistoryEvent) => (
                  <div
                    key={ev.id}
                    className="p-3 rounded-xl border space-y-2"
                    style={{
                      backgroundColor: 'var(--history-bg)',
                      borderColor: 'var(--history-border)',
                    }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-[11px] font-medium" style={{ color: 'var(--history-ink)' }}>
                          {ev.eraLabel} · {ev.year}
                        </div>
                        <h4 className="text-[13.5px] font-semibold m-0 mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                          {ev.title}
                        </h4>
                      </div>
                      <Landmark className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--history-ink)' }} />
                    </div>
                    <p className="m-0 text-[12.5px] leading-[1.65]" style={{ color: 'var(--ink-primary)' }}>
                      {ev.whatHappened}
                    </p>
                    <div className="text-[12px] space-y-1">
                      <div>
                        <span className="font-semibold" style={{ color: 'var(--history-ink)' }}>关键人物与事件：</span>
                        {ev.figuresAndEvents}
                      </div>
                      <div>
                        <span className="font-semibold" style={{ color: 'var(--history-ink)' }}>历史意义：</span>
                        {ev.significance}
                      </div>
                    </div>
                    {ev.sources.length > 0 && (
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        史料参考：{ev.sources.join('；')}
                      </div>
                    )}
                    <button
                      onClick={() => onOpenHistoryView(ev.id, bookCode)}
                      className="text-[11.5px] font-medium flex items-center gap-1 cursor-pointer pt-1"
                      style={{ color: 'var(--accent)' }}
                    >
                      在「基督教史」板块中查看 <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                {inlineOnlyHistory && (
                  <div
                    className="p-3 rounded-xl border space-y-2"
                    style={{
                      backgroundColor: 'var(--history-bg)',
                      borderColor: 'var(--history-border)',
                    }}
                  >
                    <div className="text-[11px] font-medium" style={{ color: 'var(--history-ink)' }}>
                      {inlineOnlyHistory.period}
                    </div>
                    {inlineOnlyHistory.title && (
                      <h4 className="text-[13.5px] font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                        {inlineOnlyHistory.title}
                      </h4>
                    )}
                    <p className="m-0 text-[12.5px] leading-[1.65]" style={{ color: 'var(--ink-primary)' }}>
                      {inlineOnlyHistory.whatHappened}
                    </p>
                    <div className="text-[12px] space-y-1">
                      <div>
                        <span className="font-semibold" style={{ color: 'var(--history-ink)' }}>关键人物与事件：</span>
                        {inlineOnlyHistory.figuresAndEvents}
                      </div>
                      <div>
                        <span className="font-semibold" style={{ color: 'var(--history-ink)' }}>历史意义：</span>
                        {inlineOnlyHistory.significance}
                      </div>
                    </div>
                    {inlineOnlyHistory.sources && inlineOnlyHistory.sources.length > 0 && (
                      <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        史料参考：{inlineOnlyHistory.sources.join('；')}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div
                  className="p-3 rounded-lg border text-[12.5px] leading-[1.65]"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <div className="font-semibold mb-1" style={{ color: 'var(--ink-primary)' }}>
                    待补充
                  </div>
                  <p className="m-0">
                    整本圣经都对人类与教会历史具有重大影响；本节目前尚未收录广为人知、有明确史料对应节点的教会历史具体事件，统一标注为「待补充」。
                  </p>
                </div>
                <button
                  onClick={() => onOpenHistoryView(undefined, bookCode)}
                  className="w-full py-2 px-3 rounded-lg border text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--accent)',
                  }}
                >
                  <Landmark className="w-3.5 h-3.5" />
                  浏览「基督教史」中 {book.bookNameZh} 相关事件
                </button>
              </div>
            )}
          </AccordionSection>

          {/* Local personal note */}
          <AccordionSection
            title="我的个人笔记"
            badge={verseState?.note ? '已记录' : undefined}
            open={openSections.note}
            onToggle={() => toggle('note')}
          >
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={3}
              placeholder={`写下对 ${book.shortNameZh} ${chapter}:${verse.verse} 的默想、讲道提纲或小组问题……`}
              className="w-full rounded-lg border px-3 py-2 text-[12.5px] leading-[1.6] resize-y outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-strong)',
                color: 'var(--ink-primary)',
              }}
            />
            <div className="flex items-center justify-between">
              <span className="text-[11px] flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                <MessageSquare className="w-3 h-3" /> 仅保存在本机浏览器
              </span>
              <button
                onClick={handleSaveNote}
                className="px-3 py-1 rounded-md text-[12px] font-medium text-white cursor-pointer"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                {noteSavedTick ? '已保存 ✓' : '保存笔记'}
              </button>
            </div>
          </AccordionSection>
        </div>
      </aside>
    </>
  )
}
