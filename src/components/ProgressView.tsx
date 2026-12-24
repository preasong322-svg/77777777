import { BookOpen, CheckCircle2, Landmark } from 'lucide-react'
import {
  CHURCH_HISTORY_BOOK_CODES,
  CHURCH_HISTORY_EVENTS,
  getEventsForBook,
} from '../data/church_history'
import {
  COMMENTARY_BOOK_COUNT,
  TOTAL_COMMENTARY_CHAPTERS,
  TOTAL_COMMENTARY_VERSES,
  getBookCommentarySummary,
} from '../data/commentary'
import { NT_BOOKS, NT_CATEGORIES, OT_BOOKS } from '../data/nt_books'

interface ProgressViewProps {
  onOpenBook: (bookCode: string, chapter?: number, verse?: number) => void
  onOpenHistoryForBook: (bookCode: string) => void
}

export function ProgressView({
  onOpenBook,
  onOpenHistoryForBook,
}: ProgressViewProps) {
  const totalChapters = NT_BOOKS.reduce((s, b) => s + b.totalChapters, 0)
  const totalVersesZh = NT_BOOKS.reduce((s, b) => s + b.totalVersesZh, 0)
  const totalVersesEn = NT_BOOKS.reduce((s, b) => s + b.totalVersesEn, 0)
  const otChapters = OT_BOOKS.reduce((s, b) => s + b.totalChapters, 0)
  const otVersesZh = OT_BOOKS.reduce((s, b) => s + b.totalVersesZh, 0)

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 pt-7 pb-safe-nav space-y-6">
      <div className="space-y-2">
        <h1 className="font-scripture-zh text-[28px] sm:text-[32px] font-semibold tracking-tight m-0">
          圣经研读完成进度（新约 27 卷 · 旧约 8 卷已竣工）
        </h1>
        <p className="text-[14px] leading-[1.7] max-w-[780px] m-0" style={{ color: 'var(--ink-secondary)' }}>
          已完成<strong>新约全书 27 卷（260 章 · {totalVersesZh.toLocaleString()} 节位）</strong>与旧约<strong>前 8 卷（236 章 · {otVersesZh.toLocaleString()} 节位：摩西五经全卷 + 历史书前三卷《约书亚记》《士师记》《路得记》：创 50 + 出 40 + 利 27 + 民 36 + 申 34 + 书 24 + 士 21 + 得 4）</strong>全部双语经文、章导读、历史背景与逐节精写注释（共 <strong>35 卷 · {totalChapters + otChapters} 章 · {TOTAL_COMMENTARY_VERSES.toLocaleString()} 节位</strong>），建立<strong>旧约 8 卷 ↔ 新约 27 卷全量双向互联（注释总指向 GEN 707 / EXO 980 / LEV 330 / NUM 731 / DEU 569 / JOS 358 / JDG 214 / RUT 29 处 + 增补 73 处，已上线 35 卷零越界直达）</strong>。
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: '新约双语经文', value: '27 / 27 卷', sub: `${totalChapters} 章 · ${totalVersesZh.toLocaleString()}/${totalVersesEn.toLocaleString()} 节` },
          { label: '旧约竣工进度', value: '五经+3史', sub: `创出利民申书士得 · ${otChapters} 章 ${otVersesZh.toLocaleString()} 节` },
          { label: '逐节精写总量', value: `${TOTAL_COMMENTARY_VERSES.toLocaleString()} 节`, sub: `${COMMENTARY_BOOK_COUNT} 卷 · ${TOTAL_COMMENTARY_CHAPTERS} 章全精写` },
          { label: '章导读与分段', value: `${totalChapters + otChapters} 章`, sub: `260 新约 + ${otChapters} 旧约全覆盖` },
          { label: '历史背景专述', value: '693 节', sub: '733 段覆盖 15,175 节位' },
          { label: '教会历史事件', value: `${CHURCH_HISTORY_EVENTS.length} 项`, sub: `107 关联 · ${CHURCH_HISTORY_BOOK_CODES.length}/27 新约卷` },
        ].map((card, i) => (
          <div
            key={i}
            className="p-4 rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>{card.label}</div>
            <div className="text-[20px] font-semibold tracking-tight mt-0.5 tabular-nums">{card.value}</div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Old Testament Wave section */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-[15px] font-semibold m-0">旧约已竣工书卷（五经全卷 + 历史书前三卷 · 8 卷与新约同标准）</h2>
          <span className="text-[12px]" style={{ color: 'var(--accent)' }}>
            受造 → 会幕 → 禧年 → 逃城 → 续约 → 得地 → 呼王 → 大卫曙光 → 基督降生
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {OT_BOOKS.map((book) => {
            const summary = getBookCommentarySummary(book.bookCode)
            const quickLinks =
              book.bookCode === 'GEN'
                ? [
                    { ch: 1, v: 1, label: '创 1:1', primary: false },
                    { ch: 3, v: 15, label: '3:15', primary: true },
                    { ch: 50, v: 20, label: '50:20', primary: false },
                  ]
                : book.bookCode === 'EXO'
                  ? [
                      { ch: 3, v: 14, label: '出 3:14', primary: false },
                      { ch: 12, v: 13, label: '12:13', primary: true },
                      { ch: 34, v: 6, label: '34:6', primary: false },
                      { ch: 40, v: 34, label: '40:34', primary: false },
                    ]
                  : book.bookCode === 'LEV'
                    ? [
                        { ch: 1, v: 1, label: '利 1:1', primary: false },
                        { ch: 16, v: 15, label: '16:15', primary: true },
                        { ch: 19, v: 18, label: '19:18', primary: false },
                        { ch: 25, v: 10, label: '25:10', primary: false },
                      ]
                    : book.bookCode === 'NUM'
                      ? [
                          { ch: 6, v: 24, label: '民 6:24', primary: false },
                          { ch: 21, v: 9, label: '21:9', primary: true },
                          { ch: 24, v: 17, label: '24:17', primary: false },
                          { ch: 35, v: 6, label: '35:6', primary: false },
                        ]
                      : book.bookCode === 'DEU'
                        ? [
                            { ch: 6, v: 4, label: '申 6:4', primary: false },
                            { ch: 18, v: 15, label: '18:15', primary: false },
                            { ch: 30, v: 6, label: '30:6', primary: true },
                            { ch: 32, v: 4, label: '32:4', primary: false },
                          ]
                        : book.bookCode === 'JOS'
                          ? [
                              { ch: 1, v: 9, label: '书 1:9', primary: false },
                              { ch: 2, v: 18, label: '2:18', primary: false },
                              { ch: 21, v: 45, label: '21:45', primary: true },
                              { ch: 24, v: 15, label: '24:15', primary: false },
                            ]
                        : book.bookCode === 'JDG'
                          ? [
                              { ch: 2, v: 16, label: '士 2:16', primary: false },
                              { ch: 6, v: 24, label: '6:24', primary: false },
                              { ch: 16, v: 22, label: '16:22', primary: true },
                              { ch: 21, v: 25, label: '21:25', primary: false },
                            ]
                          : [
                              { ch: 1, v: 16, label: '得 1:16', primary: false },
                              { ch: 2, v: 12, label: '2:12', primary: false },
                              { ch: 3, v: 9, label: '3:9', primary: true },
                              { ch: 4, v: 22, label: '4:22', primary: false },
                            ]
            return (
              <div
                key={book.bookCode}
                className="p-3.5 rounded-xl border flex flex-col justify-between gap-2.5"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold">{book.bookNameZh}</span>
                    <span
                      className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"
                      style={{ backgroundColor: 'var(--sage-bg)', color: 'var(--sage-ink)' }}
                    >
                      <CheckCircle2 className="w-3 h-3" /> 全卷 {book.totalChapters} / {book.totalChapters} 章完成
                    </span>
                  </div>
                  <div className="text-[11.5px] mt-0.5 tabular-nums" style={{ color: 'var(--ink-secondary)' }}>
                    {book.bookNameEn} · {book.totalChapters} 章 · {book.totalVersesZh} 节双语
                  </div>
                  <div className="text-[11.5px] mt-1.5 flex flex-wrap gap-1.5">
                    <span
                      className="px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--sage-ink)' }}
                    >
                      精写 {summary.count} 节（含希伯来词析 / ANE 与犹太传统）
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  {quickLinks.map((ql, qi) => (
                    <button
                      key={ql.label}
                      onClick={() => onOpenBook(book.bookCode, ql.ch, ql.v)}
                      className="flex-1 min-w-0 py-1.5 px-1 rounded-lg border text-[11px] font-medium whitespace-nowrap inline-flex items-center justify-center gap-0.5 cursor-pointer"
                      style={
                        ql.primary
                          ? {
                              backgroundColor: 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: '#FFFFFF',
                            }
                          : {
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: qi === quickLinks.length - 1 ? 'var(--border-strong)' : 'var(--border-hairline)',
                              color: qi === quickLinks.length - 1 ? 'var(--accent)' : 'var(--ink-primary)',
                            }
                      }
                    >
                      {qi === 0 && <BookOpen className="w-3 h-3 shrink-0" />} {ql.label}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Per-category book table */}
      {NT_CATEGORIES.map((cat) => {
        const books = NT_BOOKS.filter((b) => b.category === cat)
        return (
          <section key={cat} className="space-y-2.5">
            <h2 className="text-[15px] font-semibold m-0">{cat}</h2>
            <div
              className={`grid gap-2.5 ${
                books.length === 1
                  ? 'sm:grid-cols-2 lg:grid-cols-2'
                  : books.length === 4 || books.length === 8
                  ? 'sm:grid-cols-2 lg:grid-cols-4'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {books.map((book) => {
                const histCount = getEventsForBook(book.bookCode).length
                const summary = getBookCommentarySummary(book.bookCode)
                const detailedCount = summary.count
                return (
                  <div
                    key={book.bookCode}
                    className="p-3.5 rounded-xl border flex flex-col justify-between gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[14.5px] font-semibold">{book.bookNameZh}</span>
                        <span
                          className="text-[10.5px] px-1.5 py-0.5 rounded inline-flex items-center gap-0.5"
                          style={{ backgroundColor: 'var(--sage-bg)', color: 'var(--sage-ink)' }}
                        >
                          <CheckCircle2 className="w-3 h-3" /> 双语全文
                        </span>
                      </div>
                      <div className="text-[11.5px] mt-0.5 tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        {book.bookNameEn} · {book.totalChapters} 章 · {book.totalVersesZh} 节
                      </div>
                      <div className="text-[11.5px] mt-1.5 flex flex-wrap gap-1.5">
                        <span
                          className="px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: detailedCount > 0 ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                            color: detailedCount > 0 ? 'var(--accent)' : 'var(--ink-muted)',
                          }}
                        >
                          {detailedCount > 0 ? `精写 ${detailedCount} 节` : '逐节精写待补'}
                        </span>
                        <span
                          className="px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: histCount > 0 ? 'var(--history-bg)' : 'var(--bg-subtle)',
                            color: histCount > 0 ? 'var(--history-ink)' : 'var(--ink-muted)',
                          }}
                        >
                          {histCount > 0 ? `历史事件 ${histCount} 项` : '历史事件待补充'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                      <button
                        onClick={() => onOpenBook(book.bookCode, 1, 1)}
                        className="flex-1 py-1.5 rounded-lg border text-[12px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--ink-primary)',
                        }}
                      >
                        <BookOpen className="w-3.5 h-3.5" /> 阅读
                      </button>
                      <button
                        onClick={() => onOpenHistoryForBook(book.bookCode)}
                        className="flex-1 py-1.5 rounded-lg border text-[12px] font-medium inline-flex items-center justify-center gap-1 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--history-bg)',
                          borderColor: 'var(--history-border)',
                          color: 'var(--history-ink)',
                        }}
                      >
                        <Landmark className="w-3.5 h-3.5" /> 基督教史
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
