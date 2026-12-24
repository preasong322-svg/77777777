import type { HistoricalBgPericope } from '../../types'

type HistoricalBgModule = {
  default: HistoricalBgPericope[]
  verseNotes?: Record<string, string>
}

const loaders: Record<string, () => Promise<HistoricalBgModule>> = {
  GEN: () => import('./gen'),
  EXO: () => import('./exo'),
  LEV: () => import('./lev'),
  NUM: () => import('./num'),
  DEU: () => import('./deu'),
  JOS: () => import('./jos'),
  JDG: () => import('./jdg'),
  RUT: () => import('./rut'),
  '1SA': () => import('./1sa'),
  '2SA': () => import('./2sa'),
  '1KI': () => import('./1ki'),
  '2KI': () => import('./2ki'),
  '1CH': () => import('./1ch'),
  '2CH': () => import('./2ch'),
  EZR: () => import('./ezr'),
  NEH: () => import('./neh'),
  EST: () => import('./est'),
  JOB: () => import('./job'),
  MAT: () => import('./mat'),
  MRK: () => import('./mrk'),
  LUK: () => import('./luk'),
  JHN: () => import('./jhn'),
  ACT: () => import('./act'),
  ROM: () => import('./rom'),
  '1CO': () => import('./1co'),
  '2CO': () => import('./2co'),
  GAL: () => import('./gal'),
  EPH: () => import('./eph'),
  PHP: () => import('./php'),
  COL: () => import('./col'),
  '1TH': () => import('./1th'),
  '2TH': () => import('./2th'),
  '1TI': () => import('./1ti'),
  '2TI': () => import('./2ti'),
  TIT: () => import('./tit'),
  PHM: () => import('./phm'),
  HEB: () => import('./heb'),
  JAS: () => import('./jas'),
  '1PE': () => import('./1pe'),
  '2PE': () => import('./2pe'),
  '1JN': () => import('./1jn'),
  '2JN': () => import('./2jn'),
  '3JN': () => import('./3jn'),
  JUD: () => import('./jud'),
  REV: () => import('./rev'),
}

export interface LoadedHistoricalBg {
  pericopes: HistoricalBgPericope[]
  verseNotes: Record<string, string>
}

const cache = new Map<string, LoadedHistoricalBg>()

export async function loadHistoricalBgForBook(
  bookCode: string
): Promise<LoadedHistoricalBg> {
  const cached = cache.get(bookCode)
  if (cached) return cached
  const loader = loaders[bookCode]
  if (!loader) return { pericopes: [], verseNotes: {} }
  const mod = await loader()
  const loaded: LoadedHistoricalBg = {
    pericopes: mod.default ?? [],
    verseNotes: mod.verseNotes ?? {},
  }
  cache.set(bookCode, loaded)
  return loaded
}

/** 比较 (ch, v) 在段首/段尾之间的词典序位置，原生支持跨章范围 */
export function findPericopeHistoricalBg(
  list: HistoricalBgPericope[],
  chapter: number,
  verse: number
): HistoricalBgPericope | undefined {
  const cur = chapter * 1000 + verse
  return list.find((p) => {
    const start = p.chapter * 1000 + p.verseStart
    const endCh = p.endChapter ?? p.chapter
    const end = endCh * 1000 + p.verseEnd
    return cur >= start && cur <= end
  })
}

export function isCrossChapterPericope(p: HistoricalBgPericope): boolean {
  return (p.endChapter ?? p.chapter) !== p.chapter
}

export function isPericopeStart(
  p: HistoricalBgPericope,
  chapter: number,
  verse: number
): boolean {
  return p.chapter === chapter && p.verseStart === verse
}

export function formatPericopeRange(
  p: HistoricalBgPericope,
  bookAbbr?: string
): string {
  const prefix = bookAbbr ? `${bookAbbr} ` : ''
  const endCh = p.endChapter ?? p.chapter
  if (endCh !== p.chapter) {
    return `${prefix}${p.chapter}:${p.verseStart}–${endCh}:${p.verseEnd}`
  }
  if (p.verseStart === p.verseEnd) {
    return `${prefix}${p.chapter}:${p.verseStart}`
  }
  return `${prefix}${p.chapter}:${p.verseStart}–${p.verseEnd}`
}
