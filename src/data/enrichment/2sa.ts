import type { BookEnrichment } from '../../types'

/**
 * 撒母耳记下 第 1–24 章 · 增补权威文献来源
 */
const enrichment: BookEnrichment = {
  sources: {
    '1:17': [
      'A. A. Anderson, 2 Samuel (Word Biblical Commentary)',
      'Robert D. Bergen, 1, 2 Samuel (New American Commentary)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity (Focus on the Bible)',
    ],
    '5:2': [
      'V. Philips Long, 1 and 2 Samuel (TOTC)',
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
    ],
    '6:7': [
      'R. C. Sproul, The Holiness of God (Ligonier Ministries)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
    ],
    '7:11': [
      'A. A. Anderson, 2 Samuel (WBC)',
      'Bill T. Arnold, 1 & 2 Samuel (NIV Application Commentary)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
    ],
    '9:1': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
    ],
    '11:27': [
      'Bill T. Arnold, 1 & 2 Samuel (NIVAC)',
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
    ],
    '12:13': [
      'A. A. Anderson, 2 Samuel (WBC)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
    ],
    '15:25': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'V. Philips Long, 1 and 2 Samuel (TOTC)',
    ],
    '18:33': [
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
      'Bill T. Arnold, 1 & 2 Samuel (NIVAC)',
    ],
    '22:1': [
      'A. A. Anderson, 2 Samuel (WBC)',
      'Peter C. Craigie, Psalms 1–50 (WBC)',
    ],
    '23:5': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'Dale Ralph Davis, 2 Samuel: Out of Every Adversity',
    ],
    '24:24': [
      'Bill T. Arnold, 1 & 2 Samuel (NIVAC)',
      'A. A. Anderson, 2 Samuel (WBC)',
    ],
  },
  otRefs: {
    '7:16': [
      { ref: '路 1:32', bookCode: 'LUK', chapter: 1, verse: 32, summary: '天使报喜宣告大卫的国位在耶稣基督里永无止境！' },
      { ref: '启 22:16', bookCode: 'REV', chapter: 22, verse: 16, summary: '主耶稣宣称自己是大卫的根又是他的后裔。' },
    ],
    '9:7': [
      { ref: '弗 4:32', bookCode: 'EPH', chapter: 4, verse: 32, summary: '正如神因基督的缘故饶恕接纳我们，大卫亦因约拿单缘故恩待米非波设。' },
    ],
    '12:13': [
      { ref: '约一 1:9', bookCode: '1JN', chapter: 1, verse: 9, summary: '我们若认自己的罪，神是信实的、公义的，必要赦免！' },
    ],
    '18:33': [
      { ref: '罗 5:8', bookCode: 'ROM', chapter: 5, verse: 8, summary: '大卫恨不得替儿子死；基督真正为我们这些叛逆罪人死了！' },
    ],
    '24:16': [
      { ref: '创 22:2', bookCode: 'GEN', chapter: 22, verse: 2, summary: '摩利亚山献以撒、亚劳拿禾场止瘟疫、圣殿基址遥相呼应。' },
    ],
  },
}

export default enrichment
