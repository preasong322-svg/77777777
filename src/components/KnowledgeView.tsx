import { useMemo, useState } from 'react'
import {
  BookOpenText,
  ExternalLink,
  Landmark,
  Library,
  ScrollText,
  Search,
  X,
} from 'lucide-react'
import {
  answerQuery,
  type AnswerCard,
  type QueryResult,
} from '../data/knowledge/engine'
import {
  BIBLE_FACTS,
  CREEDS,
  DOCTRINES,
  QA_ALL,
  TIMELINE,
  TIMELINE_ERAS,
} from '../data/knowledge'
import type { KnowledgeVerseRef } from '../data/knowledge/types'

type Section = 'qa' | 'doctrines' | 'creeds' | 'timeline' | 'handbook' | 'library'

const SECTIONS: { id: Section; label: string; icon: typeof Search }[] = [
  { id: 'qa', label: '检索问答', icon: Search },
  { id: 'library', label: '问答文库', icon: BookOpenText },
  { id: 'doctrines', label: '教义宝库', icon: Library },
  { id: 'creeds', label: '信条认信', icon: ScrollText },
  { id: 'timeline', label: '教会史年表', icon: Landmark },
  { id: 'handbook', label: '圣经手册', icon: BookOpenText },
]

const SUGGESTED_QUESTIONS = [
  '什么是福音？',
  '三位一体是什么意思？',
  '耶稣为什么必须死在十字架上？',
  '圣经可靠吗？',
  '约翰福音 3:16',
  '信徒会失去救恩吗？',
  '怎样胜过罪和试探？',
  '什么是被圣灵充满？',
  '启示录的 666 是什么？',
  '怎样知道神的旨意？',
  '基督教怎样传入中国？',
  '1517 年发生了什么？',
]

const KIND_LABEL: Record<AnswerCard['kind'], string> = {
  verse: '经文解答',
  qa: '信仰问答',
  doctrine: '系统神学',
  creed: '信条认信',
  timeline: '教会史',
  bible: '圣经手册',
  book: '书卷档案',
  none: '提示',
}

interface KnowledgeViewProps {
  onNavigate: (bookCode: string, chapter: number, verse: number | null) => void
}

function RefChip({
  refItem,
  onNavigate,
}: {
  refItem: { bookCode: string; chapter: number; verse?: number; label: string; summary?: string }
  onNavigate: KnowledgeViewProps['onNavigate']
}) {
  return (
    <button
      onClick={() => onNavigate(refItem.bookCode, refItem.chapter, refItem.verse ?? null)}
      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[12px] border transition-colors cursor-pointer shrink-0"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        color: 'var(--accent)',
      }}
      title={refItem.summary ?? `跳转到 ${refItem.label}`}
    >
      <ExternalLink className="w-3 h-3" strokeWidth={1.8} />
      {refItem.label}
    </button>
  )
}

