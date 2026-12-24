import type { BookEnrichment } from '../../types'

/** 尼希米记 扩展考据层 */
const data: BookEnrichment = {
  sources: {
    '8:10': ['Derek Kidner，《Ezra & Nehemiah (TOTC)》：阐述圣言引发痛悔后转入立约喜乐之属灵规律。'],
    '2:18': ['Mervin Breneman，《Ezra, Nehemiah, Esther (NAC)》：分析尼希米“默祷+周密规划”的领袖典范。'],
  },
  otRefs: {
    '8:10': [{ ref: '腓 4:4', bookCode: 'PHP', chapter: 4, verse: 4, summary: '你们要靠主常常喜乐。' }],
    '9:17': [{ ref: '出 34:6', bookCode: 'EXO', chapter: 34, verse: 6, summary: '耶和华是有怜悯、有恩典的神。' }],
  },
}

export default data
