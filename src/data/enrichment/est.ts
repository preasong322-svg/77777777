import type { BookEnrichment } from '../../types'

/** 以斯帖记 扩展考据层 */
const data: BookEnrichment = {
  sources: {
    '4:14': ['Karen H. Jobes，《Esther (NIVAC)》：揭示全书不显露神名却借“巧合反转”彰显至高护理。'],
    '9:22': ['Joyce G. Baldwin，《Esther (TOTC)》：详述普珥节在犹太历史与礼仪中之永续地位。'],
  },
  otRefs: {
    '4:14': [{ ref: '罗 8:28', bookCode: 'ROM', chapter: 8, verse: 28, summary: '万事互相效力，叫爱神的人得益处。' }],
  },
}

export default data
