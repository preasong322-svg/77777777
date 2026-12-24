export interface KeyTerm {
  /** 原文词语（希腊文 / 希伯来文） */
  original: string
  /** 拉丁转写与词根说明 */
  transliteration: string
  /** 必要英文神学术语 */
  englishTerm: string
  /** 简体中文词义 */
  gloss: string
  /** 简明释义说明 */
  note: string
}

export interface CrossReference {
  /** 经文出处（简体中文） */
  ref: string
  /** 若在本书内，提供跳转目标 */
  chapter?: number
  verse?: number
  /** 目标书卷代码（若跨书卷跳转） */
  bookCode?: string
  /** 一句话关联说明 */
  summary: string
}

/**
 * 逐节研读内联的历史事件（保持与「基督教史」板块一致口径）
 * 整本圣经都对历史有重大影响；本栏只收录史料确凿的「教会历史著名事件」，其余标注「待补充」。
 */
export interface ChurchHistoryImpact {
  /** 历史事件标题或短标签 */
  title?: string
  /** 兼容旧字段（不再展示“具有重要历史影响”） */
  badge?: string
  /** 历史时期与事件年份 */
  period: string
  /** 发生了什么 */
  whatHappened: string
  /** 与谁、什么事件或会议有关 */
  figuresAndEvents: string
  /** 历史意义 */
  significance: string
  /** 可靠参考史料 */
  sources?: string[]
  /** 对应「基督教史」板块中的事件 ID */
  eventId?: string
}

/**
 * Bible Insight 0.8 逐节研读 10 项结构
 */
export interface VerseCommentary {
  chapter: number
  verse: number
  coreMeaning: string
  plainExplanation: string
  context: string
  historicalBg?: string
  keyTerms?: KeyTerm[]
  theology: string
  crossRefs: CrossReference[]
  application: string
  deepStudy: string
  churchHistory?: ChurchHistoryImpact
}

export interface ScriptureVerse {
  verse: number
  zh: string
  en: string
  textualNote?: string
}

export interface ScriptureChapter {
  chapter: number
  verses: ScriptureVerse[]
}

export type BookCategory =
  | '摩西五经'
  | '历史书'
  | '诗歌智慧书'
  | '大先知书'
  | '小先知书'
  | '福音书'
  | '教会历史'
  | '保罗书信'
  | '普通书信'
  | '预言启示'

export interface ScriptureBookMeta {
  bookNumber: number
  bookCode: string
  bookNameZh: string
  bookNameEn: string
  shortNameZh: string
  category: BookCategory | string
  testament: string
  totalChapters: number
  totalVersesZh: number
  totalVersesEn: number
}

export interface ScriptureBook {
  meta: ScriptureBookMeta
  chapters: ScriptureChapter[]
}

export interface BookIntro {
  bookNumber: number
  bookCode: string
  bookNameZh: string
  bookNameEn: string
  shortNameZh: string
  category: BookCategory
  totalChapters: number
  totalVersesZh: number
  totalVersesEn: number
  author: string
  dateWritten: string
  theme: string
  summary: string
  keyVerses: { chapter: number; verse: number; label: string }[]
  outline: string[]
  discussionQuestions: string[]
  aliases: string[]
}

export interface PericopeHeading {
  startVerse: number
  endVerse: number
  title: string
}

export interface ChapterGuide {
  chapter: number
  title: string
  subtitle: string
  summary: string
  themeTag: string
  batchLabel?: string
  batchStatus?: 'completed' | 'scheduled'
  outline: PericopeHeading[]
  backgroundNote: string
  theologicalFocus: string
  keyVerses: number[]
  discussionQuestions: string[]
}

/**
 * 零侵入每卷扩展考据层（按书卷懒加载，与既有 260 章注释无缝合并去重）：
 * - keyTerms: 原文希腊文/希伯来文关键词精析（补充空白书卷与核心神学词汇）
 * - otRefs: 结构化旧约引文/典故卡片（补齐马太、路加、约翰、罗马、加拉太、希伯来等卷）
 * - sources: 重点神学与抄本异文经节的公认正统释经参考著作（不杜撰页码或讲道日期）
 */
export interface BookEnrichment {
  keyTerms?: Record<string, KeyTerm[]>
  otRefs?: Record<string, CrossReference[]>
  sources?: Record<string, string[]>
}

export type ChurchHistoryEra =
  | 'early'
  | 'medieval'
  | 'reformation'
  | 'modern_early'
  | 'contemporary'

export interface LinkedVerseRef {
  bookCode: string
  chapter: number
  verseStart: number
  verseEnd?: number
  label: string
  /** 可选和合本关键短句摘录，便于历史卡片直观对照 */
  excerptZh?: string
}

export interface ChurchHistoryEvent {
  id: string
  title: string
  era: ChurchHistoryEra
  eraLabel: string
  year: string
  sortYear: number
  primaryBook: string
  primaryChapter: number
  primaryVerse: number
  verses: LinkedVerseRef[]
  whatHappened: string
  figuresAndEvents: string
  significance: string
  category: '大公会议与信条' | '个人归主与修道' | '宗教改革与译经' | '宣教与社会公义' | '圣乐与礼仪' | '正典与抄本'
  /** 地理与传统维度（世界教会史全局视角，包含华人与亚非拉教会） */
  region?: '普世与早期' | '华人教会史' | '亚非拉教会' | '东正教传统' | '欧美教会史'
  sources: string[]
}

export type HighlightColor = 'amber' | 'sage' | 'sky' | 'rose'
export type DisplayMode = 'bilingual' | 'zh' | 'en'
export type ReaderViewStyle = 'verse' | 'paragraph'
export type AudiencePreset = 'believer' | 'leader' | 'pastor'
export type AppView = 'reader' | 'saved' | 'history' | 'knowledge' | 'progress' | 'standards'

export interface HistoricalBgPericope {
  /** 起始章号（1-based） */
  chapter: number
  /** 结束章号（1-based，省略时等同于 chapter，支持跨章共享背景） */
  endChapter?: number
  /** 起始节号（含，相对于 chapter） */
  verseStart: number
  /** 结束节号（含，相对于 endChapter ?? chapter） */
  verseEnd: number
  /** 段落历史文化背景标题，如 '徒 17:16–34 · 雅典亚略巴古演说' 或 '西 3:18–4:1 · 罗马家父权' */
  label: string
  /** 精炼确凿的历史文化背景说明（地理、制度、考古、第二圣殿与希腊罗马习俗） */
  text: string
}

export interface UserVerseState {
  bookmarked?: boolean
  underlined?: boolean
  highlight?: HighlightColor
  note?: string
  updatedAt?: string
}
