import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Clock,
  Landmark,
  Search,
  X,
} from 'lucide-react'
import {
  CHURCH_HISTORY_BOOK_CODES,
  CHURCH_HISTORY_EVENTS,
  getEventsForBook,
  HISTORY_ERAS,
} from '../data/church_history'
import { getBookMeta, NT_BOOKS } from '../data/nt_books'
import { ChurchHistoryEra, ChurchHistoryEvent } from '../types'

interface ChurchHistoryViewProps {
  initialEventId?: string
  initialBookFilter?: string
  onClearInitial: () => void
  onJumpToVerse: (bookCode: string, chapter: number, verse: number) => void
}

export function ChurchHistoryView({
  initialEventId,
  initialBookFilter,
  onClearInitial,
  onJumpToVerse,
}: ChurchHistoryViewProps) {
  const [eraFilter, setEraFilter] = useState<ChurchHistoryEra | 'all'>('all')
  const [bookFilter, setBookFilter] = useState<string>(initialBookFilter || 'all')
  const [regionFilter, setRegionFilter] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'timeline' | 'byBook'>('timeline')
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(
    initialEventId ?? CHURCH_HISTORY_EVENTS[0]?.id ?? null
  )

  useEffect(() => {
    if (initialBookFilter) {
      setBookFilter(initialBookFilter)
    }
    if (initialEventId) {
      setEraFilter('all')
      setBookFilter('all')
      setViewMode('timeline')
      setExpandedId(initialEventId)
      setTimeout(() => {
        const el = document.getElementById(`history-ev-${initialEventId}`)
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 120)
    }
    if (initialEventId || initialBookFilter) {
      onClearInitial()
    }
  }, [initialEventId, initialBookFilter, onClearInitial])

  const totalVerseLinks = useMemo(
    () => CHURCH_HISTORY_EVENTS.reduce((sum, ev) => sum + ev.verses.length, 0),
    []
  )

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase()
    return CHURCH_HISTORY_EVENTS.filter((ev) => {
      if (eraFilter !== 'all' && ev.era !== eraFilter) return false
      if (regionFilter !== 'all') {
        const effectiveRegion =
          ev.region ?? (ev.era === 'early' ? '普世与早期' : '欧美教会史')
        if (effectiveRegion !== regionFilter) return false
      }
      if (
        bookFilter !== 'all' &&
        ev.primaryBook !== bookFilter &&
        !ev.verses.some((v) => v.bookCode === bookFilter)
      ) {
        return false
      }
      if (!q) return true
      const hay = [
        ev.title,
        ev.year,
        ev.category,
        ev.whatHappened,
        ev.figuresAndEvents,
        ev.significance,
        ev.sources.join(' '),
        ev.verses.map((v) => v.label).join(' '),
        getBookMeta(ev.primaryBook).bookNameZh,
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    }).sort((a, b) => a.sortYear - b.sortYear)
  }, [eraFilter, regionFilter, bookFilter, query])

  const groupedByBook = useMemo(() => {
    return NT_BOOKS.map((book) => ({
      book,
      events: filteredEvents.filter(
        (ev) =>
          ev.primaryBook === book.bookCode ||
          ev.verses.some((v) => v.bookCode === book.bookCode)
      ),
    })).filter((g) => g.events.length > 0)
  }, [filteredEvents])

  const renderEventCard = (ev: ChurchHistoryEvent) => {
    const isExpanded = expandedId === ev.id
    return (
      <article
        key={ev.id}
        id={`history-ev-${ev.id}`}
        className="rounded-2xl border overflow-hidden transition-colors"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isExpanded ? 'var(--history-border)' : 'var(--border-hairline)',
        }}
      >
        <button
          onClick={() => setExpandedId(isExpanded ? null : ev.id)}
          className="w-full p-4 sm:p-5 text-left flex items-start justify-between gap-3 cursor-pointer"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span
                className="px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: 'var(--history-bg)', color: 'var(--history-ink)' }}
              >
                {ev.year}
              </span>
              <span
                className="px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
              >
                {ev.category}
              </span>
              {ev.region && (
                <span
                  className="px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {ev.region}
                </span>
              )}
              <span style={{ color: 'var(--ink-muted)' }}>{ev.eraLabel}</span>
            </div>

            <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-tight m-0" style={{ color: 'var(--ink-primary)' }}>
              {ev.title}
            </h3>

            <div className="flex flex-wrap items-center gap-1.5">
              {ev.verses.map((ref, idx) => (
                <span
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation()
                    onJumpToVerse(ref.bookCode, ref.chapter, ref.verseStart)
                  }}
                  role="link"
                  tabIndex={0}
                  className="text-[11.5px] px-2 py-0.5 rounded-md border inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--accent)',
                  }}
                >
                  <BookOpen className="w-3 h-3" />
                  {ref.label}
                </span>
              ))}
            </div>
          </div>

          <ChevronDown
            className="w-4 h-4 shrink-0 mt-1 transition-transform"
            style={{
              color: 'var(--ink-muted)',
              transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        </button>

        <div className="accordion-body" data-open={isExpanded}>
          <div className="accordion-inner">
            <div
              className="px-4 sm:px-5 pb-5 pt-3 border-t space-y-3 text-[13.5px] leading-[1.75]"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              <div>
                <div className="text-[11.5px] font-semibold mb-1" style={{ color: 'var(--history-ink)' }}>
                  发生了什么
                </div>
                <p className="m-0" style={{ color: 'var(--ink-primary)' }}>
                  {ev.whatHappened}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--history-ink)' }}>
                    关键人物、会议与文献
                  </div>
                  <p className="m-0 text-[12.5px] leading-[1.65]">{ev.figuresAndEvents}</p>
                </div>
                <div
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                  <div className="text-[11px] font-semibold mb-1" style={{ color: 'var(--history-ink)' }}>
                    历史意义
                  </div>
                  <p className="m-0 text-[12.5px] leading-[1.65]">{ev.significance}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                  参考史料：{ev.sources.join(' · ')}
                </div>
                <button
                  onClick={() => onJumpToVerse(ev.primaryBook, ev.primaryChapter, ev.primaryVerse)}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-medium text-white inline-flex items-center gap-1 cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  前往经文阅读 <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-7 pb-safe-nav space-y-6">
      {/* Intro Hero */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-[12px] font-medium" style={{ color: 'var(--history-ink)' }}>
          <Landmark className="w-4 h-4" />
          <span>世界基督教史（含东正教、天主教、新教、亚非拉与华人教会史）</span>
        </div>
        <h1 className="font-scripture-zh text-[28px] sm:text-[34px] font-semibold tracking-tight m-0">
          基督教史与新约经文
        </h1>
        <p className="text-[14px] leading-[1.75] max-w-[780px] m-0" style={{ color: 'var(--ink-secondary)' }}>
          <strong>整本圣经都对人类与教会历史具有深远影响。</strong>
          本板块以<strong>世界教会史全局视野</strong>（涵盖早期大公会议、东方正教、欧美传统、亚非拉见证及<strong>华人教会史</strong>），收录史料确凿且与具体新约经节直接相连的<strong>「教会历史著名事件」</strong>；尚未收录具体事件的经节统一标注为<strong>「待补充」</strong>。
        </p>
      </section>

      {/* Live metrics */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: '已收录著名事件', value: `${CHURCH_HISTORY_EVENTS.length} 项`, sub: '均附可靠史料出处' },
          { label: '经文直接关联', value: `${totalVerseLinks} 处`, sub: '点击可跳转划线阅读' },
          { label: '覆盖新约书卷', value: `${CHURCH_HISTORY_BOOK_CODES.length} / 27`, sub: '新约全部书卷已覆盖' },
          { label: '横跨历史时代', value: '5 个时期', sub: '1 世纪至今持续增补' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>{stat.label}</div>
            <div className="text-[20px] font-semibold tracking-tight mt-0.5 tabular-nums">
              {stat.value}
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>{stat.sub}</div>
          </div>
        ))}
      </section>

      {/* Search & Filters */}
      <section
        className="p-4 rounded-2xl border space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索人物、会议、信条、圣乐、书卷或出处（如 路德 / 尼西亚 / 启19:6 / 马礼逊）"
              className="w-full h-9 pl-9 pr-8 rounded-lg border text-[13px] outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                style={{ color: 'var(--ink-muted)' }}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <select
            value={bookFilter}
            onChange={(e) => setBookFilter(e.target.value)}
            className="h-9 px-3 rounded-lg border text-[13px] outline-none cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-primary)',
            }}
          >
            <option value="all">全部新约书卷（27 卷）</option>
            {NT_BOOKS.map((b) => (
              <option key={b.bookCode} value={b.bookCode}>
                {b.bookNameZh}（{getEventsForBook(b.bookCode).length}）
              </option>
            ))}
          </select>

          <div
            className="inline-flex rounded-lg border p-0.5 shrink-0"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <button
              onClick={() => setViewMode('timeline')}
              className="px-3 py-1 rounded-md text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: viewMode === 'timeline' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'timeline' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <Clock className="w-3.5 h-3.5" /> 时间轴
            </button>
            <button
              onClick={() => setViewMode('byBook')}
              className="px-3 py-1 rounded-md text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: viewMode === 'byBook' ? 'var(--bg-surface)' : 'transparent',
                color: viewMode === 'byBook' ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              <BookOpen className="w-3.5 h-3.5" /> 按书卷
            </button>
          </div>
        </div>

        {/* Era & World/Regional pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {HISTORY_ERAS.map((era) => {
            const active = eraFilter === era.id
            return (
              <button
                key={era.id}
                onClick={() => setEraFilter(era.id)}
                className="px-2.5 py-1 rounded-full text-[12px] font-medium transition-colors cursor-pointer border"
                style={{
                  backgroundColor: active ? 'var(--history-bg)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--history-border)' : 'var(--border-hairline)',
                  color: active ? 'var(--history-ink)' : 'var(--ink-secondary)',
                }}
              >
                {era.label} <span className="opacity-70 text-[10.5px]">{era.span}</span>
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <span className="text-[11px] mr-1" style={{ color: 'var(--ink-muted)' }}>全球视野：</span>
          {[
            { id: 'all', label: '世界全局' },
            { id: '普世与早期', label: '普世与早期' },
            { id: '东正教传统', label: '东正教' },
            { id: '欧美教会史', label: '欧美传统' },
            { id: '亚非拉教会', label: '亚非拉' },
            { id: '华人教会史', label: '华人教会史' },
          ].map((reg) => {
            const active = regionFilter === reg.id
            return (
              <button
                key={reg.id}
                onClick={() => setRegionFilter(reg.id)}
                className="px-2.5 py-0.5 rounded-full text-[11.5px] transition-colors cursor-pointer border"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {reg.label}
              </button>
            )
          })}
        </div>
      </section>

      {/* Event list */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-[12.5px]" style={{ color: 'var(--ink-muted)' }}>
          <span>共匹配 {filteredEvents.length} 项教会历史著名事件</span>
          {(eraFilter !== 'all' || regionFilter !== 'all' || bookFilter !== 'all' || query) && (
            <button
              onClick={() => {
                setEraFilter('all')
                setRegionFilter('all')
                setBookFilter('all')
                setQuery('')
              }}
              className="cursor-pointer underline"
              style={{ color: 'var(--accent)' }}
            >
              重置筛选
            </button>
          )}
        </div>

        {filteredEvents.length === 0 ? (
          <div
            className="p-8 rounded-2xl border text-center space-y-1"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--ink-muted)',
            }}
          >
            <div className="text-[14px] font-medium" style={{ color: 'var(--ink-primary)' }}>
              暂无匹配的历史事件
            </div>
            <div className="text-[12.5px]">当前条件以外的新约经节亦处于持续整理「待补充」中。</div>
          </div>
        ) : viewMode === 'timeline' ? (
          <div className="space-y-3">{filteredEvents.map(renderEventCard)}</div>
        ) : (
          <div className="space-y-6">
            {groupedByBook.map(({ book, events }) => (
              <div key={book.bookCode} className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <h2 className="text-[16px] font-semibold m-0">{book.bookNameZh}</h2>
                  <span className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                    {book.bookNameEn} · {events.length} 项关联事件
                  </span>
                  <span className="flex-1 h-px" style={{ backgroundColor: 'var(--border-hairline)' }} />
                </div>
                <div className="space-y-2.5">{events.map(renderEventCard)}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 27-book coverage grid */}
      <section
        className="p-4 sm:p-5 rounded-2xl border space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-semibold m-0">新约 27 卷事件覆盖总览</h2>
          <span className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
            点击任意书卷即可筛选；其余未收录著名事件的经节在阅读页标注「待补充」
          </span>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-9 gap-2">
          {NT_BOOKS.map((book) => {
            const count = getEventsForBook(book.bookCode).length
            const selected = bookFilter === book.bookCode
            return (
              <button
                key={book.bookCode}
                onClick={() => {
                  setBookFilter(selected ? 'all' : book.bookCode)
                  window.scrollTo({ top: 180, behavior: 'smooth' })
                }}
                className="p-2 rounded-lg border text-center transition-colors cursor-pointer"
                style={{
                  backgroundColor: selected ? 'var(--history-bg)' : 'var(--bg-canvas)',
                  borderColor: selected ? 'var(--history-border)' : 'var(--border-hairline)',
                }}
              >
                <div className="text-[12.5px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                  {book.shortNameZh}
                </div>
                <div
                  className="text-[10.5px] tabular-nums"
                  style={{ color: count > 0 ? 'var(--history-ink)' : 'var(--ink-muted)' }}
                >
                  {count > 0 ? `${count} 项` : '待补充'}
                </div>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
