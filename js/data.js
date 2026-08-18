/**
 * PCB Layout 面试题库 - 综合凡亿课堂、牛客、电子发烧友、Cadence 等资源
 */
const CATEGORIES = [
  { id: "basic", name: "PCB 基础概念", count: 0 },
  { id: "workflow", name: "设计流程与规范", count: 0 },
  { id: "routing", name: "布线规则", count: 0 },
  { id: "highspeed", name: "高速信号布线", count: 0 },
  { id: "impedance", name: "阻抗匹配", count: 0 },
  { id: "via", name: "过孔设计", count: 0 },
  { id: "differential", name: "差分信号", count: 0 },
  { id: "thermal", name: "散热设计", count: 0 },
  { id: "emc", name: "EMI/EMC 与串扰", count: 0 },
  { id: "dfm", name: "DFM 可制造性", count: 0 },
  { id: "bga", name: "BGA 与 HDI", count: 0 },
  { id: "power", name: "电源完整性与铺铜", count: 0 },
  { id: "clock", name: "时钟与 RF 走线", count: 0 },
  { id: "safety", name: "安规设计", count: 0 },
  { id: "eda", name: "EDA 软件与输出", count: 0 },
  { id: "practice", name: "综合实战题", count: 0 },
];

const QUESTIONS = [
  // === 基础概念 ===
  {
    id: 1,
    category: "basic",
    question: "请解释 PCB（印刷电路板）是什么？简述其基本组成和工作原理。",
    answer: `<p><strong>PCB（Printed Circuit Board）</strong>是在绝缘基板（如 FR-4）上通过铜箔蚀刻形成导电走线、焊盘和过孔，用于机械支撑和电气互连电子元器件的载体。</p>
<p><strong>基本组成：</strong></p>
<ul>
<li><strong>基材（Core/Prepreg）</strong>：提供机械强度和绝缘，常见 FR-4（介电常数约 4.2~4.7）</li>
<li><strong>导电层（Copper）</strong>：信号走线、电源平面、焊盘，常见 0.5oz~2oz</li>
<li><strong>阻焊层（Solder Mask）</strong>：保护铜面、防止焊接短路，通常为绿色</li>
<li><strong>丝印层（Silkscreen）</strong>：元器件标识、极性、版本信息</li>
<li><strong>过孔（Via）</strong>：连接不同层的电气通路</li>
</ul>
<p><strong>工作原理：</strong>元器件通过焊盘与 PCB 走线连接，走线将信号、电源分配到各功能模块，参考平面（地/电源）提供回流路径和阻抗控制。</p>`,
    keyPoint: "能说出四层板典型叠层（信号-地-电源-信号）及每层作用，体现工程理解而非背定义。",
  },
  {
    id: 2,
    category: "basic",
    question: "单面板、双面板、多层板各有什么特点？什么场景选几层板？",
    answer: `<p><strong>单面板：</strong>仅一层铜箔，成本低，用于简单消费类（LED 灯、简易控制板）。布线只能单侧，无参考平面，EMI 和 SI 能力差。</p>
<p><strong>双面板：</strong>上下两层铜箔，通过过孔互连。适合低速、低成本设计。无完整地平面时高速性能受限。</p>
<p><strong>多层板（4/6/8+层）：</strong>内层可做完整地/电源平面，支持高速信号、降低 EMI、提高布线密度。</p>
<p><strong>选型原则：</strong></p>
<ul>
<li>2 层：低速 MCU、简单 IO，时钟 &lt; 50MHz，无严格 SI 要求</li>
<li>4 层：主流嵌入式（MCU + 外设），有 DDR、USB、以太网等高速接口</li>
<li>6~8 层：多电源域、BGA、DDR3/DDR4、HDMI、PCIe 等高速设计</li>
<li>10+ 层：手机、服务器、复杂 SoC、HDI 盲埋孔设计</li>
</ul>`,
    keyPoint: "回答时结合项目：「我做过 4 层 STM32 板和 6 层 DDR 板，选层主要考虑高速信号数量和电源域数量」。",
  },
  {
    id: 3,
    category: "basic",
    question: "什么是 SI（信号完整性）和 PI（电源完整性）？Layout 工程师为什么要关注？",
    answer: `<p><strong>信号完整性（SI）</strong>：确保数字信号在传输过程中波形不失真，接收端能正确识别 0/1。关注反射、串扰、时序偏斜、眼图、抖动等。</p>
<p><strong>电源完整性（PI）</strong>：确保芯片供电电压在开关瞬间足够稳定，PDN（电源分配网络）阻抗足够低。关注纹波、地弹、去耦、目标阻抗等。</p>
<p><strong>Layout 工程师的关注点：</strong></p>
<ul>
<li>SI 靠：连续参考平面、阻抗控制、等长、避免跨分割、合理端接</li>
<li>PI 靠：电源平面完整性、去耦电容就近放置、避免电源走线过细、星形/树形配电规划</li>
</ul>
<p>高速设计中 SI 和 PI 相互耦合：电源噪声会恶化信号眼图，地弹会抬高逻辑阈值。Layout 是 SI/PI 落地的关键环节。</p>`,
    keyPoint: "不要只说定义，要说明 Layout 具体能做什么来改善 SI/PI。",
  },
  {
    id: 4,
    category: "basic",
    question: "1A 电流走线需要多宽？能否直接回答「1A 走 1mm」？",
    answer: `<p><strong>不能简单背「1A 走 1mm」</strong>，实际线宽取决于：</p>
<ul>
<li>铜厚（1oz = 35μm，2oz = 70μm）</li>
<li>温升限制（IPC-2221 常用 10°C 温升）</li>
<li>走线长度、是否内层、散热条件</li>
<li>持续电流 vs 峰值电流</li>
</ul>
<p><strong>参考值（外层 1oz 铜，10°C 温升）：</strong></p>
<ul>
<li>1A → 约 0.3~0.4mm（12~16mil）</li>
<li>2A → 约 0.6~0.8mm</li>
<li>内层因散热差，线宽需加宽约 40%~60%</li>
</ul>
<p><strong>工程做法：</strong>用 IPC-2221 线宽计算器或板厂叠层工具计算；大电流走线加开窗镀锡、铺铜、并联过孔；电源入口加粗，远端可适当变细。</p>`,
    keyPoint: "凡亿课堂高频题——体现工程取舍思维，比背公式加分。",
  },
  {
    id: 5,
    category: "basic",
    question: "什么是 DRC？Layout 中 DRC 主要检查哪些内容？",
    answer: `<p><strong>DRC（Design Rule Check）</strong>是 EDA 软件根据设计规则自动检查 PCB 是否符合制造和电气规范的功能。</p>
<p><strong>主要检查项：</strong></p>
<ul>
<li><strong>间距</strong>：线到线、线到焊盘、线到过孔、焊盘到焊盘</li>
<li><strong>线宽</strong>：是否满足载流和阻抗要求</li>
<li><strong>过孔</strong>：孔径、环宽（Annular Ring）、孔到孔距离</li>
<li><strong>阻焊</strong>：阻焊桥、开窗尺寸</li>
<li><strong>丝印</strong>：是否压住焊盘</li>
<li><strong>短路/开路</strong>：网络连接正确性</li>
<li><strong>高速规则</strong>：差分间距、等长、阻抗（部分工具）</li>
</ul>
<p>DRC 通过不代表设计完美，还需人工审查高速信号、回流路径、散热等 DRC 无法覆盖的项。</p>`,
    keyPoint: "强调 DRC 是底线检查，SI/PI 和 DFM 需人工审查。",
  },

  // === 设计流程 ===
  {
    id: 6,
    category: "workflow",
    question: "简述 PCB Layout 的基本步骤和流程。",
    answer: `<p><strong>标准流程：</strong></p>
<ol>
<li><strong>输入资料审查</strong>：原理图、BOM、结构图、叠层要求、设计规范</li>
<li><strong>板框与固定件</strong>：按结构图放置安装孔、连接器、限高区域</li>
<li><strong>元器件布局（Placement）</strong>：按功能分区、信号流向、散热、EMI 分区布局</li>
<li><strong>层叠与规则设置</strong>：叠层结构、线宽/间距、阻抗、差分规则</li>
<li><strong>布线（Routing）</strong>：先电源/地 → 高速关键信号 → 时钟 → 普通信号</li>
<li><strong>铺铜与优化</strong>：地铜、电源铜、泪滴、锐角处理</li>
<li><strong>DRC 与 SI 审查</strong>：设计规则、等长、阻抗、回流路径</li>
<li><strong>输出生产文件</strong>：Gerber、钻孔、坐标、装配图、BOM</li>
<li><strong>EQ 与打样跟进</strong>：与板厂确认工艺、CAM 审核</li>
</ol>`,
    keyPoint: "布局先于布线；高速信号优先；输出文件要说清 Gerber + 钻孔 + 坐标。",
  },
  {
    id: 7,
    category: "workflow",
    question: "PCB 布局时一般遵循哪些原则？",
    answer: `<p><strong>核心布局原则：</strong></p>
<ul>
<li><strong>功能分区</strong>：电源、数字、模拟、射频、接口分区，减少相互干扰</li>
<li><strong>信号流向</strong>：输入→处理→输出，走线尽量短且直线</li>
<li><strong>先大后小、先难后易</strong>：先放 BGA/连接器，再放被动器件</li>
<li><strong>同层同向</strong>：相关器件靠近，减少走线长度</li>
<li><strong>散热考虑</strong>：大功率器件靠近板边或加散热措施</li>
<li><strong>维修与测试</strong>：预留测试点、避免器件被遮挡</li>
<li><strong>结构约束</strong>：限高、禁布区、连接器出板方向</li>
<li><strong>去耦电容</strong>：紧靠芯片电源引脚放置</li>
</ul>`,
    keyPoint: "模拟/数字分区 + 去耦就近是 Layout 面试必问。",
  },
  {
    id: 8,
    category: "workflow",
    question: "Layout 工程师与硬件工程师如何协作？你通常关注原理图的哪些内容？",
    answer: `<p><strong>协作要点：</strong></p>
<ul>
<li>原理图评审阶段参与，提前识别布局布线难点</li>
<li>对电源树、高速接口、阻抗要求提出 Layout 可行性反馈</li>
<li>封装错误、网络名不一致、缺测试点等问题及时 EQ</li>
</ul>
<p><strong>审查原理图关注点：</strong></p>
<ul>
<li>芯片封装与引脚定义是否正确</li>
<li>电源网络是否完整（多电源域、上电顺序）</li>
<li>高速信号是否有端接、串联电阻位置</li>
<li>去耦电容数量和容值是否合理</li>
<li>晶振、时钟走线引脚位置</li>
<li>保护器件（TVS、磁珠）位置是否便于 Layout</li>
<li>测试点、定位孔、工艺边要求</li>
</ul>`,
    keyPoint: "体现主动沟通意识，不是「拿到原理图就画」。",
  },
  {
    id: 9,
    category: "workflow",
    question: "什么是 3W 原则和 20H 原则？",
    answer: `<p><strong>3W 原则（串扰控制）：</strong>相邻走线中心间距 ≥ 3 倍线宽（3W），可显著降低串扰。高密度设计可用 2W，但需仿真验证。</p>
<p><strong>20H 原则（平面边缘效应）：</strong>电源平面相对地平面内缩，内缩量约为 20 倍介质厚度（H），可减少平面边缘的 EMI 辐射。高速/射频设计中常用。</p>
<p><strong>补充常用原则：</strong></p>
<ul>
<li><strong>20mil 原则</strong>：时钟/高速线距板边 ≥ 20mil</li>
<li><strong>同层同向</strong>：平行长距离走线尽量同层，减少层间串扰</li>
</ul>`,
    keyPoint: "3W 要能解释物理原因（电场耦合随距离衰减）。",
  },

  // === 布线规则 ===
  {
    id: 10,
    category: "routing",
    question: "PCB 常用布线规则有哪些？布线优先级如何安排？",
    answer: `<p><strong>布线优先级（从高到低）：</strong></p>
<ol>
<li>电源和地（保证平面完整）</li>
<li>高速关键信号（DDR、USB、PCIe、以太网、MIPI）</li>
<li>时钟信号</li>
<li>模拟敏感信号</li>
<li>普通低速 IO</li>
</ol>
<p><strong>通用布线规则：</strong></p>
<ul>
<li>走线尽量短、少过孔、少拐角（45° 或圆弧）</li>
<li>避免锐角（90° 直角在高速线中引起阻抗突变）</li>
<li>关键信号不换层，换层需有就近回流过孔</li>
<li>不同网络走线避免长距离平行</li>
<li>线宽按载流和阻抗要求设置，不统一拉线</li>
<li>差分对等长、同层、同速（过孔数量一致）</li>
</ul>`,
    keyPoint: "牛客高频题——优先级体现 Layout 工程思维。",
  },
  {
    id: 11,
    category: "routing",
    question: "如果给一个 500MHz 的信号，该如何布线？",
    answer: `<p>500MHz 信号上升沿很快，走线已是<strong>传输线</strong>，必须按高速信号处理：</p>
<ul>
<li><strong>阻抗控制</strong>：根据接口规范设置线宽（常见 50Ω 单端），用叠层计算器或板厂资料</li>
<li><strong>连续参考平面</strong>：下方必须有完整地平面，不可跨分割</li>
<li><strong>短且直</strong>：尽量短，减少 stub 和过孔</li>
<li><strong>端接</strong>：源端串联电阻或端接到电源/地（按协议和仿真）</li>
<li><strong>避免并行</strong>：与其他高速线保持足够间距（3W 或更大）</li>
<li><strong>包地</strong>：两侧地线屏蔽或 GND guard trace</li>
<li><strong>换层</strong>：换层处打 GND 回流过孔（ stitching via），间距约 1/10 波长</li>
</ul>
<p>500MHz 对应波长约 30cm（FR-4 中），电气长度超过 1/10 波长（约 3cm）就要考虑反射。</p>`,
    keyPoint: "结合传输线概念回答，不要只说「线宽细一点」。",
  },
  {
    id: 12,
    category: "routing",
    question: "高速信号布线有哪些细节要求？",
    answer: `<p><strong>高速信号布线要点：</strong></p>
<ul>
<li><strong>参考平面连续</strong>：不跨分割地/电源平面</li>
<li><strong>回流路径</strong>：信号正下方有完整回流路径，环路面积最小</li>
<li><strong>阻抗受控</strong>：线宽、介质、参考层按叠层计算</li>
<li><strong>少过孔</strong>：过孔引入电感和阻抗不连续</li>
<li><strong>避免 stub</strong>：分支走线长度尽量短</li>
<li><strong>等长</strong>：差分对内等长、总线组间等长（按时序要求）</li>
<li><strong>远离干扰源</strong>：时钟、开关电源、天线</li>
<li><strong>拐角</strong>：45° 或圆弧，避免 90° 直角</li>
<li><strong>测试点</strong>：高速线上慎加测试点（引入 stub）</li>
</ul>`,
    keyPoint: "回流路径是高速布线第一原则，比线宽更重要。",
  },
  {
    id: 13,
    category: "routing",
    question: "为什么关键信号要避免跨分割参考平面？跨分割会有什么后果？",
    answer: `<p>信号走线下方需要连续的参考平面（通常是地）提供<strong>回流路径</strong>。当信号跨过分割线（如地平面上的缝隙、不同电源域边界）时：</p>
<ul>
<li>回流路径被迫绕行，环路面积增大 → <strong>EMI 辐射增加</strong></li>
<li>阻抗突变 → <strong>信号反射</strong>，眼图闭合</li>
<li>地弹（Ground Bounce）→ <strong>逻辑误触发</strong></li>
<li>串扰加剧</li>
</ul>
<p><strong>正确做法：</strong></p>
<ul>
<li>高速线下方铺完整地平面，不跨分割</li>
<li>必须跨域时：在跨域处加<strong>桥接电容</strong>（0.1μF + 10μF）或<strong>缝合过孔</strong>提供高频回流</li>
<li>模拟/数字地：单点连接或磁珠/0Ω 在特定位置连接</li>
</ul>`,
    keyPoint: "电子发烧友、CVTE 面经高频考点。",
  },
  {
    id: 14,
    category: "routing",
    question: "直角走线在高速 PCB 中有什么问题？如何处理拐角？",
    answer: `<p><strong>直角走线问题：</strong></p>
<ul>
<li>拐角处线宽变宽 → <strong>阻抗不连续</strong> → 反射</li>
<li>拐角处<strong>寄生电容</strong>增加（酸角效应 Acid Trap，制造时腐蚀不均）</li>
<li>高频时拐角可成为<strong>辐射源</strong></li>
</ul>
<p><strong>处理方式：</strong></p>
<ul>
<li>高速/敏感信号：<strong>45° 切角</strong>或<strong>圆弧走线</strong></li>
<li>低速信号：90° 直角通常可接受</li>
<li>差分对：拐角时两线同步拐弯，保持间距一致</li>
</ul>
<p>面试大师 CVTE 面经：低速线不是绝对禁止直角，高速线要重点避免。</p>`,
    keyPoint: "区分低速可接受与高速必须处理。",
  },

  // === 高速信号 ===
  {
    id: 15,
    category: "highspeed",
    question: "如何判断一条走线是否为「高速信号」？",
    answer: `<p>常用判断标准（满足任一即可视为高速）：</p>
<ul>
<li><strong>上升沿 Tr</strong>：Tr &lt; 6× 走线延迟（约 6×1.67ns/m × 长度）</li>
<li><strong>经验法则</strong>：走线长度 &gt; λ/10（λ 为信号在介质中波长）</li>
<li><strong>频率</strong>：&gt; 50MHz 的时钟/数据通常需按高速处理</li>
<li><strong>接口规范</strong>：USB、DDR、PCIe、HDMI、以太网等协议规定线必须按规范设计</li>
</ul>
<p><strong>信号带宽估算：</strong>BW ≈ 0.35 / Tr（Tr 为 10%~90% 上升时间）</p>
<p>例：Tr = 1ns → BW ≈ 350MHz，需考虑高频效应。</p>`,
    keyPoint: "不能只看频率，上升沿和走线长度更关键。",
  },
  {
    id: 16,
    category: "highspeed",
    question: "什么是传输线？PCB 上哪些走线需要考虑传输线效应？",
    answer: `<p>当信号上升沿足够快、走线电气长度不可忽略时，走线表现为<strong>传输线</strong>，特性由特性阻抗 Z0 描述，而非简单电阻。</p>
<p><strong>需考虑传输线效应的走线：</strong></p>
<ul>
<li>时钟线（晶振、RTC、SYS_CLK）</li>
<li>DDR 数据线/地址线/时钟</li>
<li>USB 2.0/3.0 差分对</li>
<li>PCIe、SATA、以太网 RGMII/SGMII</li>
<li>HDMI、MIPI、LVDS 差分对</li>
<li>高速 ADC/DAC 采样时钟</li>
</ul>
<p><strong>关键参数：</strong>特性阻抗 Z0、传播延迟、端接匹配。不匹配会产生反射，导致过冲、振铃、眼图恶化。</p>`,
    keyPoint: "列举具体接口比抽象定义更有说服力。",
  },
  {
    id: 17,
    category: "highspeed",
    question: "DDR 布线有哪些关键要求？",
    answer: `<p><strong>DDR 布线核心要求：</strong></p>
<ul>
<li><strong>阻抗</strong>：单端 40~50Ω，差分 80~100Ω（按芯片手册和叠层）</li>
<li><strong>等长</strong>：
  <ul>
    <li>数据线组内等长（±5~25mil，视 DDR 速率）</li>
    <li>时钟到各芯片等长</li>
    <li>地址/命令组等长</li>
  </ul>
</li>
<li><strong>参考平面</strong>：完整地平面，不跨分割</li>
<li><strong>拓扑</strong>：Fly-by（DDR3/4 常用）或 T 型，按芯片要求</li>
<li><strong>端接</strong>：ODT 片上端接或外部端接电阻</li>
<li><strong>过孔</strong>：尽量减少，对称放置</li>
<li><strong>远离干扰</strong>：与时钟、电源开关远离</li>
</ul>
<p>不同速率等级（DDR3-1600 vs DDR4-3200）规则更严格，需参考芯片 Layout Guide。</p>`,
    keyPoint: "Fly-by 拓扑、等长容差、ODT 是 DDR 面试常问。",
  },
  {
    id: 18,
    category: "highspeed",
    question: "USB 差分线为什么要按 90Ω 设计？不是 100Ω 吗？",
    answer: `<p>USB 2.0 规范规定差分阻抗 <strong>90Ω ±15%</strong>（部分场景 80~90Ω）。USB 3.0 同样约 90Ω。</p>
<p><strong>为什么是 90Ω 而非 100Ω：</strong></p>
<ul>
<li>由 USB 协议、收发器设计、连接器、线缆整体链路定义</li>
<li>PCB 走线需与线缆（90Ω）和芯片 IO 匹配，减少反射</li>
<li>100Ω 常见于以太网（如 CAT5），不同协议阻抗不同</li>
</ul>
<p><strong>Layout 要点：</strong></p>
<ul>
<li>差分间距、线宽按叠层计算达到 90Ω</li>
<li>对内等长，过孔对称</li>
<li>连接器引脚处注意阻抗连续性</li>
<li>避免 stub（测试点尽量在尾部）</li>
</ul>`,
    keyPoint: "TP-Link 面经原题——说明不同协议阻抗不同。",
  },
  {
    id: 19,
    category: "highspeed",
    question: "HDMI 走线为什么要做等长？对内等长和对间等长有什么区别？",
    answer: `<p><strong>等长目的：</strong>控制时序偏斜（Skew），保证差分信号同时到达接收端，眼图开口足够。</p>
<p><strong>对内等长（Intra-pair）：</strong>同一差分对 P/N 之间等长，控制差分偏斜，通常 ±5mil 以内。</p>
<p><strong>对间等长（Inter-pair）：</strong>不同差分对（如 HDMI 的 TMDS0/1/2/CLK）之间等长，控制通道间偏斜，通常 ±100~500mil（视速率）。</p>
<p><strong>HDMI Layout 要点：</strong></p>
<ul>
<li>差分 100Ω 阻抗</li>
<li>避免过孔，连接器处注意阻抗匹配</li>
<li>远离时钟和其他高速线</li>
<li>蛇形等长在尾部或中间，保持差分间距</li>
</ul>`,
    keyPoint: "区分 intra-pair 和 inter-pair 是专业回答。",
  },

  // === 阻抗匹配 ===
  {
    id: 20,
    category: "impedance",
    question: "什么是阻抗匹配？为什么要做阻抗匹配？",
    answer: `<p><strong>阻抗匹配</strong>是让信号传输路径上源阻抗、传输线特性阻抗 Z0、负载阻抗尽可能一致，减少反射。</p>
<p><strong>不匹配的后果：</strong></p>
<ul>
<li>反射 → 过冲、振铃、台阶</li>
<li>眼图闭合 → 误码、EMI</li>
<li>功率反射（射频中尤其严重）</li>
</ul>
<p><strong>何时需要匹配：</strong></p>
<ul>
<li>走线电气长度 &gt; Tr/6 时需考虑</li>
<li>协议强制要求（USB 90Ω、PCIe 85Ω、以太网 100Ω）</li>
<li>时钟、高速数据总线</li>
</ul>`,
    keyPoint: "反射是核心概念，要能解释过冲/振铃成因。",
  },
  {
    id: 21,
    category: "impedance",
    question: "阻抗匹配有哪些常用方法？",
    answer: `<p><strong>常用端接方式：</strong></p>
<ul>
<li><strong>源端串联匹配</strong>：靠近驱动端串电阻（如 22~33Ω），吸收反射，最常用</li>
<li><strong>终端并联匹配</strong>：接收端并联到 VCC 或 GND（如 50Ω），用于长距离</li>
<li><strong>RC 端接</strong>：电阻+电容到地，隔直流省功耗</li>
<li><strong>差分端接</strong>：跨接在差分对之间（如 100Ω）</li>
<li><strong>片上端接（ODT）</strong>：DDR 等芯片内部端接，Layout 无需外部电阻</li>
<li><strong>AC 耦合</strong>：串电容（如 PCIe、SATA）</li>
</ul>
<p>选择依据：走线长度、上升沿、功耗、芯片是否支持片上端接。</p>`,
    keyPoint: "源端串联是最常考的，要说清放置位置在驱动端附近。",
  },
  {
    id: 22,
    category: "impedance",
    question: "PCB 上如何控制阻抗？受哪些参数影响？",
    answer: `<p><strong>控制方法：</strong></p>
<ul>
<li>按目标阻抗（50Ω/90Ω/100Ω）用叠层工具计算线宽、线距</li>
<li>与板厂确认叠层和介电常数 Er</li>
<li>首板打样后 TDR 测试验证，微调线宽</li>
</ul>
<p><strong>影响因素：</strong></p>
<ul>
<li>线宽 W、线厚 T（铜厚）</li>
<li>介质厚度 H、介电常数 Er</li>
<li>线到参考平面距离</li>
<li>差分间距 S（差分阻抗）</li>
<li>阻焊层（微带线受影响）</li>
<li>相邻走线（耦合影响有效阻抗）</li>
</ul>
<p>微带线（表层）和 stripline（内层）计算公式不同，内层阻抗更稳定但需精确叠层。</p>`,
    keyPoint: "实际项目要说「与板厂确认叠层 + TDR 验证」。",
  },
  {
    id: 23,
    category: "impedance",
    question: "高速 PCB 设计为何需要控制阻抗匹配？",
    answer: `<p>高速信号边沿陡峭，走线呈传输线特性。阻抗不连续点（过孔、拐角、换层、分支）产生反射，叠加形成：</p>
<ul>
<li>接收端波形畸变，采样窗口缩小</li>
<li>过冲可能损坏芯片（超过绝对最大额定值）</li>
<li>振铃导致多次阈值穿越 → 误触发</li>
<li>EMI 辐射增加</li>
</ul>
<p>阻抗控制是高速设计的基础，配合等长、端接、参考平面共同保证 SI。凡亿课堂经典题——控制阻抗是高速 PCB 与低速 PCB 的本质区别。</p>`,
    keyPoint: "联系眼图和误码，体现系统思维。",
  },

  // === 过孔 ===
  {
    id: 24,
    category: "via",
    question: "简述过孔的作用和分类。",
    answer: `<p><strong>作用：</strong>连接不同铜层、提供回流路径、散热、固定。</p>
<p><strong>分类：</strong></p>
<ul>
<li><strong>通孔（Through Hole）</strong>：贯穿全板，成本低，工艺成熟</li>
<li><strong>盲孔（Blind Via）</strong>：从表层到内层，不贯穿</li>
<li><strong>埋孔（Buried Via）</strong>：内层之间，表面不可见</li>
<li><strong>盘中孔（Via-in-Pad）</strong>：过孔在焊盘内，用于 BGA 扇出，需树脂塞孔+电镀</li>
</ul>
<p><strong>高速设计注意：</strong>过孔引入电感（约 1nH）和电容，是阻抗不连续点，高速线尽量减少过孔。</p>`,
    keyPoint: "盲埋孔与 HDI 工艺关联，盘中孔与 BGA 关联。",
  },
  {
    id: 25,
    category: "via",
    question: "过孔的大小和数量如何确定？",
    answer: `<p><strong>孔径选择：</strong></p>
<ul>
<li>机械钻孔：最小 0.2mm（8mil），常见 0.3mm（12mil）</li>
<li>激光盲孔：0.1mm 级别（HDI）</li>
<li>环宽（Annular Ring）≥ 4mil（IPC Class 2），高精度 Class 3 更严</li>
</ul>
<p><strong>数量原则：</strong></p>
<ul>
<li>电源/地：多个过孔并联降低阻抗，大电流孔径加大或数量增加</li>
<li>换层：高速信号换层处加 GND stitching via，间距约 200~500mil</li>
<li>BGA 扇出：按焊盘间距和工艺能力</li>
</ul>
<p><strong>载流参考：</strong>12mil 孔约 1A，多孔并联分担电流。</p>`,
    keyPoint: "电源过孔要多个并联，不是打一个就够。",
  },
  {
    id: 26,
    category: "via",
    question: "高速信号换层时过孔如何处理？",
    answer: `<p><strong>换层原则：</strong></p>
<ul>
<li>尽量减少换层次数</li>
<li>换层过孔旁<strong>就近放置 GND 回流过孔</strong>（2 个或更多）</li>
<li>回流过孔与信号过孔距离尽量近，缩小回流环路</li>
<li>差分对换层：两过孔对称，过孔 stub 尽量短（背钻 Back Drill 去除 stub）</li>
</ul>
<p><strong>Stub 问题：</strong>未使用的过孔段形成 stub，产生谐振。高速设计可用：</p>
<ul>
<li>盲孔避免 stub</li>
<li>背钻工艺</li>
<li>浅层换层</li>
</ul>`,
    keyPoint: "GND stitching via 是高速换层标准答案。",
  },
  {
    id: 27,
    category: "via",
    question: "二阶埋盲孔高速板出 Gerber 时要注意什么？",
    answer: `<p><strong>埋盲孔板 Gerber 输出要点：</strong></p>
<ul>
<li>各层 Gerber 文件完整（顶层、内层、底层、阻焊、丝印）</li>
<li><strong>钻孔文件分开</strong>：通孔、盲孔、埋孔分别输出（不同 NC drill 文件）</li>
<li>叠层说明（Stack-up）注明介质厚度、铜厚、Er</li>
<li>阻抗控制说明及测试 coupon 位置</li>
<li>盲孔/埋孔层对定义清晰（L1-L2 盲孔等）</li>
<li>树脂塞孔、电镀平整（Via-in-Pad）工艺说明</li>
<li>板厚、表面处理（沉金、OSP）要求</li>
</ul>
<p>与板厂 EQ 确认叠层和钻孔组合是否可制造。</p>`,
    keyPoint: "凡亿/实战面试常问——体现有高端板经验。",
  },

  // === 差分信号 ===
  {
    id: 28,
    category: "differential",
    question: "什么是差分信号？差分信号布线有什么要求？",
    answer: `<p><strong>差分信号</strong>：一对走线传输相位相反的信号，接收端检测电压差。抗共模干扰强，适合高速长距离。</p>
<p><strong>布线要求：</strong></p>
<ul>
<li><strong>等长</strong>：P/N 长度差在容差内（如 ±5mil）</li>
<li><strong>等距</strong>：间距一致，耦合均匀</li>
<li><strong>同层</strong>：避免层间差异</li>
<li><strong>阻抗</strong>：差分阻抗按协议（90Ω USB、100Ω 以太网/HDMI）</li>
<li><strong>耦合</strong>：紧密耦合或松散耦合按设计，一般 5~8mil 间距起算</li>
<li><strong>远离干扰</strong>：与单端时钟、电源远离</li>
<li><strong>对称过孔</strong>：换层时两线过孔对称</li>
</ul>`,
    keyPoint: "等长+等距+同层+阻抗 四要素。",
  },
  {
    id: 29,
    category: "differential",
    question: "差分走线的 3W 原则是什么？差分对之间间距如何设置？",
    answer: `<p><strong>差分对内：</strong>保持恒定间距，保证差分阻抗一致。</p>
<p><strong>差分对之间（3W 原则）：</strong>不同差分对中心间距 ≥ 3 倍走线宽度，降低对间串扰。</p>
<p><strong>差分对到其他信号：</strong></p>
<ul>
<li>到单端信号：≥ 3W 或 5W</li>
<li>到时钟线：尽量远，必要时地线隔离</li>
<li>到板边：≥ 20mil</li>
</ul>
<p>高密度设计可适当缩小，但需仿真或参考芯片 Layout Guide。</p>`,
    keyPoint: "区分对内间距（阻抗）和对间间距（串扰）。",
  },
  {
    id: 30,
    category: "differential",
    question: "高速差分线的蛇形等长如何处理？",
    answer: `<p><strong>蛇形走线（Meander）用于等长补偿。</strong></p>
<ul>
<li><strong>位置</strong>：在差分对尾部或中间，避免在连接器附近</li>
<li><strong>幅度</strong>：蛇形幅度 ≥ 4 倍线宽，减少阻抗波动</li>
<li><strong>间距</strong>：蛇形段保持差分间距一致</li>
<li><strong>对称</strong>：P/N 蛇形对称，避免一边蛇形一边直线</li>
<li><strong>避免 90°</strong>：蛇形用圆弧或 45°</li>
</ul>
<p>EDA 工具可自动蛇形，需设置等长规则和容差。DDR、USB、PCIe 都会用到。</p>`,
    keyPoint: "蛇形要对称，保持差分耦合。",
  },
  {
    id: 31,
    category: "differential",
    question: "差分信号是以互为参考还是以 GND 为参考？",
    answer: `<p><strong>差分信号以彼此为参考</strong>（互补信号），接收端看的是 Vdiff = VP - VN，不依赖绝对地电位。</p>
<p>但 Layout 上仍需要<strong>完整地平面</strong>：</p>
<ul>
<li>提供共模回流路径</li>
<li>控制差分阻抗（Zdiff 由线宽、间距、到地距离决定）</li>
<li>降低 EMI（共模电流有回流路径）</li>
</ul>
<p>因此差分线下方仍需连续地平面，不是「差分不需要地」。</p>`,
    keyPoint: "醒工硬件 SI 专题原题——易错点。",
  },

  // === 散热 ===
  {
    id: 32,
    category: "thermal",
    question: "PCB Layout 中如何处理散热问题？",
    answer: `<p><strong>散热措施：</strong></p>
<ul>
<li><strong>大面积铺铜</strong>：电源/地铜皮连接芯片散热焊盘</li>
<li><strong>热过孔（Thermal Via）</strong>：散热焊盘下打密集过孔到内层地平面</li>
<li><strong>散热器</strong>：预留高度和固定孔</li>
<li><strong>布局</strong>：发热器件分散，靠近板边或气流路径</li>
<li><strong>阻焊开窗</strong>：增大散热铜皮暴露面积</li>
<li><strong>铜厚</strong>：2oz 铜提高导热</li>
<li><strong>热电分离</strong>：大功率 LED 等特殊设计</li>
</ul>
<p>热过孔典型：0.3mm 孔，间距 1mm 网格，至少 4 层连通地平面。</p>`,
    keyPoint: "热过孔 + 铺铜是标准答案，要说具体参数。",
  },
  {
    id: 33,
    category: "thermal",
    question: "什么是热焊盘（Thermal Relief）？什么时候用实心连接？",
    answer: `<p><strong>热焊盘（十字花焊盘）：</strong>过孔或大焊盘与平面连接时，用细桥连接而非整圈连接，防止焊接时散热过快导致虚焊（冷焊）。</p>
<p><strong>实心连接（Flood）：</strong>用于散热焊盘（EPAD），需要良好导热，应<strong>直接连接到地/电源平面</strong>，并加热过孔。</p>
<p><strong>区分：</strong></p>
<ul>
<li>普通过孔接平面 → 热焊盘，便于焊接</li>
<li>芯片散热焊盘 → 实心连接 + 热过孔，便于散热</li>
</ul>`,
    keyPoint: "散热和焊接需求相反，要区分场景。",
  },
  {
    id: 34,
    category: "thermal",
    question: "铺铜的意义是什么？有什么优缺点？",
    answer: `<p><strong>铺铜意义：</strong></p>
<ul>
<li>降低地/电源阻抗</li>
<li>提供回流路径，改善 SI/PI</li>
<li>散热</li>
<li>屏蔽，降低 EMI</li>
<li>提高板子机械强度</li>
</ul>
<p><strong>优点：</strong>电气性能好、EMI 低、散热好。</p>
<p><strong>缺点/注意：</strong></p>
<ul>
<li>锐角铜皮可能引起 RF 辐射（孤立铜、锐角）</li>
<li>大面积铜皮可能导致板子翘曲（铜分布不均）</li>
<li>高频时铜皮谐振（避免孤立铜）</li>
<li>差分对下方铺铜可能影响阻抗（保持间距）</li>
</ul>
<p>孤立铜（Dead Copper）应删除或接地，避免天线效应。</p>`,
    keyPoint: "牛客原题——孤立铜要处理。",
  },

  // === EMI/EMC ===
  {
    id: 35,
    category: "emc",
    question: "什么是信号串扰？如何避免串扰？",
    answer: `<p><strong>串扰（Crosstalk）</strong>：相邻走线通过电场/磁场耦合，一条线上的信号感应到另一条线，分为容性耦合和感性耦合。</p>
<p><strong>避免方法：</strong></p>
<ul>
<li><strong>3W 原则</strong>：加大线间距</li>
<li><strong>连续地平面</strong>：提供屏蔽和回流</li>
<li><strong>减少平行长度</strong>：平行段尽量短</li>
<li><strong>端接</strong>：降低反射，减少振铃串扰</li>
<li><strong>差分传输</strong>：抗共模干扰</li>
<li><strong>Guard Trace</strong>：地线隔离，地线两端接地</li>
<li><strong>层间</strong>：高速线夹在地平面之间（stripline）</li>
</ul>`,
    keyPoint: "牛客高频 TOP 题——措施要说 3 条以上。",
  },
  {
    id: 36,
    category: "emc",
    question: "EMI 的三要素是什么？PCB 上如何降低 EMI？",
    answer: `<p><strong>EMI 三要素：</strong>干扰源、耦合路径、敏感设备。消除任一要素即可降低 EMI。</p>
<p><strong>PCB 降 EMI 措施：</strong></p>
<ul>
<li>完整地平面，减少回流环路面积</li>
<li>高速信号远离板边和 I/O 区</li>
<li>时钟线包地、串联电阻减缓边沿</li>
<li>电源入口滤波（磁珠、电容）</li>
<li>I/O 滤波、屏蔽罩</li>
<li>避免 90° 走线和孤立铜</li>
<li>多层板优于双面板</li>
<li>模拟/数字/射频分区</li>
</ul>`,
    keyPoint: "三要素模型 + 具体 Layout 措施。",
  },
  {
    id: 37,
    category: "emc",
    question: "什么是 ESD？Layout 时如何处理 ESD 防护？",
    answer: `<p><strong>ESD（静电放电）</strong>：静电瞬间释放大电流，可损坏芯片 IO。</p>
<p><strong>Layout 处理：</strong></p>
<ul>
<li>ESD 器件（TVS）<strong>紧靠接口</strong>放置，先于芯片</li>
<li>TVS 到被保护引脚走线<strong>短而直</strong></li>
<li>泄放路径：TVS → 地，回路阻抗最小</li>
<li>接口处地铜完整，多过孔到地平面</li>
<li>USB/HDMI 等按规范预留 ESD 位置和顺序</li>
</ul>
<p>原理图有 TVS 但 Layout 走线过长，ESD 防护会失效。</p>`,
    keyPoint: "凡亿高频——TVS 靠近接口 + 短走线。",
  },
  {
    id: 38,
    category: "emc",
    question: "模拟部分和数字部分干扰如何抑制？",
    answer: `<p><strong>混合信号板干扰控制：</strong></p>
<ul>
<li><strong>分区布局</strong>：模拟区、数字区物理分离</li>
<li><strong>地平面策略</strong>：
  <ul>
    <li>单片数据地：统一地平面，分区布线，单点连接</li>
    <li>ADC 芯片：按手册 AGND/DGND 处理，有时需分割单点连接</li>
  </ul>
</li>
<li><strong>电源隔离</strong>：模拟电源 LC/磁珠滤波，独立 LDO</li>
<li><strong>走线</strong>：模拟走线短、远离数字时钟</li>
<li><strong>包地</strong>：敏感模拟信号两侧地线保护</li>
<li><strong>不要</strong>：数字走线穿越模拟区下方</li>
</ul>
<p>华为面经原题——不能简单说「分割地」，要说明单点连接和回流。</p>`,
    keyPoint: "面试大师华为面经——分割地不是万能答案。",
  },
  {
    id: 39,
    category: "emc",
    question: "PCB 上哪些措施可以降低 EMI？关键信号为什么要避免跨分割？",
    answer: `<p>（跨分割问题见第 13 题，此处补充 EMI 专项）</p>
<ul>
<li>使用多层板，完整地/电源平面</li>
<li>高速信号走内层（stripline）被平面屏蔽</li>
<li>边缘高速抑制：走线距板边 ≥ 20mil</li>
<li>晶振下方不走线，下方挖空地铜减少耦合</li>
<li>开关电源远离开敏电路，加屏蔽</li>
<li>连接器处滤波电容</li>
</ul>`,
    keyPoint: "与串扰、回流路径问题联动回答。",
  },

  // === DFM ===
  {
    id: 40,
    category: "dfm",
    question: "什么是 DFM？简述 PCB Layout 中的 DFM 原则。",
    answer: `<p><strong>DFM（Design for Manufacturability）</strong>：可制造性设计，确保 PCB 能被板厂稳定、低成本生产。</p>
<p><strong>Layout DFM 原则：</strong></p>
<ul>
<li>线宽/间距 ≥ 板厂工艺能力（一般 4/4mil 以上更安全）</li>
<li>孔径 ≥ 最小机械孔（0.2mm+）</li>
<li>环宽足够，避免破孔</li>
<li>阻焊桥宽度足够（防止连锡）</li>
<li>BGA 焊盘到过孔距离满足要求</li>
<li>拼板方式合理，工艺边 5mm+</li>
<li>阻抗线宽在板厂可调范围内</li>
<li>避免细长的孤立铜皮</li>
</ul>`,
    keyPoint: "DFM 是 Layout 工程师基本素养。",
  },
  {
    id: 41,
    category: "dfm",
    question: "如何优化 PCB 设计以提高可测试性（DFT）？",
    answer: `<p><strong>可测试性设计（DFT）：</strong></p>
<ul>
<li>关键网络预留<strong>测试点</strong>（TP），直径 ≥ 1mm</li>
<li>测试点分布在单板两侧，便于治具</li>
<li>时钟、电源、复位、关键 IO 必有测试点</li>
<li>测试点间距 ≥ 2.5mm（治具探针）</li>
<li>高速敏感线测试点尽量在链路末端</li>
<li>预留 JTAG/SWD 调试接口</li>
<li>LED 指示关键状态</li>
<li>跳线/0Ω 电阻切换功能便于调试</li>
</ul>`,
    keyPoint: "测试点尺寸和间距是具体考点。",
  },
  {
    id: 42,
    category: "dfm",
    question: "BGA 封装元件 Layout 时要注意什么？",
    answer: `<p><strong>BGA Layout 要点：</strong></p>
<ul>
<li><strong>扇出（Fanout）</strong>：狗骨型（通孔）或盘中孔（微孔）</li>
<li>焊盘尺寸按芯片手册和 IPC-7351</li>
<li>走线宽度满足载流和阻抗</li>
<li>电源/地焊盘下加热过孔</li>
<li>去耦电容紧靠 BGA 电源引脚（背面或侧面）</li>
<li>扇出过孔不在焊盘内（除非盘中孔工艺）</li>
<li>阻焊定义：SMD 或 NSMD 按工艺</li>
<li>0.4mm pitch BGA 通常需 HDI 盲孔或盘中孔</li>
</ul>`,
    keyPoint: "0.4mm pitch 与 HDI 关联是进阶考点。",
  },
  {
    id: 43,
    category: "dfm",
    question: "盲孔和埋孔设计要注意什么？",
    answer: `<p><strong>盲孔（Blind）</strong>：表层到内层，可见部分钻孔。</p>
<p><strong>埋孔（Buried）</strong>：内层之间，表面不可见。</p>
<p><strong>设计注意：</strong></p>
<ul>
<li>叠层设计需配合（盲孔层对固定）</li>
<li>成本高于通孔板</li>
<li>钻孔文件分类输出</li>
<li>孔径和环宽满足激光/机械钻能力</li>
<li>埋孔两端必须有足够铜连接空间</li>
<li>与板厂确认叠层和钻孔顺序</li>
</ul>
<p>用于：高密度 BGA 扇出、高速信号减少 stub、手机板。</p>`,
    keyPoint: "成本、工艺、输出文件三要素。",
  },

  // === BGA/HDI ===
  {
    id: 44,
    category: "bga",
    question: "0.4mm pitch BGA 如何扇出？",
    answer: `<p><strong>0.4mm（16mil）pitch BGA 扇出难点：</strong>焊盘间距小，通孔扇出困难。</p>
<p><strong>常用方案：</strong></p>
<ul>
<li><strong>盘中孔（Via-in-Pad）</strong>：0.2mm 微孔在焊盘内，树脂塞孔+电镀</li>
<li><strong>盲孔</strong>：L1-L2 盲孔扇出到外层</li>
<li><strong>狗骨扇出</strong>：仅适用于 0.5mm+ pitch</li>
<li><strong>相邻层出线</strong>：利用 BGA 空心区域</li>
</ul>
<p>需 6 层以上 HDI 叠层，与板厂确认工艺能力。Cadence 面试常考 pad stack 设计。</p>`,
    keyPoint: "盘中孔 + 树脂塞孔是 0.4mm pitch 标准答案。",
  },
  {
    id: 45,
    category: "bga",
    question: "描述 0.4mm BGA 你会用什么 pad stack？",
    answer: `<p><strong>典型 0.4mm pitch BGA pad stack（示例）：</strong></p>
<ul>
<li>焊盘：NSMD，直径约 0.25~0.3mm</li>
<li>盲孔/微孔：0.2mm 孔，0.4mm 焊盘</li>
<li>表面处理：沉金（适合细间距）</li>
<li>阻焊：定义焊盘 NSMD，开口略大于焊盘</li>
</ul>
<p>具体尺寸需按芯片手册、IPC-7351 和板厂能力计算。面试可画简图说明焊盘-过孔-走线关系。</p>`,
    keyPoint: "Cadence 博客面试题——能画简图加分。",
  },
  {
    id: 46,
    category: "bga",
    question: "什么是 HDI？高密度互连板有什么特点？",
    answer: `<p><strong>HDI（High Density Interconnect）</strong>：高密度互连，使用微盲孔、细线宽间距、薄介质。</p>
<p><strong>特点：</strong></p>
<ul>
<li>线宽/间距：3/3mil 或更细</li>
<li>微盲孔：0.1mm 级激光钻孔</li>
<li>薄板：0.8mm 或更薄</li>
<li>层数：4~10 层常见</li>
<li>应用：手机、可穿戴、小型化模块</li>
</ul>
<p><strong>Layout 注意：</strong>叠层、阻抗、盲孔层对、成本、交期都与普通板不同。</p>`,
    keyPoint: "与消费电子产品关联说明应用场景。",
  },
  {
    id: 47,
    category: "bga",
    question: "BGA 芯片的去耦电容如何放置？",
    answer: `<p><strong>原则：紧靠电源引脚，回路最小。</strong></p>
<ul>
<li>优先放在 BGA <strong>背面</strong>（Bottom），对应电源引脚正下方</li>
<li>容值组合：0.1μF（高频）+ 1μF/10μF（bulk）</li>
<li>走线：电容 → 过孔 → BGA 电源焊盘，路径短</li>
<li>共用过孔时注意不要增加回路阻抗</li>
<li>反面空间不足时，放侧面最近位置</li>
</ul>
<p>DDR 等芯片手册有明确 Layout 要求，必须遵循。</p>`,
    keyPoint: "背面放置 + 最短路径是标准答案。",
  },

  // === 电源完整性 ===
  {
    id: 48,
    category: "power",
    question: "PCB Layout 中如何优化电源完整性（PI）？",
    answer: `<p><strong>PI 优化措施：</strong></p>
<ul>
<li><strong>平面配电</strong>：电源/地平面配对，低阻抗</li>
<li><strong>去耦电容</strong>：多容值组合，紧靠引脚</li>
<li><strong>电源入口</strong>：Bulk 电容（10~100μF）+ 滤波</li>
<li><strong>避免跨分割</strong>：高速信号不跨电源裂缝</li>
<li><strong>电源过孔</strong>：多个并联，短而宽</li>
<li><strong>星形/树形</strong>：多电源域合理配电</li>
<li><strong>磁珠/0Ω</strong>：电源域隔离位置合理</li>
</ul>
<p>目标：PDN 阻抗在频段内足够低，开关电流不引起过大电源纹波。</p>`,
    keyPoint: "去耦电容放置是 PI 第一考点。",
  },
  {
    id: 49,
    category: "power",
    question: "去耦电容的摆放原则和容值选择策略？",
    answer: `<p><strong>摆放原则：</strong></p>
<ul>
<li>紧靠芯片电源引脚</li>
<li>过孔就近，回路面积最小</li>
<li>先接电容，再到芯片（电容在芯片和电源之间）</li>
<li>不同容值：小电容更靠近（0.01μF/0.1μF），大电容稍远（10μF）</li>
</ul>
<p><strong>容值策略：</strong></p>
<ul>
<li>0.01~0.1μF：高频去耦（快速电流变化）</li>
<li>1~10μF：中频</li>
<li>10~100μF：bulk，低频/上电</li>
<li>按芯片手册推荐，不要盲目堆电容</li>
</ul>
<p>多个相同容值并联时，注意自谐振频率（SRF）分布。</p>`,
    keyPoint: "电子发烧友 PI 专题高频题。",
  },
  {
    id: 50,
    category: "power",
    question: "多电源系统 Layout 如何处理？",
    answer: `<p><strong>多电源域设计：</strong></p>
<ul>
<li>按电压域分区：3.3V、1.8V、1.2V 等</li>
<li>每个域独立平面或铜皮，避免混用</li>
<li>上电顺序：按芯片要求（有时需时序控制）</li>
<li>域间隔离：磁珠/0Ω/跳线，位置靠近被供电芯片</li>
<li>模拟电源：独立 LDO + 滤波，与数字电源分离</li>
<li>平面分割：分割线附近不走高速信号</li>
<li>桥接电容：跨域连接处加 0.1μF 提供高频回流</li>
</ul>`,
    keyPoint: "分割处不走高速线是关键点。",
  },
  {
    id: 51,
    category: "power",
    question: "如何设计电源分割平面？",
    answer: `<p><strong>电源平面分割：</strong></p>
<ul>
<li>不同电压在同一层用分割铜皮，间隙 ≥ 20mil（通常更大）</li>
<li>分割间隙不走信号线（尤其高速）</li>
<li>单芯片多电源：平面在芯片下方尽量完整对应</li>
<li>必要时用同一层不同区域，而非同一走线层分割</li>
<li>敏感模拟电源与数字电源物理分离</li>
</ul>
<p>更好的方案：增加电源层数，减少分割。6 层板可能 2 层电源减少分割。</p>`,
    keyPoint: "跨电源分割走线是大忌。",
  },

  // === 时钟 RF ===
  {
    id: 52,
    category: "clock",
    question: "时钟信号 Clock 在 Layout 中如何处理？",
    answer: `<p><strong>时钟走线原则：</strong></p>
<ul>
<li><strong>短而直</strong>：优先最短路径</li>
<li><strong>下方完整地</strong>：不跨分割</li>
<li><strong>串联电阻</strong>：源端阻值按手册（减缓边沿、阻尼）</li>
<li><strong>远离干扰</strong>：与 I/O、天线、开关电源远离</li>
<li><strong>包地</strong>：两侧地线保护（可选）</li>
<li><strong>晶振</strong>：下方不走线，外壳接地，走线对称</li>
<li><strong>避免分支</strong>：一点驱动多点接收用菊花链或缓冲</li>
</ul>
<p>时钟是 EMI 主要源，边沿越陡辐射越强。</p>`,
    keyPoint: "晶振区域禁布是常考点。",
  },
  {
    id: 53,
    category: "clock",
    question: "晶振电路 Layout 有什么特殊要求？",
    answer: `<p><strong>晶振 Layout：</strong></p>
<ul>
<li>晶振<strong>紧靠芯片</strong> OSC 引脚</li>
<li>负载电容紧靠晶振两端</li>
<li>走线<strong>短、对称、粗</strong></li>
<li>晶振下方<strong>完整地平面</strong>，不走其他信号</li>
<li>晶振外壳/GND 焊盘接地，多点接地</li>
<li>远离高频、大功率走线</li>
<li>有源晶振：电源去耦、走线短</li>
</ul>
<p>不良 Layout 导致频偏、不起振或 EMI 问题。</p>`,
    keyPoint: "对称 + 禁布区 + 电容紧靠。",
  },
  {
    id: 54,
    category: "clock",
    question: "RF 走线如何处理？",
    answer: `<p><strong>RF 走线（50Ω 微带/共面波导）：</strong></p>
<ul>
<li><strong>阻抗 50Ω</strong>：严格按叠层计算</li>
<li><strong>直线</strong>：避免拐角，必须拐角用 45° 或圆弧</li>
<li><strong>完整地</strong>：下方地平面，两侧地铜（共面波导）</li>
<li><strong>远离</strong>：数字信号、时钟、电源</li>
<li><strong>隔离</strong>：RF 区与其他区物理隔离，多过孔围栏（Via Fence）</li>
<li><strong>匹配网络</strong>：π型/T型匹配，元件紧靠</li>
<li><strong>天线</strong>：按天线类型（倒 F、PIFA）留净空区</li>
</ul>`,
    keyPoint: "Via Fence 和 50Ω 是 RF Layout 基础。",
  },

  // === 安规 ===
  {
    id: 55,
    category: "safety",
    question: "PCB Layout 中的安规设计要求有哪些？",
    answer: `<p><strong>安规（电气安全）Layout 要求：</strong></p>
<ul>
<li><strong>电气间隙（Clearance）</strong>：空气中最短距离，按电压和污染等级（如 3mm/kV 量级，查标准）</li>
<li><strong>爬电距离（Creepage）</strong>：沿绝缘表面距离，通常 ≥ 电气间隙</li>
<li><strong>初级/次级隔离</strong>：电源 AC 侧与 DC 侧隔离槽、割槽</li>
<li><strong>保险丝、MOV</strong>：可更换、可触及性考虑</li>
<li><strong>高压标识</strong>：丝印警告</li>
<li><strong>绝缘</strong>：加强绝缘区域无铜、无过孔</li>
</ul>
<p>参考 GB 4943、IEC 60950/62368 等，按产品认证要求。</p>`,
    keyPoint: "爬电距离和电气间隙要能区分。",
  },
  {
    id: 56,
    category: "safety",
    question: "什么是爬电距离和电气间隙？Layout 如何满足？",
    answer: `<p><strong>电气间隙（Clearance）：</strong>两导电部件间通过空气的<strong>最短直线距离</strong>。</p>
<p><strong>爬电距离（Creepage）：</strong>两导电部件间沿<strong>绝缘表面</strong>的最短路径距离。</p>
<p><strong>Layout 满足：</strong></p>
<ul>
<li>高压走线间距按标准表格（电压、污染等级、材料组）</li>
<li>开槽（Slot）增加爬电路径长度</li>
<li>隔离区域不设铜、不过孔</li>
<li>变压器/光耦两侧保持足够距离</li>
</ul>
<p>例如 220V AC 初级侧，爬电距离可能需 3~6mm+（视标准和绝缘类型）。</p>`,
    keyPoint: "电源类 Layout 岗位必问。",
  },
  {
    id: 57,
    category: "safety",
    question: "USB-Type-C 接口 Layout 有哪些注意点？",
    answer: `<p><strong>USB-C Layout 要点：</strong></p>
<ul>
<li>差分对（TX/RX）90Ω 阻抗，等长</li>
<li>CC 引脚按协议（DFP/UFP）布局，紧靠接口</li>
<li>ESD 保护紧靠连接器</li>
<li>VBUS 走线足够宽（5A 需大电流设计）</li>
<li>地过孔：连接器焊盘多过孔到地</li>
<li>Shell 接地：金属壳接地，短路径</li>
<li>注意 USB 2.0/3.0/PD 不同信号分组</li>
</ul>
<p>Cadence 面试专题——约束驱动设计、等长、相位匹配。</p>`,
    keyPoint: "CC 脚 + ESD + 大电流 VBUS。",
  },

  // === EDA ===
  {
    id: 58,
    category: "eda",
    question: "你熟悉哪些 PCB 设计软件？各有什么特点？",
    answer: `<p><strong>主流 EDA：</strong></p>
<ul>
<li><strong>Altium Designer</strong>：中小型企业常用，一体化，易学，3D 好</li>
<li><strong>Allegro (Cadence)</strong>：高端，电信/服务器/复杂板，约束驱动强</li>
<li><strong>PADS</strong>：中端，消费电子</li>
<li><strong>立创 EDA</strong>：国产，免费，适合简单板、嘉立创生态</li>
<li><strong>KiCad</strong>：开源免费</li>
</ul>
<p>面试按实际使用说，强调：规则设置、差分对、等长、阻抗、Gerber 输出经验。</p>`,
    keyPoint: "诚实回答熟练度，准备 1 个软件深入说。",
  },
  {
    id: 59,
    category: "eda",
    question: "PCB 设计完成后需要输出哪些生产文件？",
    answer: `<p><strong>必备输出：</strong></p>
<ul>
<li><strong>Gerber</strong>：各层铜、阻焊、丝印、钢网</li>
<li><strong>钻孔文件</strong>：NC Drill（通孔、盲埋孔分开）</li>
<li><strong>坐标文件</strong>：Pick&Place（贴片机）</li>
<li><strong>BOM</strong>：物料清单</li>
<li><strong>装配图</strong>：PDF 顶底视图</li>
<li><strong>叠层说明</strong>：Stack-up，阻抗要求</li>
<li><strong>阻抗测试条</strong>：Coupon 设计</li>
</ul>
<p>部分板厂需要 ODB++ 或 IPC-2581。输出前用 Gerber 查看器核对。</p>`,
    keyPoint: "Gerber + 钻孔 + 坐标三件套必说。",
  },
  {
    id: 60,
    category: "eda",
    question: "Gerber 输出时要注意什么？",
    answer: `<p><strong>Gerber 输出注意：</strong></p>
<ul>
<li>格式：RS-274X（带光圈定义）</li>
<li>单位：英寸或 mm，与板厂一致</li>
<li>层名清晰：Top、Bottom、Inner1...</li>
<li>阻焊/丝印正负片正确</li>
<li>钻孔文件单位、格式（2:4/3:5 精度）</li>
<li>板框在正确层（Keep-out 或 Mechanical）</li>
<li>不要漏层（内层、背面）</li>
<li>输出后 Gerber 查看器全检</li>
</ul>
<p>盲埋孔板：各钻孔文件与叠层说明一致。</p>`,
    keyPoint: "输出后自检流程体现专业性。",
  },
  {
    id: 61,
    category: "eda",
    question: "如何进行 PCB 测试？有哪些测试方法？",
    answer: `<p><strong>PCB 测试类型：</strong></p>
<ul>
<li><strong>目视检查</strong>：短路、开路、阻焊、丝印</li>
<li><strong>AOI</strong>：自动光学检测贴片</li>
<li><strong>飞针测试</strong>：ICT，网络通断</li>
<li><strong>阻抗测试</strong>：TDR 测试 coupon</li>
<li><strong>X-Ray</strong>：BGA 焊接、内部走线</li>
<li><strong>功能测试</strong>：FCT，整板供电运行</li>
<li><strong>SI 测试</strong>：眼图、BER、VNA（射频）</li>
</ul>
<p>Layout 工程师需配合设计测试点、阻抗 coupon、调试接口。</p>`,
    keyPoint: "TDR 阻抗测试与 Layout 直接相关。",
  },

  // === 综合实战 ===
  {
    id: 62,
    category: "practice",
    question: "你在设计 PCB Layout 时通常遵循哪些原则和规范？",
    answer: `<p><strong>个人规范示例（可结合自己项目说）：</strong></p>
<ul>
<li>设计前：读芯片 Layout Guide、原理图评审</li>
<li>规则：按公司设计规范（线宽、间距、命名）</li>
<li>布局：功能分区、结构优先、先大后小</li>
<li>布线：电源→高速→时钟→普通</li>
<li>质量：DRC + 人工 SI/PI 审查</li>
<li>输出：Gerber 自检 + 板厂 EQ</li>
<li>文档：叠层、阻抗、等长表、改版记录</li>
</ul>
<p>开放题，用项目举例比背条文更有说服力。</p>`,
    keyPoint: "牛客开放题——准备 1~2 个自己的项目故事。",
  },
  {
    id: 63,
    category: "practice",
    question: "遇到布线密度很大的 PCB，如何解决？",
    answer: `<p><strong>高密度布线策略：</strong></p>
<ul>
<li>评估叠层：增加层数</li>
<li>HDI 盲埋孔、盘中孔</li>
<li>缩小线宽/间距（在工艺和阻抗允许内）</li>
<li>优化布局：压缩非关键器件</li>
<li>BGA 扇出优化，反面出线</li>
<li>0Ω 电阻跳转（最后手段）</li>
<li>与硬件沟通：飞线改线、功能复用</li>
</ul>
<p>金百泽面经类问题——体现沟通能力和技术取舍。</p>`,
    keyPoint: "加层 > HDI > 优化布局，有优先级。",
  },
  {
    id: 64,
    category: "practice",
    question: "PCB 设计出现错误，你的排查和解决流程是什么？",
    answer: `<p><strong>排查流程：</strong></p>
<ol>
<li>确认现象：DRC 报错 / 打样后功能 / SI 测试失败</li>
<li>分类：短路、开路、阻抗、等长、工艺</li>
<li>工具：DRC 报告、网络对比、Gerber 回导检查</li>
<li>定位：缩小到具体网络、区域</li>
<li>修改：ECO 流程，记录改版（版本 A/B/C）</li>
<li>验证：重新 DRC、同行评审</li>
<li>总结：设计规范更新，避免重复</li>
</ol>`,
    keyPoint: "体现系统化思维和质量意识。",
  },
  {
    id: 65,
    category: "practice",
    question: "面试常问：你做过最复杂的 PCB 是什么？遇到什么难点？",
    answer: `<p><strong>回答框架（STAR 法则）：</strong></p>
<ul>
<li><strong>S 情境</strong>：项目背景（如 6 层板、DDR + USB3 + 以太网）</li>
<li><strong>T 任务</strong>：你负责的 Layout 范围</li>
<li><strong>A 行动</strong>：具体措施（叠层、等长、阻抗、与板厂 EQ）</li>
<li><strong>R 结果</strong>：一次打样通过 / 眼图余量 / 量产</li>
</ul>
<p><strong>可说的难点：</strong></p>
<ul>
<li>DDR 等长收敛</li>
<li>0.4mm BGA 扇出</li>
<li>EMI 整改（回流路径、滤波）</li>
<li>结构限高导致布局困难</li>
<li>阻抗首板不准，微调线宽</li>
</ul>
<p>准备 1~2 个真实或学习项目，细节要能说清。</p>`,
    keyPoint: "必须提前准备项目故事，这是面试决定性环节。",
  },
];

// 更新分类计数
CATEGORIES.forEach((cat) => {
  cat.count = QUESTIONS.filter((q) => q.category === cat.id).length;
});
