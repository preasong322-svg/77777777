import type { BookEnrichment, CrossReference, KeyTerm } from '../../types'

type EnrichmentModule = {
  default: BookEnrichment
}

const loaders: Record<string, () => Promise<EnrichmentModule>> = {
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

const cache = new Map<string, BookEnrichment>()

export async function loadEnrichmentForBook(bookCode: string): Promise<BookEnrichment> {
  const cached = cache.get(bookCode)
  if (cached) return cached
  const loader = loaders[bookCode]
  if (!loader) return {}
  const mod = await loader()
  const data = mod.default ?? {}
  cache.set(bookCode, data)
  return data
}

/** 合并既有行内原文词汇与增补词条（按原词希腊/希伯来字母去重） */
export function mergeKeyTerms(
  inline: KeyTerm[] | undefined,
  extra: KeyTerm[] | undefined
): KeyTerm[] {
  const base = inline ?? []
  if (!extra || extra.length === 0) return base
  const seen = new Set(base.map((k) => k.original.trim().toLowerCase()))
  const merged = [...base]
  for (const item of extra) {
    const key = item.original.trim().toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      merged.push(item)
    }
  }
  return merged
}

/** 合并既有交叉引用与增补旧约引文卡片（按规范化引用字符串与 bookCode:ch:v 双重去重，优先保留可跳转版本） */
export function mergeCrossRefs(
  inline: CrossReference[] | undefined,
  extra: CrossReference[] | undefined
): CrossReference[] {
  const base = (inline ?? []).map((c) => ({ ...c }))
  if (!extra || extra.length === 0) return base
  const norm = (s: string) =>
    s
      .replace(/^创世记/, '创')
      .replace(/^出埃及记/, '出')
      .replace(/^利未记/, '利')
      .replace(/^民数记/, '民')
      .replace(/^申命记/, '申')
      .replace(/^约书亚记/, '书')
      .replace(/^士师记/, '士')
      .replace(/^路得记/, '得')
      .replace(/[\s·\-—–]/g, '')
  const targetKey = (c: CrossReference) =>
    c.bookCode && c.chapter && c.verse ? `${c.bookCode}:${c.chapter}:${c.verse}` : ''
  const seenRef = new Map<string, number>()
  const seenTarget = new Map<string, number>()
  base.forEach((c, idx) => {
    seenRef.set(norm(c.ref), idx)
    const tk = targetKey(c)
    if (tk) seenTarget.set(tk, idx)
  })
  for (const item of extra) {
    const k = norm(item.ref)
    const tk = targetKey(item)
    const existingIdx = seenRef.get(k) ?? (tk ? seenTarget.get(tk) : undefined)
    if (existingIdx !== undefined) {
      // Upgrade inline entry with clickable jump metadata if missing
      if (!base[existingIdx].bookCode && item.bookCode) base[existingIdx].bookCode = item.bookCode
      if (!base[existingIdx].chapter && item.chapter) base[existingIdx].chapter = item.chapter
      if (!base[existingIdx].verse && item.verse) base[existingIdx].verse = item.verse
    } else {
      const idx = base.length
      base.push(item)
      seenRef.set(k, idx)
      if (tk) seenTarget.set(tk, idx)
    }
  }
  return base
}
