export interface KnowledgeRef {
  ref: string
  bookCode?: string
  chapter?: number
  verse?: number
}

export interface DoctrineItem {
  id: string
  category: '神论与圣经' | '基督与救恩' | '圣灵与教会' | '基督徒生活' | '末世与盼望'
  title: string
  summary: string
  body: string
  scriptures: KnowledgeRef[]
  sources: string
  keywords: string[]
}

export interface CreedScriptureRef {
  bookCode: string
  chapter: number
  verse: number
  verseEnd?: number
  label: string
  summary: string
}

export interface CreedEntry {
  id: string
  nameZh: string
  nameEn: string
  year: string
  sortYear: number
  origin: string
  category: string
  purpose: string
  articles: { label: string; textZh: string }[]
  keyTerms: { term: string; note: string }[]
  scriptures: CreedScriptureRef[]
  significance: string
  sources: string[]
}

export interface DoctrineEntry {
  id: string
  category: string
  nameZh: string
  nameEn: string
  keywords: string[]
  definition: string
  keyPoints: string[]
  keyScriptures: CreedScriptureRef[]
  historicalNote: string
  evangelicalSpectrum?: string
  application: string
  sources: string[]
}

export interface QaEntry {
  id: string
  category: string
  question: string
  answer: string
  scriptures: KnowledgeRef[]
  keywords: string[]
  sources: string
}

export interface QAEntry {
  id: string
  topic: string
  question: string
  aliases: string[]
  keywords: string[]
  answer: string[]
  scriptures: {
    bookCode: string
    chapter: number
    verse: number
    verseEnd?: number
    label: string
    summary: string
  }[]
  related: string[]
  sources: string[]
}

export interface TimelineEntry {
  id: string
  year: string
  sortYear: number
  era:
    | '使徒时代'
    | '教父与国教化'
    | '中世纪'
    | '宗教改革'
    | '觉醒与宣教'
    | '现代福音派'
    | '华人教会'
  title: string
  whatHappened: string
  significance: string
  relatedRefs: string[]
  sources: string[]
}

export interface KnowledgeVerseRef {
  bookCode: string
  chapter: number
  verse?: number
  verseEnd?: number
  label: string
  summary: string
}

export interface BibleFactEntry {
  id: string
  category: string
  title: string
  keywords: string[]
  body: string[]
  sources: string[]
}

export interface QaMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  refs?: KnowledgeRef[]
  source?: string
  relatedTitle?: string
}
