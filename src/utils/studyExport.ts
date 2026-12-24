import type {
  CrossReference,
  HistoricalBgPericope,
  KeyTerm,
  ScriptureVerse,
  VerseCommentary,
} from '../types'

interface StudyCardInput {
  bookNameZh: string
  bookNameEn: string
  chapter: number
  verse: ScriptureVerse
  commentary?: VerseCommentary
  keyTerms: KeyTerm[]
  crossRefs: CrossReference[]
  dedicatedHistoricalBg?: string
  pericopeHistory?: HistoricalBgPericope
  sources?: string[]
  userNote?: string
}

export function buildStudyCardText(input: StudyCardInput): string {
  const {
    bookNameZh,
    bookNameEn,
    chapter,
    verse,
    commentary,
    keyTerms,
    crossRefs,
    dedicatedHistoricalBg,
    pericopeHistory,
    sources,
    userNote,
  } = input

  const lines: string[] = [
    `【${bookNameZh} ${chapter}:${verse.verse}｜${bookNameEn} ${chapter}:${verse.verse}】`,
    `${verse.zh}`,
    `${verse.en}`,
  ]

  if (commentary) {
    lines.push('', `▸ 核心意思：${commentary.coreMeaning}`)
    lines.push(`▸ 神学意义：${commentary.theology}`)
  }

  if (keyTerms.length > 0) {
    lines.push('', '▸ 原文关键词：')
    for (const kt of keyTerms) {
      lines.push(`  · ${kt.original}（${kt.gloss}）— ${kt.note}`)
    }
  }

  if (dedicatedHistoricalBg) {
    lines.push('', `▸ 本节考据专述：${dedicatedHistoricalBg}`)
  }
  if (pericopeHistory) {
    lines.push('', `▸ 所属历史背景（${pericopeHistory.label}）：${pericopeHistory.text}`)
  }

  if (crossRefs.length > 0) {
    lines.push('', '▸ 交叉引用：' + crossRefs.map((c) => c.ref).join('、'))
  }

  if (userNote) {
    lines.push('', `▸ 我的笔记：${userNote}`)
  }

  if (sources && sources.length > 0) {
    lines.push('', `▸ 参考释经文献：${sources.join('；')}`)
  }

  lines.push('', '—— 整理自 Bible Insight 圣经研读')
  return lines.join('\n')
}
