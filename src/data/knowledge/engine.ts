import { BIBLE_FACTS } from './bibleFacts'
import { CREEDS } from './creeds'
import { DOCTRINES } from './doctrines'
import { DOCTRINES_GOD } from './doctrines_god'
import { DOCTRINES_LIFE } from './doctrines_life'
import { QA_BANK } from './qa_bank'
import { QA_GOSPEL } from './qa_gospel'
import { QA_LIFE } from './qa_life'
import { TIMELINE } from './timeline'
import { KnowledgeRef } from './types'

export interface AnswerRef {
  bookCode: string
  chapter: number
  verse?: number
  label: string
}

export interface AnswerCard {
  kind: 'verse' | 'qa' | 'doctrine' | 'creed' | 'timeline' | 'bible' | 'book' | 'none'
  id: string
  title: string
  paragraphs: string[]
  refs: AnswerRef[]
  related: { id: string; label: string; kind: AnswerCard['kind'] }[]
  sources: string[]
  score: number
  tag?: string
}

export interface QueryResult {
  cards: AnswerCard[]
  parsedRefs: { bookCode: string; chapter: number; verse: number; raw: string }[]
}

export async function answerQuery(rawQuery: string): Promise<QueryResult> {
  const res = askKnowledgeEngine(rawQuery)
  const cards: AnswerCard[] = []
  if (res && res.text) {
    cards.push({
      kind: res.source.includes('信条')
        ? 'creed'
        : res.source.includes('神学') || res.source.includes('教义')
        ? 'doctrine'
        : res.source.includes('教会历史')
        ? 'timeline'
        : res.source.includes('手册')
        ? 'bible'
        : 'qa',
      id: `ans-${rawQuery.slice(0, 12)}`,
      title: res.relatedTitle ?? rawQuery,
      paragraphs: res.text.split(/\n+/).filter(Boolean),
      refs: (res.refs ?? []).map((r) => ({
        bookCode: r.bookCode ?? 'JHN',
        chapter: r.chapter ?? 1,
        verse: r.verse,
        label: r.ref,
      })),
      related: [],
      sources: res.source ? [res.source] : [],
      score: 100,
    })
  }
  return { cards, parsedRefs: [] }
}

export interface EngineAnswer {
  text: string
  refs: KnowledgeRef[]
  source: string
  relatedTitle?: string
}

