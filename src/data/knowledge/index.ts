/**
 * 内置圣经资料库（福音派正统知识库）聚合入口
 * 全部数据随「知识库」视图懒加载，不影响首屏体积。
 */
export * from './types'
export { CREEDS, CREED_MAP } from './creeds'
export { DOCTRINES_GOD } from './doctrines_god'
export { DOCTRINES_LIFE } from './doctrines_life'
export { BIBLE_FACTS } from './bibleFacts'
export { BIBLE_OVERVIEW } from './bibleOverview'
export { QA_BANK } from './qa_bank'
export { QA_GOSPEL } from './qa_gospel'
export { QA_LIFE } from './qa_life'
export { TIMELINE, TIMELINE_ERAS } from './timeline'

import { DOCTRINES_GOD } from './doctrines_god'
import { DOCTRINES_LIFE } from './doctrines_life'
import { QA_GOSPEL } from './qa_gospel'
import { QA_LIFE } from './qa_life'
import type { DoctrineEntry, QAEntry } from './types'

/** 系统神学教义全集（27 条） */
export const DOCTRINES: DoctrineEntry[] = [...DOCTRINES_GOD, ...DOCTRINES_LIFE]

/** 精选问答全集（49 题） */
export const QA_ALL: QAEntry[] = [...QA_GOSPEL, ...QA_LIFE]

export const DOCTRINE_MAP: Record<string, DoctrineEntry> = Object.fromEntries(
  DOCTRINES.map((d) => [d.id, d])
)

export const QA_MAP: Record<string, QAEntry> = Object.fromEntries(
  QA_ALL.map((q) => [q.id, q])
)