function AnswerCardView({
  card,
  onNavigate,
}: {
  card: AnswerCard
  onNavigate: KnowledgeViewProps['onNavigate']
}) {
  const [expanded, setExpanded] = useState(card.kind === 'verse' || card.kind === 'none')
  const long = card.paragraphs.length > 3

  return (
    <article
      className="py-5 border-b"
      style={{
        borderColor: 'var(--border-hairline)',
      }}
    >
      <header
        className="flex flex-col gap-1 pb-2 cursor-pointer"
        onClick={() => long && setExpanded((e) => !e)}
      >
        <span
          className="text-[11.5px] font-medium tracking-wide"
          style={{ color: 'var(--accent)' }}
        >
          {KIND_LABEL[card.kind]}
          {card.tag ? ` · ${card.tag}` : ''}
        </span>
        <h3 className="font-editorial text-[17px] font-semibold leading-snug" style={{ color: 'var(--ink-primary)' }}>
          {card.title}
        </h3>
      </header>

      <div
        className="pb-2 text-[14px] leading-[1.85] space-y-2.5"
        style={{
          color: 'var(--ink-secondary)',
          maxHeight: expanded ? 'none' : '9.5em',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {card.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {!expanded && long && (
          <div
            className="absolute bottom-0 left-0 right-0 h-10"
            style={{ background: 'linear-gradient(transparent, var(--bg-canvas))' }}
          />
        )}
      </div>

      {long && (
        <div className="pb-2">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="text-[12.5px] font-medium cursor-pointer"
            style={{ color: 'var(--accent)' }}
          >
            {expanded ? '收起' : '展开全文'}
          </button>
        </div>
      )}

      {(card.refs.length > 0 || card.sources.length > 0) && (
        <footer className="pt-2 flex flex-col gap-2">
          {card.refs.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {card.refs.slice(0, 8).map((r, i) => (
                <RefChip key={i} refItem={r} onNavigate={onNavigate} />
              ))}
            </div>
          )}
          {card.sources.length > 0 && (
            <p className="text-[11.5px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              资料来源：{card.sources.join('；')}
            </p>
          )}
        </footer>
      )}
    </article>
  )
}

export function KnowledgeView({ onNavigate }: KnowledgeViewProps) {
  const [section, setSection] = useState<Section>('qa')
  const [query, setQuery] = useState('')
  const [result, setResult] = useState<QueryResult | null>(null)
  const [loading, setLoading] = useState(false)

  const [libTopic, setLibTopic] = useState<string>('全部')
  const [libFilter, setLibFilter] = useState('')
  const [docCat, setDocCat] = useState<string>('全部')
  const [tlEra, setTlEra] = useState<string>('全部')

  const [openQA, setOpenQA] = useState<string | null>(null)
  const [openCreed, setOpenCreed] = useState<string | null>(null)
  const [openTl, setOpenTl] = useState<string | null>(null)

  const doSearch = async (q: string) => {
    const queryText = q.trim()
    if (!queryText) return
    setQuery(queryText)
    setLoading(true)
    setResult(null)
    try {
      const res = await answerQuery(queryText)
      setResult(res)
    } finally {
      setLoading(false)
    }
  }

  const topics = useMemo(() => ['全部', ...Array.from(new Set(QA_ALL.map((q) => q.topic)))], [])
  const categories = useMemo(
    () => ['全部', ...Array.from(new Set(DOCTRINES.map((d) => d.category)))],
    []
  )

  const filteredQA = useMemo(() => {
    const f = libFilter.trim().toLowerCase()
    return QA_ALL.filter((q) => {
      if (libTopic !== '全部' && q.topic !== libTopic) return false
      if (!f) return true
      const hay = (q.question + q.aliases.join('') + q.keywords.join('')).toLowerCase()
      return hay.includes(f)
    })
  }, [libTopic, libFilter])

  const filteredDoctrines = useMemo(
    () => DOCTRINES.filter((d) => docCat === '全部' || d.category === docCat),
    [docCat]
  )

  const filteredTimeline = useMemo(
    () =>
      TIMELINE.filter((t) => tlEra === '全部' || t.era === tlEra).sort(
        (a, b) => a.sortYear - b.sortYear
      ),
    [tlEra]
  )

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-5 pb-safe-nav">
      <div className="mb-5">
        <h1 className="font-editorial text-[22px] sm:text-[26px] font-semibold tracking-tight" style={{ color: 'var(--ink-primary)' }}>
          研经资料库
        </h1>
        <p className="text-[13px] mt-1 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          收录 {QA_ALL.length} 则信仰问答、{DOCTRINES.length} 篇系统神学、{CREEDS.length} 份历代信条与 {TIMELINE.length} 条教会史年表，离线检索，皆可溯源。
        </p>
      </div>

      <nav
        className="flex gap-5 overflow-x-auto border-b mb-6"
        style={{ borderColor: 'var(--border-hairline)' }}
        aria-label="知识库板块"
      >
        {SECTIONS.map((s) => {
          const active = section === s.id
          return (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className="relative pb-2.5 text-[13.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              style={{
                color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                fontWeight: active ? 600 : 400,
              }}
            >
              {s.label}
              {active && (
                <span
                  className="absolute bottom-0 inset-x-0 h-[2px] rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
            </button>
          )
        })}
      </nav>

      {section === 'qa' && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <div
              className="flex-1 flex items-center gap-2 h-11 px-3.5 rounded-xl border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--ink-muted)' }} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void doSearch(query)
                }}
                placeholder="提问信仰问题，或输入经文引用（如：什么是三位一体 / 约 3:16）"
                className="flex-1 bg-transparent outline-none text-[13.5px] min-w-0"
                style={{ color: 'var(--ink-primary)' }}
                aria-label="知识库检索问答"
              />
              {query && (
                <button onClick={() => { setQuery(''); setResult(null) }} className="cursor-pointer shrink-0" aria-label="清空">
                  <X className="w-3.5 h-3.5" style={{ color: 'var(--ink-muted)' }} />
                </button>
              )}
            </div>
            <button
              onClick={() => void doSearch(query)}
              disabled={loading || !query.trim()}
              className="h-11 px-4 rounded-xl text-[13px] font-semibold transition-colors cursor-pointer disabled:opacity-50 shrink-0"
              style={{ backgroundColor: 'var(--accent)', color: '#fff' }}
            >
              {loading ? '检索中…' : '提问'}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => void doSearch(q)}
                className="px-2.5 py-1.5 rounded-full text-[12px] border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {result && (
            <div className="space-y-3 pt-1">
              <p className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                为「{query}」找到 {result.cards.filter((c) => c.kind !== 'none').length} 条相关解答
              </p>
              {result.cards.map((card) => (
                <AnswerCardView key={card.id + card.kind} card={card} onNavigate={onNavigate} />
              ))}
            </div>
          )}

          {!result && !loading && (
            <div
              className="rounded-2xl border p-6 text-[13px] leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              <p className="font-semibold mb-2" style={{ color: 'var(--ink-primary)' }}>
                这个问答系统如何工作？
              </p>
              <p className="mb-1.5">
                · <strong style={{ color: 'var(--ink-primary)' }}>知识库合成</strong>：对精选问答、系统神学教义、历代信条、教会史年表、圣经手册进行多级检索评分，返回最相关的解答卡。
              </p>
              <p>
                · <strong style={{ color: 'var(--ink-primary)' }}>正统立场</strong>：依据大公信经、宗教改革认信、《芝加哥圣经无误宣言》（1978）与《洛桑盟约》（1974）整理。
              </p>
            </div>
          )}
        </div>
      )}

      {section === 'library' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={libFilter}
              onChange={(e) => setLibFilter(e.target.value)}
              placeholder={`在 ${QA_ALL.length} 条精选问答中过滤…`}
              className="h-9 px-3 rounded-lg border text-[13px] outline-none flex-1"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)', color: 'var(--ink-primary)' }}
            />
            <div className="flex gap-1.5 overflow-x-auto">
              {topics.map((t) => (
                <button
                  key={t}
                  onClick={() => setLibTopic(t)}
                  className="px-2.5 py-1 rounded-full text-[12px] border whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: libTopic === t ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: libTopic === t ? 'var(--accent)' : 'var(--border-hairline)',
                    color: libTopic === t ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {filteredQA.map((q) => {
              const open = openQA === q.id
              return (
                <article
                  key={q.id}
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <button
                    className="w-full flex items-baseline gap-3 py-3.5 text-left cursor-pointer"
                    onClick={() => setOpenQA(open ? null : q.id)}
                  >
                    <span
                      className="text-[11.5px] font-medium shrink-0"
                      style={{ color: 'var(--accent)', minWidth: '4.5em' }}
                    >
                      {q.topic}
                    </span>
                    <span className="font-editorial text-[15px] font-medium flex-1" style={{ color: 'var(--ink-primary)' }}>
                      {q.question}
                    </span>
                    <span className="text-[11.5px] shrink-0" style={{ color: 'var(--ink-muted)' }}>
                      {open ? '收起' : '展开'}
                    </span>
                  </button>
                  {open && (
                    <div
                      className="pb-4 pl-0 sm:pl-[5.25em] text-[13.5px] leading-[1.85] space-y-2.5"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {q.answer.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {q.scriptures.map((s: KnowledgeVerseRef, i) => (
                          <RefChip key={i} refItem={s} onNavigate={onNavigate} />
                        ))}
                      </div>
                      <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                        资料来源：{q.sources.join('；')}
                      </p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      )}

      {section === 'doctrines' && (
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setDocCat(c)}
                className="px-2.5 py-1 rounded-full text-[12px] border whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: docCat === c ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: docCat === c ? 'var(--accent)' : 'var(--border-hairline)',
                  color: docCat === c ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-3 lg:grid-cols-2">
            {filteredDoctrines.map((d) => (
              <article
                key={d.id}
                className="rounded-xl border p-4"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-hairline)' }}
              >
                <p className="text-[10.5px] font-medium mb-1" style={{ color: 'var(--accent)' }}>
                  {d.category}
                </p>
                <h3 className="text-[15px] font-semibold mb-0.5" style={{ color: 'var(--ink-primary)' }}>
                  {d.nameZh}
                </h3>
                <p className="text-[11.5px] mb-2" style={{ color: 'var(--ink-muted)' }}>
                  {d.nameEn}
                </p>
                <p className="text-[13px] leading-[1.8] mb-2.5" style={{ color: 'var(--ink-secondary)' }}>
                  {d.definition}
                </p>
                <details className="mb-2.5">
                  <summary className="text-[12px] font-medium cursor-pointer select-none" style={{ color: 'var(--accent)' }}>
                    要点与经文（{d.keyPoints.length} 条）
                  </summary>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] leading-[1.75] list-disc list-inside" style={{ color: 'var(--ink-secondary)' }}>
                    {d.keyPoints.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {d.keyScriptures.map((s, i) => (
                      <RefChip key={i} refItem={s} onNavigate={onNavigate} />
                    ))}
                  </div>
                  {d.evangelicalSpectrum && (
                    <p className="mt-2.5 text-[12px] leading-relaxed rounded-lg p-2.5" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--ink-secondary)' }}>
                      【福音派内部分歧】{d.evangelicalSpectrum}
                    </p>
                  )}
                  <p className="mt-2 text-[12px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    【历史脉络】{d.historicalNote}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    【应用】{d.application}
                  </p>
                  <p className="mt-2 text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                    参考：{d.sources.join('；')}
                  </p>
                </details>
              </article>
            ))}
          </div>
        </div>
      )}

      {section === 'creeds' && (
        <div className="space-y-3">
          {CREEDS.map((c) => {
            const open = openCreed === c.id
            return (
              <article
                key={c.id}
                className="rounded-xl border overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: open ? 'var(--accent)' : 'var(--border-hairline)',
                }}
              >
                <button
                  className="w-full px-4 py-3 text-left cursor-pointer"
                  onClick={() => setOpenCreed(open ? null : c.id)}
                >
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="text-[10.5px] font-medium px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {c.category}
                    </span>
                    <h3 className="text-[14px] font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {c.nameZh}
                    </h3>
                    <span className="text-[11.5px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {c.year}
                    </span>
                    <span className="ml-auto text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      {open ? '收起' : '查看全文'}
                    </span>
                  </div>
                  <p className="text-[12px] mt-1" style={{ color: 'var(--ink-muted)' }}>
                    {c.nameEn} · {c.origin}
                  </p>
                </button>
                {open && (
                  <div
                    className="px-4 pb-4 pt-2 border-t text-[13px] leading-[1.9] space-y-2.5"
                    style={{ color: 'var(--ink-secondary)', borderColor: 'var(--border-hairline)' }}
                  >
                    <p>
                      <strong style={{ color: 'var(--ink-primary)' }}>为何产生：</strong>
                      {c.purpose}
                    </p>
                    {c.articles.map((a, i) => (
                      <p key={i}>
                        <strong style={{ color: 'var(--ink-primary)' }}>{a.label}：</strong>
                        <span className="font-scripture-zh">{a.textZh}</span>
                      </p>
                    ))}
                    {c.keyTerms.map((t, i) => (
                      <p key={i} className="text-[12.5px]">
                        <strong style={{ color: 'var(--accent)' }}>【{t.term}】</strong>
                        {t.note}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {c.scriptures.map((s, i) => (
                        <RefChip key={i} refItem={s} onNavigate={onNavigate} />
                      ))}
                    </div>
                    <p>
                      <strong style={{ color: 'var(--ink-primary)' }}>历史意义：</strong>
                      {c.significance}
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      资料来源：{c.sources.join('；')}
                    </p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {section === 'timeline' && (
        <div className="space-y-3">
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {['全部', ...TIMELINE_ERAS].map((e) => (
              <button
                key={e}
                onClick={() => setTlEra(e)}
                className="px-2.5 py-1 rounded-full text-[12px] border whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                style={{
                  backgroundColor: tlEra === e ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: tlEra === e ? 'var(--accent)' : 'var(--border-hairline)',
                  color: tlEra === e ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {e}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {filteredTimeline.map((t) => {
              const open = openTl === t.id
              return (
                <article
                  key={t.id}
                  className="rounded-xl border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: open ? 'var(--accent)' : 'var(--border-hairline)',
                  }}
                >
                  <button
                    className="w-full flex items-start gap-3 px-4 py-3 text-left cursor-pointer"
                    onClick={() => setOpenTl(open ? null : t.id)}
                  >
                    <span
                      className="text-[12px] font-semibold tabular-nums whitespace-nowrap pt-0.5"
                      style={{ color: 'var(--accent)', minWidth: '7em' }}
                    >
                      {t.year}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="text-[13.5px] font-semibold block" style={{ color: 'var(--ink-primary)' }}>
                        {t.title}
                      </span>
                      <span className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                        {t.era}
                      </span>
                    </span>
                  </button>
                  {open && (
                    <div
                      className="px-4 pb-3.5 text-[13px] leading-[1.85] space-y-2 border-t pt-2.5"
                      style={{ color: 'var(--ink-secondary)', borderColor: 'var(--border-hairline)' }}
                    >
                      <p>{t.whatHappened}</p>
                      <p>
                        <strong style={{ color: 'var(--ink-primary)' }}>意义：</strong>
                        {t.significance}
                      </p>
                      {t.relatedRefs && t.relatedRefs.length > 0 && (
                        <p className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
                          相关经文/文献：{t.relatedRefs.join('；')}
                        </p>
                      )}
                      <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        史料来源：{t.sources.join('；')}
                      </p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      )}

      {section === 'handbook' && (
        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {BIBLE_FACTS.map((f) => (
            <article key={f.id} className="py-5" style={{ borderColor: 'var(--border-hairline)' }}>
              <p className="text-[11.5px] font-medium mb-1" style={{ color: 'var(--accent)' }}>
                {f.category}
              </p>
              <h3 className="font-editorial text-[17px] font-semibold mb-2.5 leading-snug" style={{ color: 'var(--ink-primary)' }}>
                {f.title}
              </h3>
              <ul className="space-y-2 text-[13.5px] leading-[1.85]" style={{ color: 'var(--ink-secondary)' }}>
                {f.body.map((p, i) => (
                  <li key={i} className="pl-3 border-l-2" style={{ borderColor: 'var(--border-hairline)' }}>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                资料来源：{f.sources.join('；')}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
