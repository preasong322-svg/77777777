import type { BookEnrichment } from '../../types'

/**
 * 历代志上 扩展考据层（权威学术来源 + 补充交叉引用）
 */
const data: BookEnrichment = {
  sources: {
    '1:1': [
      'J. Barton Payne，《1, 2 Chronicles (EBC)》：阐明九章家谱将回归余民重新锚定在亚当至今之救赎历史中。',
    ],
    '4:10': [
      'Bruce Wilkinson，《The Prayer of Jabez》：分析雅比斯祈祷在犹大家谱中之突出神学寓意。',
    ],
    '17:14': [
      'Raymond B. Dillard，《2 Chronicles (WBC)》：探讨历代志作者如何以无条件大卫之约激励被掳归回群体。',
    ],
    '29:14': [
      'Martin J. Selman，《1 Chronicles (TOTC)》：解析大卫乐献祷告“万物都从你而来”的管家神学。',
    ],
  },
  otRefs: {
    '1:1': [
      { ref: '路 3:38', bookCode: 'LUK', chapter: 3, verse: 38, summary: '新约追溯主耶稣家谱直达亚当。' },
    ],
    '17:14': [
      { ref: '路 1:33', bookCode: 'LUK', chapter: 1, verse: 33, summary: '祂要作雅各家的王，直到永远。' },
    ],
    '29:11': [
      { ref: '太 6:13', bookCode: 'MAT', chapter: 6, verse: 13, summary: '国度、权柄、荣耀全是你的，直到永远。' },
    ],
  },
}

export default data
