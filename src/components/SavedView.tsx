import { useMemo, useState } from 'react'
import { Bookmark, Download, Highlighter, MessageSquare, Trash2, Underline } from 'lucide-react'
import { getBookMeta } from '../data/nt_books'
import { HighlightColor, UserVerseState } from '../types'

interface SavedViewProps {
  savedStates: Record<string, UserVerseState>
  onOpenVerse: (bookCode: string, chapter: number, verse: number) => void
  onRemoveBookmark: (bookCode: string, chapter: number, verse: number) => void
  onRemoveUnderline: (bookCode: string, chapter: number, verse: number) => void
  onRemoveHighlight: (bookCode: string, chapter: number, verse: number) => void
  onRemoveNote: (bookCode: string, chapter: number, verse: number) => void
}

function parseSavedKey(key: string): { bookCode: string; chapter: number; verse: number } | null {
  const parts = key.split(':')
  if (parts.length === 3) {
    return {
      bookCode: parts[0],
      chapter: Number(parts[1]),
      verse: Number(parts[2]),
    }
  }
  if (parts.length === 2) {
    // Backwards compatibility with v0.8 John-only keys
    return {
      bookCode: 'JHN',
      chapter: Number(parts[0]),
      verse: Number(parts[1]),
    }
  }
  return null
}

const HL_LABEL: Record<HighlightColor, string> = {
  amber: '琥珀高亮',
  sage: '苔绿高亮',
  sky: '青灰高亮',
  rose: '暖粉高亮',
}

export function SavedView({
  savedStates,
  onOpenVerse,
  onRemoveBookmark,
  onRemoveUnderline,
  onRemoveHighlight,
  onRemoveNote,
}: SavedViewProps) {
  const [filter, setFilter] = useState<'all' | 'underline' | 'bookmark' | 'highlight' | 'note'>('all')

  const entries = useMemo(() => {
    return Object.entries(savedStates)
      .map(([key, state]) => {
        const parsed = parseSavedKey(key)
        if (!parsed) return null
        if (!state.bookmarked && !state.underlined && !state.highlight && !state.note) return null
        return { key, ...parsed, state }
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .filter((item) => {
        if (filter === 'underline') return Boolean(item.state.underlined)
        if (filter === 'bookmark') return Boolean(item.state.bookmarked)
        if (filter === 'highlight') return Boolean(item.state.highlight)
        if (filter === 'note') return Boolean(item.state.note)
        return true
      })
      .sort((a, b) => (b.state.updatedAt ?? '').localeCompare(a.state.updatedAt ?? ''))
  }, [savedStates, filter])

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(savedStates, null, 2)], {
      type: 'application/json;charset=utf-8',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bible-insight-annotations-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 pt-7 pb-safe-nav space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-scripture-zh text-[28px] font-semibold tracking-tight m-0">
            我的划线、书签、高亮与笔记
          </h1>
          <p className="text-[13.5px] mt-1 mb-0" style={{ color: 'var(--ink-secondary)' }}>
            所有标注跨全部已上线书卷（新约 27 卷与旧约 8 卷：创世记、出埃及记、利未记、民数记、申命记、约书亚记、士师记、路得记）自动保存在您的本机浏览器，支持随时导出备份。
          </p>
        </div>

        {Object.keys(savedStates).length > 0 && (
          <button
            onClick={handleExport}
            className="px-3 py-1.5 rounded-lg border text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            <Download className="w-3.5 h-3.5" /> 导出 JSON
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {[
          { id: 'all', label: '全部' },
          { id: 'underline', label: '划线' },
          { id: 'bookmark', label: '书签' },
          { id: 'highlight', label: '高亮' },
          { id: 'note', label: '笔记' },
        ].map((t) => {
          const active = filter === t.id
          return (
            <button
              key={t.id}
              onClick={() => setFilter(t.id as typeof filter)}
              className="px-3 py-1 rounded-full text-[12px] font-medium border cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                color: active ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
            >
              {t.label}
            </button>
          )
        })}
      </div>

      {entries.length === 0 ? (
        <div
          className="p-10 rounded-2xl border text-center space-y-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--ink-muted)',
          }}
        >
          <Bookmark className="w-6 h-6 mx-auto opacity-50" />
          <div className="text-[14px] font-medium" style={{ color: 'var(--ink-primary)' }}>
            尚未保存标注
          </div>
          <div className="text-[12.5px]">
            在阅读页轻点任意经节即可划线并弹出标注提示，随时添加书签、高亮或个人笔记。
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {entries.map((item) => {
            const book = getBookMeta(item.bookCode)
            return (
              <div
                key={item.key}
                className="p-4 rounded-xl border space-y-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenVerse(item.bookCode, item.chapter, item.verse)}
                    className="text-[14.5px] font-semibold cursor-pointer hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    {book.bookNameZh} {item.chapter}:{item.verse}
                  </button>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    {item.state.underlined && (
                      <button
                        onClick={() => onRemoveUnderline(item.bookCode, item.chapter, item.verse)}
                        className="px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        title="取消划线"
                      >
                        <Underline className="w-3 h-3" /> 已划线 <Trash2 className="w-2.5 h-2.5 opacity-70" />
                      </button>
                    )}
                    {item.state.bookmarked && (
                      <button
                        onClick={() => onRemoveBookmark(item.bookCode, item.chapter, item.verse)}
                        className="px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        title="移除书签"
                      >
                        <Bookmark className="w-3 h-3" fill="currentColor" /> 书签 <Trash2 className="w-2.5 h-2.5 opacity-70" />
                      </button>
                    )}
                    {item.state.highlight && (
                      <button
                        onClick={() => onRemoveHighlight(item.bookCode, item.chapter, item.verse)}
                        className={`px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer verse-hl-${item.state.highlight}`}
                        style={{ color: 'var(--ink-primary)' }}
                        title="移除高亮"
                      >
                        <Highlighter className="w-3 h-3" /> {HL_LABEL[item.state.highlight]}
                      </button>
                    )}
                    {item.state.note && (
                      <button
                        onClick={() => onRemoveNote(item.bookCode, item.chapter, item.verse)}
                        className="px-2 py-0.5 rounded inline-flex items-center gap-1 cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}
                        title="移除笔记"
                      >
                        <MessageSquare className="w-3 h-3" /> 删除笔记
                      </button>
                    )}
                  </div>
                </div>

                {item.state.note && (
                  <p className="m-0 text-[13px] leading-[1.65]" style={{ color: 'var(--ink-secondary)' }}>
                    {item.state.note}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