export function askKnowledgeEngine(rawQuery: string): EngineAnswer {
  const q = rawQuery.trim().toLowerCase()
  if (!q) {
    return {
      text: '请输入你想了解的圣经经文、信仰问题或神学概念，例如：“怎样才能得救”“三位一体”“为什么有苦难”“怎么祷告”。',
      refs: [],
      source: 'Bible Insight 正统福音派资料库',
    }
  }

  let bestScore = 0
  let bestAnswer: EngineAnswer | null = null

  const normalizeText = (s: string) =>
    s
      .toLowerCase()
      .replace(/[，。？！、；：""''（）()\[\]【】《》<>.,?!;:'"“”‘’\s]+/g, '')

  const bigramOverlap = (a: string, b: string): number => {
    const ca = normalizeText(a)
    const cb = normalizeText(b)
    if (ca.length < 2 || cb.length < 2) return 0
    const grams = new Set<string>()
    for (let i = 0; i < ca.length - 1; i++) grams.add(ca.slice(i, i + 2))
    let hits = 0
    grams.forEach((g) => {
      if (cb.includes(g)) hits += 1
    })
    return hits / grams.size
  }

  const scoreMatch = (text: string, keywords: string[]) => {
    let score = 0
    const qNorm = normalizeText(q)
    const tNorm = normalizeText(text)
    if (qNorm && tNorm.includes(qNorm) && qNorm.length >= 2) score += 20
    for (const kw of keywords) {
      const k = normalizeText(kw)
      if (k && qNorm.includes(k)) score += 18
    }
    score += Math.round(bigramOverlap(q, text) * 26)
    const low = text.toLowerCase()
    if (low.includes(q)) score += 10
    for (const kw of keywords) {
      const k = kw.toLowerCase()
      if (q.includes(k)) score += 6
      else if (k.includes(q) && q.length >= 2) score += 4
    }
    return score
  }

  for (const item of QA_BANK) {
    const s = scoreMatch(`${item.question} ${item.answer}`, item.keywords)
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: item.answer,
        refs: item.scriptures,
        source: item.sources,
        relatedTitle: item.question,
      }
    }
  }

  for (const item of [...QA_GOSPEL, ...QA_LIFE]) {
    const s = scoreMatch(
      `${item.question} ${item.aliases.join(' ')} ${item.answer.join(' ')}`,
      item.keywords
    )
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: item.answer.join('\n\n'),
        refs: item.scriptures.map((sc) => ({
          ref: sc.label,
          bookCode: sc.bookCode,
          chapter: sc.chapter,
          verse: sc.verse,
        })),
        source: `精选问答 · ${item.topic}`,
        relatedTitle: item.question,
      }
    }
  }

  for (const doc of [...DOCTRINES_GOD, ...DOCTRINES_LIFE]) {
    const s = scoreMatch(`${doc.nameZh} ${doc.nameEn} ${doc.category} ${doc.definition} ${doc.keyPoints.join(' ')}`, doc.keywords)
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: `${doc.definition}\n\n${doc.keyPoints.map((p) => `· ${p}`).join('\n')}\n\n应用：${doc.application}`,
        refs: doc.keyScriptures.map((sc) => ({
          ref: sc.label,
          bookCode: sc.bookCode,
          chapter: sc.chapter,
          verse: sc.verse,
        })),
        source: doc.sources.join('；'),
        relatedTitle: doc.nameZh,
      }
    }
  }

  for (const doc of DOCTRINES) {
    const s = scoreMatch(`${doc.title} ${doc.summary} ${doc.body}`, doc.keywords)
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: `${doc.summary}\n\n${doc.body}`,
        refs: doc.scriptures,
        source: doc.sources,
        relatedTitle: doc.title,
      }
    }
  }

  for (const creed of CREEDS) {
    const kws = [creed.nameZh, creed.nameEn, creed.category, ...creed.keyTerms.map((k) => k.term)]
    const s = scoreMatch(`${creed.nameZh} ${creed.nameEn} ${creed.purpose} ${creed.significance}`, kws)
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: `${creed.nameZh}（${creed.year}）：${creed.purpose}\n\n${creed.articles.map((a) => `【${a.label}】${a.textZh}`).join('\n\n')}`,
        refs: creed.scriptures.map((sc) => ({
          ref: sc.label,
          bookCode: sc.bookCode,
          chapter: sc.chapter,
          verse: sc.verse,
        })),
        source: creed.sources.join('；'),
        relatedTitle: creed.nameZh,
      }
    }
  }

  for (const ev of TIMELINE) {
    const s = scoreMatch(`${ev.year} ${ev.era} ${ev.title} ${ev.whatHappened} ${ev.significance}`, [
      ev.year,
      ev.era,
      ev.title,
    ])
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: `${ev.whatHappened}\n\n历史意义：${ev.significance}`,
        refs: [],
        source: `教会历史 · ${ev.era}（${ev.year}）`,
        relatedTitle: `${ev.year} · ${ev.title}`,
      }
    }
  }

  for (const fact of BIBLE_FACTS) {
    const s = scoreMatch(`${fact.title} ${fact.category} ${fact.body.join(' ')}`, fact.keywords)
    if (s > bestScore) {
      bestScore = s
      bestAnswer = {
        text: fact.body.join('\n\n'),
        refs: [],
        source: fact.sources.join('；'),
        relatedTitle: fact.title,
      }
    }
  }

  if (bestAnswer && bestScore >= 4) {
    return bestAnswer
  }

  return {
    text: `暂未在本地精选问答库中直接命中「${rawQuery.trim()}」。\n\n你可以试试点击下方的热门提问芯片，或者换用更简洁的关键词（如：得救、祷告、苦难、三位一体、圣灵、洗礼、饶恕、读经顺序、异端），也可以切换到「核心教义」「正统信经」标签页浏览。`,
    refs: [
      { ref: '诗 119:105', bookCode: 'PSA', chapter: 119, verse: 105 },
      { ref: '提后 3:16', bookCode: '2TI', chapter: 3, verse: 16 },
    ],
    source: 'Bible Insight 本地正统福音派资料库（离线可用）',
  }
}
