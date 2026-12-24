import type { BookEnrichment } from '../../types'

/** 约伯记 扩展考据层 */
const data: BookEnrichment = {
  sources: {
    '19:25': ['Francis I. Andersen，《Job (TOTC)》：阐明“救赎主”（gōʾēl）在绝境中爆发的复活信心。'],
    '28:28': ['Tremper Longman III，《Job (BCOTWP)》：剖析第 28 章智慧赞歌在整卷辩论中之枢纽作用。'],
    '42:5': ['John E. Hartley，《The Book of Job (NICOT)》：论证“亲眼看见你”象征苦难中与神真实相遇。'],
  },
  otRefs: {
    '1:21': [{ ref: '提前 6:7', bookCode: '1TI', chapter: 6, verse: 7, summary: '我们没有带什么到世上来，也不能带什么去。' }],
    '19:25': [{ ref: '林前 15:20', bookCode: '1CO', chapter: 15, verse: 20, summary: '基督已经从死里复活，成为睡了之人初熟的果子。' }],
    '23:10': [{ ref: '彼前 1:7', bookCode: '1PE', chapter: 1, verse: 7, summary: '你们的信心既被试验，就比那被火试验仍能坏的金子更显宝贵。' }],
  },
}

export default data
