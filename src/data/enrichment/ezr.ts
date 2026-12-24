import type { BookEnrichment } from '../../types'

/** 以斯拉记 扩展考据层 */
const data: BookEnrichment = {
  sources: {
    '7:10': ['Derek Kidner，《Ezra & Nehemiah (TOTC)》：强调“考究、遵行、教训”三部曲为圣言事奉典范。'],
    '1:1': ['H. G. M. Williamson，《Ezra, Nehemiah (WBC)》：对照古列圆柱铭文印证波斯容忍宗教归回政策。'],
  },
  otRefs: {
    '1:1': [{ ref: '代下 36:23', bookCode: '2CH', chapter: 36, verse: 23, summary: '无缝承接古列归回建殿诏令。' }],
    '7:10': [{ ref: '提后 2:15', bookCode: '2TI', chapter: 2, verse: 15, summary: '按着正意分解真理的道。' }],
  },
}

export default data
