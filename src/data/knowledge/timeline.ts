import type { TimelineEntry } from './types'

/**
 * 教会史扩展年表（全球福音派视角）
 */
export const TIMELINE: TimelineEntry[] = [
  { id: 't-crucifixion', year: '约主后 30/33', sortYear: 30, era: '使徒时代', title: '耶稣受难与复活', whatHappened: '耶稣在耶路撒冷被钉十字架，第三日复活并向门徒显现后升天（林前 15:3–8；徒 1:3–11）。', significance: '整个基督教信仰的历史根基：「若基督没有复活，我们所传的便是枉然」（林前 15:14）。', relatedRefs: ['太 27–28 章', '林前 15:3–8'], sources: ['Tacitus, Annals 15.44', 'Josephus, Antiquities 18.3'] },
  { id: 't-pentecost', year: '约主后 30/33', sortYear: 31, era: '使徒时代', title: '五旬节：圣灵降临，教会诞生', whatHappened: '圣灵降临在耶路撒冷聚集的门徒身上，彼得讲道，三千人悔改受洗（徒 2 章）。', significance: '教会公开诞生，「直到地极作见证」的宣教运动自此启动。', relatedRefs: ['徒 2:1–41'], sources: ['使徒行传 2 章'] },
  { id: 't-jerusalem-council', year: '约主后 48–49', sortYear: 48, era: '使徒时代', title: '耶路撒冷大会', whatHappened: '议定外邦信徒无须先受割礼，确立「因信称义」的普世福音路径（徒 15 章）。', significance: '基督教突破犹太教支派框架，向万民敞开。', relatedRefs: ['徒 15:1–29'], sources: ['使徒行传 15 章'] },
  { id: 't-nero', year: '主后 64', sortYear: 64, era: '使徒时代', title: '尼禄大迫害', whatHappened: '罗马大火后尼禄嫁祸基督徒，彼得与保罗传统认定于此时殉道。', significance: '国家权力首次系统性逼迫教会。', relatedRefs: ['提后 4:6–8'], sources: ['Tacitus, Annals 15.44'] },
  { id: 't-temple-falls', year: '主后 70', sortYear: 70, era: '使徒时代', title: '耶路撒冷圣殿被毁', whatHappened: '罗马军团焚毁第二圣殿，应验耶稣的预言（可 13:1–2）。', significance: '旧约献祭制度历史终结，反证希伯来书「一次献上永远有效」。', relatedRefs: ['可 13:1–2'], sources: ['Josephus, Jewish War VI–VII'] },
  { id: 't-revelation-written', year: '约主后 95', sortYear: 95, era: '使徒时代', title: '约翰写启示录；使徒时代落幕', whatHappened: '使徒约翰流放拔摩海岛写成启示录，新约正典最后书卷完成。', significance: '使徒启示时代落幕，教会进入护教与教父时期。', relatedRefs: ['启 1:9–11'], sources: ['Irenaeus, Against Heresies V.30.3'] },
  { id: 't-polycarp', year: '主后 155/156', sortYear: 155, era: '教父与国教化', title: '坡旅甲殉道', whatHappened: '士每拿主教坡旅甲拒绝诅咒基督而火刑殉道：「八十六年我事奉祂，祂从未亏负我。」', significance: '教父时代殉道见证的典范文献。', relatedRefs: ['启 2:8–11'], sources: ['Martyrdom of Polycarp'] },
  { id: 't-milan-edict', year: '主后 313', sortYear: 313, era: '教父与国教化', title: '米兰敕令：基督教合法化', whatHappened: '君士坦丁与李锡尼颁布宽容敕令，基督教享有合法地位。', significance: '三百年逼迫时代终结。', relatedRefs: [], sources: ['Lactantius, De Mortibus 48'] },
  { id: 't-nicaea', year: '主后 325', sortYear: 325, era: '教父与国教化', title: '尼西亚大公会议', whatHappened: '通过《尼西亚信经》：圣子「与父同质，是生非造」，定罪亚流主义。', significance: '第一次大公会议，三位一体教义的正典定义。', relatedRefs: ['约 1:1', '约 10:30'], sources: ['Nicene Creed (325)'] },
  { id: 't-athanasius-canon', year: '主后 367', sortYear: 367, era: '教父与国教化', title: '亚他那修第 39 节期书信', whatHappened: '首次列出与今日完全相同的新约 27 卷书目。', significance: '新约正典定型的里程碑文献。', relatedRefs: [], sources: ['Athanasius, Festal Letter 39'] },
  { id: 't-constantinople-council', year: '主后 381', sortYear: 381, era: '教父与国教化', title: '君士坦丁堡大公会议', whatHappened: '扩充尼西亚信经，确认圣灵神性与位格，三位一体正典表述定型。', significance: '普世教会共诵的《尼西亚-君士坦丁堡信经》定型。', relatedRefs: ['约 15:26'], sources: ['Niceno-Constantinopolitan Creed (381)'] },
  { id: 't-augustine', year: '主后 386–430', sortYear: 400, era: '教父与国教化', title: '奥古斯丁：西方神学奠基', whatHappened: '著《忏悔录》《上帝之城》《论三位一体》，奠定恩典论与教会论西方传统。', significance: '西方教会千年之师，改教家恩典神学的源头。', relatedRefs: ['罗 13:13–14'], sources: ['Augustine, Confessiones'] },
  { id: 't-chalcedon', year: '主后 451', sortYear: 451, era: '教父与国教化', title: '迦克墩大公会议', whatHappened: '通过《迦克墩定义》：基督一位格、二性，不相混乱、不相交换、不能分开、不能离散。', significance: '正统基督论的标准定义。', relatedRefs: ['腓 2:6–8'], sources: ['Definition of Chalcedon (451)'] },
  { id: 't-jingjiao', year: '主后 635', sortYear: 635, era: '华人教会', title: '景教入唐：基督教首次抵达中国', whatHappened: '阿罗本抵长安，太宗准其译经建大秦寺；781 年立「大秦景教流行中国碑」。', significance: '基督教与中华文明的第一次正式相遇。', relatedRefs: ['赛 49:12'], sources: ['大秦景教流行中国碑碑文（781）'] },
  { id: 't-great-schism', year: '主后 1054', sortYear: 1054, era: '中世纪', title: '东西教会大分裂', whatHappened: '罗马与君士坦丁堡互相绝罚，正式分裂为天主教与东正教。', significance: '基督教世界两大传统自此分途。', relatedRefs: [], sources: ['1054 年绝罚文件'] },
  { id: 't-aquinas', year: '主后 1265–1274', sortYear: 1270, era: '中世纪', title: '阿奎那《神学大全》', whatHappened: '构建中世纪经院哲学最高体系。', significance: '天主教官方神学经典。', relatedRefs: [], sources: ['Summa Theologiae'] },
  { id: 't-gutenberg', year: '约主后 1455', sortYear: 1455, era: '宗教改革', title: '古腾堡活字印刷圣经', whatHappened: '印成 42 行拉丁文武加大圣经，西方第一部活字印刷巨著。', significance: '成为宗教改革传播圣经的技术引擎。', relatedRefs: [], sources: ['Eisenstein, The Printing Press as an Agent of Change'] },
  { id: 't-95-theses', year: '1517 年 10 月 31 日', sortYear: 1517, era: '宗教改革', title: '路德《九十五条论纲》', whatHappened: '马丁·路德张贴《九十五条论纲》抗议赎罪券买卖。', significance: '宗教改革的传统起点与改教纪念日。', relatedRefs: ['罗 1:17'], sources: ['Luther, 95 Theses (1517)'] },
  { id: 't-worms', year: '主后 1521', sortYear: 1521, era: '宗教改革', title: '沃木斯国会：「这是我的立场」', whatHappened: '路德拒撤著作并宣告「我的良心是被神的道俘虏的」，随后译成德文圣经。', significance: '「唯独圣经」的历史性宣告。', relatedRefs: [], sources: ['沃木斯会议记录'] },
  { id: 't-tyndale', year: '主后 1526–1536', sortYear: 1530, era: '宗教改革', title: '丁道尔英文新约与殉道', whatHappened: '译成首部印刷英文新约，1536 年殉道，遗言求开启英王的眼睛。', significance: '英语圣经之父，KJV 新约约 84% 保留其译文。', relatedRefs: [], sources: ['David Daniell, William Tyndale'] },
  { id: 't-calvin-institutes', year: '主后 1536–1559', sortYear: 1536, era: '宗教改革', title: '加尔文《基督教要义》', whatHappened: '出版新教最系统的教义学巨著并在日内瓦办学牧会。', significance: '改革宗神学与长老制教会的源头。', relatedRefs: [], sources: ['Calvin, Institutes (1559)'] },
  { id: 't-ricci-china', year: '主后 1582–1610', sortYear: 1590, era: '华人教会', title: '利玛窦入华', whatHappened: '以西学与《天主实义》结交徐光启等士大夫，开启明清天主教宣教。', significance: '西学东渐与处境化宣教的经典案例。', relatedRefs: [], sources: ['Matteo Ricci 札记'] },
  { id: 't-kjv', year: '主后 1611', sortYear: 1611, era: '宗教改革', title: '英王钦定本圣经（KJV）出版', whatHappened: '47 位学者译成钦定本，通行英语世界三百余年。', significance: '深刻塑造英语语言与信仰表达。', relatedRefs: [], sources: ['KJV (1611)'] },
  { id: 't-westminster', year: '主后 1643–1649', sortYear: 1646, era: '宗教改革', title: '威斯敏斯特大会', whatHappened: '产出《威斯敏斯特信条》与《大小要理问答》。', significance: '英语世界改革宗信仰的最精密体系。', relatedRefs: [], sources: ['Westminster Standards (1646–47)'] },
  { id: 't-wesley-aldersgate', year: '1738 年 5 月 24 日', sortYear: 1738, era: '觉醒与宣教', title: '卫斯理阿尔德斯门归信', whatHappened: '约翰·卫斯理「心里觉得异常温暖」，创立循道运动并巡行讲道四万余次。', significance: '英国福音派复兴引擎。', relatedRefs: [], sources: ["John Wesley's Journal"] },
  { id: 't-great-awakening', year: '主后 1734–1743', sortYear: 1740, era: '觉醒与宣教', title: '大觉醒运动', whatHappened: '爱德华滋与怀特菲尔德带动英美跨宗派福音大复兴。', significance: '现代布道运动与福音派身份的共同源头。', relatedRefs: [], sources: ['Thomas Kidd, The Great Awakening'] },
  { id: 't-carey', year: '主后 1792–1793', sortYear: 1792, era: '觉醒与宣教', title: '威廉·克理与现代宣教运动', whatHappened: '赴印度宣教 30 年译经并创办塞兰坡学院，号召「期待神行大事，为神图谋大事」。', significance: '现代宣教之父。', relatedRefs: ['太 28:18–20'], sources: ['Carey, An Enquiry (1792)'] },
  { id: 't-morrison', year: '主后 1807–1823', sortYear: 1810, era: '华人教会', title: '马礼逊来华与《神天圣书》', whatHappened: '第一位来华新教传教士，完成第一部全本中文圣经并创英华书院。', significance: '新教入华与中文圣经翻译的奠基者。', relatedRefs: ['赛 49:12'], sources: ['汤清《中国基督教百年史》'] },
  { id: 't-hudson-taylor', year: '主后 1865', sortYear: 1865, era: '华人教会', title: '戴德生与中国内地会', whatHappened: '创立中国内地会，凭信心深入内陆并采取本土化宣教策略。', significance: '信心差会运动典范（今 OMF 国际）。', relatedRefs: ['徒 1:8'], sources: ["Hudson Taylor's Spiritual Secret"] },
  { id: 't-azusa', year: '主后 1906–1909', sortYear: 1906, era: '现代福音派', title: '阿苏萨街复兴', whatHappened: '威廉·西摩在洛杉矶主持跨种族复兴聚会，开启五旬节运动。', significance: '20 世纪全球最大的基督教现象之一。', relatedRefs: ['徒 2:1–4'], sources: ['Cecil Robeck, The Azusa Street Mission'] },
  { id: 't-cuv', year: '1919 年 4 月 25 日', sortYear: 1919, era: '华人教会', title: '《和合本圣经》出版', whatHappened: '历时 29 年在上海出版《官话和合译本圣经》，使百姓人人能懂。', significance: '百年以来使用最广的中文圣经。', relatedRefs: ['诗 119:130'], sources: ['和合本圣经 (1919) 序'] },
  { id: 't-watchman-nee', year: '1920s–1950s', sortYear: 1930, era: '华人教会', title: '倪柝声、王明道与宋尚节', whatHappened: '中国本土教会自传自养自立时代的三位属灵柱石。', significance: '其著作与见证至今滋养全球华人教会。', relatedRefs: ['提后 4:7'], sources: ['《倪柝声文集》', '王明道《又四十年》'] },
  { id: 't-barmen', year: '主后 1934', sortYear: 1934, era: '现代福音派', title: '巴门宣言与认信教会', whatHappened: '宣告「耶稣基督是神唯一的道」，反对纳粹化教会；潘霍华 1945 年殉道。', significance: '20 世纪教会面对极权的认信典范。', relatedRefs: ['约 14:6'], sources: ['Barmen Declaration (1934)'] },
  { id: 't-dead-sea-scrolls', year: '主后 1947', sortYear: 1947, era: '现代福音派', title: '死海古卷发现', whatHappened: '昆兰洞穴发现约 900 份古卷，比最古希伯来抄本早约千年且高度一致。', significance: '旧约文本传承可靠性的划时代实证。', relatedRefs: ['赛 40:8'], sources: ['死海古卷数字馆藏'] },
  { id: 't-lausanne-1974', year: '主后 1974', sortYear: 1974, era: '现代福音派', title: '洛桑大会与《洛桑盟约》', whatHappened: '葛培理与斯托得率 150 国代表通过《洛桑盟约》，并重宣教与社会责任。', significance: '当代全球福音派运动的「大宪章」。', relatedRefs: ['太 28:18–20'], sources: ['The Lausanne Covenant (1974)'] },
  { id: 't-chicago-1978', year: '主后 1978', sortYear: 1978, era: '现代福音派', title: '《芝加哥圣经无误宣言》', whatHappened: '近 300 位福音派领袖签署确认圣经无误权威。', significance: '当代福音派圣经论的标准认信。', relatedRefs: ['提后 3:16'], sources: ['Chicago Statement (1978)'] },
  { id: 't-global-south', year: '1970s–今', sortYear: 1990, era: '现代福音派', title: '全球南方教会的崛起', whatHappened: '基督教人口重心从欧美转向亚非拉，反向宣教成为新常态。', significance: '世界基督教进入以南方为中心的新时代。', relatedRefs: ['启 7:9'], sources: ['Philip Jenkins, The Next Christendom'] },
]

export const TIMELINE_ERAS: TimelineEntry['era'][] = [
  '使徒时代',
  '教父与国教化',
  '中世纪',
  '宗教改革',
  '觉醒与宣教',
  '现代福音派',
  '华人教会',
]
