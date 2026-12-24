import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  History,
  Landmark,
  Loader2,
  ScrollText,
  Search,
  X,
} from 'lucide-react'
import { loadChapterGuidesForBook } from '../data/chapter_guides'
import { CHURCH_HISTORY_EVENTS } from '../data/church_history'
import { BookedVerseCommentary, loadAllCommentaries } from '../data/commentary'
import { loadEnrichmentForBook } from '../data/enrichment'
import { loadHistoricalBgForBook } from '../data/historical_bg'
import { ALL_BOOKS, getBookMeta, parseNtReference } from '../data/nt_books'
import { getAllCachedNtBooks, loadAllNtBooks } from '../data/nt_loader'
import { ChapterGuide, HistoricalBgPericope, KeyTerm, ScriptureBook, UserVerseState } from '../types'

type SearchScope = 'all' | 'scripture' | 'history' | 'study' | 'notes'

interface StudyIndexItem {
  bookCode: string
  chapter: number
  verse: number
  kind: '考据专述' | '历史背景' | '章导读' | '原文词析'
  title: string
  snippet: string
}

interface SearchModalProps {
  open: boolean
  currentBookCode: string
  savedStates: Record<string, UserVerseState>
  onSelectVerse: (bookCode: string, chapter: number, verse: number) => void
  onOpenHistoryEvent: (eventId: string) => void
  onClose: () => void
}

async function buildStudyItemsForBook(bookCode: string): Promise<StudyIndexItem[]> {
  const [hb, guides, enrich] = await Promise.all([
    loadHistoricalBgForBook(bookCode),
    loadChapterGuidesForBook(bookCode),
    loadEnrichmentForBook(bookCode),
  ])
  const items: StudyIndexItem[] = []
  for (const [k, text] of Object.entries(hb.verseNotes)) {
    const [ch, v] = k.split(':').map(Number)
    items.push({ bookCode, chapter: ch, verse: v, kind: '考据专述', title: `${getBookMeta(bookCode).shortNameZh} ${k}`, snippet: text })
  }
  for (const p of hb.pericopes as HistoricalBgPericope[]) {
    items.push({ bookCode, chapter: p.chapter, verse: p.verseStart, kind: '历史背景', title: p.label, snippet: p.text })
  }
  for (const g of guides as ChapterGuide[]) {
    items.push({
      bookCode,
      chapter: g.chapter,
      verse: 1,
      kind: '章导读',
      title: `${getBookMeta(bookCode).shortNameZh} ${g.chapter}章 · ${g.title}`,
      snippet: `${g.subtitle} — ${g.summary}`,
    })
  }
  if (enrich.keyTerms) {
    for (const [k, list] of Object.entries(enrich.keyTerms)) {
      const [ch, v] = k.split(':').map(Number)
      for (const kt of list as KeyTerm[]) {
        items.push({
          bookCode,
          chapter: ch,
          verse: v,
          kind: '原文词析',
          title: `${kt.original}（${kt.gloss}）`,
          snippet: `${kt.transliteration} · ${kt.englishTerm} — ${kt.note}`,
        })
      }
    }
  }
  return items
}

