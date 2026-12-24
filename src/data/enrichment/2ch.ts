import type { BookEnrichment } from '../../types'

/**
 * 历代志下 扩展考据层（权威学术来源 + 补充交叉引用）
 */
const data: BookEnrichment = {
  sources: {
    '7:14': [
      'Raymond B. Dillard，《2 Chronicles (WBC)》：指出“自卑、祷告、寻求我面、转离恶行”为全卷历代志之神学总纲。',
    ],
    '20:12': [
      'Richard L. Pratt Jr.，《1 and 2 Chronicles (Mentor)》：剖析约沙法禁食祷告与歌队赞美前行破敌的信心模式。',
    ],
    '33:12': [
      'Martin J. Selman，《2 Chronicles (TOTC)》：对比列王纪，强调玛拿西痛悔蒙赦彰显神无尽怜悯。',
    ],
    '36:23': [
      'Paul R. House，《Old Testament Theology》：分析希伯来圣经以古列诏令收尾的盼望张力。',
    ],
  },
  otRefs: {
    '7:14': [
      { ref: '雅 4:8', bookCode: 'JAS', chapter: 4, verse: 8, summary: '你们亲近神，神就必亲近你们。' },
    ],
    '20:20': [
      { ref: '赛 7:9', summary: '你们若是不信，定然不得立稳。' },
    ],
    '36:23': [
      { ref: '拉 1:1', summary: '与《以斯拉记》首章无缝衔接，开启归回建殿新纪元！' },
    ],
  },
}

export default data
