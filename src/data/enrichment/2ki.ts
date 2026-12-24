import type { BookEnrichment } from '../../types'

/**
 * 列王纪下 扩展考据层（权威学术来源 + 补充交叉引用）
 */
const data: BookEnrichment = {
  sources: {
    '2:9': [
      'Dale Ralph Davis，《2 Kings: The Power and the Fury》：阐明以利沙所求“加倍的灵”乃援引申 21:17 长子双倍继承权。',
    ],
    '3:27': [
      'Kenneth A. Kitchen，《On the Reliability of the Old Testament》：对照摩押“米沙石碑”印证主前 840 年前后暗利王朝对摩押统治史实。',
    ],
    '5:14': [
      'Iain W. Provan，《1 and 2 Kings (UBCS)》：剖析乃缦麻风得洁净如何显出恩典谦卑与外邦归信之普世视野。',
    ],
    '8:19': [
      'T. R. Hobbs，《2 Kings (WBC)》：强调“大卫的灯”应许贯穿整卷列王纪暗夜而永不熄灭。',
    ],
    '9:36': [
      'Paul R. House，《1, 2 Kings (NAC)》：结合亚述“黑色方尖碑”进贡浮雕剖析耶户政变与神圣审判。',
    ],
    '17:7': [
      'Mordechai Cogan & Hayim Tadmor，《II Kings (AB)》：详评北国主前 722 年覆亡之考古文献与申命记派神学总结。',
    ],
    '19:14': [
      'Donald J. Wiseman，《1 and 2 Kings (TOTC)》：对照“西拿基立棱柱”说明亚述王未攻破耶路撒冷之历史佐证。',
    ],
    '25:27': [
      'James B. Pritchard，《ANET (Ancient Near Eastern Texts)》：收录巴比伦“约雅斤口粮泥版”译文，印证经文末节大卫微光。',
    ],
  },
  otRefs: {
    '2:11': [
      { ref: '太 17:3', bookCode: 'MAT', chapter: 17, verse: 3, summary: '变像山上摩西、以利亚同主耶稣说话。' },
    ],
    '4:43': [
      { ref: '约 6:9', bookCode: 'JHN', chapter: 6, verse: 9, summary: '预表主耶稣五饼二鱼喂饱五千男丁。' },
    ],
    '5:14': [
      { ref: '路 4:27', bookCode: 'LUK', chapter: 4, verse: 27, summary: '主耶稣赞许唯有叙利亚人乃缦得洁净。' },
    ],
    '6:16': [
      { ref: '罗 8:31', bookCode: 'ROM', chapter: 8, verse: 31, summary: '神若帮助我们，谁能敌挡我们呢？' },
    ],
    '19:14': [
      { ref: '赛 37:14', summary: '平行记载希西家在圣殿摊信祷告。' },
    ],
    '25:27': [
      { ref: '耶 52:31', summary: '几乎逐字相同记载约雅斤被掳三十七年获释抬首。' },
      { ref: '太 1:12', bookCode: 'MAT', chapter: 1, verse: 12, summary: '约雅斤（耶哥尼雅）得以延续弥赛亚家谱！' },
    ],
  },
}

export default data
