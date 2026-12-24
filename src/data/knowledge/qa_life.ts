import type { QAEntry } from './types'

/**
 * 精选信仰问答 · 第二部：教会与生活、信仰难题、末世专题
 */
export const QA_LIFE: QAEntry[] = [
  {
    id: 'qa-marriage-divorce',
    topic: '教会与生活',
    question: '圣经怎样教导婚姻？离婚和再婚怎么看？',
    aliases: ['婚姻的圣经观', '基督徒可以离婚吗', 'marriage and divorce', '再婚问题'],
    keywords: ['婚姻', '离婚', '再婚', '夫妻', '一男一女'],
    answer: [
      '婚姻是神在创造中设立的一男一女、一生一世、一体合一的盟约（创 2:24；太 19:4–6），反映基督与教会的爱（弗 5:22–33）。',
      '圣经承认两种离婚例外：淫乱（太 19:9）与不信者主动离弃（林前 7:15）；但教会始终以维护、挽回婚姻与悔改中的新开始为牧养核心。',
    ],
    scriptures: [
      { bookCode: 'GEN', chapter: 2, verse: 24, label: '创 2:24', summary: '人要离开父母，与妻子连合，二人成为一体。' },
      { bookCode: 'MAT', chapter: 19, verse: 4, verseEnd: 9, label: '太 19:4–9', summary: '神配合的人不可分开。' },
      { bookCode: 'EPH', chapter: 5, verse: 22, verseEnd: 33, label: '弗 5:22–33', summary: '婚姻是基督与教会的奥秘写照。' },
    ],
    related: ['doctrine-church-marks'],
    sources: ['Timothy Keller, The Meaning of Marriage'],
  },
  {
    id: 'qa-worship',
    topic: '教会与生活',
    question: '什么是敬拜？只有唱歌才是敬拜吗？',
    aliases: ['敬拜的意义', '什么是真正的敬拜', 'worship', '礼拜的意义'],
    keywords: ['敬拜', '赞美', '唱歌', '礼拜', 'worship'],
    answer: [
      '敬拜是「用心灵和诚实拜祂」（约 4:23–24）；唱歌是重要表达但非全部，祷告、读经、圣礼、奉献与整全生命「当作活祭」（罗 12:1）都是敬拜。',
    ],
    scriptures: [
      { bookCode: 'JHN', chapter: 4, verse: 23, verseEnd: 24, label: '约 4:23–24', summary: '用心灵和诚实拜祂。' },
      { bookCode: 'ROM', chapter: 12, verse: 1, label: '罗 12:1', summary: '将身体献上，当作活祭。' },
    ],
    related: ['doctrine-church-marks'],
    sources: ['D. A. Carson, Worship by the Book'],
  },
  {
    id: 'qa-evangelism-how',
    topic: '教会与生活',
    question: '怎样向人传福音？我不会传福音怎么办？',
    aliases: ['如何传福音', '作见证', 'evangelism', '怎样为主作见证'],
    keywords: ['传福音', '见证', '布道', '大使命', '怎样传'],
    answer: [
      '传福音是每个信徒的使命（太 28:19；徒 1:8）：先为具体的人祷告、活出可见见证、分享个人三分钟得救故事、邀请来到教会团契，并以温柔敬畏的心回答各人（彼前 3:15）。',
    ],
    scriptures: [
      { bookCode: 'MAT', chapter: 28, verse: 18, verseEnd: 20, label: '太 28:18–20', summary: '大使命：使万民作我的门徒。' },
      { bookCode: '1PE', chapter: 3, verse: 15, verseEnd: 16, label: '彼前 3:15–16', summary: '以温柔、敬畏的心回答各人。' },
    ],
    related: ['qa-what-is-gospel'],
    sources: ['J. I. Packer, Evangelism and the Sovereignty of God'],
  },
  {
    id: 'qa-overcome-sin',
    topic: '教会与生活',
    question: '怎样胜过罪和试探？反复犯罪怎么办？',
    aliases: ['胜过罪', '对付试探', '反复犯罪', 'how to overcome sin', '成圣的挣扎'],
    keywords: ['胜过罪', '试探', '反复犯罪', '成圣', '私欲', '治死'],
    answer: [
      '靠圣灵治死身体的恶行（罗 8:13）：神的话、祷告、逃避试探、断绝渠道、以敬虔习惯替代、在群体中彼此认罪代求（雅 5:16）。',
      '跌倒后立即认罪（约壹 1:9），拒绝控告与定罪感（罗 8:1），站起来继续前行。',
    ],
    scriptures: [
      { bookCode: 'ROM', chapter: 8, verse: 13, label: '罗 8:13', summary: '靠着圣灵治死身体的恶行。' },
      { bookCode: '1CO', chapter: 10, verse: 13, label: '林前 10:13', summary: '总要给你们开一条出路。' },
      { bookCode: '1JN', chapter: 1, verse: 9, label: '约壹 1:9', summary: '我们若认自己的罪，神必要赦免洗净。' },
    ],
    related: ['doctrine-fall-sin', 'doctrine-ordo-salutis'],
    sources: ['John Owen, The Mortification of Sin', 'Jerry Bridges, The Pursuit of Holiness'],
  },
  {
    id: 'qa-unanswered-prayer',
    topic: '信仰难题',
    question: '为什么我的祷告没有蒙应允？',
    aliases: ['祷告不蒙应允', '神为什么不回应', 'unanswered prayer', '神沉默'],
    keywords: ['祷告', '没有应允', '沉默', '为什么不', '未蒙垂听'],
    answer: [
      '省察心中的罪孽、妄求动机、关系破裂与不信；同时认识神的回应有三种：Yes、No（如保罗的刺：我的恩典够你用的）、Wait（因祂的时间表更美）。',
    ],
    scriptures: [
      { bookCode: '2CO', chapter: 12, verse: 8, verseEnd: 9, label: '林后 12:8–9', summary: '我的恩典够你用的。' },
      { bookCode: 'LUK', chapter: 18, verse: 1, verseEnd: 8, label: '路 18:1–8', summary: '要常常祷告，不可灰心。' },
    ],
    related: ['qa-how-to-pray'],
    sources: ['Timothy Keller, Prayer'],
  },
  {
    id: 'qa-doubt',
    topic: '信仰难题',
    question: '我对信仰有怀疑，这正常吗？怀疑是罪吗？',
    aliases: ['信心危机', '怀疑神', 'doubt', '信仰动摇怎么办'],
    keywords: ['怀疑', '疑惑', '信心动摇', '不确定', '挣扎'],
    answer: [
      '理性的疑问与苦难中的情感危机是被圣经诚实对待的普遍经历（施洗约翰、多马、诗篇哀歌）；把疑问带到神面前、回到证据与群体中，仰望信心的创始成终者耶稣（来 12:2）。',
    ],
    scriptures: [
      { bookCode: 'MRK', chapter: 9, verse: 24, label: '可 9:24', summary: '我信！但我信不足，求主帮助。' },
      { bookCode: '2TI', chapter: 2, verse: 13, label: '提后 2:13', summary: '我们纵然失信，祂仍是可信的。' },
    ],
    related: ['qa-what-is-faith', 'qa-bible-reliable'],
    sources: ['C. S. Lewis, A Grief Observed', 'Timothy Keller, Reason for God'],
  },
  {
    id: 'qa-ot-violence',
    topic: '信仰难题',
    question: '旧约里的战争、灭绝命令和神的忿怒，怎么和慈爱的神调和？',
    aliases: ['旧约的神严厉吗', '迦南灭绝', '圣经的暴力', 'God of wrath vs God of love', '圣战'],
    keywords: ['旧约', '暴力', '战争', '忿怒', '灭绝', '严厉'],
    answer: [
      '迦南诸族的审判是数百年忍耐后针对极端罪恶（如儿童献祭）的特殊历史审判；神的忿怒是圣洁之爱对罪恶的必然反应，并在十字架上由圣子亲自担当（罗 3:25–26）。',
    ],
    scriptures: [
      { bookCode: 'GEN', chapter: 15, verse: 16, label: '创 15:16', summary: '亚摩利人的罪孽还没有满盈。' },
      { bookCode: 'PSA', chapter: 103, verse: 8, verseEnd: 10, label: '诗 103:8–10', summary: '不轻易发怒，且有丰盛的慈爱。' },
    ],
    related: ['doctrine-attributes-of-god', 'doctrine-fall-sin'],
    sources: ['Paul Copan, Is God a Moral Monster?'],
  },
  {
    id: 'qa-israel-and-church',
    topic: '信仰难题',
    question: '教会取代了以色列吗？神对犹太人的应许还算数吗？',
    aliases: ['以色列与教会', '替换神学', '犹太人得救', 'replacement theology', '罗马书11章'],
    keywords: ['以色列', '犹太人', '教会', '取代', '应许', '罗马书'],
    answer: [
      '圣约神学与时代论对教会与以色列的关系有不同结构理解，但共同认信神没有弃绝祂的百姓（罗 11:1–2），犹太人与外邦人都唯独因信弥赛亚耶稣得救。',
    ],
    scriptures: [
      { bookCode: 'ROM', chapter: 11, verse: 1, verseEnd: 2, label: '罗 11:1–2', summary: '神弃绝了祂的百姓吗？断乎没有！' },
      { bookCode: 'ROM', chapter: 11, verse: 25, verseEnd: 29, label: '罗 11:25–29', summary: '神的恩赐和选召是没有后悔的。' },
    ],
    related: ['doctrine-church-marks', 'doctrine-millennium'],
    sources: ['Douglas Moo, NICNT on Romans 9–11'],
  },
  {
    id: 'qa-revelation-666',
    topic: '末世',
    question: '启示录讲什么？「兽的印记 666」是什么意思？',
    aliases: ['启示录怎么解释', '666是什么', '兽的印记', 'antichrist', '敌基督'],
    keywords: ['启示录', '666', '兽', '印记', '敌基督', '解释'],
    answer: [
      '启示录安慰受苦教会：被杀的羔羊已得胜，祂必再来。666 最广为接受的学术解读是字母数值法指向「尼禄·凯撒」，并象征「不完满的人间权势之极致」。',
    ],
    scriptures: [
      { bookCode: 'REV', chapter: 13, verse: 16, verseEnd: 18, label: '启 13:16–18', summary: '兽的印记与 666。' },
      { bookCode: 'REV', chapter: 12, verse: 11, label: '启 12:11', summary: '因羔羊的血和自己所见证的道胜过它。' },
    ],
    related: ['doctrine-millennium', 'doctrine-second-coming'],
    sources: ['G. K. Beale, The Book of Revelation (NIGTC)'],
  },
  {
    id: 'qa-christian-work',
    topic: '教会与生活',
    question: '基督徒怎样看待工作和职业？「全职事奉」才算属灵吗？',
    aliases: ['工作的意义', '职业观', '信仰与工作', 'work and faith', '世俗工作'],
    keywords: ['工作', '职业', '事业', '全职', '天职', 'vocation'],
    answer: [
      '工作是神在堕落前设立的尊贵文化使命（创 2:15）。宗教改革「天职」观打破圣俗等级：一切正当职业都是荣耀神、服事邻舍的呼召（西 3:23–24）。',
    ],
    scriptures: [
      { bookCode: 'GEN', chapter: 2, verse: 15, label: '创 2:15', summary: '使他修理看守。' },
      { bookCode: 'COL', chapter: 3, verse: 23, verseEnd: 24, label: '西 3:23–24', summary: '像是给主做的，不是给人做的。' },
    ],
    related: ['doctrine-image-of-god'],
    sources: ['Timothy Keller, Every Good Endeavor'],
  },
  {
    id: 'qa-sabbath-sunday',
    topic: '教会与生活',
    question: '基督徒需要守安息日吗？主日敬拜为什么在星期天？',
    aliases: ['安息日的问题', '星期天的由来', 'sabbath', '主日'],
    keywords: ['安息日', '主日', '星期天', '安息', '礼拜天'],
    answer: [
      '真安息在基督里（来 4:9–10）。初期教会选在七日的第一日（主日）聚会纪念基督复活与新创造的开始（徒 20:7；启 1:10）。',
    ],
    scriptures: [
      { bookCode: 'HEB', chapter: 4, verse: 9, verseEnd: 11, label: '来 4:9–11', summary: '另有一安息日的安息。' },
      { bookCode: 'ACT', chapter: 20, verse: 7, label: '徒 20:7', summary: '七日的第一日聚会擘饼。' },
    ],
    related: ['qa-worship'],
    sources: ["D. A. Carson, From Sabbath to Lord's Day"],
  },
  {
    id: 'qa-women-ministry',
    topic: '教会与生活',
    question: '女性在教会中可以做什么？女牧师的问题怎么看？',
    aliases: ['女性讲道', '女牧师', 'women in ministry', '姐妹的事奉'],
    keywords: ['女性', '妇女', '女牧师', '讲道', '职分', '姐妹'],
    answer: [
      '男女同有神形象、在救恩上完全平等（创 1:27；加 3:28）。福音派内有互补论与平等论两种忠于圣经的传统，彼此当保持团契与尊重。',
    ],
    scriptures: [
      { bookCode: 'GAL', chapter: 3, verse: 28, label: '加 3:28', summary: '并不分男女，在基督里都成为一。' },
      { bookCode: 'ROM', chapter: 16, verse: 1, verseEnd: 7, label: '罗 16:1–7', summary: '新约女性事奉同工名录。' },
    ],
    related: ['doctrine-church-government'],
    sources: ['Danvers Statement (CBMW, 1987)', 'Discovery Statement (CBE, 1990)'],
  },
  {
    id: 'qa-idolatry-modern',
    topic: '信仰难题',
    question: '现代人不拜偶像了，十诫还相关吗？什么是今天的偶像？',
    aliases: ['偶像崇拜的现代形式', '十诫还有用吗', 'idolatry today', '心中的偶像'],
    keywords: ['偶像', '十诫', '现代', '心中的', '崇拜'],
    answer: [
      '偶像是一切取代神成为终极忠诚、安全感与意义来源的事物（如金钱、成就、认可、关系）。唯独被神更大的爱置换，才能拆毁心中的偶像。',
    ],
    scriptures: [
      { bookCode: 'COL', chapter: 3, verse: 5, label: '西 3:5', summary: '贪婪就与拜偶像一样。' },
      { bookCode: 'MAT', chapter: 6, verse: 21, label: '太 6:21', summary: '财宝在哪里，心也在那里。' },
    ],
    related: ['doctrine-fall-sin'],
    sources: ['Timothy Keller, Counterfeit Gods'],
  },
  {
    id: 'qa-spiritual-disciplines',
    topic: '教会与生活',
    question: '属灵操练有哪些？禁食祷告有什么用？',
    aliases: ['灵修操练', '禁食的意义', 'spiritual disciplines', '怎样灵命成长'],
    keywords: ['属灵操练', '禁食', '灵修', '安静', '成长', '操练'],
    answer: [
      '属灵操练（读经、祷告、敬拜、禁食、默想、独处、奉献、服事、安息）把自己置身于恩典途径之中，而非赚取救恩的功德。',
    ],
    scriptures: [
      { bookCode: '1TI', chapter: 4, verse: 7, verseEnd: 8, label: '提前 4:7–8', summary: '在敬虔上操练自己。' },
      { bookCode: 'MAT', chapter: 6, verse: 16, verseEnd: 18, label: '太 6:16–18', summary: '论禁食的动机与操练。' },
    ],
    related: ['qa-how-to-pray', 'qa-read-bible-how'],
    sources: ['Richard Foster, Celebration of Discipline'],
  },
  {
    id: 'qa-christian-ethics',
    topic: '教会与生活',
    question: '基督徒的道德标准是什么？在伦理争议的时代如何站立？',
    aliases: ['基督教伦理', '道德标准', 'christian ethics', '伦理立场'],
    keywords: ['伦理', '道德', '标准', '圣洁', '伦理立场'],
    answer: [
      '根基是三一神的圣洁与爱（可 12:30–31），以圣经为最高权威，持守生命神圣、婚姻盟约、诚实公义与受造界关怀，并在争议中以温柔敬畏「用爱心说诚实话」（弗 4:15）。',
    ],
    scriptures: [
      { bookCode: 'MIC', chapter: 6, verse: 8, label: '弥 6:8', summary: '行公义，好怜悯，存谦卑的心。' },
      { bookCode: 'MRK', chapter: 12, verse: 30, verseEnd: 31, label: '可 12:30–31', summary: '爱神爱人的两大总纲。' },
    ],
    related: ['doctrine-image-of-god'],
    sources: ['John Frame, The Doctrine of the Christian Life'],
  },
  {
    id: 'qa-chinese-church',
    topic: '教会与生活',
    question: '基督教怎样传入中国？华人教会有怎样的历史？',
    aliases: ['景教', '马礼逊', '中国教会史', '基督教入华', 'chinese church history'],
    keywords: ['中国', '华人', '景教', '马礼逊', '传入', '教会史'],
    answer: [
      '历经唐代景教（635）、元代也里可温、明清天主教（利玛窦）、1807 年马礼逊开启的新教宣教与戴德生内地会、1919 年《和合本圣经》出版，以及 20 世纪本土教会与全球华人教会的复兴。',
    ],
    scriptures: [
      { bookCode: 'ACT', chapter: 1, verse: 8, label: '徒 1:8', summary: '直到地极，作我的见证。' },
      { bookCode: 'REV', chapter: 7, verse: 9, label: '启 7:9', summary: '从各国、各族、各民、各方来的。' },
    ],
    related: ['doctrine-church-marks'],
    sources: ['汤清《中国基督教百年史》', '西安大秦景教流行中国碑（781）'],
  },
]
