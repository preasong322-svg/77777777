import type { HistoricalBgPericope } from '../../types'

/** 以斯拉记 全 10 章历史文化背景 */
const data: HistoricalBgPericope[] = [
  { chapter: 1, verseStart: 1, verseEnd: 11, label: '拉 1:1–11 · 古列诏令与首次归回', text: '波斯王古列元年激动其心下诏释放被掳之民归回重建圣殿，发还所罗门圣殿金银器皿。' },
  { chapter: 2, verseStart: 1, verseEnd: 70, label: '拉 2:1–70 · 首批归回百姓名册', text: '详列所罗巴伯率领首批回归之祭司、利未人、歌唱者及百姓家族名册，各人乐意献金。' },
  { chapter: 3, verseStart: 1, verseEnd: 13, label: '拉 3:1–13 · 重建祭坛与圣殿奠基', text: '归回第七月筑坛重启日常燔祭并守住棚节；次年二月奠基圣殿，年轻欢呼与老人哭泣同响。' },
  { chapter: 4, verseStart: 1, verseEnd: 24, label: '拉 4:1–24 · 敌对拦阻与停工危机', text: '当地仇敌要求合伙被拒后百般毁谤并上书亚达薛西，建殿停滞至大利乌二年。' },
  { chapter: 5, verseStart: 1, verseEnd: 17, label: '拉 5:1–17 · 哈该撒迦利亚勉励复工', text: '先知哈该、撒迦利亚激励百姓重启建殿；达乃上奏大利乌核查古列原诏。' },
  { chapter: 6, verseStart: 1, verseEnd: 22, label: '拉 6:1–22 · 查获诏书与第二圣殿落成', text: '大利乌在亚马他查获古列诏书下令资助；圣殿六年竣工并喜乐欢庆逾越节。' },
  { chapter: 7, verseStart: 1, verseEnd: 28, label: '拉 7:1–28 · 文士以斯拉定志归回', text: '主前 458 年波斯王亚达薛西授权祭司兼文士以斯拉携第二批余民回归教导律法。' },
  { chapter: 8, verseStart: 1, verseEnd: 36, label: '拉 8:1–36 · 亚哈瓦河禁食启程', text: '以斯拉羞于求波斯护卫军，率众禁食祈求神庇护，平安携带巨额奉献抵达耶路撒冷。' },
  { chapter: 9, verseStart: 1, verseEnd: 15, label: '拉 9:1–15 · 通婚危机与以斯拉痛悔代祷', text: '闻知首领百姓与外邦通婚破约，以斯拉撕衣跪地献上震动人心的认罪代祷。' },
  { chapter: 10, verseStart: 1, verseEnd: 44, label: '拉 10:1–44 · 全民痛哭悔改与立约分离', text: '示迦尼提议立约归正，全族在暴雨中谦卑应承逐户清查异教通婚，守住圣洁余民身份。' },
]

export const verseNotes: Record<string, string> = {}

export default data
