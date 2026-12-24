import type { BookEnrichment } from '../../types'

/**
 * 撒母耳记上 第 1–31 章 · 增补权威文献来源
 */
const enrichment: BookEnrichment = {
  sources: {
    '1:1': [
      'Ralph W. Klein, 1 Samuel (Word Biblical Commentary)',
      'David Toshio Tsumura, The First Book of Samuel (NICOT)',
      'Joyce G. Baldwin, 1 and 2 Samuel (Tyndale Old Testament Commentaries)',
      'Dale Ralph Davis, 1 Samuel: Looking on the Heart (Focus on the Bible)',
    ],
    '2:10': [
      'David Toshio Tsumura, The First Book of Samuel (NICOT)',
      'Robert D. Bergen, 1, 2 Samuel (New American Commentary)',
    ],
    '4:21': [
      'Ralph W. Klein, 1 Samuel (WBC)',
      'Dale Ralph Davis, 1 Samuel: Looking on the Heart',
    ],
    '7:12': [
      'Joyce G. Baldwin, 1 and 2 Samuel (TOTC)',
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
    ],
    '13:14': [
      'V. Philips Long, 1 and 2 Samuel (TOTC)',
      'David Toshio Tsumura, The First Book of Samuel (NICOT)',
    ],
    '15:22': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'Ralph W. Klein, 1 Samuel (WBC)',
    ],
    '16:7': [
      'Dale Ralph Davis, 1 Samuel: Looking on the Heart',
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
    ],
    '17:45': [
      'David Toshio Tsumura, The First Book of Samuel (NICOT)',
      'Joyce G. Baldwin, 1 and 2 Samuel (TOTC)',
    ],
    '24:6': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'Dale Ralph Davis, 1 Samuel: Looking on the Heart',
    ],
    '25:28': [
      'Ralph W. Klein, 1 Samuel (WBC)',
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
    ],
    '28:12': [
      'Robert D. Bergen, 1, 2 Samuel (NAC)',
      'Bill T. Arnold, 1 & 2 Samuel (NIV Application Commentary)',
    ],
    '30:6': [
      'Dale Ralph Davis, 1 Samuel: Looking on the Heart',
      'V. Philips Long, 1 and 2 Samuel (TOTC)',
    ],
  },
  otRefs: {
    '1:11': [
      { ref: '民 6:5', bookCode: 'NUM', chapter: 6, verse: 5, summary: '拿细耳人终身奉献条例之律法根基。' },
    ],
    '2:1': [
      { ref: '路 1:46', bookCode: 'LUK', chapter: 1, verse: 46, summary: '马利亚《尊主颂》深刻呼应哈拿之歌的救赎反转。' },
    ],
    '15:22': [
      { ref: '申 10:12', bookCode: 'DEU', chapter: 10, verse: 12, summary: '神所向人要的首先是敬畏、听命与尽心爱祂。' },
    ],
    '21:4': [
      { ref: '可 2:26', bookCode: 'MRK', chapter: 2, verse: 26, summary: '主耶稣亲引大卫吃陈设饼之事阐明怜悯优先。' },
    ],
    '25:28': [
      { ref: '撒下 7:16', bookCode: '2SA', chapter: 7, verse: 16, summary: '亚比该预言“坚固的家”直接应验于大卫之约！' },
    ],
  },
}

export default enrichment
