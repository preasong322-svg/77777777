import type { HistoricalBgPericope } from '../../types'

/** 历代志上 全 29 章历史文化背景 */
const data: HistoricalBgPericope[] = [
  { chapter: 1, verseStart: 1, verseEnd: 54, label: '代上 1:1–54 · 从亚当到以东的家谱', text: '追溯自亚当、挪亚、亚伯拉罕至以撒与以东诸王之人类与列祖谱系。' },
  { chapter: 2, verseStart: 1, verseEnd: 55, label: '代上 2:1–55 · 犹大支派与大卫家族谱', text: '详列犹大支派后裔，突出法勒斯、波阿斯、俄备得、耶西及大卫宗族。' },
  { chapter: 3, verseStart: 1, verseEnd: 24, label: '代上 3:1–24 · 大卫王朝与被掳后王室', text: '记录大卫众子及历代犹大君王直至被掳巴比伦后的大卫苗裔。' },
  { chapter: 4, verseStart: 1, verseEnd: 43, label: '代上 4:1–43 · 犹大支派分支与雅比斯祷告', text: '补记犹大各族与西缅支派，突出雅比斯真诚祈祷蒙神应允的典范。' },
  { chapter: 5, verseStart: 1, verseEnd: 26, label: '代上 5:1–26 · 约旦河东二支派半', text: '记述约旦河东三支派战功，并指出因背约拜偶像终遭亚述掳去。' },
  { chapter: 6, verseStart: 1, verseEnd: 81, label: '代上 6:1–81 · 利未支派与圣殿乐师', text: '详列大祭司谱系与哥辖、革顺、米拉利三族之赞美与圣殿服事职分。' },
  { chapter: 7, verseStart: 1, verseEnd: 40, label: '代上 7:1–40 · 北方六支派家谱', text: '梳理北部与中部支派军丁与族谱，展现以色列全族历史根基。' },
  { chapter: 8, verseStart: 1, verseEnd: 40, label: '代上 8:1–40 · 便雅悯支派与扫罗家族', text: '聚焦便雅悯族人与耶路撒冷居住者，引出基士与扫罗家族背景。' },
  { chapter: 9, verseStart: 1, verseEnd: 44, label: '代上 9:1–44 · 被掳归回居民与守门利未人', text: '记录归回后首领、祭司与利未守门者名单，重启圣殿敬拜秩序。' },
  { chapter: 10, verseStart: 1, verseEnd: 14, label: '代上 10:1–14 · 扫罗阵亡与王朝更替', text: '简述扫罗因不忠于耶和华而阵亡基利波山，神将国归与耶西的儿子大卫。' },
  { chapter: 11, verseStart: 1, verseEnd: 47, label: '代上 11:1–47 · 大卫登基与勇士名册', text: '大卫在希伯仑受膏作全以色列王、攻取耶路撒冷并记录三十勇士奇功。' },
  { chapter: 12, verseStart: 1, verseEnd: 40, label: '代上 12:1–40 · 投奔大卫的各支派勇士', text: '记述逃亡与登基期间各支派大批精兵汇聚拥戴大卫，同心建立国度。' },
  { chapter: 13, verseStart: 1, verseEnd: 14, label: '代上 13:1–14 · 初次迎柜与乌撒警诫', text: '大卫欲用牛车迎回约柜致乌撒被击杀，提醒敬拜须严格按神所定方式。' },
  { chapter: 14, verseStart: 1, verseEnd: 17, label: '代上 14:1–17 · 大卫王朝巩固与桑树风声', text: '希兰送木助建王宫，大卫求问神两胜非利士，听见桑树梢脚步声奋勇出击。' },
  { chapter: 15, verseStart: 1, verseEnd: 29, label: '代上 15:1–29 · 利未人肩扛约柜入城', text: '纠正初次失误，命利未人按律扛柜伴随诗歌乐器欢庆迎入耶路撒冷。' },
  { chapter: 16, verseStart: 1, verseEnd: 43, label: '代上 16:1–43 · 大卫感恩赞美诗与日常敬拜', text: '约柜安放帐幕后设立常设赞美班次，大卫献上气势磅礴之感恩诗篇。' },
  { chapter: 17, verseStart: 1, verseEnd: 27, label: '代上 17:1–27 · 大卫之约与永恒王朝', text: '先知拿单宣告神反为大卫建立永恒家室王朝，大卫谦卑感恩祈祷。' },
  { chapter: 18, verseStart: 1, verseEnd: 17, label: '代上 18:1–17 · 大卫四方征战与秉公行义', text: '大卫平定非利士、摩押、亚兰与以东，将所得金银尽数分别为圣备建殿。' },
  { chapter: 19, verseStart: 1, verseEnd: 19, label: '代上 19:1–19 · 亚扪羞辱使者与亚兰败退', text: '约押与亚比筛面对两面夹击彼此勉励“刚强为本国百姓和神城奋战”。' },
  { chapter: 20, verseStart: 1, verseEnd: 8, label: '代上 20:1–8 · 拉巴攻克与非利士巨人覆灭', text: '记述大卫战胜亚扪并彻底清除非利士残余巨人威吓。' },
  { chapter: 21, verseStart: 1, verseEnd: 30, label: '代上 21:1–30 · 数点民数与亚劳拿禾场', text: '大卫轻信数点百姓遭瘟疫管教，痛悔购买阿珥楠禾场筑坛献祭止瘟。' },
  { chapter: 22, verseStart: 1, verseEnd: 19, label: '代上 22:1–19 · 预备建殿材料与嘱咐所罗门', text: '大卫竭力积攒金银铜铁木材，郑重勉励所罗门专心为神建造圣殿。' },
  { chapter: 23, verseStart: 1, verseEnd: 32, label: '代上 23:1–32 · 重编利未人班次与职分', text: '大卫按年龄与职责重新编排三万八千利未人，迎接圣殿新时代。' },
  { chapter: 24, verseStart: 1, verseEnd: 31, label: '代上 24:1–31 · 祭司二十四班次确立', text: '确立圣殿祭司二十四班次轮值制度，延续至新约撒迦利亚时代（路 1:5）。' },
  { chapter: 25, verseStart: 1, verseEnd: 31, label: '代上 25:1–31 · 圣殿乐师二十四班次', text: '设立专业乐师歌班二百八十八人，以琴瑟钹号引领全族神圣敬拜。' },
  { chapter: 26, verseStart: 1, verseEnd: 32, label: '代上 26:1–32 · 守门班次与库房管家', text: '分派守门者与圣殿府库管理员，确保圣殿安全与奉献透明忠心。' },
  { chapter: 27, verseStart: 1, verseEnd: 34, label: '代上 27:1–34 · 十二月轮值军长与国政大臣', text: '列出每月二万四千轮值兵制及农业畜产府库重臣名单。' },
  { chapter: 28, verseStart: 1, verseEnd: 21, label: '代上 28:1–21 · 大卫当众托付圣殿蓝图', text: '大卫在全族首领前将神指示的圣殿图纸托付所罗门，嘱其全心事奉。' },
  { chapter: 29, verseStart: 1, verseEnd: 30, label: '代上 29:1–30 · 全族甘心乐献与大卫荣耀颂歌', text: '大卫带头献私产，首领百姓欢欣乐献，大卫献上圣经最壮丽赞美祷告之一。' },
]

export const verseNotes: Record<string, string> = {}

export default data
