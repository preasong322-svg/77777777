import type { BookEnrichment } from '../../types'

/**
 * 列王纪上 扩展考据层（权威学术来源 + 补充交叉引用）
 */
const data: BookEnrichment = {
  sources: {
    '1:39': [
      'Paul R. House，《1, 2 Kings (NAC)》：分析基训泉膏王礼仪与大卫之约顺利交接之神学意义。',
    ],
    '3:9': [
      'Iain W. Provan，《1 and 2 Kings (UBCS)》：指出“听讼的智慧”字面意为“能听从的心”，兼具顺服律法与公义断案。',
    ],
    '6:1': [
      'Eugene H. Merrill，《Kingdom of Priests》：详论出埃及 480 年纪年锚点对主前 1446 年早期出埃及年代学之核心作用。',
    ],
    '8:27': [
      'Donald J. Wiseman，《1 and 2 Kings (TOTC)》：阐明献殿祷告如何突破古近东偶像庙宇局限于空间之观念。',
    ],
    '9:15': [
      'Yigael Yadin，《Hazor: The Rediscovery of a Great Citadel》：考古实证夏琐、米吉多、基色三城“所罗门六室城门”之高度一致性。',
    ],
    '12:28': [
      'Bruce K. Waltke，《An Old Testament Theology》：对比西奈山金牛犊（出 32:4）与耶罗波安北国宗教分裂罪行。',
    ],
    '17:1': [
      'Walter Brueggemann，《1 & 2 Kings (SHBC)》：分析以利亚宣告大旱如何直击迦南巴力风暴神崇拜命脉。',
    ],
    '18:39': [
      'John Gray，《I & II Kings (OTL)》：探讨迦密山浇水三次与天火降临之文学结构与宗教史对照。',
    ],
    '19:12': [
      'Dale Ralph Davis，《1 Kings: The Wisdom and the Folly》：阐释何烈山“微小声音”对疲乏崩溃先知之温柔更新。',
    ],
  },
  otRefs: {
    '1:39': [
      { ref: '代上 29:22', summary: '再次膏立所罗门为王与全会众喜乐顺服。' },
    ],
    '3:9': [
      { ref: '雅 1:5', bookCode: 'JAS', chapter: 1, verse: 5, summary: '缺少智慧的当求那厚赐与众人也不斥责人的神。' },
    ],
    '8:27': [
      { ref: '徒 7:48', bookCode: 'ACT', chapter: 7, verse: 48, summary: '司提反引用：至高者并不住人手所造的殿。' },
      { ref: '约 1:14', bookCode: 'JHN', chapter: 1, verse: 14, summary: '道成肉身住在我们中间（支搭帐幕）。' },
    ],
    '10:7': [
      { ref: '太 12:42', bookCode: 'MAT', chapter: 12, verse: 42, summary: '南方的女王听所罗门智慧的话，在这里有一人比所罗门更大！' },
    ],
    '17:1': [
      { ref: '雅 5:17', bookCode: 'JAS', chapter: 5, verse: 17, summary: '以利亚恳切祷告求不要下雨，雨就三年零六个月不下。' },
    ],
    '17:16': [
      { ref: '路 4:26', bookCode: 'LUK', chapter: 4, verse: 26, summary: '主耶稣引用撒勒法寡妇见证恩典临到外邦。' },
    ],
    '19:18': [
      { ref: '罗 11:4', bookCode: 'ROM', chapter: 11, verse: 4, summary: '保罗引用“我为自己留下七千人”论证恩典余民。' },
    ],
  },
}

export default data
