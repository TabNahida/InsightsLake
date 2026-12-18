/* InsightsLake v0.5.0 - Original Bilingual Technical Research Articles */
window.INSIGHTS_ARTICLES = [
  {
    slug: "cpu-single-core-area-boundaries",
    category: "ppa",
    categoryLabelEn: "CPU PPA & Architecture",
    categoryLabelZh: "CPU PPA 与微架构",
    date: "2026-04-12",
    readTimeMin: 9,
    featured: true,
    coverImage: "assets/img/dieshots/intel_raptor_lake_13900k_labelled.jpg",
    coverCredit: "JmsDoug & Fritzchens Fritz (CC0 1.0, Wikimedia Commons)",
    titleEn: "Only L1 vs With L2 vs With L3: How Core Boundary Definitions Invert CPU PPA Rankings",
    titleZh: "Only L1、With L2 与 With L3：单核面积统计口径如何颠覆 CPU 的 PPA 排名",
    excerptEn: "Why quoting a single 'core area' number misleads almost every CPU comparison, how L2/L3 cache topologies dominate silicon cost, and what happens when 26 modern cores are iso-node normalized.",
    excerptZh: "为何笼统谈论“单核面积”几乎必然导致苹果与橘子的错位比较？本文基于 26 款主流 CPU 核心的三口径实测与同工艺归一化，揭示缓存拓扑与标准单元库如何彻底改写面积效率榜单。",
    relatedLinks: [
      { labelEn: "Open Interactive CPU PPA Lab", labelZh: "打开交互式 CPU PPA 实验室", href: "ppa.html" },
      { labelEn: "Inspect 13900K Labelled Die Shot", labelZh: "查看 13900K 标注原图与面积标尺", href: "dieshots.html#intel_raptor_lake_13900k_labelled" }
    ],
    sections: [
      {
        headingEn: "1. The Hidden Trap in CPU Core Area Comparisons",
        headingZh: "1. CPU 单核面积对比中最隐蔽的陷阱",
        paragraphsEn: [
          "Open any hardware forum or launch presentation and you will see confident claims such as 'Core A is 3.8 mm2 while Core B is 2.2 mm2.' Those numbers are almost never measured under the same physical boundary. One vendor counts only execution logic plus L1 caches, another includes a 1 MB private L2, while a third divides a 16 MB four-core shared L2 cluster and ignores the L3 ring slice entirely.",
          "In InsightsLake v0.5.0, we standardize every CPU measurement across three nested, explicit silicon rings so engineers and readers can switch boundaries live and observe exactly where silicon goes:"
        ],
        paragraphsZh: [
          "在芯片发布会和社区讨论中，人们常常直接比较“核心 A 面积 3.8 mm2、核心 B 面积 2.2 mm2”。但这些数字的统计边界往往完全不同：有的厂商只算纯核心逻辑与 L1，有的计入私有 L2，还有的把四核共享 L2 或 L3 环网切片直接忽略。",
          "在 InsightsLake v0.5.0 中，我们为全部 26 款现代微架构建立了三层严格嵌套的面积口径，方便在 PPA 实验室中一键切换并看清每一平方毫米硅片的真实去向："
        ],
        table: {
          headersEn: ["Boundary Ring", "What Is Included", "Typical Share of Total", "Best Used For"],
          headersZh: ["统计口径", "包含的硅片结构", "典型占比", "最适合评估的问题"],
          rowsEn: [
            ["Only L1", "Front-end, branch predictor, OOO schedulers, ALUs/FPUs, L1I + L1D (+ L1.5 on Lion Cove)", "45% - 62%", "Pure microarchitecture logic compactness and IPC-per-mm2"],
            ["With L2", "Only L1 + Private L2 (or Cluster L2 divided by cluster core count)", "68% - 82%", "Comparing Apple/ARM large shared L2 vs x86 private L2 designs"],
            ["With L3", "With L2 + Per-core L3 slice / System-Level Cache (SLC) share + local ring stop", "100%", "True die cost per core when scaling to 8, 16, or 128 cores"]
          ],
          rowsZh: [
            ["Only L1 (纯核+L1)", "前端译码、分支预测、乱序调度、整数/浮点执行单元及 L1I/L1D（Lion Cove 含 L1.5）", "45% - 62%", "衡量纯微架构逻辑紧凑度与每平方毫米 IPC 效率"],
            ["With L2 (含 L2)", "Only L1 + 私有 L2（若为簇共享 L2 则按簇内核心数均摊）", "68% - 82%", "公平对比苹果/ARM 超大簇共享 L2 与 x86 私有 L2 策略"],
            ["With L3 (含 L3)", "With L2 + 每核分摊的 L3 切片 / SLC 份额及本地环网节点", "100%", "衡量扩展至 8 核、16 核乃至 128 核时的真实硅片成本"]
          ]
        }
      },
      {
        headingEn: "2. Three Surprising Inversions in Our 26-Core Dataset",
        headingZh: "2. 26 款核心实测中的三个反直觉反转",
        paragraphsEn: [
          "Pairing our three-boundary area measurements with David Huang's public-domain GCC 12 SPEC CPU 2017 single-thread database reveals striking reversals depending on which ring you inspect.",
          "First, Intel's Skymont E-core (TSMC N3B, Arrow Lake) is an undisputed raw area-efficiency champion. Scoring 8.95 in SPECint2017 1T inside just 1.10 mm2 Only-L1, Skymont hits 8.14 SPECint/mm2, eclipsing Apple M4 P-core (6.37), Qualcomm Oryon-L (6.61), and its own sibling Lion Cove P-core (3.24). Even including its 1 MB share of cluster L2 (1.73 mm2), Skymont outperforms desktop Zen 3 and Raptor Cove P-cores on performance per square millimeter by more than 2.5x.",
          "Second, cache allocation reshapes the Apple vs x86 debate. On Only-L1, Apple M4 P-core (2.15 mm2, 13.7 SPECint) looks 40% smaller than AMD Zen 5 (3.02 mm2, 12.6 SPECint). Once you step out to With-L2, Apple's 4 MB/core cluster L2 share adds 1.10 mm2 (total 3.25 mm2), whereas Zen 5's 1 MB private L2 adds only 0.86 mm2 (total 3.88 mm2), narrowing the raw gap from 40% to 19%. Step further to With-L3, and AMD's massive 4 MB/core L3 slice pushes Zen 5 back out to 5.32 mm2."
        ],
        paragraphsZh: [
          "将三口径面积与 David Huang 公开的 GCC 12 SPEC CPU 2017 单核数据库结合后，不同统计口径下的排名会出现戏剧性反转。",
          "第一，Intel Skymont 小核（TSMC N3B，Arrow Lake）是当之无愧的原始面积效率冠军。它在仅 1.10 mm2 的 Only-L1 面积内跑出 8.95 分 SPECint2017，单位面积性能高达 8.14 SPECint/mm2，超越 Apple M4 大核（6.37）、Qualcomm Oryon-L（6.61），更是同芯片 Lion Cove 大核（3.24）的 2.5 倍以上。即使计入 1 MB 共享 L2（1.73 mm2），它的面积效率依然遥遥领先。",
          "第二，L2 与 L3 口径彻底改变了苹果与 x86 的面积差距观感。在 Only-L1 口径下，Apple M4 大核（2.15 mm2，13.7 分）比 AMD Zen 5（3.02 mm2，12.6 分）小了近 40%；但计入 L2 后，苹果每核分摊 4 MB 共享 L2 增加了 1.10 mm2（合计 3.25 mm2），而 Zen 5 的 1 MB 私有 L2 仅增加 0.86 mm2（合计 3.88 mm2），原始面积差距瞬间收窄至 19%。再进一步计入 L3，AMD 每核 4 MB 的大容 L3 切片又将 Zen 5 推升至 5.32 mm2。"
        ],
        figure: {
          image: "assets/img/dieshots/apple_m1_poly.jpg",
          captionEn: "Apple M1 (TSMC N5, 118.9 mm2) polysilicon die shot by Fritzchens Fritz (CC0). Notice how the shared 12 MB L2 SRAM block sitting between the four Firestorm P-cores consumes nearly as much silicon as two full execution cores.",
          captionZh: "Apple M1（TSMC N5，118.9 mm2）多晶硅显微图（Fritzchens Fritz，CC0）。可以直观看到四颗 Firestorm 大核中间夹着的 12 MB 共享 L2 SRAM 区块，其占地几乎相当于两颗完整执行核心。"
        }
      },
      {
        headingEn: "3. Same Foundry Node, 35% Smaller Core: The Standard-Cell Library Lever",
        headingZh: "3. 同制程同 IPC 缩小 35%：标准单元库与频率目标的杠杆效应",
        paragraphsEn: [
          "Many observers assume die area shrinks only when you buy a more expensive process node. AMD's Zen 4 vs Zen 4c (both on TSMC N5) and Zen 5 vs Zen 5c (both on TSMC N4P) disprove that myth with laboratory precision. AMD officially disclosed Zen 4 at 3.84 mm2 With-L2 and Zen 4c at 2.48 mm2 With-L2 on the exact same TSMC N5 process: a 35.4% area reduction with identical ISA, full SMT, and identical IPC.",
          "How is that possible without changing lithography? Desktop P-cores (Zen 4/5, Raptor Cove) are synthesized with taller high-performance (HP) standard cells, wider fin counts, and looser routing tracks so critical paths can hit 5.5 to 5.8 GHz. By accepting a 3.3 GHz ceiling, Zen 4c and Zen 5c switch to short-track high-density (HD) cells and denser SRAM bitcells, trading top-end clock voltage for massive multi-core density. You can see the exact same trade-off inside our 13900K die shot: four Intel 7 Gracemont E-cores plus 4 MB L2 fit inside the footprint of a single Raptor Cove P-core (9.55 mm2 With-L3)."
        ],
        paragraphsZh: [
          "许多人以为缩小核心面积只能靠花重金升级下一代制程。AMD 在同一颗 TSMC N5 节点上推出的 Zen 4 与 Zen 4c（以及 N4P 上的 Zen 5 与 Zen 5c）以教科书般的对比打破了这一误区：AMD 官方数据显示，同样保留完整指令集、SMT 超线程与相同 IPC，Zen 4c 含 L2 面积仅 2.48 mm2，相比 Zen 4 的 3.84 mm2 整整缩小了 35.4%。",
          "不换光刻工艺如何做到？因为桌面高频大核（Zen 4/5、Raptor Cove）必须使用更高的 HP 高性能标准单元库、更多鳍片和宽松布线来冲击 5.5 至 5.8 GHz；而 Zen 4c/5c 主动将频率天花板设在约 3.3 GHz，全面改用紧凑型 HD 高密单元库和高密 SRAM，用极限主频换取惊人的多核密度。在我们收录的 Intel 13900K 标注原图中也能看到同一物理规律：4 颗 Gracemont 小核加 4 MB L2 的总面积恰好等于 1 颗 5.8 GHz Raptor Cove 大核（含 L3 达 9.55 mm2）。"
        ]
      },
      {
        headingEn: "4. Iso-Node Normalization: Separating Architecture from Process Privilege",
        headingZh: "4. 同工艺归一化（Iso-Node）：剥离制程红利看清纯微架构实力",
        paragraphsEn: [
          "Comparing a TSMC N4P core (146 MTr/mm2, Zen 5) or a 12nm-class core (36 MTr/mm2, Loongson LA664) directly against a TSMC N3E/N3P flagship (215.6 to 224.6 MTr/mm2, Apple M4/M5) mixes microarchitecture with foundry density. In our CPU PPA Lab, enabling Iso-Node Normalization scales each core's effective area by its process node logic density relative to TSMC N3E (215.6 MTr/mm2).",
          "Once iso-node normalized, AMD Zen 5's Only-L1 footprint drops from 3.02 mm2 to an equivalent 2.05 mm2, yielding 6.15 normalized SPECint/mm2, practically neck-and-neck with Apple M4 (6.37) and far ahead of Intel Lion Cove (3.11 normalized). Even more remarkably, Loongson LA664 (3A6000) running on mature 12nm-class silicon drops from 5.80 mm2 raw to ~0.97 mm2 normalized Only-L1, proving its 6-wide LoongArch execution engine is surprisingly efficient once you strip away the 6x process density penalty."
        ],
        paragraphsZh: [
          "把 TSMC N4P 的 Zen 5（逻辑密度 146 MTr/mm2）或成熟 12nm 级工艺的龙芯 LA664（约 36 MTr/mm2）直接与 TSMC N3E/N3P 的 Apple M4/M5（215.6 至 224.6 MTr/mm2）比原始面积，本质上把代工厂的制程红利混进了微架构评价中。在 InsightsLake 的 CPU PPA 实验室中，开启“同工艺归一化”即可按各节点的标准逻辑密度统一折算到 TSMC N3E（215.6 MTr/mm2）基准。",
          "完成归一化后，AMD Zen 5 的等效 Only-L1 面积从 3.02 mm2 骤降至 2.05 mm2，归一化面积效率高达 6.15 SPECint/mm2，几乎与 Apple M4（6.37）并驾齐驱，并大幅领先同为 N3B 的 Intel Lion Cove（归一化 3.11）。更令人惊讶的是龙芯 LA664（3A6000），在剔除约 6 倍的制程代差后，其 6 发射执行引擎等效 Only-L1 面积仅约 0.97 mm2，展现了成熟工艺下扎实的微架构功底。"
        ],
        callout: {
          titleEn: "Same Microarchitecture, Very Different Physical Backends & Cache Configs",
          titleZh: "同微架构不同后端与缓存的巨大偏差：为何图表默认展示“各微架构最优”",
          bodyEn: "Licensing the same ARM RTL (or reusing the same x86 core across mobile and desktop) does NOT yield identical PPA! In our 54-variant matrix, ARM Cortex-X925 scores 9.77 on Xiaomi XRING O1 (3.4 GHz sustained, 2.87/GHz), jumps to 11.10 on NVIDIA GB10 with 8 MB L3, and hits 12.00 (3.08/GHz) on GB10 with 16 MB L3. Likewise, AMD Zen 5 spans 9.90 (HX 370 16 MB L3) to 12.60 (9950X 32 MB L3) and 13.80 (9800X3D 96 MB 3D V-Cache), while Intel Skymont drops -14% IPC when stripped of L3 in Lunar Lake LP-E. That is why our PPA scatter plot computes all 54 implementations in the table but defaults to plotting each microarchitecture's strongest backend representative.",
          bodyZh: "授权同一套 ARM 核心或跨平台复用同一 x86 核心，绝不意味着相同的 PPA！在我们的 54 变体全量矩阵中，同样是 ARM Cortex-X925：小米玄戒 O1 稳频版为 9.77（2.87/GHz），NVIDIA GB10 8MB L3 簇为 11.10，而同芯片 16MB L3 簇直冲 12.00（3.08/GHz）；AMD Zen 5 也从轻薄本 16MB L3（9.90）横跨到桌面 32MB L3（12.60）与 96MB 3D V-Cache（13.80）；无 L3 的 Lunar Lake LP-E Skymont 相比完整版 IPC 骤降 14%。因此我们的 PPA 散点图默认仅呈现各微架构最优代表以避免弱后端误导，同时在下方矩阵完整保留全部 54 项计算并支持一键展开。"
        }
      }
    ]
  },
  {
    slug: "analog-area-black-hole-pcie-ddr-hbm",
    category: "ip",
    categoryLabelEn: "Silicon IP & Interconnects",
    categoryLabelZh: "硅片 IP 与高速互连",
    date: "2026-04-10",
    readTimeMin: 8,
    featured: true,
    coverImage: "assets/img/dieshots/amd_zen2_matisse_iod_ir.jpg",
    coverCredit: "Fritzchens Fritz (CC0 1.0, Wikimedia Commons)",
    titleEn: "The Analog Area Black Hole: Why PCIe 5.0 and DDR5 Refuse to Shrink (and Why HBM3 Is 10x Denser)",
    titleZh: "先进工艺下的“模拟面积黑洞”：为何 PCIe 5.0 与 DDR5 拒绝微缩，而 HBM3 每 bit 密度高出 10 倍",
    excerptEn: "Measuring PCIe 4.0/5.0, DDR4/DDR5, LPDDR4X/5X, GDDR6X/7, and HBM3 PHYs across real die shots exposes why I/O dominates modern chip costs and forced the entire industry into chiplets and CoWoS.",
    excerptZh: "实测多代芯片的 PCIe、DDR、LPDDR、GDDR 与 HBM3 物理层面积后，我们发现高速模拟电路正在吞噬先进工艺红利：同样 5nm 升级 LPDDR5 面积暴涨 73%，而 HBM3 凭硅中介层实现近 10 倍每 bit 密度优势。",
    relatedLinks: [
      { labelEn: "Explore GPU & IP Block Measurements", labelZh: "浏览全部 GPU 与高速 IP 实测数据", href: "silicon.html" },
      { labelEn: "Measure Matisse 12nm cIOD Die Shot", labelZh: "在交互标尺中查看 Matisse cIOD 原图", href: "dieshots.html#amd_zen2_matisse_iod_ir" }
    ],
    sections: [
      {
        headingEn: "1. Logic Shrinks 3.5x; Your Memory PHY Barely Moves",
        headingZh: "1. 逻辑密度暴涨 3.5 倍，内存与 PCIe 面积却几乎纹丝不动",
        paragraphsEn: [
          "Look closely at our infrared die shot of AMD's Matisse 12nm client I/O die (125 mm2, GF 12LP). Nearly 28% of the entire die perimeter is consumed by just two blocks: dual-channel DDR4 (20.8 mm2, 0.163 mm2/bit) and 24 lanes of PCIe 4.0 (13.8 mm2, 0.58 mm2/lane).",
          "Three years later, AMD moved its desktop I/O die to TSMC N6 for Ryzen 7000/9000 (Raphael / Granite Ridge cIOD, 122 mm2). TSMC N6 delivers roughly 3.5x higher logic transistor density than GlobalFoundries 12LP. Yet the dual-channel DDR5 PHY + controller still occupies 18.4 mm2 (only 11.5% smaller than 12nm DDR4!), and PCIe 5.0 x28 occupies 14.2 mm2 (0.51 mm2/lane). Moving down two full foundry generations barely moved the needle on I/O area."
        ],
        paragraphsZh: [
          "仔细观察本站收录的 AMD Matisse 12nm 桌面 I/O Die（125 mm2，GF 12LP）红外原图：整颗芯片外圈近 28% 的面积仅被两个模块占据，分别是双通道 DDR4（20.8 mm2，0.163 mm2/bit）和 24 通道 PCIe 4.0（13.8 mm2，0.58 mm2/lane）。",
          "三年后，AMD 在锐龙 7000/9000 上将桌面 I/O Die 升级至 TSMC N6（122 mm2），标准逻辑晶体管密度暴涨了约 3.5 倍。然而升级到双通道 DDR5 后，内存子系统面积仍高达 18.4 mm2（相比 12nm DDR4 仅缩小 11.5%！），28 通道 PCIe 5.0 依然占据 14.2 mm2（0.51 mm2/lane）。跨越两代半光刻工艺，高速 I/O 的物理占地几乎停滞不前。"
        ]
      },
      {
        headingEn: "2. The Smoking Guns: Apple M1 to M2 (+73%) and Intel PCIe Gen4 vs Gen5 (+36%)",
        headingZh: "2. 两大铁证：Apple M1 到 M2 内存面积暴涨 73%，同芯片 PCIe 5.0 膨胀 36%",
        paragraphsEn: [
          "Why does high-speed I/O resist Moore's Law? Because ESD protection diodes, bond pad pitches, inductors, PLL oscillators, and high-voltage line drivers are governed by board capacitance and signal-to-noise physics rather than gate length. Worse still, every time data rates double, equalization circuits (CTLE, DFE, PAM3/PAM4 ADCs) actually grow larger.",
          "Two controlled experiments on identical process nodes prove this conclusively. On Intel's Alder Lake / Raptor Lake (Intel 7), PCIe 4.0 x8 and PCIe 5.0 x8 PHYs sit side by side on the same silicon: jumping from 16 GT/s to 32 GT/s expands PHY area from 1.7 mm2 (0.21 mm2/lane) to 2.4 mm2 (0.30 mm2/lane), a +36% silicon tax with zero node change. Even more dramatic, when Apple upgraded from 128-bit LPDDR4X-4266 on M1 (TSMC N5, 8.1 mm2) to 128-bit LPDDR5-6400 on M2 (TSMC N5P, 14.0 mm2), the memory subsystem bloated by +73%! Moving all the way to TSMC N3E on Apple M4 only trimmed LPDDR5X-7500 back down to 12.4 mm2."
        ],
        paragraphsZh: [
          "高速接口为何对摩尔定律免疫？因为静电保护（ESD）二极管、焊盘间距、片上电感、锁相环（PLL）和长距驱动晶体管受制于主板电容与信噪比物理法则，而非逻辑栅长。更糟糕的是，每当传输速率翻倍，均衡器（CTLE、DFE）和 PAM3/PAM4 模数转换器的复杂性反而会让面积逆势膨胀。",
          "两组同工艺对照实验给出了铁证：在 Intel 7 工艺的 Alder/Raptor Lake 同一颗芯片上，并排摆放的 PCIe 5.0 x8 PHY（2.4 mm2，0.30 mm2/lane）比 PCIe 4.0 x8 PHY（1.7 mm2，0.21 mm2/lane）足足大出 36%；而苹果在几乎相同的 5nm 工艺上，将 M1 的 128-bit LPDDR4X（8.1 mm2）升级为 M2 的 128-bit LPDDR5（14.0 mm2），内存子系统面积竟暴涨了 73%！即便两年后换用 TSMC N3E 打造 M4，128-bit LPDDR5X 也仅回落到 12.4 mm2。"
        ],
        table: {
          headersEn: ["Memory Interface", "Reference Silicon & Node", "Total Area", "Area per Data Bit", "Area per 100 GB/s"],
          headersZh: ["内存 / 显存接口", "代表芯片与工艺", "子系统总面积", "每 bit 面积效率", "每 100 GB/s 面积"],
          rowsEn: [
            ["DDR4 (128-bit DIMM)", "AMD Matisse cIOD (GF 12LP)", "20.8 mm2", "0.163 mm2/bit", "~40.6 mm2"],
            ["DDR5 (768-bit Server)", "AMD EPYC Genoa sIOD (TSMC N6)", "106.0 mm2", "0.138 mm2/bit", "~23.0 mm2"],
            ["LPDDR4X (128-bit PoP)", "Apple M1 (TSMC N5)", "8.1 mm2", "0.063 mm2/bit", "11.9 mm2"],
            ["LPDDR5X (128-bit PoP)", "Apple M4 (TSMC N3E)", "12.4 mm2", "0.097 mm2/bit", "10.3 mm2"],
            ["GDDR6X PAM4 (384-bit)", "NVIDIA AD102 (TSMC 4N)", "44.0 mm2", "0.115 mm2/bit", "4.36 mm2"],
            ["GDDR7 PAM3 (512-bit)", "NVIDIA GB202 (TSMC 4N)", "48.0 mm2", "0.094 mm2/bit", "2.68 mm2"],
            ["HBM3 (1024-bit / stack)", "NVIDIA GH100 (TSMC 4N)", "12.3 mm2 / stack", "0.012 mm2/bit", "~1.54 - 2.20 mm2"]
          ],
          rowsZh: [
            ["DDR4（128-bit 插槽）", "AMD Matisse cIOD (GF 12LP)", "20.8 mm2", "0.163 mm2/bit", "约 40.6 mm2"],
            ["DDR5（768-bit 服务器）", "AMD EPYC Genoa sIOD (TSMC N6)", "106.0 mm2", "0.138 mm2/bit", "约 23.0 mm2"],
            ["LPDDR4X（128-bit 封装内）", "Apple M1 (TSMC N5)", "8.1 mm2", "0.063 mm2/bit", "11.9 mm2"],
            ["LPDDR5X（128-bit 封装内）", "Apple M4 (TSMC N3E)", "12.4 mm2", "0.097 mm2/bit", "10.3 mm2"],
            ["GDDR6X PAM4（384-bit）", "NVIDIA AD102 (TSMC 4N)", "44.0 mm2", "0.115 mm2/bit", "4.36 mm2"],
            ["GDDR7 PAM3（512-bit）", "NVIDIA GB202 (TSMC 4N)", "48.0 mm2", "0.094 mm2/bit", "2.68 mm2"],
            ["HBM3（单堆栈 1024-bit）", "NVIDIA GH100 (TSMC 4N)", "12.3 mm2 / 堆栈", "0.012 mm2/bit", "约 1.54 - 2.20 mm2"]
          ]
        }
      },
      {
        headingEn: "3. Why HBM3 Achieves 10x Higher Bit Density (and Why CoWoS Rules AI)",
        headingZh: "3. 为何 HBM3 每 bit 面积效率高达 10 倍，并统治了 AI 算力芯片",
        paragraphsEn: [
          "Look at the bottom row of that table. Every other memory interface clusters between 0.063 and 0.163 mm2 per data bit. Then HBM3 drops off a cliff to 0.012 mm2/bit on NVIDIA GH100 (12.3 mm2 for a massive 1024-bit stack!) and 0.0145 mm2/bit on AMD MI300X's 6nm I/O die. That is roughly 10x denser per bit than DDR5 or GDDR6X.",
          "The secret is purely physical: by mounting HBM stacks millimeters away from the GPU on a CoWoS silicon interposer with micro-bumps (visible in our local NVIDIA GP100 CoWoS and AMD Vega 10 interposer die shots), channel length shrinks by 50x, capacitance collapses, and each pin only needs to run at a relaxed 5 to 9 Gbps instead of GDDR7's frantic 28 Gbps PAM3. You replace gigantic analog transceivers with ultra-wide, low-voltage parallel wires."
        ],
        paragraphsZh: [
          "请重点看表格最后一行：几乎所有走主板的内存/显存接口都卡在 0.063 至 0.163 mm2/bit 区间，唯独 HBM3 断崖式跌至 0.012 mm2/bit（NVIDIA GH100 单颗 1024-bit 堆栈 PHY 加控制器仅 12.3 mm2！）与 0.0145 mm2/bit（AMD MI300X 6nm 基底），每 bit 面积效率达到 DDR5 和 GDDR6X 的近 10 倍。",
          "秘诀完全在于物理距离：借助 CoWoS 硅中介层与微凸块（可在本站 NVIDIA GP100 CoWoS 与 AMD Vega 10 硅中介层原图中直接观察），HBM 堆栈距离 GPU 只有数毫米，走线电容骤降，单引脚只需工作在温和的 5 至 9 Gbps，无需复杂的 PAM3/PAM4 均衡和庞大 ESD 驱动，从而用超宽、低电压并行总线彻底绕开了模拟面积黑洞。"
        ],
        figure: {
          image: "assets/img/dieshots/amd_zen5_iod_poly_ff.jpg",
          captionEn: "AMD Ryzen 7000/9000 TSMC N6 Client I/O Die (122 mm2, Fritzchens Fritz CC0). Compare directly against the 12nm Matisse cIOD above: despite a 3.5x logic density leap, DDR5 and PCIe 5.0 PHYs still dominate the die perimeter.",
          captionZh: "AMD 锐龙 7000/9000 的 TSMC N6 桌面 I/O Die（122 mm2，Fritzchens Fritz CC0）。与题图 12nm Matisse cIOD 直接对照：逻辑密度飙升 3.5 倍，但外圈 DDR5 与 PCIe 5.0 物理层依然牢牢占据整圈边缘。"
        }
      },
      {
        headingEn: "4. The Packaging Cliff: UCIe & UltraFusion vs Organic Substrates & PCB",
        headingZh: "4. 互连物理悬崖：UCIe / UltraFusion 对比有机基板与板级高速总线",
        paragraphsEn: [
          "The exact same physics cliff explains modern die-to-die (D2D) interconnects. Over a silicon interposer or silicon bridge, UCIe Advanced Package (0.85 mm2/Tbps) and Apple UltraFusion (0.73 mm2/Tbps across 2.5 TB/s) make splitting a chip almost free in silicon area. Drop down to a cheap organic package substrate (AMD GMI3 on Zen 4/5 CCDs), and area cost jumps nearly 10x to 7.42 mm2/Tbps. Cross onto a server PCB (NVIDIA NVLink 4.0 long-reach 100G PAM4), and 900 GB/s demands 34 mm2 of silicon (4.72 mm2/Tbps).",
          "Put it all together and the industry's roadmap becomes crystal clear: putting PCIe 5.0 and DDR5 on a 3nm or 2nm wafer is throwing away USD 20,000+ wafer area on analog pads that do not scale. Moving I/O to cheap N6 chiplets (AMD Ryzen/EPYC, Intel Arrow Lake/Lunar Lake) while reserving CoWoS/UCIe for compute and HBM is the only way forward."
        ],
        paragraphsZh: [
          "完全相同的物理悬崖也出现在芯片间互连（D2D）领域：基于硅中介层或硅桥的 UCIe 先进封装（0.85 mm2/Tbps）和 Apple UltraFusion（0.73 mm2/Tbps，2.5 TB/s 带宽）几乎不占什么硅片面积；降级到廉价有机封装基板（AMD Zen 4/5 CCD 的 GMI3）后，单位带宽面积开销立刻飙升近 10 倍至 7.42 mm2/Tbps；跨主板长距走线的 NVIDIA NVLink 4.0（100G PAM4）为了 900 GB/s 带宽更是消耗了整整 34 mm2（4.72 mm2/Tbps）。",
          "把这些实测拼在一起，全行业的 Chiplet 路线图便豁然开朗：把死活缩不小的 PCIe 5.0 和 DDR5 放在单片超 2 万美元的 3nm/2nm 晶圆上纯属浪费；把高速模拟 I/O 剥离至廉价 N6 小芯片，并用硅中介层衔接高密计算与 HBM，是物理定律逼出的唯一最优解。"
        ]
      }
    ]
  },
  {
    slug: "2nm-sram-wall-and-backside-power",
    category: "process",
    categoryLabelEn: "Process Technology",
    categoryLabelZh: "先进制程工艺",
    date: "2026-04-08",
    readTimeMin: 8,
    featured: true,
    coverImage: "assets/img/dieshots/intel_lunar_lake_poly.jpg",
    coverCredit: "Fritzchens Fritz (CC0 1.0, Flickr)",
    titleEn: "Breaking the 8-Year 0.021 um2 SRAM Wall: Inside TSMC N2/A14, Intel 18A/14A, and Samsung SF2",
    titleZh: "打破 8 年 0.021 um2 SRAM 缩放僵局：TSMC N2/A14、Intel 18A/14A 与 Samsung SF2 深度对决",
    excerptEn: "Our v0.5.0 process dataset tracks how GAA nanosheets and backside power delivery finally crack the 0.021 um2 HD SRAM ceiling that stalled cache scaling from 5nm through 3nm.",
    excerptZh: "结合 InsightsLake v0.5.0 最新制程数据库，解析 GAA 纳米片与背面供电（BSPDN）如何在 2025-2028 年终于击穿困扰 5nm 至 3nm 长达数年的 0.021 um2 SRAM 缩放瓶颈。",
    relatedLinks: [
      { labelEn: "Compare All 62 Nodes in Process Ranking", labelZh: "在工艺天梯榜对比全部 62 个节点", href: "ranking.html" },
      { labelEn: "Try Ideal vs Macro SRAM Density Lab", labelZh: "使用密度实验室模拟位单元与宏效率", href: "density.html" }
    ],
    sections: [
      {
        headingEn: "1. Why 6T SRAM Froze Around 0.021 um2 for Half a Decade",
        headingZh: "1. 为何 6T SRAM 位单元在 0.021 um2 附近停滞了整整五年",
        paragraphsEn: [
          "If you filter our v0.5.0 Process Ranking by SRAM density, a stunning plateau leaps off the screen. TSMC N5 debuted in 2020 with a 0.0210 um2 HD 6T SRAM bitcell. Five years and three generations later, TSMC N4, N4P, N3E, and N3P all sat right around 0.0210 um2 (with N3B briefly dipping to 0.0199 um2 at heavy EUV cost). Meanwhile logic density nearly doubled from 137.6 to 224.6 MTr/mm2.",
          "The culprit was FinFET physics. A 6-transistor SRAM cell needs a carefully balanced strength ratio between pull-up, pass-gate, and pull-down transistors to prevent read disturbs at low supply voltage (Vmin). With discrete FinFET fins, once you shrink down to a 1-1-1 fin configuration, you cannot cut half a fin. Pushing pitch tighter degraded random dopant and line-edge variability so severely that yield and Vmin collapsed."
        ],
        paragraphsZh: [
          "打开 InsightsLake v0.5.0 工艺排行查看 SRAM 密度，你会看到一段极其刺眼的平台期：2020 年 TSMC N5 推出的高密 6T SRAM 位单元面积为 0.0210 um2；五年之后，历经 N4、N4P、N3E 乃至 N3P，位单元依然原地踏步在 0.0210 um2（仅 N3B 靠激进光刻勉强触及 0.0199 um2）。同一时期，标准逻辑密度却从 137.6 跃升到了 224.6 MTr/mm2。",
          "症结在于 FinFET 的离散鳍片物理极限。6 管 SRAM 为了保证低压下的读写稳定性（Vmin），必须维持上拉、传输、下拉管的精准驱动比；一旦 FinFET 缩到 1-1-1 单鳍极限，你不可能再切出“半根鳍片”。强行压缩间距会导致随机涨落失控与良率崩盘。"
        ]
      },
      {
        headingEn: "2. How GAA Nanosheets and Backside Power Crack the Wall (2025-2028)",
        headingZh: "2. GAA 纳米片与背面供电如何联手破壁（2025-2028）",
        paragraphsEn: [
          "Gate-All-Around (GAA) horizontal nanosheets restore continuous effective channel width tuning (W_eff). Instead of discrete fins, foundries can lithographically shape nanosheet widths independently for pull-down vs pass-gate transistors inside the exact same SRAM cell. Combined with better electrostatics (lower SS/DIBL), the 0.021 um2 wall finally cracks in the 2nm era.",
          "In v0.5.0, four distinct foundry paths emerge across 2025 through 2028:"
        ],
        paragraphsZh: [
          "全环绕栅极（GAA）水平纳米片重新夺回了沟道有效宽度（W_eff）的连续调节自由度：代工厂可以直接在同一颗 SRAM 单元内为不同晶体管定制不同宽度的纳米片，再叠加更强的全包围栅控能力，终于在 2nm 时代击穿了 0.021 um2 铁壁。",
          "根据 2025 至 2028 年的最新公开披露，四家先进代工厂走出了差异鲜明的技术路线："
        ],
        table: {
          headersEn: ["Node (Target Year)", "Transistor & Power", "HD SRAM Cell", "Comparable Macro Density", "Key Architectural Highlight"],
          headersZh: ["制程节点（量产年份）", "晶体管与供电架构", "HD SRAM 单元", "可比宏密度 (Mb/mm2)", "核心技术亮点"],
          rowsEn: [
            ["TSMC N2 / N2P (2025H2-2026)", "GAA Nanosheet + Frontside", "0.0175 um2", "~38.1 Mb/mm2", "NanoFlex cell mixing breaks the 0.021 wall; +15% logic density vs N3E"],
            ["TSMC A16 (2026H2)", "GAA + Super Power Rail (DBC)", "0.0175 um2", "~38.1 Mb/mm2", "Direct Backside Contact lowers IR drop for high-current AI/HPC dies"],
            ["TSMC A14 (2028)", "2nd-Gen GAA + NanoFlex Pro", "0.0170 um2", "~48.0 Mb/mm2 (est.)", "Aggressive SRAM bitcell + macro periphery shrink; BSPDN variant in 2029"],
            ["Intel 18A / 18A-P (2025-2026)", "RibbonFET + PowerVia BSPDN", "0.0210 -> 0.0185 um2", "38.1 -> ~43.5 Mb/mm2", "First HVM BSPDN (Panther Lake); 18A-P uses backside NBL cap to shrink SRAM"],
            ["Intel 14A (2027-2028)", "2nd-Gen RibbonFET + PowerDirect", "0.0170 um2 (proj.)", "~45.0 Mb/mm2", "Direct backside source/drain contact + High-NA EUV option"],
            ["Samsung SF2 / SF2P (2025-2026)", "2nd/3rd-Gen MBCFET GAA", "0.0195 -> 0.0182 um2", "36.5 -> ~39.0 Mb/mm2", "First commercial 2nm mobile SoC (Exynos 2600); SF2P adds Hyper Cells"]
          ],
          rowsZh: [
            ["TSMC N2 / N2P (2025H2-2026)", "GAA 纳米片 + 正面供电", "0.0175 um2", "约 38.1 Mb/mm2", "NanoFlex 混用单元库打破 0.021 僵局，逻辑密度较 N3E 提升约 15%"],
            ["TSMC A16 (2026H2)", "GAA + Super Power Rail (DBC)", "0.0175 um2", "约 38.1 Mb/mm2", "背面直接接触（DBC）大幅缓解 AI/HPC 巨芯的压降（IR Drop）"],
            ["TSMC A14 (2028)", "二代 GAA + NanoFlex Pro", "0.0170 um2", "约 48.0 Mb/mm2 (预估)", "位单元与外围电路双重微缩，2029 年推出背面供电版本"],
            ["Intel 18A / 18A-P (2025-2026)", "RibbonFET + PowerVia 背面供电", "0.0210 -> 0.0185 um2", "38.1 -> 约 43.5 Mb/mm2", "行业首发量产背面供电（Panther Lake）；18A-P 借背面电容缩小 SRAM"],
            ["Intel 14A (2027-2028)", "二代 RibbonFET + PowerDirect", "0.0170 um2 (预估)", "约 45.0 Mb/mm2", "直接背面源漏接触 + 面向 High-NA EUV 的全新工艺架构"],
            ["Samsung SF2 / SF2P (2025-2026)", "二/三代 MBCFET GAA", "0.0195 -> 0.0182 um2", "36.5 -> 约 39.0 Mb/mm2", "Exynos 2600 商用首发 2nm 手机芯片；SF2P 引入 Hyper Cells"]
          ]
        }
      },
      {
        headingEn: "3. Why InsightsLake Fixed the 'Ideal vs Macro SRAM' Trap in v0.5.0",
        headingZh: "3. InsightsLake v0.5.0 为何严格区分“理论位单元密度”与“可比宏密度”",
        paragraphsEn: [
          "During our audit of earlier InsightsLake releases, we uncovered a subtle comparison trap common across semiconductor spreadsheets: mixing ideal bitcell density (1 / bitcell_um2, which ignores wordline drivers, sense amplifiers, and decoders) with actual reported SRAM macro density (typically 65% to 78% array efficiency).",
          "For example, a 0.0175 um2 bitcell yields 57.1 Mb/mm2 in pure ideal arithmetic, whereas TSMC's published N2 high-density SRAM macro density is 38.1 Mb/mm2 (~67% macro efficiency). Meanwhile non-comparable low-capacity test macros (such as early 3GAE 4.57 Mb/mm2 test chips) can severely distort rankings if mixed together. In v0.5.0, our Process Ranking strictly ranks by normalized comparable macro density while displaying both the raw bitcell area and ideal ceiling inside every node's inspection drawer."
        ],
        paragraphsZh: [
          "在重构旧版网站时，我们修复了一个业界表格里非常常见的口径错误：将“理论位单元密度（1 / 位单元面积，完全忽略译码器、灵敏放大器与字线驱动）”与代工厂公布的“实测 SRAM 宏密度（通常数组效率仅 65% 至 78%）”混在一起排名。",
          "以 TSMC N2 为例：0.0175 um2 的纯理论极限是 57.1 Mb/mm2，但台积电公布的 N2 高密 SRAM 宏密度为 38.1 Mb/mm2（阵列效率约 67%）。而部分早期试产芯片（如 3GAE 的 4.57 Mb/mm2 低容量宏）若不加剔除，会严重扭曲榜单。因此在 v0.5.0 中，工艺天梯榜严格按“可比宏密度”排序，并在节点详情抽屉中同步展示原始位单元面积与理论极限。"
        ],
        callout: {
          titleEn: "Watch Backside Power Thermal Trade-Offs",
          titleZh: "留意背面供电（BSPDN）的散热与成本权衡",
          bodyEn: "Backside power delivery frees up dense frontside M0-M2 routing (boosting cell utilization by 6% to 10% and cutting voltage droop), but thinning the silicon substrate to under 1 um removes thermal mass and raises self-heating hotspots. That is why TSMC deliberately ships N2/N2P frontside-first for mobile SoCs and reserves SPR backside power for A16 AI/HPC accelerators.",
          bodyZh: "背面供电释放了拥挤的正面底层布线（可将单元利用率提升 6% 至 10% 并大幅降低压降），但将晶圆衬底减薄至微米级也会削弱硅体横向导热能力、加剧局部热点。这正是台积电策略性让 N2/N2P 保持正面供电服务移动端，而把 SPR 背面供电留给 A16 高功耗 AI/HPC 芯片的原因。"
        }
      }
    ]
  },
  {
    slug: "gpu-die-shots-monolithic-vs-chiplet",
    category: "gpu",
    categoryLabelEn: "GPU Silicon Architecture",
    categoryLabelZh: "GPU 硅片架构",
    date: "2026-04-06",
    readTimeMin: 7,
    featured: false,
    coverImage: "assets/img/dieshots/kurnal_nvidia_ad102.webp",
    coverCredit: "Kurnal (Kurnal Insights, kurnal-insights.com/dieshot/)",
    titleEn: "Monolithic L2 Giants vs Chiplet GPUs: Reading 8 Years of GPU Evolution Through Die Shots",
    titleZh: "巨型单芯片缓存 vs 拆解 Chiplet：从 8 年真实 Die Shot 读懂 GPU 架构演化",
    excerptEn: "Tracing real silicon captures from Pascal GP100 and Turing TU104 to Ampere GA102, Ada AD102, Blackwell GB202, and AMD Navi 31 vs Navi 48 reveals how L2 SRAM and RT/Tensor units reshaped modern GPUs.",
    excerptZh: "从本站收录的 Pascal、Turing、Ampere 到 Ada Lovelace 真实 Die Shot 一路追踪至 Blackwell GB202 与 AMD Navi 31/48，亲眼见证巨型 L2 缓存、光追/张量单元与 Chiplet 路线博弈如何重塑现代 GPU 布局。",
    relatedLinks: [
      { labelEn: "Compare GPU Compute Unit Areas", labelZh: "对比各大 GPU 计算单元面积", href: "silicon.html#gpu" },
      { labelEn: "Inspect AD102 & GA102 Die Shots", labelZh: "在交互查看器中对比 AD102 与 GA102", href: "dieshots.html#nvidia_ad102_rtx4090" }
    ],
    sections: [
      {
        headingEn: "1. What Changes Visually Between TU104, GA102, and AD102",
        headingZh: "1. 肉眼可见的巨变：从 TU104、GA102 到 AD102 的芯片中心带",
        paragraphsEn: [
          "Put three of our local NVIDIA die shots side by side in the Die Shot Gallery: TU104 (TSMC 12FFN, 545 mm2), GA102 (Samsung 8N, 628 mm2), and AD102 (TSMC 4N, 608.5 mm2). You do not need a datasheet to spot the single biggest architectural pivot in modern gaming GPUs.",
          "In TU104 and GA102, the center vertical spine between left and right GPC halves is a thin strip housing just 4 to 6 MB of L2 cache. In AD102 (RTX 4090), that central spine explodes into a gleaming, hyper-regular checkerboard wall of SRAM: 96 MB of L2 cache occupying roughly 36 mm2 (~6% of the entire die)! By jumping from Samsung 8N to TSMC 4N, NVIDIA shrank each SM from 4.45 mm2 down to 2.62 mm2 (-41%), packed 144 SMs instead of 84 into a smaller die, and spent the leftover budget on a 16x larger L2 to avoid widening the expensive 384-bit GDDR6X bus."
        ],
        paragraphsZh: [
          "把本站收录的三张 NVIDIA 真实 Die Shot 并排打开：TU104（TSMC 12FFN，545 mm2）、GA102（Samsung 8N，628 mm2）与 AD102（TSMC 4N，608.5 mm2）。你甚至不需要翻规格表，仅凭肉眼就能看到现代 GPU 最剧烈的一次架构转向。",
          "在 TU104 和 GA102 上，左右两组 GPC 阵营中间只隔着一条窄窄的通道，里面塞着 4 至 6 MB 的 L2 缓存；到了 AD102（RTX 4090），中央脊柱彻底膨胀成一整片规则闪亮的巨型 SRAM 棋盘阵：高达 96 MB 的 L2 缓存独占约 36 mm2！依托从三星 8N 跨向 TSMC 4N 的密度飞跃，NVIDIA 将单组 SM 面积从 4.45 mm2 猛压缩至 2.62 mm2（-41%），在更小的芯片内塞进 144 组 SM，并把省下的硅片面积豪掷在 16 倍容量的 L2 缓存上，以此省去了加宽显存位宽的巨额成本。"
        ],
        figure: {
          image: "assets/img/dieshots/nvidia_tu104_rtx2080.jpg",
          captionEn: "NVIDIA TU104 (TSMC 12FFN, 545 mm2) polysilicon die shot (Fritzchens Fritz, CC0). First generation to integrate dedicated RT and Tensor cores inside each 6.10 mm2 SM.",
          captionZh: "NVIDIA TU104（TSMC 12FFN，545 mm2）多晶硅原图（Fritzchens Fritz，CC0）。初代在每组 6.10 mm2 的 SM 内塞入专用光追与张量核。"
        }
      },
      {
        headingEn: "2. Why AMD Went Chiplet on Navi 31, Then Returned Monolithic on RDNA 4 Navi 48",
        headingZh: "2. 为何 AMD 在 Navi 31 率先尝试 Chiplet，却在 RDNA 4 Navi 48 回归单芯片",
        paragraphsEn: [
          "In 2022, AMD's Navi 31 (RX 7900 XTX) made history as the first consumer chiplet GPU: a 306 mm2 TSMC N5 Graphics Compute Die (96 CUs at 1.98 mm2/CU) surrounded by six 37 mm2 TSMC N6 Memory Cache Dies holding 96 MB Infinity Cache and 384-bit GDDR6 PHYs. On paper, offloading 38.4 mm2 of non-scaling GDDR6 PHYs onto cheap 6nm chiplets saved ~25% to 30% wafer cost compared to building a ~530 mm2 monolithic N5 GPU.",
          "Yet for RDNA 4 (Navi 48, RX 9070 XT), AMD returned to a 357 mm2 monolithic TSMC N4P die (64 CUs, ~2.98 mm2/CU with heavily beefed-up 3rd-gen RT and AI matrix units). Why? Because chiplet packaging (high-density fan-out bridges plus 6 extra tiny dies to test, bond, and power) carries a fixed overhead in packaging cost and idle link power. Above ~500 mm2, chiplet yield savings easily win; at 357 mm2 on a mature N4P node, a single monolithic die wins on latency, idle power, and total packaged BOM."
        ],
        paragraphsZh: [
          "2022 年，AMD Navi 31（RX 7900 XTX）成为消费级首款 Chiplet GPU：核心是 306 mm2 的 TSMC N5 计算主芯片（96 CU，单 CU 仅 1.98 mm2），外围环绕六颗 37 mm2 的 TSMC N6 内存缓存小芯片（MCD），承载 96 MB 无限缓存与 384-bit GDDR6 PHY。剥离 38.4 mm2 不微缩的显存模拟区确实比造一颗约 530 mm2 的 N5 巨芯节省了约 25% 至 30% 的晶圆开销。",
          "但到了 RDNA 4（Navi 48，RX 9070 XT），AMD 却回归了 357 mm2 的 TSMC N4P 单芯片（64 CU，大幅强化光追与 AI 矩阵使单 CU 增至约 2.98 mm2）。原因非常务实：高密扇出桥接封装加上六颗小芯片的测试、键合与常驻链路功耗是一笔刚性门槛成本。芯片超 500 mm2 时 Chiplet 良率优势碾压；而在成熟 N4P 上做 357 mm2 中高端 GPU，单芯片在延迟、待机功耗和总封装成本上全面占优。"
        ]
      },
      {
        headingEn: "3. Apple AGX and Intel Xe2: Different Area Budgets for Different Missions",
        headingZh: "3. Apple AGX 与 Intel Xe2：不同使命下的单核面积账本",
        paragraphsEn: [
          "Measuring non-traditional GPUs exposes how heavily dedicated matrix hardware influences compute-unit size. An Apple M4 AGX GPU core occupies 2.95 mm2 on TSMC N3E (packing 128 FP32 ALUs, hardware RT, and Dynamic Caching SRAM inside a tile-based deferred renderer), very close to NVIDIA AD102's 2.62 mm2 SM on 4N. By contrast, Intel's Battlemage BMG-G21 (Arc B580, TSMC N5) spends 5.65 mm2 per Xe2-Core because every Xe2-Core integrates wide SIMD16 vector pipes alongside massive 2048-bit XMX systolic matrix arrays designed for XeSS and local AI inference."
        ],
        paragraphsZh: [
          "横向测量其他 GPU 架构能直观看出专用矩阵阵列对面积账本的影响：Apple M4 单核 AGX GPU 在 TSMC N3E 上约 2.95 mm2（集成 128 个 FP32 ALU、硬件光追与动态缓存），与 NVIDIA AD102 单组 SM（2.62 mm2）体量接近；而 Intel Battlemage BMG-G21（Arc B580，TSMC N5）的单组 Xe2-Core 面积高达 5.65 mm2，原因正是每组 Xe2 内部都塞进了宽大的 SIMD16 向量管线与 2048-bit XMX 矩阵脉动阵列。"
        ]
      }
    ]
  },
  {
    slug: "chiplet-and-3d-logicfolding-yield-economics",
    category: "yield",
    categoryLabelEn: "Yield & 3D Packaging",
    categoryLabelZh: "良率与 3D 先进封装",
    date: "2026-04-04",
    readTimeMin: 8,
    featured: false,
    coverImage: "assets/img/dieshots/amd_epyc_rome_mcm.jpg",
    coverCredit: "AMD EPYC Rome 416 mm2 sIOD IR by Fritzchens Fritz (CC0 1.0, Wikimedia Commons)",
    titleEn: "Reticle Limits, Defect Clustering, and 3D LogicFolding: The Real Math Behind Chiplet Economics",
    titleZh: "光罩极限、缺陷聚类与 3D LogicFolding：Chiplet 与 3D 堆叠良率经济学的底层数学",
    excerptEn: "Comparing Intel's 698 mm2 monolithic Skylake-SP XCC against AMD's multi-chiplet EPYC Rome, explaining why Negative Binomial clustering saves giant GPUs, and pinpointing the 3D hybrid-bonding crossover.",
    excerptZh: "对比本站收录的 698 mm2 单芯片巨兽 Skylake-SP XCC 与多小芯片 EPYC Rome，拆解负二项缺陷聚类模型、光罩步进悬崖，以及 3D LogicFolding 混合键合良率的盈亏平衡点。",
    relatedLinks: [
      { labelEn: "Open 300mm Wafer Yield Simulator", labelZh: "打开 300mm 晶圆良率仿真器", href: "yield.html" },
      { labelEn: "Open 3D LogicFolding Simulator", labelZh: "打开 3D LogicFolding 堆叠良率模拟器", href: "logicfolding-yield.html" }
    ],
    sections: [
      {
        headingEn: "1. Two Server Philosophies Caught on Silicon: Skylake-SP XCC vs EPYC Rome",
        headingZh: "1. 硅片上的两种服务器哲学：Skylake-SP XCC 对比 EPYC Rome",
        paragraphsEn: [
          "Nothing explains the economics of chiplet disaggregation faster than opening our two server die shots back to back: Intel's Skylake-SP XCC (28 cores on a colossal ~698 mm2 monolithic 14nm die) versus AMD's EPYC Rome MCM (8 tiny ~74 mm2 TSMC N7 compute chiplets surrounding one 416 mm2 mature 12nm I/O die).",
          "On a 300 mm wafer (usable area ~66,000 mm2), a 698 mm2 monolithic giant yields only about 76 gross die sites per wafer, and edge clipping wastes a massive fraction of silicon. Even at a very mature defect density of D0 = 0.09 defects/cm2 (alpha = 2), roughly 43% of those giant dies suffer at least one fatal defect before harvesting. Meanwhile AMD's 74 mm2 CCD packs over 800 gross dies onto a single 300 mm wafer with >93% defect-free yield, and the giant 416 mm2 I/O die sits on cheap, ultra-high-yield 12nm silicon."
        ],
        paragraphsZh: [
          "没有什么比并排对比本站收录的两张服务器原图更能阐释 Chiplet 经济学了：一边是 Intel Skylake-SP XCC（28 核集成在一颗约 698 mm2 的 14nm 巨无霸单芯片上），另一边是 AMD EPYC Rome（8 颗仅 74 mm2 的 TSMC N7 计算小芯片环绕一颗 416 mm2 的成熟 12nm I/O Die）。",
          "在 300 mm 晶圆上，698 mm2 巨芯每片只能切出约 76 颗毛芯片，圆周边缘浪费惊人；即便在非常成熟的缺陷密度 D0 = 0.09 defects/cm2（alpha = 2）下，仍有约 43% 的芯片至少命中一处缺陷。反观 AMD 74 mm2 的 CCD，单片晶圆可切出超过 800 颗且无缺陷良率超过 93%，而庞大但对密度不敏感的 416 mm2 I/O Die 则安放在极其廉价、良率极高的 12nm 产线上。"
        ],
        figure: {
          image: "assets/img/dieshots/intel_skylake_sp_xcc.jpg",
          captionEn: "Intel Skylake-SP XCC (~698 mm2 monolithic server die, Fritzchens Fritz, CC0). Approaches the 858 mm2 EUV/DUV reticle limit and illustrates severe wafer-edge utilization loss.",
          captionZh: "Intel Skylake-SP XCC（约 698 mm2 单芯片服务器处理器，Fritzchens Fritz，CC0）。逼近 858 mm2 光罩极限，直观展示了超大芯片的晶圆边缘利用率损耗。"
        }
      },
      {
        headingEn: "2. Why Giant 750-814 mm2 GPUs Still Survive: Clustering + Harvesting",
        headingZh: "2. 既然单芯片良率低，为何 750-814 mm2 的巨型 GPU 依然卖得动？",
        paragraphsEn: [
          "If you plug NVIDIA's GH100 (814 mm2) or GB202 (750 mm2) into the textbook Poisson model at D0 = 0.12 defects/cm2, defect-free yield collapses to 37%. Yet real foundries ship millions of Hopper and Blackwell dies. Two physical and architectural mechanisms rescue large GPUs.",
          "First, real fab defects are NOT uniformly random; dust particles, scratches, and slurry pits cluster spatially. Switching our Yield Simulator from Poisson to Negative Binomial (alpha = 1.5 to 3.0) immediately lifts predicted yield because multiple defects tend to kill the same unlucky die while leaving neighbors pristine. Second, GPUs are arrays of 144 to 192 identical SMs. NVIDIA ships GH100 with 132 of 144 SMs enabled (and GB202 RTX 5090 with 170 of 192 SMs), turning a single-SM defect from a scrapped USD 300 die into a fully sellable flagship."
        ],
        paragraphsZh: [
          "把 814 mm2 的 GH100 或 750 mm2 的 GB202 代入教科书里的泊松模型（D0 = 0.12），全无缺陷良率会惨跌至 37%。那为何 NVIDIA 仍能量产数百万颗超大单芯片 GPU？靠的是两大机制。",
          "第一，真实晶圆厂的缺陷并不均匀分布，颗粒污染与划痕高度空间聚类。在我们的晶圆良率仿真器中，将泊松模型切换为负二项模型（alpha = 1.5 至 3.0）后，良率立刻显著回升：因为多处缺陷往往集中摧毁同一颗倒霉的芯片，从而放过了周围的完好芯片。第二，GPU 由上百组高度重复的 SM 构成，通过屏蔽冗余 SM（例如 RTX 5090 仅开启 192 组中的 170 组），单点缺陷芯片无需报废，直接变成正常出货的旗舰产品。"
        ]
      },
      {
        headingEn: "3. 3D LogicFolding: The Exact Crossover Between Layer Shrink and Bonding Loss",
        headingZh: "3. 3D LogicFolding：分层微缩收益与键合损耗的精确盈亏平衡",
        paragraphsEn: [
          "What happens when you cannot shrink horizontally any further and instead fold one monolithic chip of area A vertically into N stacked layers of area A/N (such as 3D Logic-on-Logic or SRAM-on-Logic hybrid bonding)?",
          "Our LogicFolding Simulator models both sides of the equation. Splitting a die into N layers increases gross dies per wafer by more than N times (because smaller footprints lose far less area around the 300 mm wafer circumference) and raises individual die yield Y_layer. However, wafer-to-wafer (W2W) stacking multiplies layer defects together: Y_stack = (Y_layer)^N * (Y_bond)^(N-1). Under W2W stacking, bonding yields below ~96% quickly erase the wafer-edge savings. Switching to Known-Good-Die (KGD) Die-to-Wafer (D2W) bonding eliminates bad-die compounding, shifting the break-even entirely onto pick-and-place throughput and hybrid-bond alignment yield."
        ],
        paragraphsZh: [
          "当平面缩放逼近物理与光罩极限，将面积为 A 的单芯片垂直折叠为 N 层面积 A/N 的 3D 堆叠芯片（Logic-on-Logic 或 SRAM-on-Logic 混合键合）时，经济账该如何计算？",
          "InsightsLake 的 LogicFolding 模拟器同时量化了正反两股力量：将芯片拆分为 N 层后，更小的底面积大幅降低了 300 mm 晶圆边缘切割损耗，使单层有效芯片产出增幅超过 N 倍，且单层良率 Y_layer 上升；但在晶圆对晶圆（W2W）堆叠中，各层良率会连乘：Y_stack = (Y_layer)^N * (Y_bond)^(N-1)。一旦单次键合良率低于约 96%，叠加损耗就会迅速吞噬边缘收益。此时转向“先测好芯片再贴装”的 KGD（Die-to-Wafer）键合，才能避开坏片连坐，真正释放 3D 堆叠的成本潜力。"
        ],
        callout: {
          titleEn: "Watch the Reticle Stepper Cliff (26 mm x 33 mm)",
          titleZh: "切勿忽视光罩步进悬崖（26 mm x 33 mm）",
          bodyEn: "In our 300mm Wafer Yield Simulator, try widening a 12.8 mm die to 13.2 mm. Crossing half the 26 mm EUV/DUV scanner reticle field immediately halves the number of dies printed per exposure shot, spiking lithography cost per good die overnight even when raw wafer die count barely changes.",
          bodyZh: "在我们的 300mm 晶圆良率仿真器中，试着把芯片宽度从 12.8 mm 调到 13.2 mm：跨过 26 mm 光罩半宽的那一瞬间，单次曝光可印刷芯片数直接腰斩，即便整片晶圆的毛芯片数变化不大，单颗芯片的 EUV 光刻曝光成本也会瞬间翻倍。"
        }
      }
    ]
  }
];
