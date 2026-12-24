import romansExample from '../data/romans_example.json'
import { CHURCH_HISTORY_BOOK_CODES, CHURCH_HISTORY_EVENTS } from '../data/church_history'
import { ALL_BOOKS } from '../data/nt_books'

interface StandardsViewProps {
  onJumpToVerse: (bookCode: string, chapter: number, verse: number) => void
  onOpenHistory: () => void
}

export function StandardsView({ onJumpToVerse, onOpenHistory }: StandardsViewProps) {
  const totalZh = ALL_BOOKS.reduce((s, b) => s + b.totalVersesZh, 0)
  const totalEn = ALL_BOOKS.reduce((s, b) => s + b.totalVersesEn, 0)

  return (
    <div className="max-w-[880px] mx-auto px-4 sm:px-6 pt-7 pb-safe-nav space-y-8">
      <section className="space-y-2">
        <h1 className="font-scripture-zh text-[28px] sm:text-[32px] font-semibold tracking-tight m-0">
          编撰标准与数据说明
        </h1>
        <p className="text-[14px] leading-[1.75] m-0" style={{ color: 'var(--ink-secondary)' }}>
          Bible Insight 坚持三条核心原则：<strong>专业但不晦涩、有依据但不堆砌、有深度但不贪多</strong>。宁可少而准确，也不追求看起来内容庞大。
        </p>
      </section>

      {/* Orthodox Evangelical Exegesis Principle */}
      <section
        className="p-5 rounded-2xl border space-y-2.5"
        style={{
          backgroundColor: 'var(--accent-soft)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <h2 className="text-[16px] font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
          释经立场与来源约束：唯独忠实正统福音派公开释经与讲道传统
        </h2>
        <p className="text-[13.5px] leading-[1.75] m-0" style={{ color: 'var(--ink-primary)' }}>
          在圆满完成<strong>新约全书 27 卷 / 260 章 / 7,962 节位</strong>之后，本站已按完全同一正统福音派标准圆满竣工旧约<strong>《摩西五经》全卷（5 卷 / 187 章 / 5,852 节位）与历史书前三卷《约书亚记》（24 章 / 658 节位）、《士师记》（21 章 / 618 节位）、《路得记》（4 章 / 85 节位）</strong>，共 <strong>8 卷 / 236 章 / 7,213 节位</strong>！全站严格围绕圣经中心主线：<strong>受造（Creation）→ 救赎与会幕同住（Exodus）→ 圣洁赎罪与禧年（Holiness）→ 旷野同行与逃城（Wilderness）→ 示玛爱神与心受割礼（Covenant Renewal）→ 凭信过河与应许落地（Inheritance）→ 无王循环与呼唤真君王（Judges）→ 至近买赎与伯利恒大卫曙光（Ruth）→ 耶稣基督的降生（Incarnation）</strong>展开，结合古代近东史料与犹太权威资料（如《米示拿》《塔木德》、拉比传统、努济泥板文书与死海古卷 4QDeut 等，与正典启示严格区分），实现<strong>旧约 8 卷 ↔ 新约 27 卷全量双向一键互联</strong>（累计注释总指向 <strong>GEN 707 / EXO 980 / LEV 330 / NUM 731 / DEU 569 / JOS 358 / JDG 214 / RUT 29 处</strong>与增补 <strong>GEN 39 / EXO 13 / LEV 5 / NUM 3 / DEU 13 处</strong>可点击直达链接，已上线 35 卷内部链接零越界）。
        </p>
        <p className="text-[13.5px] leading-[1.75] m-0" style={{ color: 'var(--ink-primary)' }}>
          全库底盘（共 <strong>35 卷 / 496 章 / 15,175 节位</strong>）：<strong>496 / 496 章导读与正文分段小标题</strong>（新约 260 + 旧约 236）、<strong>524 条原文关键词精析</strong>（希腊文 + 旧约希伯来文）、<strong>5,797 条旧约引文/典故卡片</strong>（含 5,628 行内 + 169 增补）、<strong>13,730 条新约交叉引用</strong>以及 <strong>499 节重点参考释经文献</strong>（不杜撰页码或讲道日期）。逐节注释<strong>严禁掺入个人臆测、主观灵感或无据隐喻</strong>，唯独依据历代与当代公认的<strong>正统福音派牧者与解经学者公开讲道、出版之神学观点</strong>进行忠实整理（如爱任纽、奥古斯丁、阿塔那修、路德、加尔文、马太·亨利、查尔斯·贺治、J. C. 莱尔、司布真、约翰·欧文、约翰·慕理、霍志恒、钟马田、D. A. 卡森、利昂·莫里斯、约翰·斯托得、道格拉斯·穆尔、托马斯·施赖纳、高登·温汉、布鲁斯·华特基、维克多·汉密尔顿、德瑞克·基德纳、肯尼斯·基钦、纳胡姆·萨纳、布雷瓦德·柴尔兹、道格拉斯·斯图尔特、雅各·米尔格罗姆、约翰·哈特利、彼得·克雷吉、丹尼尔·布洛克、巴里·韦伯、罗伯特·奇泽姆、罗伯特·哈伯德、伊恩·杜吉德、J. G. 麦康维尔、克里斯托弗·赖特、杰弗里·蒂盖、提摩西·阿什利、马腾·沃德斯特拉、大卫·霍华德、理查德·赫斯、戴尔·拉尔夫·戴维斯、G. K. 比尔、达雷尔·博克、戈登·费依、提摩太·凯勒等）。
        </p>
        <p className="text-[12.5px] leading-[1.7] m-0" style={{ color: 'var(--ink-secondary)' }}>
          在研读抽屉中，<strong>「上下文分析」（03）与「历史文化背景」（04）已拆分为两个独立板块</strong>，全部 <strong>新约 27 卷 260 章 + 旧约 8 卷 236 章（共 15,175 节位）均 100% 展示对应历史文化背景</strong>：既包含 <strong>693 节高价值单节考据专述</strong>（91 节原配 + 602 节新增，以「本节考据专述」高亮呈现，聚焦考古、律法、币制、圣殿会幕与赎罪祭仪、赫人条约结构、以巴路山石坛、夏琐焚烧层、凯特夫·欣嫩银卷、死海古卷 4QDeut、逃城制度、非利士双柱神庙与示播列方言、但城悬空字母抄本学、努济泥板脱鞋习俗与拾穗扶贫律、犹太传统与抄本异文），又按真实历史单元编写 <strong>733 段历史背景</strong>（含 5 段跨章共享），并附「同段背景」标识与一键「跳至首节」导航。
        </p>
        <p className="text-[12.5px] leading-[1.7] m-0" style={{ color: 'var(--ink-secondary)' }}>
          遇正统福音派内部存在多种稳妥解读或重要抄本异文之处（如太 5:22、5:32、5:39、6:1、6:13、23:14、27:9；可 1:2、1:41、7:16、11:26、15:28、16:9–20；路 1:2、2:35、9:54–56、11:2–4、14:5、17:36、21:30、23:16–17、24:42；约 3:5、5:3–4、7:38、7:53–8:11、15:2、16:8、19:34、20:19、20:22–23、20:31、21:15；徒 1:25、4:30、8:37、15:34、24:7、28:16、28:29；罗 1:17、3:22、5:1、5:12、7:14–25、8:29–30、9:11–13、11:25–26、12:19–20、13:1–7、14:1–26、16:7、16:25–27；加 1:1、2:1–10、2:16、3:24、3:28、4:25、5:4、5:21、6:16；弗 1:1、1:4–5、2:8、4:8–10、4:12、5:9、5:21–23、5:30、5:32、6:3、6:5–9；腓 1:15–17、2:6–7、3:9、4:13；西 1:14–15、1:24、2:2、2:8–12、2:16–18、2:21、3:6、4:15；雅 2:14–26、4:5、5:14–15；约一 5:7–8；约三 1:15；启 12:18、22:14），一律如实并列呈现主流共识、抄本流传与各派侧重，绝不偏废武断，亦绝不杜撰未经核实的直引语或讲道日期。
        </p>
      </section>

      {/* Updated Church History Principle */}
      <section
        className="p-5 rounded-2xl border space-y-3"
        style={{
          backgroundColor: 'var(--history-bg)',
          borderColor: 'var(--history-border)',
        }}
      >
        <h2 className="text-[16px] font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
          关于「教会历史著名事件」与「基督教史」板块的原则
        </h2>
        <p className="text-[13.5px] leading-[1.75] m-0" style={{ color: 'var(--ink-primary)' }}>
          <strong>整本圣经都对人类与教会历史具有重大影响。</strong>
          本板块客观设置<strong>「教会历史著名事件」</strong>栏目：凡经史料确凿核验、与具体经节直接相连的历史事件，均集中收录于顶部<strong>「基督教史」</strong>板块（目前共 <strong>{CHURCH_HISTORY_EVENTS.length} 项</strong>，覆盖全部 <strong>{CHURCH_HISTORY_BOOK_CODES.length} / 27</strong> 卷新约书卷）；其余尚无收录著名事件或暂未整理的经节，统一诚实标注为<strong>「待补充」</strong>。
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={onOpenHistory}
            className="px-3.5 py-1.5 rounded-lg text-[12.5px] font-medium text-white cursor-pointer"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            进入「基督教史」板块
          </button>
          <button
            onClick={() => onJumpToVerse('ROM', 1, 17)}
            className="px-3.5 py-1.5 rounded-lg border text-[12.5px] font-medium cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
            }}
          >
            查看罗马书 1:17 范例
          </button>
        </div>
      </section>

      {/* Canonical Romans 1:17 showcase */}
      <section
        className="p-5 rounded-2xl border space-y-3"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[16px] font-semibold m-0">「教会历史著名事件」编写范例</h2>
          <span
            className="text-[11px] px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--history-bg)', color: 'var(--history-ink)' }}
          >
            罗马书 1:17 · 宗教改革
          </span>
        </div>

        <div
          className="p-3.5 rounded-xl border space-y-1"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <p className="font-scripture-zh text-[16px] m-0 leading-[1.7]">{romansExample.zh}</p>
          <p className="font-scripture-en text-[13px] m-0 leading-[1.6]" style={{ color: 'var(--ink-secondary)' }}>
            {romansExample.en}
          </p>
        </div>

        <div className="space-y-2 text-[13px] leading-[1.7]" style={{ color: 'var(--ink-secondary)' }}>
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>发生了什么：</strong>
            {romansExample.churchHistory.whatHappened}
          </div>
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>与谁、什么事件有关：</strong>
            {romansExample.churchHistory.figuresAndEvents}
          </div>
          <div>
            <strong style={{ color: 'var(--ink-primary)' }}>为什么重要：</strong>
            {romansExample.churchHistory.significance}
          </div>
          <div className="text-[12px]" style={{ color: 'var(--ink-muted)' }}>
            参考史料：{romansExample.churchHistory.sources.join('；')}
          </div>
        </div>
      </section>

      {/* Audience & Language Rules */}
      <section className="grid sm:grid-cols-2 gap-4">
        <div
          className="p-4 rounded-xl border space-y-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <h3 className="text-[14.5px] font-semibold m-0">三类阅读预设</h3>
          <ul className="m-0 pl-4 space-y-1.5 text-[13px] leading-[1.65]" style={{ color: 'var(--ink-secondary)' }}>
            <li><strong>信徒阅读：</strong>聚焦核心意思、通俗解释、生活应用与历史事件。</li>
            <li><strong>小组带领：</strong>额外展开上下文、历史背景与神学意义。</li>
            <li><strong>牧者备课：</strong>默认展开希腊文关键词与深入研读。</li>
          </ul>
        </div>

        <div
          className="p-4 rounded-xl border space-y-2"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <h3 className="text-[14.5px] font-semibold m-0">语言、译本与互动准则</h3>
          <ul className="m-0 pl-4 space-y-1.5 text-[13px] leading-[1.65]" style={{ color: 'var(--ink-secondary)' }}>
            <li>界面默认统一使用<strong>简体中文</strong>，双语对照固定<strong>和合本在前、WEB 在后</strong>。</li>
            <li>轻点经节<strong>先选中并展开操作栏</strong>，支持<strong>标注/取消划线</strong>、<strong>背景高亮即时生效</strong>并自动保存，按需点击「查看研读」才展开内容。</li>
            <li>原文关键词保留希腊文与必要英文神学术语，并以克制精简的中文解释。</li>
          </ul>
        </div>
      </section>

      {/* Public domain data provenance */}
      <section
        className="p-5 rounded-2xl border space-y-2 text-[13px] leading-[1.7]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          color: 'var(--ink-secondary)',
        }}
      >
        <h2 className="text-[15.5px] font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
          经文数据源与版权说明（已上线 {ALL_BOOKS.length} 卷）
        </h2>
        <p className="m-0">
          · <strong>中文和合本（简体，{totalZh.toLocaleString()} 节）</strong>：源自 Public Domain 公开域 <code className="text-[12px]">getbible.net v2 cus</code>，无方括号增字，保留和合本原注并整理全角排版空格。
        </p>
        <p className="m-0">
          · <strong>英文 World English Bible（WEB，{totalEn.toLocaleString()} 节）</strong>：源自 <code className="text-[12px]">eBible.org / opensanctuary-bibles (engwebp)</code>，Public Domain 公开域文本。
        </p>
        <p className="m-0 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
          注：少数抄本与版本分节差异（如约 7:53/8:1、徒 8:37、徒 15:34、徒 24:7、路 17:36、罗 14:24–26 / 16:25–27、弗 6:3、西 2:21、约三 1:15、启 12:18）均已在对应经节附注说明，保持版本诚实透明。
        </p>
        <p className="m-0 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
          <strong>版本规划：</strong>当前版本（v0.15.0）已完成新约 27 卷与旧约前 8 卷（摩西五经全卷《创世记》《出埃及记》《利未记》《民数记》《申命记》及历史书前三卷《约书亚记》《士师记》《路得记》）双语精写阅读、双向经文互联、PWA 手机端离线支持、划线标注交互与「基督教史」板块；AI 问答（RAG）暂留后续版本评估。
        </p>
      </section>
    </div>
  )
}
