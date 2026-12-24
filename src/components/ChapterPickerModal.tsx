import { useEffect, useState } from 'react'
import { Landmark, X } from 'lucide-react'
import { getEventsForBook } from '../data/church_history'
import {
  getBookMeta,
  NT_BOOKS,
  NT_CATEGORIES,
  OT_BOOKS,
  OT_CATEGORIES,
} from '../data/nt_books'

const CATEGORY_EN: Record<string, string> = {
  摩西五经: 'Pentateuch',
  历史书: 'Historical Books',
  诗歌智慧书: 'Poetry & Wisdom',
  大先知书: 'Major Prophets',
  小先知书: 'Minor Prophets',
  福音书: 'Gospels',
  教会历史: 'Acts & History',
  保罗书信: 'Pauline Epistles',
  普通书信: 'General Epistles',
  预言启示: 'Prophecy & Revelation',
}

interface ChapterPickerModalProps {
  open: boolean
  currentBookCode: string
  currentChapter: number
  onSelect: (bookCode: string, chapter: number) => void
  onClose: () => void
}

export function ChapterPickerModal({
  open,
  currentBookCode,
  currentChapter,
  onSelect,
  onClose,
}: ChapterPickerModalProps) {
  const [selectedBookCode, setSelectedBookCode] = useState(currentBookCode)
  const [testament, setTestament] = useState<'OT' | 'NT'>(
    OT_BOOKS.some((b) => b.bookCode === currentBookCode) ? 'OT' : 'NT'
  )

  useEffect(() => {
    if (open) {
      setSelectedBookCode(currentBookCode)
      setTestament(OT_BOOKS.some((b) => b.bookCode === currentBookCode) ? 'OT' : 'NT')
    }
  }, [open, currentBookCode])

  if (!open) return null

  const activeBook = getBookMeta(selectedBookCode)
  const chapters = Array.from({ length: activeBook.totalChapters }, (_, i) => i + 1)
  const categories = testament === 'OT' ? OT_CATEGORIES : NT_CATEGORIES
  const booksSource = testament === 'OT' ? OT_BOOKS : NT_BOOKS

  const handleSwitchTestament = (next: 'OT' | 'NT') => {
    setTestament(next)
    if (next === 'OT' && !OT_BOOKS.some((b) => b.bookCode === selectedBookCode)) {
      setSelectedBookCode(OT_BOOKS[0].bookCode)
    } else if (next === 'NT' && !NT_BOOKS.some((b) => b.bookCode === selectedBookCode)) {
      setSelectedBookCode(NT_BOOKS[0].bookCode)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/45 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="选择圣经书卷与章节 Select Book & Chapter"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[880px] max-h-[85vh] rounded-2xl border flex flex-col overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-modal)',
        }}
      >
        {/* Top Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-baseline gap-2">
                <h2 className="text-[16px] font-semibold m-0 tracking-tight">选择书卷与章节</h2>
                <span className="text-[12px] font-medium" style={{ color: 'var(--ink-muted)' }}>
                  Books & Chapters
                </span>
              </div>
              <div
                className="inline-flex rounded-lg p-0.5 border text-[12px]"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-hairline)',
                }}
                role="tablist"
                aria-label="旧约与新约切换 Testament"
              >
                <button
                  role="tab"
                  aria-selected={testament === 'OT'}
                  onClick={() => handleSwitchTestament('OT')}
                  className="px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: testament === 'OT' ? 'var(--accent-soft)' : 'transparent',
                    color: testament === 'OT' ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  旧约 OT · {OT_BOOKS.length}
                </button>
                <button
                  role="tab"
                  aria-selected={testament === 'NT'}
                  onClick={() => handleSwitchTestament('NT')}
                  className="px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap"
                  style={{
                    backgroundColor: testament === 'NT' ? 'var(--accent-soft)' : 'transparent',
                    color: testament === 'NT' ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  新约 NT · {NT_BOOKS.length}
                </button>
              </div>
            </div>
            <p className="text-[11.5px] m-0 mt-1" style={{ color: 'var(--ink-muted)' }}>
              {testament === 'OT'
                ? 'Old Testament · 39 卷 · 929 章 · 和合本简体 (CUV) & World English Bible (WEB)'
                : 'New Testament · 27 卷 · 260 章 · 和合本简体 (CUV) & World English Bible (WEB)'}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="关闭"
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer hover:bg-black/5"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 sm:grid-cols-[1.2fr_1fr] min-h-0">
          {/* Books List */}
          <div
            className="p-4 sm:border-r space-y-4 sm:overflow-y-auto"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {categories.map((cat) => {
              const books = booksSource.filter((b) => b.category === cat)
              if (books.length === 0) return null
              return (
                <div key={cat}>
                  <div className="flex items-baseline justify-between gap-2 mb-2 px-0.5">
                    <span
                      className="text-[12px] font-semibold tracking-wide"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {cat}
                    </span>
                    <span
                      className="text-[10.5px] font-medium uppercase tracking-wider"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {CATEGORY_EN[cat] ?? ''}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {books.map((b) => {
                      const active = b.bookCode === selectedBookCode
                      const histCount = getEventsForBook(b.bookCode).length
                      return (
                        <button
                          key={b.bookCode}
                          onClick={() => setSelectedBookCode(b.bookCode)}
                          className="px-3 py-2 rounded-xl border text-left transition-all cursor-pointer"
                          style={{
                            backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                            borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                          }}
                        >
                          <div className="flex items-baseline justify-between gap-1.5">
                            <span
                              className="text-[13.5px] font-semibold truncate"
                              style={{ color: active ? 'var(--accent)' : 'var(--ink-primary)' }}
                            >
                              {b.bookNameZh}
                            </span>
                            <span
                              className="text-[10.5px] tabular-nums shrink-0 font-medium"
                              style={{ color: active ? 'var(--accent)' : 'var(--ink-muted)' }}
                            >
                              {b.totalChapters} Ch
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-1 mt-0.5">
                            <span
                              className="text-[11px] truncate"
                              style={{ color: 'var(--ink-muted)' }}
                            >
                              {b.bookNameEn}
                            </span>
                            {histCount > 0 && (
                              <span
                                className="inline-flex items-center gap-0.5 text-[10px] tabular-nums shrink-0"
                                style={{ color: 'var(--history-ink)' }}
                                title={`${histCount} 处历史事件`}
                              >
                                <Landmark className="w-2.5 h-2.5" />
                                {histCount}
                              </span>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Chapters Grid */}
          <div className="p-4 sm:p-5 sm:overflow-y-auto space-y-4">
            <div className="pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <h3 className="text-[17px] font-semibold m-0 leading-tight">
                  {activeBook.bookNameZh}
                </h3>
                <span
                  className="text-[11px] font-semibold tracking-wider uppercase px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    color: 'var(--ink-muted)',
                  }}
                >
                  {activeBook.bookCode}
                </span>
              </div>
              <p className="text-[13px] font-medium m-0 mt-0.5" style={{ color: 'var(--accent)' }}>
                {activeBook.bookNameEn}
              </p>
              <p className="text-[11.5px] m-0 mt-1.5 tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                {activeBook.totalChapters} 章 ({activeBook.totalChapters} Chapters) · {activeBook.totalVersesZh.toLocaleString()} 节 ({activeBook.totalVersesZh.toLocaleString()} Verses)
              </p>
              <p className="text-[12px] leading-[1.6] mt-2.5 mb-0" style={{ color: 'var(--ink-secondary)' }}>
                {activeBook.theme}
              </p>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  选择章节 · Select Chapter
                </span>
                <span className="text-[10.5px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                  1–{activeBook.totalChapters}
                </span>
              </div>
              <div className="grid grid-cols-5 sm:grid-cols-4 gap-1.5">
                {chapters.map((ch) => {
                  const isCurrent =
                    activeBook.bookCode === currentBookCode && ch === currentChapter
                  return (
                    <button
                      key={ch}
                      onClick={() => {
                        onSelect(activeBook.bookCode, ch)
                        onClose()
                      }}
                      className="h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer hover:border-amber-700/40"
                      style={{
                        backgroundColor: isCurrent
                          ? 'var(--accent)'
                          : 'var(--bg-canvas)',
                        borderColor: isCurrent
                          ? 'var(--accent)'
                          : 'var(--border-hairline)',
                        color: isCurrent
                          ? '#FFFFFF'
                          : 'var(--ink-primary)',
                      }}
                    >
                      <span className="text-[13.5px] font-semibold tabular-nums">{ch}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
