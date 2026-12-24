import type { ChapterGuide } from '../../types'

type ChapterGuidesModule = {
  default: ChapterGuide[]
}

const loaders: Record<string, () => Promise<ChapterGuidesModule>> = {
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

const cache = new Map<string, ChapterGuide[]>()

export async function loadChapterGuidesForBook(bookCode: string): Promise<ChapterGuide[]> {
  const cached = cache.get(bookCode)
  if (cached) return cached
  const loader = loaders[bookCode]
  if (!loader) return []
  const mod = await loader()
  const list = mod.default ?? []
  cache.set(bookCode, list)
  return list
}

export function getCachedChapterGuides(bookCode: string): ChapterGuide[] | undefined {
  return cache.get(bookCode)
}

export function findChapterGuide(
  list: ChapterGuide[] | undefined,
  chapter: number
): ChapterGuide | undefined {
  return list?.find((g) => g.chapter === chapter)
}