export function SearchModal({
  open,
  currentBookCode,
  savedStates,
  onSelectVerse,
  onOpenHistoryEvent,
  onClose,
}: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [scope, setScope] = useState<SearchScope>('all')
  const [loadingAllNt, setLoadingAllNt] = useState(false)
  const [allNtLoaded, setAllNtLoaded] = useState(false)
  const [loadingAllStudy, setLoadingAllStudy] = useState(false)
  const [allStudyLoaded, setAllStudyLoaded] = useState(false)
  const [loadingComments, setLoadingComments] = useState(false)
  const [commentsLoaded, setCommentsLoaded] = useState(false)

  const [cachedBooks, setCachedBooks] = useState<ScriptureBook[]>([])
  const [studyItems, setStudyItems] = useState<StudyIndexItem[]>([])
  const [loadedStudyBooks, setLoadedStudyBooks] = useState<Set<string>>(() => new Set())
  const [commentaries, setCommentaries] = useState<BookedVerseCommentary[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const cached = getAllCachedNtBooks()
    setCachedBooks(cached)
    setAllNtLoaded(cached.length >= ALL_BOOKS.length)
    setTimeout(() => inputRef.current?.focus(), 60)

    if (!loadedStudyBooks.has(currentBookCode)) {
      buildStudyItemsForBook(currentBookCode).then((items) => {
        setStudyItems((prev) => {
          const rest = prev.filter((x) => x.bookCode !== currentBookCode)
          return [...rest, ...items]
        })
        setLoadedStudyBooks((prev) => new Set(prev).add(currentBookCode))
      })
    }
  }, [open, currentBookCode, loadedStudyBooks])

  const handleLoadAllNt = async () => {
    if (loadingAllNt || allNtLoaded) return
    setLoadingAllNt(true)
    try {
      const books = await loadAllNtBooks(ALL_BOOKS.map((b) => b.bookCode))
      setCachedBooks(books)
      setAllNtLoaded(true)
    } finally {
      setLoadingAllNt(false)
    }
  }

  const handleLoadAllStudy = async () => {
    if (loadingAllStudy || allStudyLoaded) return
    setLoadingAllStudy(true)
    try {
      const all = await Promise.all(ALL_BOOKS.map((b) => buildStudyItemsForBook(b.bookCode)))
      setStudyItems(all.flat())
      setLoadedStudyBooks(new Set(ALL_BOOKS.map((b) => b.bookCode)))
      setAllStudyLoaded(true)
    } finally {
      setLoadingAllStudy(false)
    }
  }

  const handleLoadAllCommentaries = async () => {
    if (loadingComments || commentsLoaded) return
    setLoadingComments(true)
    try {
      const all = await loadAllCommentaries()
      setCommentaries(all)
      setCommentsLoaded(true)
    } finally {
      setLoadingComments(false)
    }
  }

  const trimmed = query.trim()

  const directRef = useMemo(
    () => parseNtReference(trimmed, currentBookCode),
    [trimmed, currentBookCode]
  )

  const historyMatches = useMemo(() => {
    if (!trimmed) return []
    const q = trimmed.toLowerCase()
    return CHURCH_HISTORY_EVENTS.filter((ev) =>
      [ev.title, ev.year, ev.figuresAndEvents, ev.whatHappened, ev.verses.map((v) => v.label).join(' ')]
        .join(' ')
        .toLowerCase()
        .includes(q)
    ).slice(0, 6)
  }, [trimmed])

  const noteMatches = useMemo(() => {
    if (!trimmed) return []
    const q = trimmed.toLowerCase()
    const hits: { bookCode: string; chapter: number; verse: number; state: UserVerseState }[] = []
    for (const [key, state] of Object.entries(savedStates)) {
      if (!state.note && !state.bookmarked && !state.highlight) continue
      const parts = key.split(':')
      let bookCode = 'JHN'
      let chapter = 1
      let verse = 1
      if (parts.length === 3) {
        bookCode = parts[0]
        chapter = Number(parts[1])
        verse = Number(parts[2])
      } else if (parts.length === 2) {
        chapter = Number(parts[0])
        verse = Number(parts[1])
      } else {
        continue
      }
      const meta = getBookMeta(bookCode)
      const haystack = `${meta.bookNameZh} ${meta.shortNameZh} ${chapter}:${verse} ${state.note ?? ''}`.toLowerCase()
      if (haystack.includes(q)) {
        hits.push({ bookCode, chapter, verse, state })
      }
    }
    return hits.slice(0, 10)
  }, [trimmed, savedStates])

  const scriptureMatches = useMemo(() => {
    if (!trimmed || trimmed.length < 2) return []
    const q = trimmed.toLowerCase()
    const hits: { bookCode: string; chapter: number; verse: number; zh: string; en: string }[] = []
    for (const book of cachedBooks) {
      for (const ch of book.chapters) {
        for (const v of ch.verses) {
          if (v.zh.toLowerCase().includes(q) || v.en.toLowerCase().includes(q)) {
            hits.push({
              bookCode: book.meta.bookCode,
              chapter: ch.chapter,
              verse: v.verse,
              zh: v.zh,
              en: v.en,
            })
            if (hits.length >= 20) return hits
          }
        }
      }
    }
    return hits
  }, [trimmed, cachedBooks])

  const studyMatches = useMemo(() => {
    if (!trimmed || trimmed.length < 2) return []
    const q = trimmed.toLowerCase()
    return studyItems
      .filter((it) => it.title.toLowerCase().includes(q) || it.snippet.toLowerCase().includes(q))
      .slice(0, 14)
  }, [trimmed, studyItems])

  const commentaryMatches = useMemo(() => {
    if (!trimmed || trimmed.length < 2 || commentaries.length === 0) return []
    const q = trimmed.toLowerCase()
    return commentaries
      .filter(
        ({ item: c }) =>
          c.coreMeaning.toLowerCase().includes(q) ||
          c.theology.toLowerCase().includes(q) ||
          c.plainExplanation.toLowerCase().includes(q) ||
          (c.keyTerms?.some(
            (k) =>
              k.original.toLowerCase().includes(q) ||
              k.transliteration.toLowerCase().includes(q) ||
              k.englishTerm.toLowerCase().includes(q) ||
              k.gloss.toLowerCase().includes(q)
          ) ?? false)
      )
      .slice(0, 10)
  }, [trimmed, commentaries])

  if (!open) return null

  const show = (tab: SearchScope) => scope === 'all' || scope === tab
  const tabs: { id: SearchScope; label: string }[] = [
    { id: 'all', label: '全部' },
    { id: 'scripture', label: '经文' },
    { id: 'study', label: '考据与导读' },
    { id: 'history', label: '教会历史' },
    { id: 'notes', label: '我的标注' },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[7vh] p-3 bg-black/40 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="全书圣经检索"
        className="w-full max-w-[660px] rounded-2xl border overflow-hidden flex flex-col max-h-[82vh]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          boxShadow: 'var(--shadow-floating)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div
          className="flex items-center gap-2.5 px-4 py-3 border-b shrink-0"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索引用（创 1:1、出 3:14、罗 8:28）、考据、词析、教会历史或标注…"
            className="flex-1 bg-transparent border-0 outline-none text-[14.5px]"
            style={{ color: 'var(--ink-primary)' }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded hover:opacity-70 cursor-pointer"
              style={{ color: 'var(--ink-muted)' }}
              aria-label="清空"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[11px] px-2 py-1 rounded border cursor-pointer shrink-0"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--ink-muted)' }}
          >
            Esc
          </button>
        </div>

        {/* Scope tabs & lazy index actions */}
        <div
          className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2 shrink-0"
          style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center gap-1">
            {tabs.map((t) => {
              const active = scope === t.id
              return (
                <button
                  key={t.id}
                  onClick={() => setScope(t.id)}
                  className="px-2 py-0.5 rounded-md text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {!allNtLoaded && (
              <button
                onClick={handleLoadAllNt}
                disabled={loadingAllNt}
                className="inline-flex items-center gap-1 font-medium cursor-pointer disabled:opacity-50"
                style={{ color: 'var(--accent)' }}
              >
                {loadingAllNt && <Loader2 className="w-3 h-3 animate-spin" />}
                加载全书经文
              </button>
            )}
            {!allStudyLoaded && (
              <button
                onClick={handleLoadAllStudy}
                disabled={loadingAllStudy}
                className="inline-flex items-center gap-1 font-medium cursor-pointer disabled:opacity-50"
                style={{ color: 'var(--accent)' }}
              >
                {loadingAllStudy && <Loader2 className="w-3 h-3 animate-spin" />}
                加载全书考据导读
              </button>
            )}
            {!commentsLoaded && (
              <button
                onClick={handleLoadAllCommentaries}
                disabled={loadingComments}
                className="inline-flex items-center gap-1 font-medium cursor-pointer disabled:opacity-50"
                style={{ color: 'var(--accent)' }}
              >
                {loadingComments && <Loader2 className="w-3 h-3 animate-spin" />}
                检索全书注释
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="overflow-y-auto flex-1 p-3 space-y-4">
          {!trimmed && (
            <div className="py-10 text-center space-y-2.5" style={{ color: 'var(--ink-muted)' }}>
              <p className="text-[13px] m-0">
                可直接输入任意已上线书卷引用快速跳转，如 <code className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>创 1:1</code>、<code className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>出 3:14</code>、<code className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>罗 8:28</code>、<code className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>启 13:18</code>
              </p>
              <p className="text-[12px] m-0">
                默认已索引当前书卷的经文、考据专述、章导读与原文词析，以及全部 54 项教会历史事件与你的个人笔记。
              </p>
            </div>
          )}

          {directRef && (
            <button
              onClick={() => {
                onSelectVerse(directRef.bookCode, directRef.chapter, directRef.verse)
                onClose()
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-left cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
              }}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span className="text-[13.5px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  直达经节：{getBookMeta(directRef.bookCode).bookNameZh} {directRef.chapter}:{directRef.verse}
                </span>
              </div>
              <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </button>
          )}

          {show('notes') && noteMatches.length > 0 && (
            <section className="space-y-1.5">
              <div className="px-1 text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                <Bookmark className="w-3.5 h-3.5" /> 我的标注与笔记（{noteMatches.length}）
              </div>
              {noteMatches.map((m) => (
                <button
                  key={`${m.bookCode}:${m.chapter}:${m.verse}`}
                  onClick={() => {
                    onSelectVerse(m.bookCode, m.chapter, m.verse)
                    onClose()
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-semibold">
                    {getBookMeta(m.bookCode).bookNameZh} {m.chapter}:{m.verse}
                  </div>
                  {m.state.note && (
                    <div className="text-[12px] line-clamp-2 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                      {m.state.note}
                    </div>
                  )}
                </button>
              ))}
            </section>
          )}

          {show('study') && (studyMatches.length > 0 || commentaryMatches.length > 0) && (
            <section className="space-y-1.5">
              <div className="px-1 text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                <ScrollText className="w-3.5 h-3.5" />
                考据专述 · 历史背景 · 章导读 · 原文词析（{studyMatches.length + commentaryMatches.length}）
              </div>
              {studyMatches.map((it, idx) => (
                <button
                  key={`${it.bookCode}:${it.chapter}:${it.verse}:${idx}`}
                  onClick={() => {
                    onSelectVerse(it.bookCode, it.chapter, it.verse)
                    onClose()
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded shrink-0"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {it.kind}
                    </span>
                    <span className="text-[12.5px] font-semibold truncate">{it.title}</span>
                  </div>
                  <div className="text-[12px] line-clamp-2 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    {it.snippet}
                  </div>
                </button>
              ))}
              {commentaryMatches.map(({ bookCode: b, item: c }) => (
                <button
                  key={`c:${b}:${c.chapter}:${c.verse}`}
                  onClick={() => {
                    onSelectVerse(b, c.chapter, c.verse)
                    onClose()
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded shrink-0"
                      style={{ backgroundColor: 'var(--sage-bg)', color: 'var(--sage-ink)' }}
                    >
                      逐节注释
                    </span>
                    <span className="text-[12.5px] font-semibold">
                      {getBookMeta(b).bookNameZh} {c.chapter}:{c.verse}
                    </span>
                  </div>
                  <div className="text-[12px] line-clamp-2 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    {c.coreMeaning}
                  </div>
                </button>
              ))}
            </section>
          )}

          {show('history') && historyMatches.length > 0 && (
            <section className="space-y-1.5">
              <div className="px-1 text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--history-ink)' }}>
                <Landmark className="w-3.5 h-3.5" /> 教会历史著名事件（{historyMatches.length}）
              </div>
              {historyMatches.map((ev) => (
                <button
                  key={ev.id}
                  onClick={() => {
                    onOpenHistoryEvent(ev.id)
                    onClose()
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--history-bg)', borderColor: 'var(--history-border)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold" style={{ color: 'var(--ink-primary)' }}>{ev.title}</span>
                    <span className="text-[11px] shrink-0" style={{ color: 'var(--history-ink)' }}>{ev.year}</span>
                  </div>
                  <div className="text-[12px] line-clamp-1 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                    {ev.whatHappened}
                  </div>
                </button>
              ))}
            </section>
          )}

          {show('scripture') && scriptureMatches.length > 0 && (
            <section className="space-y-1.5">
              <div className="px-1 text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--ink-secondary)' }}>
                <History className="w-3.5 h-3.5" /> 经文匹配（{scriptureMatches.length}）
              </div>
              {scriptureMatches.map((m) => (
                <button
                  key={`${m.bookCode}:${m.chapter}:${m.verse}`}
                  onClick={() => {
                    onSelectVerse(m.bookCode, m.chapter, m.verse)
                    onClose()
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg border cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-semibold">
                    {getBookMeta(m.bookCode).bookNameZh} {m.chapter}:{m.verse}
                  </div>
                  <div className="font-scripture-zh text-[13.5px] line-clamp-2 mt-0.5" style={{ color: 'var(--ink-primary)' }}>
                    {m.zh}
                  </div>
                </button>
              ))}
            </section>
          )}

          {trimmed.length >= 2 &&
            !directRef &&
            historyMatches.length === 0 &&
            noteMatches.length === 0 &&
            studyMatches.length === 0 &&
            commentaryMatches.length === 0 &&
            scriptureMatches.length === 0 && (
              <div className="py-10 text-center text-[13px] space-y-2" style={{ color: 'var(--ink-muted)' }}>
                <p className="m-0">当前已加载范围内未找到 “{trimmed}”。</p>
                {(!allNtLoaded || !allStudyLoaded || !commentsLoaded) && (
                  <p className="text-[12px] m-0">点击上方“加载全书经文 / 考据导读 / 检索全书注释”可扩大至全部 {ALL_BOOKS.length} 卷已上线书卷。</p>
                )}
              </div>
            )}
        </div>
      </div>
    </div>
  )
}
