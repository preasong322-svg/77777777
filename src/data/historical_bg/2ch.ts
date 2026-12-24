import type { HistoricalBgPericope } from '../../types'

/** 历代志下 全 36 章历史文化背景 */
const data: HistoricalBgPericope[] = [
  { chapter: 1, verseStart: 1, verseEnd: 17, label: '代下 1:1–17 · 所罗门基遍求智慧', text: '所罗门于基遍大丘坛献祭千牲，夜间求智慧蒙神加倍赐予富足尊荣。' },
  { chapter: 2, verseStart: 1, verseEnd: 18, label: '代下 2:1–18 · 致函推罗王希兰筹建圣殿', text: '所罗门向希兰采购利巴嫩香柏木与巧匠，谦卑承认神超越有限殿宇。' },
  { chapter: 3, verseStart: 1, verseEnd: 17, label: '代下 3:1–17 · 圣殿于摩利亚山动工', text: '所罗门于主前 966 年在摩利亚山动工，建造至圣所、基路伯与雅斤波阿斯铜柱。' },
  { chapter: 4, verseStart: 1, verseEnd: 22, label: '代下 4:1–22 · 圣殿铜祭坛、铜海与金灯台', text: '详列铜祭坛、铜海、十座洗濯盆、十金灯台与金香坛之精细铸造。' },
  { chapter: 5, verseStart: 1, verseEnd: 14, label: '代下 5:1–14 · 约柜入殿与荣光充满圣所', text: '抬约柜入至圣所，众乐师同声高歌“祂本为善，祂的慈爱永远长存”荣光充满！' },
  { chapter: 6, verseStart: 1, verseEnd: 42, label: '代下 6:1–42 · 所罗门献殿长篇代求祷告', text: '所罗门在铜台跪地举手献上祷告，祈神眼目常在圣殿垂听各方祈求。' },
  { chapter: 7, verseStart: 1, verseEnd: 22, label: '代下 7:1–22 · 天火烧祭与“这称为我名下的子民”', text: '天降烈火烧尽祭物；神显现应许子民若自卑祷告寻面转离恶行，祂必赦免医治！' },
  { chapter: 8, verseStart: 1, verseEnd: 18, label: '代下 8:1–18 · 所罗门城防建设与红海贸易', text: '记述兴建储货城、严守节期献祭及以旬迦别红海远洋航运贸易。' },
  { chapter: 9, verseStart: 1, verseEnd: 31, label: '代下 9:1–31 · 示巴女王来访与盛世巅峰', text: '示巴女王亲证所罗门智慧远超传闻，所罗门盛世金银如石头般丰盛。' },
  { chapter: 10, verseStart: 1, verseEnd: 19, label: '代下 10:1–19 · 罗波安苛政与南北分裂', text: '罗波安拒绝减负激怒北方十支派，以色列自此分裂为南北两国。' },
  { chapter: 11, verseStart: 1, verseEnd: 23, label: '代下 11:1–23 · 罗波安守城与利未人南迁', text: '先知示玛雅止战，北国祭司利未人拒拜金牛犊大批迁居南国耶路撒冷。' },
  { chapter: 12, verseStart: 1, verseEnd: 16, label: '代下 12:1–16 · 埃及王示撒入寇与自卑免灭', text: '罗波安强盛后离弃律法致示撒掠金盾；因王与首领自卑，神免除彻底毁灭。' },
  { chapter: 13, verseStart: 1, verseEnd: 22, label: '代下 13:1–22 · 亚比雅宣告“有神与我们同在”', text: '亚比雅在洗玛脸山谴责耶罗波安金牛犊，犹大百姓呼喊倚靠神反败为胜。' },
  { chapter: 14, verseStart: 1, verseEnd: 15, label: '代下 14:1–15 · 亚撒改革与迎战古实百万大军', text: '亚撒清除偶像丘坛，面对古实百万大军至诚呼求耶和华而获辉煌大胜。' },
  { chapter: 15, verseStart: 1, verseEnd: 19, label: '代下 15:1–19 · 先知亚撒利雅勉励与全民立约', text: '亚撒受先知激励废除太后偶像，带领全族立约全心寻求耶和华而享太平。' },
  { chapter: 16, verseStart: 1, verseEnd: 14, label: '代下 16:1–14 · 亚撒晚年倚靠亚兰受先知责备', text: '亚撒转求亚兰王并囚禁先知哈拿尼，晚年脚疾仍未专心寻求神。' },
  { chapter: 17, verseStart: 1, verseEnd: 19, label: '代下 17:1–19 · 约沙法兴起与巡回教导律法', text: '约沙法行大卫道，派重臣祭司携律法书巡回各城教导百姓，列国敬畏。' },
  { chapter: 18, verseStart: 1, verseEnd: 34, label: '代下 18:1–34 · 米该雅忠言与亚哈阵亡', text: '约沙法误与亚哈结亲同战，先知米该雅孤胆宣讲真理，亚哈乔装仍亡。' },
  { chapter: 19, verseStart: 1, verseEnd: 11, label: '代下 19:1–11 · 耶户责备与约沙法司法改革', text: '约沙法在各城设立公正审判官，嘱咐敬畏神、绝不偏徇受贿。' },
  { chapter: 20, verseStart: 1, verseEnd: 37, label: '代下 20:1–37 · 赞美乐队前行大破三国联军', text: '三国联军压境，约沙法禁食祷告“我们的眼目单仰望你”，歌队赞美神亲伏兵破敌！' },
  { chapter: 21, verseStart: 1, verseEnd: 20, label: '代下 21:1–20 · 约兰行恶与大卫之灯不灭', text: '约兰受亚哈家影响屠杀众弟兄拜偶像；神仍因大卫之约不灭其灯火。' },
  { chapter: 22, verseStart: 1, verseEnd: 12, label: '代下 22:1–12 · 亚哈谢遇害与约阿施藏殿', text: '亚哈谢随约兰被耶户所杀；恶后亚他利雅篡权，约示巴冒死藏婴约阿施六年。' },
  { chapter: 23, verseStart: 1, verseEnd: 21, label: '代下 23:1–21 · 耶何耶大立约拥立约阿施', text: '大祭司耶何耶大率百夫长拥立七岁约阿施加冕并拆毁巴力庙。' },
  { chapter: 24, verseStart: 1, verseEnd: 27, label: '代下 24:1–27 · 约阿施修殿与晚年背道', text: '耶何耶大在世时诚实修殿；其后王竟听谄媚杀害先知撒迦利亚而惨遭报应。' },
  { chapter: 25, verseStart: 1, verseEnd: 28, label: '代下 25:1–28 · 亚玛谢胜以东后拜偶像自傲', text: '亚玛谢起初听劝遣散北国雇佣军大胜，旋即愚蠢带回以东偶像敬拜致败。' },
  { chapter: 26, verseStart: 1, verseEnd: 23, label: '代下 26:1–23 · 乌西雅强盛骄傲擅烧香患麻风', text: '乌西雅兴盛五十二年，晚年心高气傲强闯圣殿烧香当场额发麻风。' },
  { chapter: 27, verseStart: 1, verseEnd: 9, label: '代下 27:1–9 · 约坦敬畏稳政立定正道', text: '约坦不效父傲擅闯圣殿，专心敬畏神、坚固城防而国势稳盛。' },
  { chapter: 28, verseStart: 1, verseEnd: 27, label: '代下 28:1–27 · 亚哈斯极恶与亚述压迫', text: '亚哈斯拜巴力、关殿门、献子经火，却在患难中愈发悖逆拒绝归神。' },
  { chapter: 29, verseStart: 1, verseEnd: 36, label: '代下 29:1–36 · 希西家首月重开殿门洁净圣所', text: '希西家登基首年首月开启殿门、召集利未人洁净圣殿并重献赎罪祭与颂歌。' },
  { chapter: 30, verseStart: 1, verseEnd: 27, label: '代下 30:1–27 · 希西家邀南北全族守逾越节', text: '希西家发信邀北国残余支派同赴耶路撒冷欢庆久违逾越节，全城大喜七日再七日！' },
  { chapter: 31, verseStart: 1, verseEnd: 21, label: '代下 31:1–21 · 希西家整顿十分之一奉献秩序', text: '拆除全境丘坛后百姓踊跃奉献初熟之物与十分之一，神大赐丰年祝福。' },
  { chapter: 32, verseStart: 1, verseEnd: 33, label: '代下 32:1–33 · 西拿基立压境与神迹解围', text: '希西家挖水道坚固防御并勉励百姓信靠耶和华；天使一夜击溃亚述大军。' },
  { chapter: 33, verseStart: 1, verseEnd: 25, label: '代下 33:1–25 · 玛拿西极恶被掳后痛悔归回', text: '玛拿西行尽恶事被铜链锁往巴比伦；在急难中谦卑恳求神，蒙神听允复归王位。' },
  { chapter: 34, verseStart: 1, verseEnd: 33, label: '代下 34:1–33 · 约西亚修殿重获尘封律法书', text: '约西亚清扫全境偶像，修殿寻获摩西律法书后痛悔立约全心顺服。' },
  { chapter: 35, verseStart: 1, verseEnd: 27, label: '代下 35:1–27 · 约西亚绝伦逾越节与米吉多之殇', text: '约西亚倾心预备羔羊与利未班次欢庆逾越节，后不幸阵亡于米吉多。' },
  { chapter: 36, verseStart: 1, verseEnd: 23, label: '代下 36:1–23 · 主前 586 年圣殿被焚与古列诏令', text: '犹大屡拒先知被掳巴比伦七十年守安息；末节古列下诏准许归回建殿，充满复活盼望！' },
]

export const verseNotes: Record<string, string> = {}

export default data
