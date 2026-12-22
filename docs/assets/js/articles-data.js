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
            ["With L2", "Only L1 + private L2, or a cluster-shared L2 divided by its core count; tags and control logic included", "68% - 82%", "Comparing Apple/ARM large shared L2 vs x86 private L2 designs"],
            ["With L3", "With L2 + per-core L3 share. Chips without a CPU L3 (Apple, Qualcomm) stay at With L2; a system level cache is not counted", "100%", "True die cost per core when scaling to 8, 16, or 128 cores"]
          ],
          rowsZh: [
            ["Only L1 (纯核+L1)", "前端译码、分支预测、乱序调度、整数/浮点执行单元及 L1I/L1D（Lion Cove 含 L1.5）", "45% - 62%", "衡量纯微架构逻辑紧凑度与每平方毫米 IPC 效率"],
            ["With L2 (含 L2)", "Only L1 + 私有 L2（簇共享 L2 按簇内核心数均摊），均含标签与控制逻辑", "68% - 82%", "公平对比苹果/ARM 超大簇共享 L2 与 x86 私有 L2 策略"],
            ["With L3 (含 L3)", "With L2 + 每核分摊的 L3。没有 CPU L3 的芯片（苹果、高通）等于 With L2，系统级缓存不计入", "100%", "衡量扩展至 8 核、16 核乃至 128 核时的真实硅片成本"]
          ]
        }
      },
      {
        headingEn: "2. Three Surprising Inversions in Our 26-Core Dataset",
        headingZh: "2. 26 款核心实测中的三个反直觉反转",
        paragraphsEn: [
          "Pairing our three-boundary area measurements with David Huang's public-domain GCC 12 SPEC CPU 2017 single-thread database reveals striking reversals depending on which ring you inspect.",
          "First, Intel's Skymont E-core (TSMC N3B, Arrow Lake) is one of the raw area-efficiency leaders. Scoring 8.95 in SPECint2017 1T inside just 1.10 mm2 Only-L1, Skymont hits 8.14 SPECint/mm2, eclipsing Apple M4 P-core (4.41), Qualcomm Oryon-L (5.29), and its own sibling Lion Cove P-core (3.43). Even including its 1 MB share of cluster L2 (1.71 mm2), Skymont outperforms desktop Zen 3 and Raptor Cove P-cores on performance per square millimeter by more than 2x.",
          "Second, cache allocation reshapes the Apple vs x86 debate. On Only-L1, Apple M4 P-core (3.11 mm2, 13.7 SPECint) is 15% smaller than AMD Zen 5 (3.68 mm2, 12.6 SPECint). Once you step out to With-L2, Apple's 4 MB/core share of the cluster L2, tags included, adds 1.75 mm2 (total 4.85 mm2), whereas Zen 5's 1 MB private L2 adds only 1.02 mm2 (total 4.70 mm2), and the order flips. Step further to With-L3, and AMD's 4 MB/core L3 slice pushes Zen 5 back out to 6.71 mm2, while M4 has no L3 and stays at 4.85 mm2. The AMX / SME unit an Apple cluster shares is a separate block (2.39 mm2 on M4) and is not charged to any core."
        ],
        paragraphsZh: [
          "将三口径面积与 David Huang 公开的 GCC 12 SPEC CPU 2017 单核数据库结合后，不同统计口径下的排名会出现戏剧性反转。",
          "第一，Intel Skymont 小核（TSMC N3B，Arrow Lake）的原始面积效率位居前列。它在仅 1.10 mm2 的 Only-L1 面积内跑出 8.95 分 SPECint2017，单位面积性能高达 8.14 SPECint/mm2，超越 Apple M4 大核（4.41）、Qualcomm Oryon-L（5.29），约为同芯片 Lion Cove 大核（3.43）的 2.4 倍。即使计入 1 MB 共享 L2（1.71 mm2），它的面积效率仍是桌面 Zen 3 与 Raptor Cove 大核的 2 倍以上。",
          "第二，L2 与 L3 口径彻底改变了苹果与 x86 的面积差距观感。在 Only-L1 口径下，Apple M4 大核（3.11 mm2，13.7 分）比 AMD Zen 5（3.68 mm2，12.6 分）小 15%；但计入 L2 后，苹果每核分摊 4 MB 共享 L2（含标签）增加了 1.75 mm2（合计 4.85 mm2），而 Zen 5 的 1 MB 私有 L2 仅增加 1.02 mm2（合计 4.70 mm2），大小关系反转。再进一步计入 L3，AMD 每核 4 MB 的 L3 切片又将 Zen 5 推升至 6.71 mm2，而 M4 没有 L3，仍为 4.85 mm2。苹果簇内共用的 AMX / SME 是独立模块（M4 上为 2.39 mm2），不计入任何核心。"
        ],
        figure: {
          image: "assets/img/dieshots/apple_m1_poly.jpg",
          captionEn: "Apple M1 (TSMC N5, 123 mm2) polysilicon die shot by Fritzchens Fritz (CC0). Notice how the shared 12 MB L2 SRAM block sitting between the four Firestorm P-cores consumes nearly as much silicon as two full execution cores.",
          captionZh: "Apple M1（TSMC N5，123 mm2）多晶硅显微图（Fritzchens Fritz，CC0）。可以直观看到四颗 Firestorm 大核中间夹着的 12 MB 共享 L2 SRAM 区块，其占地几乎相当于两颗完整执行核心。"
        }
      },
      {
        headingEn: "3. Same Foundry Node, 35% Smaller Core: The Standard-Cell Library Lever",
        headingZh: "3. 同制程同 IPC 缩小 35%：标准单元库与频率目标的杠杆效应",
        paragraphsEn: [
          "Many observers assume die area shrinks only when you buy a more expensive process node. AMD's Zen 4 vs Zen 4c (both on TSMC N5) and Zen 5 vs Zen 5c (both on TSMC N4P) disprove that myth with laboratory precision. AMD officially disclosed Zen 4 at 3.84 mm2 With-L2 and Zen 4c at 2.48 mm2 With-L2 on the exact same TSMC N5 process: a 35.4% area reduction with identical ISA, full SMT, and identical IPC.",
          "How is that possible without changing lithography? Desktop P-cores (Zen 4/5, Raptor Cove) are synthesized with taller high-performance (HP) standard cells, wider fin counts, and looser routing tracks so critical paths can hit 5.5 to 5.8 GHz. By accepting a 3.3 GHz ceiling, Zen 4c and Zen 5c switch to short-track high-density (HD) cells and denser SRAM bitcells, trading top-end clock voltage for massive multi-core density. You can see the exact same trade-off inside our 13900K die shot: four Intel 7 Gracemont E-cores plus 4 MB L2 fit inside the footprint of a single Raptor Cove P-core (10.11 mm2 With-L3)."
        ],
        paragraphsZh: [
          "许多人以为缩小核心面积只能靠花重金升级下一代制程。AMD 在同一颗 TSMC N5 节点上推出的 Zen 4 与 Zen 4c（以及 N4P 上的 Zen 5 与 Zen 5c）以教科书般的对比打破了这一误区：AMD 官方数据显示，同样保留完整指令集、SMT 超线程与相同 IPC，Zen 4c 含 L2 面积仅 2.48 mm2，相比 Zen 4 的 3.84 mm2 整整缩小了 35.4%。",
          "不换光刻工艺如何做到？因为桌面高频大核（Zen 4/5、Raptor Cove）必须使用更高的 HP 高性能标准单元库、更多鳍片和宽松布线来冲击 5.5 至 5.8 GHz；而 Zen 4c/5c 主动将频率天花板设在约 3.3 GHz，全面改用紧凑型 HD 高密单元库和高密 SRAM，用极限主频换取惊人的多核密度。在我们收录的 Intel 13900K 标注原图中也能看到同一物理规律：4 颗 Gracemont 小核加 4 MB L2 的总面积不超过 1 颗 5.8 GHz Raptor Cove 大核（含 L3 达 10.11 mm2）。"
        ]
      },
      {
        headingEn: "4. Iso-Node Normalization: Separating Architecture from Process Privilege",
        headingZh: "4. 同工艺归一化（Iso-Node）：剥离制程红利看清纯微架构实力",
        paragraphsEn: [
          "Comparing a TSMC N4P core (146 MTr/mm2, Zen 5) or a 12nm-class core (36 MTr/mm2, Loongson LA664) directly against a TSMC N3E/N3P flagship (215.6 to 224.6 MTr/mm2, Apple M4/M5) mixes microarchitecture with foundry density. In our CPU PPA Lab, enabling Iso-Node Normalization scales each core's effective area by its process node logic density relative to TSMC N3E (215.6 MTr/mm2).",
          "Once iso-node normalized, AMD Zen 5's Only-L1 footprint drops from 3.68 mm2 to an equivalent 2.71 mm2, yielding 4.66 normalized SPECint/mm2, slightly ahead of Apple M4 (4.41) and well ahead of Intel Lion Cove (3.34 normalized). Even more remarkably, Loongson LA664 (3A6000) running on mature 12nm-class silicon drops from 4.80 mm2 raw to ~0.92 mm2 normalized Only-L1, proving its 6-wide LoongArch execution engine is surprisingly efficient once you strip away the 6x process density penalty."
        ],
        paragraphsZh: [
          "把 TSMC N4P 的 Zen 5（逻辑密度 146 MTr/mm2）或成熟 12nm 级工艺的龙芯 LA664（约 36 MTr/mm2）直接与 TSMC N3E/N3P 的 Apple M4/M5（215.6 至 224.6 MTr/mm2）比原始面积，本质上把代工厂的制程红利混进了微架构评价中。在 InsightsLake 的 CPU PPA 实验室中，开启“同工艺归一化”即可按各节点的标准逻辑密度统一折算到 TSMC N3E（215.6 MTr/mm2）基准。",
          "完成归一化后，AMD Zen 5 的等效 Only-L1 面积从 3.68 mm2 降至 2.71 mm2，归一化面积效率为 4.66 SPECint/mm2，略高于 Apple M4（4.41），并明显领先 N3B 上的 Intel Lion Cove（归一化 3.34）。更令人惊讶的是龙芯 LA664（3A6000），在剔除约 6 倍的制程代差后，其 6 发射执行引擎等效 Only-L1 面积仅约 0.92 mm2，展现了成熟工艺下扎实的微架构功底。"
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
    excerptZh: "实测多代芯片的 PCIe、DDR、LPDDR、GDDR 与 HBM3 物理层面积后，我们发现高速模拟电路正在吞噬先进工艺红利：同样 5nm 升级 LPDDR5 面积增加 50%，而 HBM3 凭硅中介层实现近 10 倍每 bit 密度优势。",
    relatedLinks: [
      { labelEn: "Explore GPU & IP Block Measurements", labelZh: "浏览全部 GPU 与高速 IP 实测数据", href: "silicon.html" },
      { labelEn: "Measure Matisse 12nm cIOD Die Shot", labelZh: "在交互标尺中查看 Matisse cIOD 原图", href: "dieshots.html#amd_zen2_matisse_iod_ir" }
    ],
    sections: [
      {
        headingEn: "1. Logic Shrinks 3.5x; Your Memory PHY Barely Moves",
        headingZh: "1. 逻辑密度暴涨 3.5 倍，内存与 PCIe 面积却几乎纹丝不动",
        paragraphsEn: [
          "Look closely at our infrared die shot of AMD's Matisse 12nm client I/O die (125 mm2, GF 12LP). Nearly 25% of the die area is consumed by just two blocks: dual-channel DDR4 (19.3 mm2, 0.151 mm2/bit) and the PHYs of 24 PCIe 4.0 lanes (11.4 mm2, 0.48 mm2/lane).",
          "Three years later, AMD moved its desktop I/O die to TSMC N6 for Ryzen 7000/9000 (Raphael / Granite Ridge cIOD, 122 mm2). TSMC N6 delivers roughly 3.5x higher logic transistor density than GlobalFoundries 12LP. Yet the dual-channel DDR5 PHY + controller occupies 21.6 mm2 (11% larger than 12nm DDR4!), and PCIe 5.0 x28 occupies 11.1 mm2 (0.40 mm2/lane). Moving down two full foundry generations barely moved the needle on I/O area."
        ],
        paragraphsZh: [
          "仔细观察本站收录的 AMD Matisse 12nm 桌面 I/O Die（125 mm2，GF 12LP）红外原图：整颗芯片近 25% 的面积仅被两个模块占据，分别是双通道 DDR4（19.3 mm2，0.151 mm2/bit）和 24 通道 PCIe 4.0 PHY（11.4 mm2，0.48 mm2/lane）。",
          "三年后，AMD 在锐龙 7000/9000 上将桌面 I/O Die 升级至 TSMC N6（122 mm2），标准逻辑晶体管密度暴涨了约 3.5 倍。然而升级到双通道 DDR5 后，内存子系统面积反而达到 21.6 mm2（比 12nm DDR4 还大 11%！），28 通道 PCIe 5.0 依然占据 11.1 mm2（0.40 mm2/lane）。跨越两代半光刻工艺，高速 I/O 的物理占地几乎停滞不前。"
        ]
      },
      {
        headingEn: "2. The Smoking Guns: Apple M1 to M2 (+43%) and Intel PCIe Gen4 vs Gen5 (+37%)",
        headingZh: "2. 两大铁证：Apple M1 到 M2 内存 PHY 增大 43%，同芯片 PCIe 5.0 膨胀 37%",
        paragraphsEn: [
          "Why does high-speed I/O resist Moore's Law? Because ESD protection diodes, bond pad pitches, inductors, PLL oscillators, and high-voltage line drivers are governed by board capacitance and signal-to-noise physics rather than gate length. Worse still, every time data rates double, equalization circuits (CTLE, DFE, PAM3/PAM4 ADCs) actually grow larger.",
          "Two controlled experiments on identical process nodes prove this conclusively. On Intel's Alder Lake / Raptor Lake (Intel 7), PCIe 4.0 x8 and PCIe 5.0 x8 PHYs sit side by side on the same silicon: jumping from 16 GT/s to 32 GT/s expands PHY area from 1.81 mm2 (0.23 mm2/lane) to 2.47 mm2 (0.31 mm2/lane), a +37% silicon tax with zero node change. Even more dramatic, when Apple upgraded from 128-bit LPDDR4X-4266 on M1 (TSMC N5, 10.2 mm2) to 128-bit LPDDR5-6400 on M2 (TSMC N5P, 14.6 mm2 with its control strip), the memory PHY grew by +43%! Moving all the way to TSMC N3E on Apple M4 only trimmed LPDDR5X-7500 back down to 12.1 mm2."
        ],
        paragraphsZh: [
          "高速接口为何对摩尔定律免疫？因为静电保护（ESD）二极管、焊盘间距、片上电感、锁相环（PLL）和长距驱动晶体管受制于主板电容与信噪比物理法则，而非逻辑栅长。更糟糕的是，每当传输速率翻倍，均衡器（CTLE、DFE）和 PAM3/PAM4 模数转换器的复杂性反而会让面积逆势膨胀。",
          "两组同工艺对照实验给出了铁证：在 Intel 7 工艺的 Alder/Raptor Lake 同一颗芯片上，并排摆放的 PCIe 5.0 x8 PHY（2.47 mm2，0.31 mm2/lane）比 PCIe 4.0 x8 PHY（1.81 mm2，0.23 mm2/lane）足足大出 37%；而苹果在几乎相同的 5nm 工艺上，将 M1 的 128-bit LPDDR4X（10.2 mm2）升级为 M2 的 128-bit LPDDR5（含控制条带 14.6 mm2），内存 PHY 面积增大了 43%！即便两年后换用 TSMC N3E 打造 M4，128-bit LPDDR5X 也仅回落到 12.1 mm2。"
        ],
        table: {
          headersEn: ["Memory Interface", "Reference Silicon & Node", "Total Area", "Area per Data Bit", "Area per 100 GB/s"],
          headersZh: ["内存 / 显存接口", "代表芯片与工艺", "子系统总面积", "每 bit 面积效率", "每 100 GB/s 面积"],
          rowsEn: [
            ["DDR4 (128-bit DIMM)", "AMD Matisse cIOD (GF 12LP)", "19.3 mm2", "0.151 mm2/bit", "~37.8 mm2"],
            ["DDR5 (768-bit Server)", "AMD EPYC Genoa sIOD (TSMC N6)", "106.0 mm2", "0.138 mm2/bit", "~23.0 mm2"],
            ["LPDDR4X (128-bit PoP, PHY only)", "Apple M1 (TSMC N5)", "10.2 mm2", "0.080 mm2/bit", "15.0 mm2"],
            ["LPDDR5X (128-bit PoP, PHY only)", "Apple M4 (TSMC N3E)", "12.1 mm2", "0.095 mm2/bit", "10.1 mm2"],
            ["GDDR6X PAM4 (384-bit, PHY only)", "NVIDIA AD102 (TSMC 4N)", "77.0 mm2", "0.200 mm2/bit", "7.6 mm2"],
            ["GDDR7 PAM3 (512-bit, PHY only)", "NVIDIA GB202 (TSMC 4N)", "108.9 mm2", "0.213 mm2/bit", "6.1 mm2"],
            ["HBM3 (1024-bit / stack)", "NVIDIA GH100 (TSMC 4N)", "12.3 mm2 / stack", "0.012 mm2/bit", "~1.54 - 2.20 mm2"]
          ],
          rowsZh: [
            ["DDR4（128-bit 插槽）", "AMD Matisse cIOD (GF 12LP)", "19.3 mm2", "0.151 mm2/bit", "约 37.8 mm2"],
            ["DDR5（768-bit 服务器）", "AMD EPYC Genoa sIOD (TSMC N6)", "106.0 mm2", "0.138 mm2/bit", "约 23.0 mm2"],
            ["LPDDR4X（128-bit 封装内，仅 PHY）", "Apple M1 (TSMC N5)", "10.2 mm2", "0.080 mm2/bit", "15.0 mm2"],
            ["LPDDR5X（128-bit 封装内，仅 PHY）", "Apple M4 (TSMC N3E)", "12.1 mm2", "0.095 mm2/bit", "10.1 mm2"],
            ["GDDR6X PAM4（384-bit，仅 PHY）", "NVIDIA AD102 (TSMC 4N)", "77.0 mm2", "0.200 mm2/bit", "7.6 mm2"],
            ["GDDR7 PAM3（512-bit，仅 PHY）", "NVIDIA GB202 (TSMC 4N)", "108.9 mm2", "0.213 mm2/bit", "6.1 mm2"],
            ["HBM3（单堆栈 1024-bit）", "NVIDIA GH100 (TSMC 4N)", "12.3 mm2 / 堆栈", "0.012 mm2/bit", "约 1.54 - 2.20 mm2"]
          ]
        }
      },
      {
        headingEn: "3. Why HBM3 Achieves 10x Higher Bit Density (and Why CoWoS Rules AI)",
        headingZh: "3. 为何 HBM3 每 bit 面积效率高达 10 倍，并统治了 AI 算力芯片",
        paragraphsEn: [
          "Look at the bottom row of that table. Every other memory interface sits between 0.080 and 0.213 mm2 per data bit. Then HBM3 drops off a cliff to 0.012 mm2/bit on NVIDIA GH100 (12.3 mm2 for a massive 1024-bit stack!) and 0.0145 mm2/bit on AMD MI300X's 6nm I/O die. That is roughly 10x or more denser per bit than DDR5 or GDDR6X.",
          "The secret is purely physical: by mounting HBM stacks millimeters away from the GPU on a CoWoS silicon interposer with micro-bumps (visible in our local NVIDIA GP100 CoWoS and AMD Vega 10 interposer die shots), channel length shrinks by 50x, capacitance collapses, and each pin only needs to run at a relaxed 5 to 9 Gbps instead of GDDR7's frantic 28 Gbps PAM3. You replace gigantic analog transceivers with ultra-wide, low-voltage parallel wires."
        ],
        paragraphsZh: [
          "请重点看表格最后一行：几乎所有走主板的内存/显存接口都落在 0.080 至 0.213 mm2/bit 区间，唯独 HBM3 断崖式跌至 0.012 mm2/bit（NVIDIA GH100 单颗 1024-bit 堆栈 PHY 加控制器仅 12.3 mm2！）与 0.0145 mm2/bit（AMD MI300X 6nm 基底），每 bit 面积效率达到 DDR5 和 GDDR6X 的约 10 倍甚至更高。",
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
          "The exact same physics cliff explains modern die-to-die (D2D) interconnects. Over a silicon interposer or silicon bridge, UCIe Advanced Package (0.85 mm2/Tbps) and Apple UltraFusion (0.73 mm2/Tbps across 2.5 TB/s) make splitting a chip almost free in silicon area. Drop down to a cheap organic package substrate (AMD GMI3 on Zen 4/5 CCDs), and area cost jumps about 5x to 4.36 mm2/Tbps. Cross onto a server PCB (NVIDIA NVLink 4.0 long-reach 100G PAM4), and 900 GB/s demands 34 mm2 of silicon (4.72 mm2/Tbps).",
          "Put it all together and the industry's roadmap becomes crystal clear: putting PCIe 5.0 and DDR5 on a 3nm or 2nm wafer is throwing away USD 20,000+ wafer area on analog pads that do not scale. Moving I/O to cheap N6 chiplets (AMD Ryzen/EPYC, Intel Arrow Lake/Lunar Lake) while reserving CoWoS/UCIe for compute and HBM is the only way forward."
        ],
        paragraphsZh: [
          "完全相同的物理悬崖也出现在芯片间互连（D2D）领域：基于硅中介层或硅桥的 UCIe 先进封装（0.85 mm2/Tbps）和 Apple UltraFusion（0.73 mm2/Tbps，2.5 TB/s 带宽）几乎不占什么硅片面积；降级到廉价有机封装基板（AMD Zen 4/5 CCD 的 GMI3）后，单位带宽面积开销立刻升至约 5 倍，达 4.36 mm2/Tbps；跨主板长距走线的 NVIDIA NVLink 4.0（100G PAM4）为了 900 GB/s 带宽更是消耗了整整 34 mm2（4.72 mm2/Tbps）。",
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
          "Put three of our local NVIDIA die shots side by side in the Die Shot Gallery: TU104 (TSMC 12FFN, 545 mm2), GA102 (Samsung 8N, 642 mm2), and AD102 (TSMC 4N, 616 mm2). You do not need a datasheet to spot the single biggest architectural pivot in modern gaming GPUs.",
          "In TU104 and GA102, the center vertical spine between left and right GPC halves is a thin strip housing just 4 to 6 MB of L2 cache. In AD102 (RTX 4090), that central spine explodes into a gleaming, hyper-regular checkerboard wall of SRAM: 96 MB of L2 cache occupying roughly 36 mm2 (~6% of the entire die)! By jumping from Samsung 8N to TSMC 4N, NVIDIA shrank each SM from 3.83 mm2 down to 1.92 mm2 (-50%), packed 144 SMs instead of 84 into a smaller die, and spent the leftover budget on a 16x larger L2 to avoid widening the expensive 384-bit GDDR6X bus."
        ],
        paragraphsZh: [
          "把本站收录的三张 NVIDIA 真实 Die Shot 并排打开：TU104（TSMC 12FFN，545 mm2）、GA102（Samsung 8N，642 mm2）与 AD102（TSMC 4N，616 mm2）。你甚至不需要翻规格表，仅凭肉眼就能看到现代 GPU 最剧烈的一次架构转向。",
          "在 TU104 和 GA102 上，左右两组 GPC 阵营中间只隔着一条窄窄的通道，里面塞着 4 至 6 MB 的 L2 缓存；到了 AD102（RTX 4090），中央脊柱彻底膨胀成一整片规则闪亮的巨型 SRAM 棋盘阵：高达 96 MB 的 L2 缓存独占约 36 mm2！依托从三星 8N 跨向 TSMC 4N 的密度飞跃，NVIDIA 将单组 SM 面积从 3.83 mm2 猛压缩至 1.92 mm2（-50%），在更小的芯片内塞进 144 组 SM，并把省下的硅片面积豪掷在 16 倍容量的 L2 缓存上，以此省去了加宽显存位宽的巨额成本。"
        ],
        figure: {
          image: "assets/img/dieshots/nvidia_tu104_rtx2080.jpg",
          captionEn: "NVIDIA TU104 (TSMC 12FFN, 545 mm2) polysilicon die shot (Fritzchens Fritz, CC0). First generation to integrate dedicated RT and Tensor cores inside each 5.35 mm2 SM.",
          captionZh: "NVIDIA TU104（TSMC 12FFN，545 mm2）多晶硅原图（Fritzchens Fritz，CC0）。初代在每组 5.35 mm2 的 SM 内塞入专用光追与张量核。"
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
          "Measuring non-traditional GPUs exposes how heavily dedicated matrix hardware influences compute-unit size. An Apple M4 AGX GPU core occupies 2.76 mm2 on TSMC N3E (packing 128 FP32 ALUs, hardware RT, and Dynamic Caching SRAM inside a tile-based deferred renderer), larger than NVIDIA AD102's 1.92 mm2 SM on 4N with the same FP32 ALU count. By contrast, Intel's Battlemage BMG-G21 (Arc B580, TSMC N5) spends 5.65 mm2 per Xe2-Core because every Xe2-Core integrates wide SIMD16 vector pipes alongside massive 2048-bit XMX systolic matrix arrays designed for XeSS and local AI inference."
        ],
        paragraphsZh: [
          "横向测量其他 GPU 架构能直观看出专用矩阵阵列对面积账本的影响：Apple M4 单核 AGX GPU 在 TSMC N3E 上约 2.76 mm2（集成 128 个 FP32 ALU、硬件光追与动态缓存），大于 FP32 ALU 数量相同的 NVIDIA AD102 单组 SM（1.92 mm2）；而 Intel Battlemage BMG-G21（Arc B580，TSMC N5）的单组 Xe2-Core 面积高达 5.65 mm2，原因正是每组 Xe2 内部都塞进了宽大的 SIMD16 向量管线与 2048-bit XMX 矩阵脉动阵列。"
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
          "If you plug NVIDIA's GH100 (814 mm2) or GB202 (762 mm2) into the textbook Poisson model at D0 = 0.12 defects/cm2, defect-free yield collapses to 37%. Yet real foundries ship millions of Hopper and Blackwell dies. Two physical and architectural mechanisms rescue large GPUs.",
          "First, real fab defects are NOT uniformly random; dust particles, scratches, and slurry pits cluster spatially. Switching our Yield Simulator from Poisson to Negative Binomial (alpha = 1.5 to 3.0) immediately lifts predicted yield because multiple defects tend to kill the same unlucky die while leaving neighbors pristine. Second, GPUs are arrays of 144 to 192 identical SMs. NVIDIA ships GH100 with 132 of 144 SMs enabled (and GB202 RTX 5090 with 170 of 192 SMs), turning a single-SM defect from a scrapped USD 300 die into a fully sellable flagship."
        ],
        paragraphsZh: [
          "把 814 mm2 的 GH100 或 762 mm2 的 GB202 代入教科书里的泊松模型（D0 = 0.12），全无缺陷良率会惨跌至 37%。那为何 NVIDIA 仍能量产数百万颗超大单芯片 GPU？靠的是两大机制。",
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
  },
  {
    slug: "arm-backend-wars-xring-o1-o3",
    category: "ppa",
    categoryLabelEn: "CPU PPA & Backend",
    categoryLabelZh: "CPU PPA 与后端设计",
    date: "2026-04-14",
    readTimeMin: 8,
    featured: true,
    coverImage: "assets/img/dieshots/kurnal_xiaomi_xring_o3.webp",
    coverCredit: "Xiaomi XRING O3 (TSMC N3P, 138.3 mm2) annotated die shot by Kurnal Insights",
    titleEn: "ARM Reference Core Backend Wars: Why Xiaomi XRING O3 (4.35 GHz C1-Ultra) & O1 Lead the Same ARM IP",
    titleZh: "ARM 公版核的后端暗战：为何同为 C1-Ultra / X925，小米玄戒 O3 与 O1 能跑出公版巅峰？",
    excerptEn: "Side-by-side die-shot and multi-SPEC proof showing how custom physical implementation, clock-tree hardening, and L2/L3 cache sizing make Xiaomi XRING O3 (4.35 GHz C1-Ultra), MediaTek Dimensity 9500, Samsung Exynos 2600, and NVIDIA GB10 diverge by over 20% on identical ARM RTL.",
    excerptZh: "结合玄戒 O3、玄戒 O1、天玑 9500、Exynos 2600 与 NVIDIA GB10 真实 Die Shot 与 SPEC 实测数据，拆解同一套 ARM 公版 RTL 在不同厂商后端布局、时钟树与缓存子系统下高达 20% 以上的真实性能分化。",
    relatedLinks: [
      { labelEn: "Compare ARM Backends in PPA Lab", labelZh: "在 PPA 实验室对比全部 ARM 后端实现", href: "ppa.html" },
      { labelEn: "Inspect Xiaomi XRING O3 Die Shot", labelZh: "查看小米玄戒 O3 高清实拍图", href: "dieshots.html#kurnal_xiaomi_xring_o3" }
    ],
    sections: [
      {
        headingEn: "1. Identical RTL, Wildly Different Silicon: The Backend Reality",
        headingZh: "1. 同一份公版 RTL，截然不同的物理硅片",
        paragraphsEn: [
          "A common myth in mobile chip discussions is that every SoC licensing the same ARM Cortex-X or C1-Ultra core delivers identical CPU performance per gigahertz. Our multi-source die-shot measurements and SPEC 2017/2026 database dismantle that assumption immediately.",
          "Licensing ARM RTL only gives a design team the logical blueprint. Turning RTL into shipping silicon requires thousands of physical-design decisions: standard-cell track height (high-performance vs high-density libraries), custom register-file and SRAM compiler selection, critical-path manual placement, clock-tree skew budgeting, voltage droop margins, and L2/L3/SLC fabric latency. On identical ARM Cortex-X925 and C1-Ultra cores, those backend choices separate top implementations from conservative ones by over 20% in peak single-core score and more than 10% in IPC."
        ],
        paragraphsZh: [
          "在芯片评测圈一直流传着一个误区：只要大家买的都是同一代 ARM 公版大核（如 Cortex-X925 或 C1-Ultra），单核性能应该大差不差。但把 InsightsLake 收录的多颗真实 Die Shot 与 SPEC 2017/2026 数据并列，这个神话立刻不攻自破。",
          "向 ARM 购买授权拿到的只是逻辑级 RTL，要把 RTL 变成量产硅片，各家后端团队必须在标准单元库高度、定制 SRAM 编译器、关键路径手工摆位、时钟树偏斜、电压裕度以及 L2/L3/SLC 总线延迟上做出数千项权衡。在同款公版核心上，这些物理后端差异足以拉开超过 20% 的绝对单核得分与 10% 以上的同频 IPC 差距。"
        ],
        table: {
          headersEn: ["Chip & ARM Core", "Node", "Clock", "Only L1 / With L3", "SPECint17 (IPC)", "SPEC26 Int"],
          headersZh: ["芯片与公版核", "制程", "频率", "Only L1 / With L3", "SPECint17 (IPC)", "SPEC26 Int"],
          rowsEn: [
            ["Xiaomi XRING O3 (C1-Ultra)", "TSMC N3P", "4.35 GHz", "2.00 / 3.64 mm2", "~13.85 (3.18/GHz)", "--"],
            ["MediaTek Dimensity 9500 (C1-Ultra)", "TSMC N3P", "4.21 GHz", "2.06 / 4.02 mm2", "~13.10 (3.11/GHz)", "--"],
            ["Samsung Exynos 2600 (C1-Ultra)", "Samsung SF2", "3.80 GHz", "2.10 / 4.59 mm2", "11.90 (3.13/GHz)", "--"],
            ["Xiaomi XRING O1 Peak (X925)", "TSMC N3E", "3.90 GHz", "1.63 / 3.42 mm2", "~12.25 (3.14/GHz)", "--"],
            ["NVIDIA GB10 16M Cluster (X925)", "TSMC N3E", "3.90 GHz", "2.28 / 4.54 mm2", "12.00 (3.08/GHz)", "6.67"],
            ["NVIDIA GB10 8M Cluster (X925)", "TSMC N3E", "3.90 GHz", "2.22 / 3.76 mm2", "11.10 (2.85/GHz)", "6.23"]
          ],
          rowsZh: [
            ["小米玄戒 O3 (C1-Ultra)", "TSMC N3P", "4.35 GHz", "2.00 / 3.64 mm2", "~13.85 (3.18/GHz)", "--"],
            ["联发科天玑 9500 (C1-Ultra)", "TSMC N3P", "4.21 GHz", "2.06 / 4.02 mm2", "~13.10 (3.11/GHz)", "--"],
            ["三星 Exynos 2600 (C1-Ultra)", "Samsung SF2", "3.80 GHz", "2.10 / 4.59 mm2", "11.90 (3.13/GHz)", "--"],
            ["小米玄戒 O1 峰值 (X925)", "TSMC N3E", "3.90 GHz", "1.63 / 3.42 mm2", "~12.25 (3.14/GHz)", "--"],
            ["NVIDIA GB10 16M 簇 (X925)", "TSMC N3E", "3.90 GHz", "2.28 / 4.54 mm2", "12.00 (3.08/GHz)", "6.67"],
            ["NVIDIA GB10 8M 簇 (X925)", "TSMC N3E", "3.90 GHz", "2.22 / 3.76 mm2", "11.10 (2.85/GHz)", "6.23"]
          ]
        }
      },
      {
        headingEn: "2. Inside Xiaomi XRING O3 vs Exynos 2600 on Real Silicon",
        headingZh: "2. 显微对照：小米玄戒 O3 对比三星 Exynos 2600",
        paragraphsEn: [
          "Open our Bounding-Box Verifier in the CPU PPA Lab on both Xiaomi XRING O3 (TSMC N3P, 138.3 mm2) and Samsung Exynos 2600 (Samsung SF2 2nm, 141.2 mm2). On XRING O3, Xiaomi invests generously in dual C1-Ultra prime cores clocked up to 4.35 GHz backed by 2 MB private L2 per prime core, a full 16 MB L3 cluster, and 16 MB SLC. That high-frequency physical closure pushes XRING O3 to an estimated 13.85 SPECint2017 (~3.18/GHz), leading all licensed ARM backends.",
          "Exynos 2600 takes a markedly different strategy on Samsung's 2nm GAA SF2 node: Samsung gives its single C1-Ultra an even larger 3 MB private L2 plus 16 MB L3 and 24 MB SLC, hitting an equally stellar 3.13 SPECint/GHz IPC, while capping frequency at 3.80 GHz to hold single-core power near 5.1W. Meanwhile, NVIDIA's GB10 provides the cleanest controlled experiment on Earth: its 16 MB-L3 X925 cluster beats its own 8 MB-L3 X925 cluster on the exact same die by +8.1% (12.0 vs 11.1) at identical 3.90 GHz clocks!"
        ],
        paragraphsZh: [
          "在 CPU PPA 实验室分别点击玄戒 O3（TSMC N3P，138.3 mm2）与三星 Exynos 2600（Samsung SF2 2nm，141.2 mm2）的“核框选”按钮，可以看到截然不同的物理取舍：小米为两颗 C1-Ultra 超大核配齐了每核 2 MB 私有 L2、16 MB 共享 L3 与 16 MB SLC，并通过激进的时序收敛将频率拉到 4.35 GHz，以约 13.85 分（估算）稳坐公版 ARM 性能王座。",
          "三星 Exynos 2600 则在自家 2nm GAA SF2 上走了另一条路：给单颗 C1-Ultra 豪配 3 MB 超大私有 L2 与 24 MB SLC，换来同样顶尖的 3.13/GHz 同频效率，同时将频率收敛在 3.80 GHz 以换取约 5.1W 的优异功耗。而 NVIDIA GB10 更是送上了芯片史上最纯粹的对照实验：同一颗硅片上，挂 16 MB L3 的 X925 簇在同频 3.90 GHz 下直接领先隔壁 8 MB L3 簇 8.1%！"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_samsung_e2600.webp",
          captionEn: "Samsung Exynos 2600 (Samsung SF2 2nm, 141.2 mm2, Kurnal Insights). Notice the massive 3 MB private L2 sitting directly above the C1-Ultra prime core and the 24 MB SLC slab to the left.",
          captionZh: "三星 Exynos 2600（SF2 2nm，141.2 mm2，Kurnal 标注图）。右上 C1-Ultra 超大核上方紧邻 3 MB 私有 L2，左侧铺开大片 24 MB SLC。"
        }
      },
      {
        headingEn: "3. Why InsightsLake Charts Default to Best-Per-Arch While Computing Everything",
        headingZh: "3. 为何本站全量计算全部后端，却默认按“各微架构最优”绘图？",
        paragraphsEn: [
          "Comparing a conservative mobile backend (such as Tensor G4's Cortex-X4 or an underclocked 8 MB-L3 cluster) directly against a desktop-class Apple or AMD core falsely blames the ARM microarchitecture for a chipmaker's cache or thermal budget. That is why InsightsLake computes all 65 backend and cache variants in the matrix below the scatter plot while defaulting the chart view to Best / Arch (with one-click switching to Best / Vendor or All Variants)."
        ],
        paragraphsZh: [
          "如果把一颗受限于手机散热、砍半缓存的保守后端（如 Tensor G4 的 X4 或低频小 L3 簇）直接拿去和桌面满血核心对比，就会把芯片厂的缓存与成本取舍误判成 ARM 微架构本身的短板。这正是 InsightsLake 的设计原则：下表 65 款变体全量计算公开可查，而上方散点图默认呈现各微架构最强代表（也可随时一键切换为“各厂商最优”或“全部变体”）。"
        ]
      }
    ]
  },
  {
    slug: "amd-bulldozer-to-zen5-and-dense-cores",
    category: "ppa",
    categoryLabelEn: "AMD Architecture & CCD",
    categoryLabelZh: "AMD 架构与 CCD 演进",
    date: "2026-04-16",
    readTimeMin: 9,
    featured: true,
    coverImage: "assets/img/dieshots/kurnal_amd_phoenix2.webp",
    coverCredit: "AMD Phoenix 2 (2x Zen 4 + 4x Zen 4c, TSMC N4, 136 mm2) by Kurnal Insights",
    titleEn: "From \"Construction Equipment\" to Zen 4c/5c: 15 Years of AMD Core Density & CCD Evolution",
    titleZh: "从“推土机/挖掘机”农具时代到 Zen 4c/5c：15 年 AMD 核心密度与 CCD 硅片演进史",
    excerptEn: "Comparing our newly audited Bulldozer Interlagos and Excavator Bristol Ridge die shots against Zen 2, Zen 4 Raphael, Zen 4c Bergamo/Phoenix 2, and Zen 5 Granite Ridge reveals how AMD finally solved high-density multi-core without sacrificing IPC.",
    excerptZh: "对比本站新收录的推土机 Interlagos、挖掘机 Bristol Ridge 与 Zen 2/4/4c/5/5c 实拍原图，彻底厘清 AMD 农具时代 CMT 共享模块的教训、Zen 4c 双源面积出处，以及高密核如何实现“缩面积不缩 IPC”。",
    relatedLinks: [
      { labelEn: "Verify Zen 4c Bounding Box in PPA Lab", labelZh: "在 PPA 实验室核验 Zen 4c 框选边界", href: "ppa.html" },
      { labelEn: "Browse AMD Die Shots (K7 to Zen 5)", labelZh: "浏览 AMD 全系实拍（K7 至 Zen 5）", href: "dieshots.html" }
    ],
    sections: [
      {
        headingEn: "1. The \"Construction Equipment\" Bet (Bulldozer to Excavator): Sharing Hardware to Save Area",
        headingZh: "1. “农具时代”的豪赌（推土机至挖掘机）：靠砍共享单元硬抠面积",
        paragraphsEn: [
          "Between 2011 and 2016, AMD's Bulldozer, Piledriver, Steamroller, and Excavator family (affectionately nicknamed the \"construction equipment\" era) attempted to win server and desktop throughput through Clustered Multi-Threading (CMT). Instead of building two independent cores, a Bulldozer module jammed two narrow integer clusters behind one shared front-end decoder and one shared 256-bit floating-point unit.",
          "Look at our newly added Opteron 6212 Interlagos (32nm SOI, 315 mm2) and Bristol Ridge Excavator (28nm, 250 mm2) die shots: each dual-thread module was indeed more compact than two full cores, and Excavator later shrank module area by ~23% via high-density standard-cell libraries (the very seed of AMD's future Zen 4c trick!). Yet sharing front-end decode and FPU resources throttled single-thread IPC so severely that Intel's Sandy Bridge and Haswell outran Bulldozer by 40% to 60% per clock."
        ],
        paragraphsZh: [
          "2011 至 2016 年间，AMD 推土机（Bulldozer）、打桩机、压路机与挖掘机（Excavator）四代“农具”架构尝试用模块化集群多线程（CMT）以小博大：把两组较窄的整数执行簇绑在一起，共享一套前端解码器与浮点运算单元，试图以更小面积塞进更多核心。",
          "打开本站新收录的 32nm Opteron 6212 Interlagos 与 28nm 挖掘机 Bristol Ridge 实拍图可以看到，挖掘机其实已经率先引入了高密单元库（将模块面积一口气缩小约 23%，这正是十年后 Zen 4c 思路的雏形！）。但由于共享前端与 FPU 带来了严重争抢，农具时代的同频 IPC 大幅落后同期 Sandy Bridge 与 Haswell，最终让 AMD 痛定思痛转向全新微架构。"
        ],
        figure: {
          image: "assets/img/dieshots/commons_amd_interlagos_core.jpg",
          captionEn: "AMD Opteron 6212 Interlagos (Bulldozer 32nm SOI, 315 mm2, Wikimedia Commons CC-BY). Four twin-integer CMT modules surround central L2 and 8 MB L3 arrays.",
          captionZh: "AMD Opteron 6212 Interlagos（推土机 32nm SOI，315 mm2）。四组双整数 CMT 模块环绕共享 L2 与 8 MB L3。"
        }
      },
      {
        headingEn: "2. Clarifying Every AMD CCD & Zen 4c / 5c Measurement Source",
        headingZh: "2. 彻底标注清楚：AMD 各代 CCD 与 Zen 4c / 5c 的真实面积出处",
        paragraphsEn: [
          "Because AMD mixes chiplet CCDs (Matisse, Vermeer, Raphael, Bergamo, Granite Ridge, Strix Halo) with monolithic APUs (Cezanne, Phoenix 1, Phoenix 2, Strix Point), sloppy charts routinely mix up 32 MB L3 desktop CCDs with 16 MB L3 mobile APUs. In InsightsLake, every AMD variant now links explicitly to its exact silicon source and calibrated die-shot box.",
          "Take Zen 4c as the textbook example: AMD officially disclosed at ISSCC and Hot Chips that a Bergamo EPYC Zen 4c core on TSMC N5 measures 2.48 mm2 With-L2 (-35.4% smaller than Zen 4's official 3.84 mm2 With-L2 on Raphael/Genoa), achieved with ZERO ISA or IPC cuts purely by switching from high-speed HP standard cells to compact HD cells, tightening metal tracks, and densifying L2/L3 SRAM macros. We cross-check it on Kurnal's calibrated Phoenix 2 N4 die shot (9.06 x 15.01 mm = 136 mm2), where 4 compact Zen 4c cores share the silicon with 2 full-size Zen 4 cores: our contour gives 2.43 mm2 With-L2, against 3.91 mm2 for Zen 4 on its own CCD (-38%)."
        ],
        paragraphsZh: [
          "由于 AMD 同时运营小芯片 CCD（Matisse / Vermeer / Raphael / Bergamo / Granite Ridge / Strix Halo）和单芯片 APU（Cezanne / Phoenix 1 / Phoenix 2 / Strix Point），许多媒体常常把 32 MB L3 的桌面 CCD 与 16 MB L3 的移动 APU 混为一谈。InsightsLake 现已为每一款 AMD 条目明确绑定具体芯片来源与框选底图。",
          "以最受关注的 Zen 4c 为例，我们采用双源交叉核验：首先是 AMD 在 ISSCC/Hot Chips 官方公布的 Bergamo 服务器 Zen 4c CCD（TSMC N5）数据，单核含 1 MB L2 为 2.48 mm2，相比 Raphael/Genoa Zen 4 官方的 3.84 mm2 暴降 35.4%，且指令集与同频 IPC 一刀未砍，全靠切换 HD 高密单元库与压缩 L2/L3 物理排布实现；同时我们直接挂载了 Kurnal 精确标定的 Phoenix 2（TSMC N4，9.06 x 15.01 mm）实拍图，同一块硅片上 2 颗标准 Zen 4 与下方 4 颗迷你 Zen 4c 的面积差一目了然。本站轮廓实测 Zen 4c 含 L2 为 2.43 mm2，Zen 4 CCD 上为 3.91 mm2（-38%）。"
        ],
        table: {
          headersEn: ["AMD Core & Silicon Die", "Node", "Only L1", "With L2", "With L3", "Verified Provenance"],
          headersZh: ["AMD 核心与硅片来源", "制程", "Only L1", "With L2", "With L3", "核验出处"],
          rowsEn: [
            ["Zen 2 (Matisse 74 mm2 CCD)", "TSMC N7", "2.56 mm2", "3.28 mm2", "7.06 mm2", "Fritzchens Fritz Matisse CCD IR"],
            ["Zen 3 (Vermeer 80.7 mm2 CCD)", "TSMC N7", "3.20 mm2", "4.01 mm2", "8.53 mm2", "Kurnal Cezanne, L3 scaled to 4 MB/core"],
            ["Zen 4 (Raphael 69.5 mm2 CCD)", "TSMC N5", "2.80 mm2", "3.91 mm2", "6.97 mm2", "Kurnal Zen 4 CCD (AMD official With-L2: 3.84)"],
            ["Zen 4c (Bergamo CCD + Phoenix 2)", "TSMC N5/N4", "1.45 mm2", "2.43 mm2", "3.96 mm2", "Kurnal Phoenix 2 (AMD Bergamo With-L2: 2.48)"],
            ["Zen 5 (Granite Ridge 70.2 mm2 CCD)", "TSMC N4P", "3.68 mm2", "4.70 mm2", "6.71 mm2", "Kurnal Zen 5 CCD (9900X)"],
            ["Zen 5c (Strix Point 225.6 mm2 APU)", "TSMC N4P", "2.03 mm2", "3.07 mm2", "3.94 mm2", "Kurnal Strix Point (12.06x18.71 mm)"]
          ],
          rowsZh: [
            ["Zen 2 (Matisse 74 mm2 CCD)", "TSMC N7", "2.56 mm2", "3.28 mm2", "7.06 mm2", "Fritzchens Fritz Matisse CCD 红外"],
            ["Zen 3 (Vermeer 80.7 mm2 CCD)", "TSMC N7", "3.20 mm2", "4.01 mm2", "8.53 mm2", "Kurnal Cezanne, L3 scaled to 4 MB/core"],
            ["Zen 4 (Raphael 69.5 mm2 CCD)", "TSMC N5", "2.80 mm2", "3.91 mm2", "6.97 mm2", "Kurnal Zen 4 CCD（AMD 官方 With-L2 为 3.84）"],
            ["Zen 4c (Bergamo CCD + Phoenix 2)", "TSMC N5/N4", "1.45 mm2", "2.43 mm2", "3.96 mm2", "Kurnal Phoenix 2 (AMD Bergamo With-L2: 2.48)"],
            ["Zen 5 (Granite Ridge 70.2 mm2 CCD)", "TSMC N4P", "3.68 mm2", "4.70 mm2", "6.71 mm2", "Kurnal Zen 5 CCD (9900X)"],
            ["Zen 5c (Strix Point 225.6 mm2 APU)", "TSMC N4P", "2.03 mm2", "3.07 mm2", "3.94 mm2", "Kurnal Strix Point (12.06x18.71 mm)"]
          ]
        }
      },
      {
        headingEn: "3. Zen 5 & Strix Halo: Mastering Modularity Across Desktop and Mobile",
        headingZh: "3. Zen 5 与 Strix Halo：把模块化玩到极致",
        paragraphsEn: [
          "On Zen 5 (TSMC N4P), AMD stretched the same core microarchitecture across three distinct physical layouts: the 70.2 mm2 Granite Ridge desktop CCD (32 MB L3, 5.7 GHz, 12.6 SPECint17), the 67 mm2 Strix Halo CCD (replacing organic GMI3 PHY with high-density fan-out IFOP links so two CCDs talk to a 307.6 mm2 40-CU GPU/I/O die), and the 225.6 mm2 Strix Point monolithic APU packing 4 full Zen 5 cores alongside 8 ultra-dense Zen 5c cores (2.03 mm2 Only-L1). Fifteen years after Bulldozer, AMD achieved its original density dream without paying a single percent of IPC tax."
        ],
        paragraphsZh: [
          "到了 TSMC N4P 时代的 Zen 5，AMD 将同一套微架构灵活铺展成三种形态：70.2 mm2 桌面 Granite Ridge CCD（5.7 GHz / 32 MB L3）、67 mm2 扇出互连 Strix Halo CCD（顶部换装高密 IFOP 桥接 307.6 mm2 40-CU 巨型核显），以及把 4 颗标准 Zen 5 与 8 颗仅 2.03 mm2 纯核的 Zen 5c 塞进同一块硅片的 Strix Point APU。距离推土机整整十五年后，AMD 终于在不牺牲任何 IPC 的前提下实现了当年的高密梦想。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_amd_zen5_ccd.webp",
          captionEn: "AMD Zen 5 Granite Ridge CCD (TSMC N4P, 70.2 mm2, Kurnal Insights). Eight full-width Zen 5 cores flank the central 32 MB unified L3 SRAM slab with dual GMI3 links along the top edge.",
          captionZh: "AMD Zen 5 Granite Ridge CCD（TSMC N4P，70.2 mm2，Kurnal 标注图）。左右各四颗全速 Zen 5 核心夹住中央 32 MB L3 缓存，顶部为双路 GMI3 互连。"
        }
      }
    ]
  },
  {
    slug: "dram-hbm-edram-silicon-anatomy",
    category: "ip",
    categoryLabelEn: "Memory Silicon Anatomy",
    categoryLabelZh: "存储硅片解剖",
    date: "2026-04-17",
    readTimeMin: 7,
    featured: false,
    coverImage: "assets/img/dieshots/kurnal_intel_hmc_dram.webp",
    coverCredit: "Micron / Intel 3D-Stacked HMC DRAM Die (93.9 mm2) by Kurnal Insights",
    titleEn: "Inside Memory Silicon: DRAM, 3D HMC/HBM, eDRAM & 6T SRAM Compared on Real Die Shots",
    titleZh: "走进存储硅片内部：从真实 Die Shot 看懂 DRAM、3D HMC/HBM、eDRAM 与 6T SRAM 的本质差异",
    excerptEn: "Using our new 9-die Memory Silicon collection (Micron 1T-1C DRAM, 3D HMC DRAM & Logic Base Die, Intel 22nm 64MB eDRAM, and Cypress 6T SRAM), visualize why DRAM achieves ~6x higher bit density than SRAM and why HBM4 is turning memory base dies into logic chips.",
    excerptZh: "依托本站全新收录的 9 张存储芯片实拍（美光 1T-1C DRAM、3D 堆叠 HMC 内存与底层逻辑 Base Die、Intel 22nm 64MB eDRAM 及 Cypress 独立 6T SRAM），用肉眼看懂存储阵列效率、6T SRAM 面积代价与现代 HBM4 的演进源头。",
    relatedLinks: [
      { labelEn: "Browse All 9 Memory Die Shots", labelZh: "浏览全部 9 张内存/存储实拍图", href: "dieshots.html" },
      { labelEn: "Compare HBM3 vs DDR5 PHY Area", labelZh: "对比 HBM3 与 DDR5 物理层面积", href: "silicon.html" }
    ],
    sections: [
      {
        headingEn: "1. Why DRAM Looks Like a Mirror Checkerboard (75-80% Array Efficiency)",
        headingZh: "1. 为什么 DRAM 拍出来像一面规则棋盘格？（75-80% 阵列效率）",
        paragraphsEn: [
          "Open our Memory category in the Die Shot Gallery and compare a CPU die shot against Micron's MT4C1024 4Mbit DRAM or MT48LC16M8A2 SDRAM. Whereas a modern CPU spends over half its silicon on tangled random logic, schedulers, and routing metal, a commodity DRAM die looks like a hypnotic geometric grid: 75% to 80% of the entire die is pure 1-transistor, 1-capacitor (1T-1C) sub-arrays!",
          "To keep internal bitline capacitance tiny and avoid huge RC delays, DRAM engineers place the bond-pad spine straight down the vertical center of the die (Lead-On-Chip, clearly visible in our Micron MT48LC4M16A2 shot) and interleave razor-thin rows of sense amplifiers between every sub-array mat. Because each stored bit needs only one access transistor and one ultra-tall vertical trench or pillar capacitor, DRAM achieves roughly 5x to 6x smaller bitcell area than logic-compatible 6T SRAM at the same feature pitch."
        ],
        paragraphsZh: [
          "在 Die Shot 图库中筛选全新上线的“内存 / DRAM / SRAM”分类，把美光 MT4C1024 或 SDRAM 实拍图与 CPU 放在一起对比，视觉反差极其震撼：CPU 满屏是不规则的随机逻辑与互连走线，而 DRAM 芯片 75% 至 80% 的硅片面积都被高度对称的 1T-1C（1 晶体管 + 1 电容）存储子阵列棋盘格铺满。",
          "为了压低内部位线寄生电容与 RC 延迟，美光等 DRAM 厂商会把键合焊盘脊直接贯穿芯片正中（LOC 中心焊盘布局，在我们的 MT48LC4M16A2 实拍图上清晰可见），并在每排存储子阵列之间嵌满灵敏放大器。正因为每 bit 仅需 1 颗存取管加 1 颗深槽/柱状立体电容，同工艺尺度下 DRAM 的单 bit 面积比 6T SRAM 小 5 至 6 倍。"
        ],
        figure: {
          image: "assets/img/dieshots/commons_mem_micron_mt4c1024.jpg",
          captionEn: "Micron MT4C1024 4Mbit DRAM full die (ZeptoBars, CC-BY). Thirty-two uniform 1T-1C capacitor mats split neatly by row decoders and a central pad spine.",
          captionZh: "美光 MT4C1024 4Mbit DRAM 全芯片实拍（ZeptoBars，CC-BY）。32 块极其规整的电容阵列被译码器与中央焊盘整齐切分。"
        }
      },
      {
        headingEn: "2. 3D HMC DRAM & Logic Base Die: The Direct Ancestor of HBM3E / HBM4",
        headingZh: "2. 3D 堆叠 HMC 内存与底层 Base Die：现代 HBM4 的精神先驱",
        paragraphsEn: [
          "Before HBM2 and HBM3 conquered AI accelerators, Micron and Intel co-engineered 3D-stacked Hybrid Memory Cube (HMC / MCDRAM) inside Xeon Phi Knights Landing, delivering a staggering 490 GB/s on-package back in 2016! Our gallery now features BOTH calibrated dies from that 3D stack: the 93.9 mm2 3D-stacked DRAM layer (8.57 x 10.96 mm, punctured by dense vertical TSV highway strips) and the 106.9 mm2 28nm active Logic Base Die sitting underneath.",
          "Look closely at the HMC Logic Base Die: it combines 16 independent memory-vault controllers, ECC engines, and high-speed SerDes PHYs on a true foundry logic process while pure DRAM layers stack vertically on top via TSVs. Almost a decade later, HBM4 is adopting that exact blueprint, moving HBM base dies onto TSMC N12/N5/N3 logic processes so memory stacks can run wider 2048-bit interfaces and custom near-memory compute!"
        ],
        paragraphsZh: [
          "早在 HBM3 统治 AI 算力卡之前，美光与 Intel 就已在 2016 年的至强融核 Knights Landing 上量产了 3D 堆叠 HMC（MCDRAM），在封装内爆发出惊人的 490 GB/s 带宽！本站如今同时收录了这套 3D 堆叠的上下两颗实拍芯片：93.9 mm2 的 TSV 堆叠 DRAM 层与 106.9 mm2 的 28nm 底层逻辑 Base Die。",
          "细看这颗 HMC 逻辑 Base Die：它用纯逻辑工艺集成 16 组独立 Vault 控制器与高速串行接口，上方通过密集 TSV 硅通孔垂直堆叠多层纯 DRAM。将近十年后的今天，HBM4 正在全面回归同一条路线，将底层 Base Die 搬上台积电先进逻辑工艺以支撑 2048-bit 超宽接口与定制近存计算！"
        ],
        table: {
          headersEn: ["Memory Silicon Type", "Gallery Sample", "Cell Structure", "Typical Array Eff.", "Latency vs Density Role"],
          headersZh: ["存储硅片形态", "本站实拍样本", "位单元结构", "典型阵列效率", "延迟与密度定位"],
          rowsEn: [
            ["Standalone 6T SRAM", "Cypress CY62147BV18", "6 Transistors", "55% - 65%", "Sub-ns speed, ~6x larger cell than DRAM"],
            ["On-Package eDRAM L4", "Intel 22nm 64MB eDRAM", "1T-1C Logic MIM", "50% - 60%", "128 MB in ~77 mm2; 3x denser than 22nm SRAM"],
            ["Commodity Planar DRAM", "Micron MT4C1024 / SDRAM", "1T-1C Deep Cap", "75% - 80%", "Lowest $/GB, external 64-bit DIMM bottleneck"],
            ["3D TSV Stacked DRAM", "Micron/Intel HMC 93.9 mm2", "1T-1C + TSV + Base", "68% - 74%", "Massive internal bandwidth (490 GB/s -> 1.2 TB/s HBM3E)"]
          ],
          rowsZh: [
            ["独立 6T SRAM", "Cypress CY62147BV18", "6 颗晶体管", "55% - 65%", "纳秒级极速，但单 bit 面积约为 DRAM 的 6 倍"],
            ["在封 eDRAM L4 缓存", "Intel 22nm 64MB eDRAM", "逻辑兼容 1T-1C", "50% - 60%", "约 77 mm2 塞下 64-128 MB，密度为同代 SRAM 3 倍"],
            ["通用平面 DRAM", "美光 MT4C1024 / SDRAM", "1T-1C 深槽电容", "75% - 80%", "单位容量成本最低，受限于外部通道位宽"],
            ["3D TSV 堆叠 DRAM", "美光/Intel HMC 93.9 mm2", "1T-1C + TSV + 逻辑底片", "68% - 74%", "封装内超高带宽（从 490 GB/s 演进至 HBM3E/4）"]
          ]
        }
      },
      {
        headingEn: "3. Intel's 22nm eDRAM vs Cypress 6T SRAM: The Forgotten Middle Ground",
        headingZh: "3. Intel 22nm eDRAM 对比 Cypress 6T SRAM：被遗忘的中间层",
        paragraphsEn: [
          "Between ultra-fast 6T SRAM (illustrated by our Cypress CY62147BV18 die, where 4 Mbits require ~26 million transistors) and off-chip DRAM sits Intel's legendary 22nm Crystal Well eDRAM die (also in our gallery!). Packing 64 to 128 MB of high-bandwidth 1T-1C trench capacitors inside a ~77 mm2 companion die on the package gave Haswell and Broadwell iGPUs a massive L4 victim cache at ~3x the density of 22nm 6T SRAM. Today, 3D V-Cache hybrid-bonded SRAM fills that same niche without needing a specialty capacitor fab step."
        ],
        paragraphsZh: [
          "在极速但昂贵的 6T SRAM（如本站收录的 Cypress 4Mbit 独立 SRAM，仅 4 Mbit 就消耗 2600 万颗晶体管）与片外 DRAM 之间，还曾存在过一代传奇中间层：Intel 22nm Crystal Well eDRAM（本站同样收录实拍）。它用逻辑兼容 1T-1C 电容在约 77 mm2 的在封副芯片中塞入 64 至 128 MB 高速四级缓存，密度达同代 6T SRAM 的三倍；而如今，无需特种电容工艺的 3D V-Cache 混合键合 SRAM 接过了它的接力棒。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_intel_edram_64mb.webp",
          captionEn: "Intel 22nm 64MB eDRAM L4 companion die (Crystal Well, Kurnal Insights). Dense vertical 1T-1C banks delivering ~3x higher cache density than 22nm 6T SRAM.",
          captionZh: "Intel 22nm 64MB eDRAM 四级缓存在封芯片（Crystal Well，Kurnal 实拍）。致密 1T-1C 阵列实现了同期 6T SRAM 约 3 倍的缓存密度。"
        }
      }
    ]
  },
  {
    slug: "iso-node-ppa-and-multi-spec-scaling",
    category: "process",
    categoryLabelEn: "Process & PPA Methodology",
    categoryLabelZh: "工艺归一化与 PPA 方法论",
    date: "2026-04-18",
    readTimeMin: 8,
    featured: false,
    coverImage: "assets/img/dieshots/kurnal_qc_8ee6.webp",
    coverCredit: "Qualcomm Snapdragon 8 Elite Extreme Gen 6 (TSMC N2P, 133.2 mm2) by Kurnal Insights",
    titleEn: "Decoupling Microarchitecture from Lithography: Dual Logic+SRAM Iso-Node Normalization Across SPEC 2006, 2017 & 2026",
    titleZh: "把微架构与制程红利彻底剥离：横跨 SPEC 2006/2017/2026 的 Logic+SRAM 双分量同工艺平衡模型",
    excerptEn: "Why naive logic-only area scaling breaks in the era of stalled SRAM shrink, how InsightsLake's dual Logic+SRAM Iso-Node PPA formula balances 2nm flagships (A20 Pro, 8EE6) against 4nm/7nm/14nm/32nm classics, and what changes when moving to SPECrate2026.",
    excerptZh: "深入剖析为何传统单因子逻辑折算在 SRAM 缩微停滞时代彻底失真，推导 InsightsLake 的 Logic+SRAM 双分量同工艺平衡公式，并纵览从 32nm Sandy Bridge 到 2nm A20 Pro / 骁龙 8EE6 跨越十五年、三大 SPEC 套件的效率曲线。",
    relatedLinks: [
      { labelEn: "Test Iso-Node Modes in CPU PPA Lab", labelZh: "在 CPU PPA 实验室实测同工艺平衡模式", href: "ppa.html" },
      { labelEn: "Explore 2nm Density Parameters", labelZh: "查看 2nm 节点密度参数", href: "density.html?node=TSMC%20N2" }
    ],
    sections: [
      {
        headingEn: "1. Why Raw Silicon PPA Confuses Architecture With Foundry Spending",
        headingZh: "1. 原始面积 PPA 的盲区：架构功劳还是代工厂红利？",
        paragraphsEn: [
          "Compare two iconic chips in our newly expanded archive: a 32nm Intel Sandy Bridge core (16.8 mm2 Only-L1, about 30.6 mm2 With-L3) and a 2026 2nm flagship core such as Apple M6 (2.79 mm2 Only-L1 on TSMC N2) or Qualcomm Snapdragon 8 Elite Extreme Gen 6 (TSMC N2P, 133.2 mm2 full SoC). In raw physical silicon, the 2nm core looks more than 20x more area-efficient.",
          "But raw area mixes two completely separate achievements: (a) how clever the microarchitecture is at turning transistors into IPC, and (b) how much money the vendor paid TSMC or Samsung for a newer lithography node. Even between 2024 and 2026, comparing AMD Zen 5 on TSMC N4P (146 MTr/mm2) directly against Apple M5 on TSMC N3P (224.6 MTr/mm2) or M6 on TSMC N2 (236.2 MTr/mm2) gives the 3nm/2nm core a +54% to +62% logic-density head start before a single RTL line is written."
        ],
        paragraphsZh: [
          "把本站跨越 15 年的两颗代表芯片放在一起：32nm Intel Sandy Bridge（纯核 16.8 mm2，含 L3 约 30.6 mm2）与 2026 年 2nm 旗舰 Apple M6（纯核 2.79 mm2）或高通骁龙 8EE6（TSMC N2P，全芯 133.2 mm2）。按原始物理面积计算，2nm 核心的面积效率暴涨 20 倍以上。",
          "但原始面积把两笔完全不同的账混在了一起：一是微架构团队将晶体管转化为 IPC 的真本事，二是芯片厂花大价钱买台积电/三星最新光刻节点的“钞能力”。哪怕只看当下，拿 TSMC N4P（146 MTr/mm2）上的 AMD Zen 5 去硬碰 TSMC N3P（224.6 MTr/mm2）或 N2（236.2 MTr/mm2）上的苹果核心，3nm/2nm 还没写一行 RTL 就已经先赢了 54% 到 62% 的逻辑密度起跑线。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_apple_a20pro.webp",
          captionEn: "Apple A20 Pro (TSMC N2 2nm, 98.8 mm2, Kurnal Insights). N2's 0.0175 um2 SRAM bitcell restores cache scaling after N3E's stall, unlocking huge SLC/L2 budgets inside <100 mm2.",
          captionZh: "Apple A20 Pro（TSMC N2 2nm，98.8 mm2，Kurnal 实拍）。N2 的 0.0175 um2 SRAM 终于打破 N3E 停滞，在不到 100 mm2 面积内支撑起海量缓存。"
        }
      },
      {
        headingEn: "2. The Dual Logic+SRAM Iso-Node Formula (Why Single-Factor Scaling Fails)",
        headingZh: "2. Logic+SRAM 双分量归一化公式：为何单因子缩放会误判？",
        paragraphsEn: [
          "Early iso-node calculators simply multiplied the entire core area (including L2 and L3 cache!) by the ratio of logic transistor density (rho_L / rho_L0). Between 32nm and 7nm, that shortcut worked tolerably well because SRAM shrank roughly in lockstep with logic.",
          "After TSMC N5, however, SRAM hit a wall: TSMC N3E improved logic density by +57% over N5 (137.6 -> 215.6 MTr/mm2) while 6T SRAM density stood completely flat at 31.8 Mb/mm2 (0% shrink!). Scaling an N5 chip's L2 and L3 cache by logic density would magically pretend its cache shrank by 36% on N3E when physics says it shrank by 0%! That is why InsightsLake separates every core into logic vs SRAM components: A_iso = A_L1 * (0.82 * rho_L/rho_L0 + 0.18 * rho_S/rho_S0) + (Delta_L2 + Delta_L3) * (rho_S / rho_S0). Switching our PPA Lab to Iso-Node PPA also applies bounded foundry speed/power exponents so older 7nm/12nm/14nm architectures like Loongson LA664, Huawei TaiShan V120, and Intel Skylake can be judged strictly on microarchitectural merit."
        ],
        paragraphsZh: [
          "早期的同工艺换算工具往往粗暴地把整颗核心（连同 L2/L3 缓存）直接乘以逻辑密度比值（ρL / ρL0）。在 32nm 到 7nm 时代这还勉强说得过去，因为彼时 SRAM 与逻辑大致同步微缩。",
          "但自 TSMC N5 之后，SRAM 撞上了缩微高墙：TSMC N3E 相比 N5 逻辑密度猛增 57%（137.6 -> 215.6 MTr/mm2），可比 SRAM 宏密度却纹丝不动地停在 31.8 Mb/mm2（缩微幅度为 0%！）。如果用逻辑密度去折算 N5 芯片的 L2/L3，就会凭空幻想缓存缩小了 36%，严重违背物理事实！因此 InsightsLake 采用了双分量剥离公式：A_iso = A_L1 * (0.82 * ρL/ρL0 + 0.18 * ρS/ρS0) + (ΔL2 + ΔL3) * (ρS/ρS0)。在“Iso-PPA”模式下，系统还会同步引入温和受限的频效与功耗指数折算，让龙芯 LA664、华为泰山 V120 与 Intel Skylake 得以剥离工艺代差、与 2nm 旗舰同台竞技。"
        ],
        callout: {
          titleEn: "Try Multi-Select nm-Tiers in the New PPA Sidebar",
          titleZh: "立即在全新 PPA 侧边栏体验制程分档多选",
          bodyEn: "Open CPU PPA, select the 7nm generation pill (which groups Intel 7, Intel 10nm, TSMC N7/N6, and SMIC 7nm-class together!) plus 4/5nm, then toggle between Raw Silicon and Iso-Node (Logic+SRAM) to watch AMD Zen 5, Intel Raptor Cove, and Huawei TaiShan V120 realign instantaneously.",
          bodyZh: "打开 CPU PPA 左侧全新边栏，勾选“7nm 级”（自动归集 Intel 7、TSMC N7/N6、SMIC 7nm 级）与“4/5nm 级”，再一键在“原始面积”和“同工艺平衡”之间切换，就能直观看到 Zen 5、Raptor Cove 与泰山 V120 剥离工艺后的真实微架构排名。"
        }
      },
      {
        headingEn: "3. Tracking 15 Years Across SPEC 2006, 2017 & 2026",
        headingZh: "3. 横跨三大 SPEC 套件（2006 / 2017 / 2026）的 15 年视角",
        paragraphsEn: [
          "Why does InsightsLake maintain SPEC 2006, SPEC 2017, AND early SPECrate2026 side by side? Because benchmark suites age alongside cache hierarchies. Workloads in SPECint2006 fit comfortably inside modern 2 MB private L2 caches, muting L3 differences, whereas SPEC 2017 and especially SPECrate2026 introduce much larger memory footprints, heavier branch unpredictability, and modern compiler workloads that reward wide out-of-order windows (Apple M5/M6 10-wide decode) and generous 16-32 MB L3/SLC caches. Comparing all three suites side by side lets engineers spot when a generational jump is pure IPC versus cache-footprint relief."
        ],
        paragraphsZh: [
          "为什么 InsightsLake 同时收录 SPEC 2006、SPEC 2017 以及最新的 SPECrate2026？因为测试集本身会随缓存代际老化。SPECint2006 的不少子项如今已经能完整塞进现代核心 2 至 3 MB 的私有 L2 里，掩盖了 L3 差距；而 SPEC 2017 乃至最新的 SPECrate2026 拥有更大的访存工作集与更难预测的分支流，真正考验宽发射乱序执行窗口（如 Apple M5/M6 十宽解码）与大容量 L3/SLC。三套基准同屏对照，才能一眼看穿性能暴涨究竟源于纯微架构 IPC 进步，还是大缓存红利。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_intel_sandy_bridge_e.webp",
          captionEn: "Intel Sandy Bridge-E (32nm, 283.2 mm2, Kurnal Insights). A 2011 milestone whose 16.8 mm2 Only-L1 core sets the historical anchor for our 15-year SPEC 2006/2017/2026 Iso-Node curve.",
          captionZh: "Intel Sandy Bridge-E（32nm，283.2 mm2，Kurnal 实拍）。2011 年的一代传奇，其 16.8 mm2 纯核面积为本站 15 年跨代同工艺演化曲线定下历史锚点。"
        }
      }
    ]
  },
  {
    slug: "apple-silicon-6-years-die-anatomy",
    category: "chip",
    categoryLabelEn: "Chip Teardown | Apple",
    categoryLabelZh: "单芯精剖 | Apple",
    date: "2026-04-19",
    readTimeMin: 9,
    featured: true,
    coverImage: "assets/img/dieshots/apple_m1_poly.jpg",
    coverCredit: "Apple M1 Polysilicon 5x (TSMC N5, 123 mm2) by Fritzchens Fritz (CC0)",
    titleEn: "Six Years of Apple Silicon on Real Die Shots: From M1's 123 mm2 Breakthrough to A20 Pro's 2nm Floorplan",
    titleZh: "真实硅片上的六年苹果芯片演化：从 M1 的 123 mm2 破局到 A20 Pro 的 2nm 布局解剖",
    excerptEn: "Tracing Firestorm, Avalanche, Everest, M4 10-wide + SME, A19 Pro (N3P), and A20 Pro (N2) directly across our audited Apple die shots shows Apple's P-core logic growing from 2.3 to about 3.1 mm2 between M1 and M4 while single-thread SPEC performance rose faster.",
    excerptZh: "沿着本站收录的 M1、M2、M3、M4、A19 Pro 与 A20 Pro 实拍原图，定量追踪苹果六年微架构与物理布局演化：从 M1 到 M4，大核纯核逻辑从 2.3 增至约 3.1 mm2，而单核性能涨得更快。",
    relatedLinks: [
      { labelEn: "Verify Apple Core Polygons in PPA Lab", labelZh: "在 PPA 实验室查看苹果核心多边形轮廓", href: "ppa.html" },
      { labelEn: "Browse All 25 Apple Die Shots", labelZh: "浏览全部 25 张 Apple 芯片实拍", href: "dieshots.html" }
    ],
    sections: [
      {
        headingEn: "1. P-Core Logic Grew From 2.3 to 3.1 mm2, Slower Than Performance",
        headingZh: "1. 大核纯核从 2.3 增至 3.1 mm2，慢于性能增长",
        paragraphsEn: [
          "Line up our audited Apple die shots chronologically from M1 (TSMC N5, 2020) through M2 (N5P), M3 (N3B), M4 (N3E), A19 Pro (N3P), and A20 Pro (TSMC N2, 2026). The traced contours show a steady trade: Apple spends each denser node on wider decode and deeper reorder buffers rather than on a smaller core. The AMX / SME matrix unit sits outside the cores, one block per cluster, so it is not part of these figures. The Only-L1 footprint therefore stays between about 2.3 and 3.1 mm2 on every die we could measure.",
          "Look at the numbers: M1 Firestorm started at 2.27 mm2 Only-L1 (9.20 SPECint17 on macOS 16K). M3 Everest measures 2.65 mm2 on TSMC N3B with 11.80 SPECint17. Then M4 spent the N3E budget on a 10-wide front end, landing at 3.11 mm2 Only-L1 and 13.70 SPECint17 (4.41 SPECint/mm2). M5's core, measured on the sibling A19 Pro (N3P), is 2.97 mm2 for 15.40 SPECint17: 67% more performance than M1 in 31% more silicon. M6 (N2) measures 2.79 mm2 on the annotated die photo SemiAnalysis published in October 2026, 6% less than M5, while SPECrate2026 INT rises from 8.93 to 9.81."
        ],
        paragraphsZh: [
          "将本站收录的 Apple 芯片实拍按时间排开：M1（N5）-> M2（N5P）-> M3（N3B）-> M4（N3E）-> A19 Pro（N3P）-> A20 Pro（TSMC N2）。轮廓实测显示出稳定的取舍：苹果把每一代工艺微缩赚来的晶体管预算用在更宽的译码和更深的乱序窗口上，而不是把核心做小。AMX / SME 矩阵单元在核心之外，每簇一块，不包含在这些数字里。因此在能实测的每颗芯片上，纯核面积都落在约 2.3 至 3.1 mm2 之间。",
          "具体数字如下：M1 Firestorm 纯核 2.27 mm2（macOS 16K 跑分 9.20）；M3 Everest 在 N3B 上为 2.65 mm2，得分 11.80；M4 在 N3E 上改用 10 宽前端，纯核增至 3.11 mm2，得分 13.70（纯核面积效率 4.41 SPECint/mm2）；M5 核心在同代的 A19 Pro（N3P）上实测为 2.97 mm2，得分 15.40：比 M1 性能高 67%，面积大 31%。M6（N2）按 SemiAnalysis 于 2026 年 10 月公布的标注裸片照片实测为 2.79 mm2，比 M5 小 6%，SPECrate2026 INT 则从 8.93 升至 9.81。"
        ],
        table: {
          headersEn: ["Apple Core & Die", "Node", "Only L1", "With L2", "SPECint17 (1T)", "SPEC26 Int", "Notable Silicon Shift"],
          headersZh: ["苹果核心与芯片", "制程", "Only L1", "With L2", "SPECint17", "SPEC26 Int", "关键硅片变化"],
          rowsEn: [
            ["M1 Firestorm (123.0 mm2)", "TSMC N5", "2.27 mm2", "3.50 mm2", "9.20 (8.40 Linux)", "5.06", "8-wide decode + 12MB shared L2"],
            ["M2 Avalanche (153.2 mm2)", "TSMC N5P", "2.65 mm2", "4.43 mm2", "9.95", "5.86", "16MB L2, LPDDR5 PHY +43%"],
            ["M3 Everest (152.5 mm2)", "TSMC N3B", "2.65 mm2", "4.41 mm2", "11.80", "--", "First N3B core, tighter SRAM bitcell"],
            ["M4 P-Core (169.4 mm2)", "TSMC N3E", "3.11 mm2", "4.85 mm2", "13.70", "7.95", "10-wide decode; the shared SME unit is a separate 2.39 mm2 block"],
            ["M5 S-Core (A19 Pro ref)", "TSMC N3P", "2.97 mm2", "4.34 mm2", "15.40", "8.93", "4.61 GHz closure + 3.34 SPECint/GHz"],
            ["M6 S-Core (141.6 mm2)", "TSMC N2", "2.79 mm2", "4.70 mm2", "~16.95 (est.)", "9.81", "1.5MB private L2 per S-core + 20MB L2 shared with four P-cores"]
          ],
          rowsZh: [
            ["M1 Firestorm (123.0 mm2)", "TSMC N5", "2.27 mm2", "3.50 mm2", "9.20 (Linux 8.40)", "5.06", "8 宽解码 + 12MB 簇共享 L2"],
            ["M2 Avalanche (153.2 mm2)", "TSMC N5P", "2.65 mm2", "4.43 mm2", "9.95", "5.86", "16MB L2，LPDDR5 PHY 增大 43%"],
            ["M3 Everest (152.5 mm2)", "TSMC N3B", "2.65 mm2", "4.41 mm2", "11.80", "--", "首个 N3B 核心，SRAM 单元更密"],
            ["M4 P-Core (169.4 mm2)", "TSMC N3E", "3.11 mm2", "4.85 mm2", "13.70", "7.95", "10 宽解码；共用的 SME 是独立的 2.39 mm2 模块"],
            ["M5 S-Core (A19 Pro 参考)", "TSMC N3P", "2.97 mm2", "4.34 mm2", "15.40", "8.93", "4.61 GHz 高频收敛，IPC 达 3.34/GHz"],
            ["M6 S-Core (141.6 mm2)", "TSMC N2", "2.79 mm2", "4.70 mm2", "~16.95（估算）", "9.81", "每颗 S 核 1.5MB 私有 L2 + 与 4 颗 P 核共享的 20MB L2"]
          ]
        }
      },
      {
        headingEn: "2. Why Apple's Cluster L2 Creates L-Shaped & T-Shaped Floorplan Contours",
        headingZh: "2. 为何苹果的共享 L2 簇在芯片上呈现典型的 L 形与 T 形轮廓？",
        paragraphsEn: [
          "Open our Polygon Verifier in CPU PPA on Apple M5 (A19 Pro) or M6 (A20 Pro). Unlike x86 desktop cores that bolt a dedicated private L2 box behind every core, Apple pairs two (on iPhone) or four (on Mac) P-cores tightly around a giant shared 16 MB P-Cluster L2 cache with zero L3 layer between L2 and the System-Level Cache (SLC).",
          "On A19 Pro (98.7 mm2), that 16 MB P-Cluster L2 overhangs both sides of the two 4.26 GHz P-cores in a classic T-shape, while on M4 (169.4 mm2) the 16 MB L2 runs as a horizontal band between the upper and lower P-core pairs. Tracing these real L/T contours with our Shoelace polygon ruler avoids double-counting adjacent E-cores or media blocks."
        ],
        paragraphsZh: [
          "在 CPU PPA 实验室点开 Apple M5（A19 Pro 底图）或 M6（A20 Pro 底图）的多边形核验弹窗，一眼就能看出苹果与 x86 截然不同的缓存拓扑：苹果砍掉了传统 L3，转而把 2 颗（手机端）或 4 颗（Mac 端）大核紧紧贴在一整块巨型 16 MB 共享 L2 周围。",
          "在 98.7 mm2 的 A19 Pro 上，16 MB 共享 L2 向两颗 4.26 GHz 大核左右上方伸出，形成标志性的 T 形/L 形包络；而在 169.4 mm2 的 M4 上，L2 则是一条横带，夹在上下两对大核之间。只有采用多边形鞋带公式面积测绘，才能准确界定单核含 L2 的真实物理占比。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_apple_m4.webp",
          captionEn: "Apple M4 (TSMC N3E, 169.4 mm2, Kurnal Insights). Top band: 10 AGX GPU cores; middle-left: 4 P-cores flanking a vertical 16 MB L2 spine; below: 6 E-cores; lower-right: notched 16-core ANE; left edge: 128-bit LPDDR5X PHY.",
          captionZh: "Apple M4（TSMC N3E，169.4 mm2，Kurnal 实拍）。顶部 10 核 GPU，中左 4 大核夹中央 L2 脊柱，下方 6 小核，中右下方为异形 16 核神经网络引擎，最左侧为 128-bit LPDDR5X PHY。"
        }
      },
      {
        headingEn: "3. Two Hidden Traps: The 16K Page Boost & The Sub-1W E-Core Revolution",
        headingZh: "3. 两个容易被忽略的细节：16K 内存页红利与不到 1W 的小核革命",
        paragraphsEn: [
          "Our PPA dataset includes a controlled OS comparison on the exact same Apple M1 Max hardware: macOS (16 KB page size) scores 9.20 SPECint17, whereas Linux (4 KB equivalent) scores 8.40 (+9.5% delta on identical silicon, primarily from fewer TLB misses!). Always check OS page size before comparing macOS ARM64 scores directly against 4K Linux x86 results.",
          "Equally striking is Apple's E-core trajectory: M4 E-Core hits 5.16 SPECint17 inside 0.82 mm2 at 0.85W (6.07 SPECint/W), and M5 E-Core leaps to 6.99 SPECint17 inside 0.78 mm2 at 1.15W (8.96 SPECint/mm2 Only-L1), outrunning desktop Ryzen 5 3600 Zen 2 cores (6.57 at 11.2W!) while consuming one-tenth the power and one-third the silicon."
        ],
        paragraphsZh: [
          "本站 PPA 库中刻意保留了同一台 Apple M1 Max 硬件的跨系统对照：macOS 16 KB 页得分 9.20，而 Linux 同硬件为 8.40（纯系统页大小与 TLB 命中率差异就贡献了约 9.5%！）。横向对比苹果与 4K Linux x86 成绩时，切记留意这一隐性红利。",
          "同样令人惊叹的是苹果小核的暴走：M4 小核在 0.82 mm2 与 0.85W 内跑出 5.16 分，而 M5 小核更是一举在 0.78 mm2、1.15W 功耗下冲上 6.99 分（纯核面积效率 8.96 SPECint/mm2），直接反超几年前 11.2W 的桌面锐龙 5 3600（6.57 分），功耗却只有后者的十分之一！"
        ]
      }
    ]
  },
  {
    slug: "intel-backport-to-foveros-tiles",
    category: "chip",
    categoryLabelEn: "Chip Teardown | Intel",
    categoryLabelZh: "单芯精剖 | Intel",
    date: "2026-04-19",
    readTimeMin: 9,
    featured: false,
    coverImage: "assets/img/dieshots/intel_lunar_lake_poly.jpg",
    coverCredit: "Intel Lunar Lake Full Package Polysilicon (TSMC N3B + N6 + PoP LPDDR5X) by Fritzchens Fritz (CC0)",
    titleEn: "Three Extremes of Intel Silicon: Rocket Lake 14nm Backport, Raptor Lake 4E=1P Symmetry, and Lunar Lake's Radical On-Package Memory",
    titleZh: "Intel 硅片设计的三大极端：14nm 回迁 Rocket Lake、4 小核换 1 大核的 13900K 与封装内嵌内存的 Lunar Lake",
    excerptEn: "Side-by-side optical analysis of three unforgettable Intel dies in our archive: why backporting Sunny Cove to 14nm+++ inflated Rocket Lake by +56%, how 13900K engineered perfect 4E=1P ring symmetry, and how Lunar Lake bet everything on on-package LPDDR5X.",
    excerptZh: "精选本站收录的三颗最具戏剧性的 Intel 实拍芯片：14nm+++ 回迁如何让 Rocket Lake 面积暴涨 56%、13900K 惊艳的 4 小核等大 1 大核布局与倒 L 形 DDR5，以及孤注一掷的 Lunar Lake 封装内存设计。",
    relatedLinks: [
      { labelEn: "Inspect Lunar Lake Full Package", labelZh: "查看 Lunar Lake 多晶硅全封装图", href: "dieshots.html#intel_lunar_lake_poly" },
      { labelEn: "Verify 13900K Gamma-Shaped DDR5 PHY", labelZh: "核验 13900K 倒 L 形 DDR5 轮廓", href: "silicon.html" }
    ],
    sections: [
      {
        headingEn: "1. Extreme #1: Rocket Lake-S (276 mm2): The Price of Backporting a Modern Core to 14nm",
        headingZh: "1. 极端一：Rocket Lake-S（276 mm2）：把现代宽核塞回 14nm 的惨痛代价",
        paragraphsEn: [
          "Compare two 8-core Intel 14nm desktop die shots sitting right next to each other in our gallery: Core i9-9900K Coffee Lake-R (176 mm2 on 14nm++) versus Core i9-11900K Rocket Lake-S (276 mm2 on 14nm+++). Both have exactly 8 cores and integrated graphics on 14nm-class silicon, yet Rocket Lake exploded by +57% (+100 mm2) and forced Intel to DROP maximum core count from 10 cores (Comet Lake) back down to 8!",
          "The culprit is visible right on our Rocket Lake die shot: Cypress Cove was a wider 10nm Sunny Cove microarchitecture (5-wide decode, 512 KB L2, AVX-512) physically backported onto 14nm+++. Without a foundry shrink to absorb the wider execution engine and doubled L2 SRAM, each single core inflated so dramatically that only 8 could fit inside a mainstream LGA1200 package thermal and die-area envelope."
        ],
        paragraphsZh: [
          "把本站图库中两颗同为 Intel 14nm、同为 8 核的桌面处理器放在一起：Coffee Lake-R i9-9900K（176 mm2）对比 Rocket Lake-S i9-11900K（276 mm2）。核数一模一样，芯片面积却暴增了约 100 mm2（+57%），甚至逼得 Intel 把十代酷睿的 10 核旗舰倒退回十一代的 8 核！",
          "原因在 Rocket Lake 实拍原图上一目了然：Cypress Cove 本是为 10nm 设计的 5 宽 Sunny Cove 架构（含 512 KB L2 与 AVX-512），因 10nm 延期被迫反向移植回 14nm+++。失去了制程微缩的掩护，宽核心与翻倍的 L2 缓存瞬间撑爆硅片面积，成就了 x86 史上最著名的“反向微缩”活教材。"
        ],
        figure: {
          image: "assets/img/dieshots/intel_rocket_lake_cypress.jpg",
          captionEn: "Intel Rocket Lake-S (14nm+++, 276 mm2, Fritzchens Fritz CC0). Eight giant Cypress Cove backported cores dominate the die, illustrating why microarchitecture widens aggressively only when a shrink pays the area bill.",
          captionZh: "Intel Rocket Lake-S（14nm+++，276 mm2，Fritzchens Fritz CC0）。8 颗庞大的回迁版 Cypress Cove 核心几乎撑满整块硅片。"
        }
      },
      {
        headingEn: "2. Extreme #2: Raptor Lake 13900K (252 mm2): 4E = 1P Symmetry & The Gamma-Shaped DDR5",
        headingZh: "2. 极端二：Raptor Lake 13900K（252 mm2）：严丝合缝的 4E=1P 与倒 L 形 DDR5",
        paragraphsEn: [
          "Just 18 months later, Intel's 252 mm2 Core i9-13900K (Intel 7) packed THREE TIMES as many cores (8P + 16E = 24 cores!) into a SMALLER die than 8-core Rocket Lake. Open our annotated 13900K floorplan in the PPA Polygon Verifier to appreciate its geometric beauty: every 4-core Gracemont E-core cluster + 4 MB shared L2 (~8.9 mm2) matches the EXACT horizontal pitch of one single Raptor Cove P-core + 2 MB L2 (~7.5 mm2) on the compute ring bus!",
          "Equally revealing is the outer I/O border we traced as a true Gamma-shaped polygon in our Silicon IP page: Intel ran the DDR5/DDR4 PHY horizontally across the entire top edge of the P-core array and bent it straight down into the Dual-Channel Memory Controller on the left, while stacking PCIe 5.0 x16 and DMI 4.0 x8 side-by-side along the far-left margin: giving us the cleanest same-die proof anywhere that PCIe 5.0 costs +37% more silicon per lane than PCIe 4.0."
        ],
        paragraphsZh: [
          "仅仅一年半后，采用 Intel 7 的 13900K 在更小的 252 mm2 面积内塞进了足足 3 倍的核心数（8 大 + 16 小 = 24 核！）。在 PPA 多边形核验器中点开 13900K 标注图，能看到教科书级的环总对称设计：每组 4 核 Gracemont 小核簇加 4 MB L2（约 8.9 mm2）的横向宽度，与一颗 Raptor Cove 大核加 2 MB L2（约 7.5 mm2）严丝合缝地对齐在同一环总站点间距上！",
          "外围 I/O 同样精彩：在我们的 GPU & IP 多边形核验中可以看到，13900K 的 DDR5 物理层横贯整个核心区顶部，并在左侧垂直拐弯接入内存控制器，构成一个完美的倒 L 形（Γ 形）轮廓；最左缘则并排排列着 PCIe 5.0 与 DMI 4.0，提供了同芯片证明 PCIe 5.0 单通道面积增大 37% 的铁证。"
        ],
        figure: {
          image: "assets/img/dieshots/intel_raptor_lake_13900k_labelled.jpg",
          captionEn: "Intel Core i9-13900K annotated floorplan (Intel 7, 252 mm2, JmsDoug / Fritzchens Fritz CC0). Notice the top-to-left Gamma-shaped DDR5 PHY + MC and exact 4E-cluster = 1P-core ring-stop pitch.",
          captionZh: "Intel Core i9-13900K 全模块标注图（Intel 7，252 mm2）。顶部折向左下的倒 L 形 DDR5 物理层与“4 小核 = 1 大核”环总站距清晰可辨。"
        }
      },
      {
        headingEn: "3. Extreme #3: Lunar Lake (140.4 mm2 Compute Tile + PoP LPDDR5X): The Anti-Arrow Lake Experiment",
        headingZh: "3. 极端三：Lunar Lake：封装直连内存与无 L3 小核岛的极致能效实验",
        paragraphsEn: [
          "Finally, examine Fritzchens Fritz's full-package polysilicon capture of Lunar Lake (Core Ultra 7 258V). Rather than splitting CPU, GPU, and memory controllers across four separate tiles like Arrow Lake-S (which suffered cross-tile DRAM latency penalties), Intel pulled Lion Cove (4P), Xe2 (8 cores), NPU 4 (17.8 mm2), Skymont LP-E (4E), AND the LPDDR5X memory controller onto ONE single 139.6 mm2 TSMC N3B die, then bolted two Micron LPDDR5X-8533 DRAM packages directly onto the substrate millimeters away!",
          "Look at the PPA result in our lab: Lunar Lake slashes Lion Cove single-core power nearly in half (8.2W vs Arrow Lake 265K's 16.0W) while keeping 1.97 SPECint/GHz. Meanwhile, its 4 Skymont LP-E cores sit on a separate low-power island with ZERO access to L3 cache (With L3 = With L2 = 1.65 mm2): compared to Arrow Lake 270K Plus's L3-connected Skymont (9.40 @ 4.7 GHz = 2.00/GHz), stripping L3 drops Skymont IPC by -14% (1.72/GHz) in exchange for ultra-low 2.1W power."
        ],
        paragraphsZh: [
          "最后看 Fritzchens Fritz 拍摄的 Lunar Lake 全封装多晶硅图：与桌面 Arrow Lake 将计算、核显与内存控制器拆散到四颗小芯片（导致跨 Tile 内存延迟偏高）完全相反，Lunar Lake 把 4 颗 Lion Cove、8 核 Xe2、17.8 mm2 的 NPU 4、4 颗 Skymont 小核以及内存控制器全部收回一颗 139.6 mm2 的 TSMC N3B 主芯片内，再把两颗美光 LPDDR5X-8533 直接焊在数毫米外的同一基板上！",
          "PPA 数据立竿见影：Lunar Lake 上的 Lion Cove 单核功耗几乎腰斩（8.2W vs 265K 的 16.0W），而它的 4 颗 Skymont 低功耗岛核心干脆彻底切断了 L3 访问（With L3 = With L2 = 1.65 mm2）：相比挂着 L3 的 270K Plus 小核（2.00/GHz），无 L3 代价是 IPC 降低 14%（1.72/GHz），换来了仅 2.1W 的极致便携续航。"
        ]
      }
    ]
  },
  {
    slug: "amd-strix-halo-giant-apu-anatomy",
    category: "chip",
    categoryLabelEn: "Chip Teardown | AMD",
    categoryLabelZh: "单芯精剖 | AMD",
    date: "2026-04-19",
    readTimeMin: 8,
    featured: true,
    coverImage: "assets/img/dieshots/kurnal_amd_strix_halo_igpu.webp",
    coverCredit: "AMD Strix Halo 40-CU RDNA 3.5 GPU & I/O Die (TSMC N4P, 307.6 mm2) by Kurnal Insights",
    titleEn: "Inside AMD Strix Halo (Ryzen AI Max+ 395): Dissecting a 307.6 mm2 40-CU GPU/I/O Monster Paired With Dual Fan-Out Zen 5 CCDs",
    titleZh: "单芯精剖 AMD Strix Halo (锐龙 AI Max+ 395)：307.6 mm2 40-CU 核显巨芯如何通过扇出互连颠覆传统 APU？",
    excerptEn: "Measuring BOTH calibrated dies of AMD's Ryzen AI Max+ 395 (the 307.6 mm2 40-CU GPU/I/O base die and the 67 mm2 fan-out IFOP Zen 5 CCD) explains why Strix Halo beats Strix Point by +7% CPU IPC while matching discrete mid-range GPUs.",
    excerptZh: "结合 Kurnal 精确标定的 Strix Halo 两颗实拍硅片（307.6 mm2 40-CU 核显与 I/O 主芯片 + 67 mm2 扇出互连 Zen 5 CCD），拆解高密 IFOP 桥接、32 MB MALL 缓存与 256-bit 统一内存架构的工程密码。",
    relatedLinks: [
      { labelEn: "Inspect Strix Halo 307.6 mm2 GPU/I/O Die", labelZh: "查看 Strix Halo 307.6 mm2 巨型核显图", href: "dieshots.html#kurnal_amd_strix_halo_igpu" },
      { labelEn: "Compare Strix Halo vs Strix Point in PPA", labelZh: "在 PPA 实验室对比 Strix Halo 与 HX 370", href: "ppa.html" }
    ],
    sections: [
      {
        headingEn: "1. Two Specialized N4P Dies Instead of One Unyieldable 450 mm2 Monolithic APU",
        headingZh: "1. 拒绝造一颗 450 mm2 低良率巨芯：拆分两颗 N4P 专用硅片",
        paragraphsEn: [
          "For fifteen years, \"APU\" meant a small monolithic laptop chip with 8 to 16 GPU compute units choked by a 128-bit memory bus. AMD's Ryzen AI Max+ 395 (Strix Halo) smashed that template by applying chiplet disaggregation in reverse: instead of putting a tiny I/O die next to giant compute dies, AMD built a massive 16.02 x 19.20 mm (307.6 mm2) TSMC N4P GPU + I/O + NPU die housing 40 RDNA 3.5 CUs, 32 MB MALL (Memory-Attached Last-Level) cache, XDNA2 NPU, and a full 256-bit LPDDR5X-8000 controller: then flanked it with TWO compact ~67 mm2 Zen 5 CCDs!",
          "Plug those numbers into our 300mm Wafer Yield Simulator and the logic is unmistakable: combining 16 full Zen 5 cores + 64 MB L3 + 40 CUs + 32 MB MALL + 256-bit LPDDR5X into one ~450 mm2 monolithic N4P chip would suffer brutal defect loss and waste half the die when selling 8-core or 12-core SKUs. Splitting out two tiny 67 mm2 CCDs yields >94% per CCD while letting one 307.6 mm2 GPU/I/O die serve the entire product stack."
        ],
        paragraphsZh: [
          "十五年来，“APU”一直意味着一颗受限于 128-bit 内存带宽、塞着 8 到 16 组核显的小型单芯片。AMD 锐龙 AI Max+ 395（Strix Halo）把 Chiplet 理念反向玩出了新高度：不再是小 I/O 配大计算，而是先打造一颗 16.02 x 19.20 mm（307.6 mm2）的 TSMC N4P 巨型 GPU + I/O + NPU 主芯片（内含 40 组 RDNA 3.5 CU、32 MB MALL 末级缓存、XDNA2 NPU 与 256-bit LPDDR5X 控制器），再在旁边接上两颗 67 mm2 的满血 Zen 5 CCD！",
          "把这套参数代入本站的 300mm 晶圆良率仿真器就能秒懂背后的商业算盘：若把 16 核 Zen 5 + 64 MB L3 + 40 CU + 32 MB MALL 塞进一颗 450 mm2 的 N4P 单芯片，良率将大幅跳水且中低端 8 核 SKU 会浪费大把好硅片；拆出两颗良率超 94% 的 67 mm2 CCD 后，一颗 307.6 mm2 核显主芯片就能通吃全系产品线。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_amd_strix_halo_cpu.webp",
          captionEn: "AMD Strix Halo Zen 5 CCD (TSMC N4P, ~67 mm2, Kurnal Insights). Notice the ultra-narrow top edge labeled 'New IFOP#1 with TSV?' replacing desktop Granite Ridge's bulky dual organic GMI3 PHYs.",
          captionZh: "AMD Strix Halo 专用 Zen 5 CCD（TSMC N4P，约 67 mm2，Kurnal 标注图）。顶部换装了极窄的高密扇出互连岸线（IFOP），比桌面版双路有机 GMI3 紧凑得多。"
        }
      },
      {
        headingEn: "2. The Secret Weapon Along the Top Shoreline: Fan-Out IFOP vs Organic GMI3",
        headingZh: "2. 顶边岸线的秘密武器：扇出 IFOP 如何消灭传统小芯片待机功耗？",
        paragraphsEn: [
          "Compare our two Zen 5 CCD die shots side by side: desktop Granite Ridge (kurnal_amd_zen5_ccd, 70.2 mm2) versus Strix Halo (kurnal_amd_strix_halo_cpu, ~67 mm2). The 8 Zen 5 cores and 32 MB central L3 array are virtually identical: the difference sits exclusively along the top edge!",
          "Granite Ridge uses long-reach organic-substrate GMI3 SerDes (2.23 mm2 per PHY = 4.36 mm2/Tbps), which burns several watts of idle package power even at light laptop loads. Strix Halo swaps that shoreline for high-density fan-out organic bridge interconnects (sub-1 mm2/Tbps class, marked right on Kurnal's shot), slashing die-to-die energy per bit by >3x so a multi-chiplet mobile workstation finally achieves notebook battery life."
        ],
        paragraphsZh: [
          "把本站两张 Zen 5 CCD 原图并排打开：桌面版 Granite Ridge（70.2 mm2）对比移动工作站版 Strix Halo（约 67 mm2）。中间 8 颗 Zen 5 核心与 32 MB L3 几乎一模一样，唯一巨变就在芯片最顶部！",
          "桌面版采用面向普通有机基板的长距 GMI3 SerDes（单个 PHY 占地 2.23 mm2，每 Tbps 需 4.36 mm2），在笔记本轻载下存在难以忽视的待机功耗；Strix Halo 改用高密度扇出封装互连（每 Tbps 低于 1 mm2 级），将芯片间每 bit 传输能耗压低 3 倍以上，首次让 Chiplet 形态真正适应了轻薄移动工作站的电池续航。"
        ]
      },
      {
        headingEn: "3. Real PPA Proof: Why 32 MB L3 + 256-bit Memory Beats Strix Point by +7.1% at Equal Clocks",
        headingZh: "3. 真实 PPA 铁证：同为 5.1 GHz，为何 Strix Halo 单核比 HX 370 快 7.1%？",
        paragraphsEn: [
          "Check our CPU PPA database for a fascinating apples-to-apples comparison: both Ryzen AI Max+ 395 (Strix Halo) and Ryzen AI 9 HX 370 (Strix Point) run Zen 5 P-cores on TSMC N4P at the EXACT same 5.10 GHz boost clock. Yet Strix Halo scores 10.60 SPECint17 (2.08/GHz) and 13.60 SPECfp17, whereas Strix Point scores 9.90 SPECint17 (1.94/GHz) and 12.20 SPECfp17: a clean +7.1% integer IPC and +11.5% floating-point jump purely from keeping a full 32 MB CCD L3 cache plus 256-bit LPDDR5X bandwidth!"
        ],
        paragraphsZh: [
          "在我们的 CPU PPA 数据库里藏着一组绝佳对照：锐龙 AI Max+ 395（Strix Halo）与锐龙 AI 9 HX 370（Strix Point）同为 TSMC N4P Zen 5 大核，最高加速频率也完全同为 5.10 GHz。然而 Strix Halo 的 SPECint17 跑出 10.60（2.08/GHz）、SPECfp17 高达 13.60，而 L3 减半至 16 MB 的 HX 370 仅为 9.90 与 12.20：仅凭满血 32 MB L3 与 256-bit 宽内存，就在同频下换来 +7.1% 整数与 +11.5% 浮点 IPC 飞跃！"
        ]
      }
    ]
  },
  {
    slug: "qualcomm-oryon-to-8ee6-2nm",
    category: "chip",
    categoryLabelEn: "Chip Teardown | Qualcomm",
    categoryLabelZh: "单芯精剖 | 高通",
    date: "2026-04-19",
    readTimeMin: 8,
    featured: false,
    coverImage: "assets/img/dieshots/kurnal_qc_8ee6.webp",
    coverCredit: "Qualcomm Snapdragon 8 Elite Extreme Gen 6 SM8975 (TSMC N2P, 133.2 mm2) by Kurnal Insights",
    titleEn: "Qualcomm Snapdragon 8EE6 (SM8975) on TSMC N2P: Inside a 5.01 GHz 2nm Mobile Oryon Floorplan",
    titleZh: "单芯精剖高通骁龙 8EE6 (SM8975)：TSMC N2P 2nm 工艺如何塞下 5.01 GHz 自研 Oryon 与 Adreno 850？",
    excerptEn: "Comparing three generations of Qualcomm mobile Oryon die shots (SM8750 N3E -> SM8850 N3P -> SM8975 8EE6 N2P 133.2 mm2) reveals how Qualcomm's L3-less dual-L2 cluster layout broke the 5 GHz mobile barrier.",
    excerptZh: "横向解剖高通三代移动端自研 Oryon 实拍图（骁龙 8 至尊版 N3E -> 第五代 N3P -> 全新 8EE6 SM8975 N2P 133.2 mm2），看懂无 L3 双共享 L2 架构如何突破手机 5 GHz 频率天花板。",
    relatedLinks: [
      { labelEn: "Inspect Snapdragon 8EE6 2nm Die Shot", labelZh: "打开骁龙 8EE6 (SM8975) 2nm 原图", href: "dieshots.html#kurnal_qc_8ee6" },
      { labelEn: "Verify Oryon L-Shaped Contours in PPA", labelZh: "在 PPA 实验室查看 Oryon L 形轮廓", href: "ppa.html" }
    ],
    sections: [
      {
        headingEn: "1. Three Consecutive Nodes in Three Years: N3E (124.1) -> N3P (126.0) -> N2P (133.2 mm2)",
        headingZh: "1. 三年连跳三代节点：从 N3E 124.1 mm2 到 N2P 133.2 mm2 的高通进化",
        paragraphsEn: [
          "Open our Qualcomm die shots side by side: Snapdragon 8 Elite SM8750 (TSMC N3E, 124.1 mm2, 4.32/4.47 GHz), Snapdragon 8 Elite Gen 5 SM8850 (TSMC N3P, 126.2 mm2, 4.61 GHz), and the brand-new 2026 flagship Snapdragon 8 Elite Extreme Gen 6 SM8975 / 8EE6 (TSMC N2P, 10.75 x 12.39 mm = 133.2 mm2, 5.01 GHz!).",
          "Unlike Apple's sub-100 mm2 A19 Pro / A20 Pro (which leave the cellular 5G modem on a separate chip), Qualcomm integrates a full Snapdragon X105 5G baseband directly inside the 133.2 mm2 N2P die alongside 8 custom Oryon cores, a massive 3-slice Adreno 850 GPU (1.45 GHz + 6 MB GMEM), Dual Hexagon V83 NPUs with 12 MB TCM, and Spectra ISP: making 8EE6 one of the densest all-in-one SoCs ever built."
        ],
        paragraphsZh: [
          "将本站收录的三代高通自研 Oryon 手机旗舰实拍一字排开：骁龙 8 至尊版 SM8750（TSMC N3E，124.1 mm2，4.32/4.47 GHz）、第五代 SM8850（TSMC N3P，126.2 mm2，4.61 GHz），以及全新登场的 2026 旗舰 8EE6 SM8975（TSMC N2P 2nm，10.75 x 12.39 mm = 133.2 mm2，主频冲破 5.01 GHz！）。",
          "与采用外挂基带、将面积控制在 100 mm2 以内的 Apple A19/A20 Pro 不同，高通在这颗 133.2 mm2 的 N2P 芯片内硬生生塞进了 8 核自研 Oryon、三切片 Adreno 850 GPU（1.45 GHz + 6 MB GMEM）、配 12 MB TCM 的双 Hexagon V83 NPU、Spectra ISP 以及完整的 X105 5G 基带，晶体管集成度堪称移动端巨兽。"
        ],
        table: {
          headersEn: ["Qualcomm Flagship SoC", "Node", "Die Size", "CPU Cluster & Peak Clock", "Cache Topology", "GPU & Modem"],
          headersZh: ["高通旗舰 SoC", "工艺", "芯片尺寸", "CPU 配置与峰值主频", "缓存拓扑", "GPU 与基带"],
          rowsEn: [
            ["Snapdragon 8 Elite (SM8750)", "TSMC N3E", "124.1 mm2", "2x Oryon-L (4.32-4.47 GHz) + 6x M", "12M+12M L2 + 8M SLC", "Adreno 830 + X80 5G"],
            ["Snapdragon 8E Gen 5 (SM8850)", "TSMC N3P", "126.2 mm2", "2x Oryon 3rd-L (4.61 GHz) + 6x M", "12M+12M L2 + 8M SLC", "Adreno 840 + X85 5G"],
            ["Snapdragon 8EE6 (SM8975)", "TSMC N2P", "133.2 mm2", "2x Oryon-L (5.01 GHz) + 6x M (3.74)", "Unified 16MB L2 + 8M SLC", "Adreno 850 (1.45G) + X105 5G"]
          ],
          rowsZh: [
            ["骁龙 8 至尊版 (SM8750)", "TSMC N3E", "124.1 mm2", "2x Oryon-L (4.32-4.47 GHz) + 6x M", "12M+12M L2 + 8M SLC", "Adreno 830 + X80 5G"],
            ["骁龙 8E Gen 5 (SM8850)", "TSMC N3P", "126.2 mm2", "2x Oryon 3代-L (4.61 GHz) + 6x M", "12M+12M L2 + 8M SLC", "Adreno 840 + X85 5G"],
            ["骁龙 8EE6 (SM8975)", "TSMC N2P", "133.2 mm2", "2x Oryon-L (5.01 GHz) + 6x M (3.74)", "16MB 共享 L2 + 8M SLC", "Adreno 850 (1.45G) + X105 5G"]
          ]
        }
      },
      {
        headingEn: "2. Staggered L-Shaped Oryon Floorplan: How 8EE6 Reorganized Its Cache Spine",
        headingZh: "2. 错位 L 形核心排布：8EE6 如何重构 16 MB 共享 L2 脊柱？",
        paragraphsEn: [
          "Look closely at the upper-right CPU quadrant of kurnal_qc_8ee6.webp compared with SM8850 (kurnal_qc_8elite_gen5.webp). On SM8850, the two Oryon-L cores sit above and below a dedicated 12 MiB L-cluster L2 while six Oryon-M cores wrap their own separate 12 MiB M-cluster L2. On 8EE6 (SM8975), Qualcomm redesigned the CPU quadrant around a unified 16 MiB horizontal L2 cache bridge with the two 5.01 GHz Oryon-L prime cores staggered diagonally (upper-left and lower-left of the L2 bridge) and the six 3.74 GHz Oryon-M cores lining the top and bottom edges!",
          "Why stagger the two 5.01 GHz Oryon-L cores instead of placing them side by side? Thermal spreading! Placing two 5 GHz hotspots diagonally across a large SRAM buffer keeps peak junction temperature lower during bursty single- and dual-thread mobile loads, letting TSMC N2P's nanosheet GAA transistors sustain higher boost bins."
        ],
        paragraphsZh: [
          "细看 8EE6（SM8975）右上角的 CPU 象限并与前代 SM8850 对比，能发现一个极其精妙的物理重构：SM8850 将大核簇与小核簇各自配一块 12 MiB 独立共享 L2；而 8EE6 将中央缓存整合为一条贯穿式的 16 MiB L2 横带，两颗 5.01 GHz 的 Oryon-L 超大核沿对角线一上一下错位排布，6 颗 3.74 GHz Oryon-M 则紧贴 L2 上下两侧！",
          "为什么刻意把两颗 5.01 GHz 大核对角错开而不是并排紧挨？答案是热扩散！将两处 5 GHz 极高热流密度点用大面积低功耗 SRAM 缓存隔开，能显著压低手机轻薄机身内单/双核爆发时的局部热点结温，从而榨干 TSMC N2P 纳米片晶体管的频率潜能。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_qc_8elite_gen5.webp",
          captionEn: "Qualcomm Snapdragon 8 Elite Gen 5 SM8850 (TSMC N3P, 126.2 mm2, Kurnal Insights) for direct comparison against 8EE6: notice how SM8850 kept separate 12 MiB L-cluster and 12 MiB M-cluster L2 blocks.",
          captionZh: "高通第五代骁龙 8 至尊版 SM8850（TSMC N3P，126.2 mm2，Kurnal 标注图），与 8EE6 对比可见双 12 MiB L2 独立簇向统一 16 MiB L2 脊柱的演化。"
        }
      },
      {
        headingEn: "3. Where the Rest of 8EE6's 133.2 mm2 Goes: GPU Slices + 12 MB NPU TCM",
        headingZh: "3. 8EE6 其余硅片去哪了？三切片 Adreno 850 与 12 MB NPU TCM",
        paragraphsEn: [
          "Use the interactive Polygon Ruler on kurnal_qc_8ee6.webp in our Die Shot Gallery: the entire CPU complex occupies only roughly ~18-20% of the 133.2 mm2 die! The lower-right quadrant belongs to Adreno 850's three symmetric shader slices plus 6 MiB on-die GMEM, while the lower-left houses Dual Hexagon V83 NPUs backed by 12 MiB of tightly coupled SRAM (TCM) plus the Snapdragon X105 5G modem. Even on 2nm silicon, a flagship smartphone SoC is overwhelmingly a GPU, AI, ISP, and wireless-modem chip with an 8-core desktop-class CPU tucked into one corner."
        ],
        paragraphsZh: [
          "在 Die Shot 图库中打开 8EE6 原图并用全新的多边形标尺圈测就会发现：整个 8 核 CPU 集群加 16 MB L2 只占 133.2 mm2 总面积的约 18% 至 20%！右下方大片领土被三切片 Adreno 850 与 6 MiB 独享 GMEM 占据，左下方则是配备 12 MiB 紧耦合 SRAM（TCM）的双 Hexagon V83 NPU 与 X105 5G 基带。即便进入 2nm 时代，旗舰手机 SoC 的面积主角依然是图形、AI、影像与通信。"
        ]
      }
    ]
  },
  {
    slug: "china-indigenous-silicon-la664-taishan",
    category: "chip",
    categoryLabelEn: "Chip Teardown | Custom ISA",
    categoryLabelZh: "单芯精剖 | 国产自研核",
    date: "2026-04-19",
    readTimeMin: 8,
    featured: false,
    coverImage: "assets/img/dieshots/kurnal_loongson_3a6000.webp",
    coverCredit: "Loongson 3A6000 (LA664, 9.98x11.59 mm = 115.7 mm2) by Kurnal Insights",
    titleEn: "Custom Cores on Mature Silicon: Loongson 3A6000 (LA664) & Huawei TaiShan V120 Under Dual Logic+SRAM Iso-Node Analysis",
    titleZh: "成熟制程下的自研突围：在真实硅片与同工艺平衡视角下解剖龙芯 3A6000 (LA664) 与华为泰山 V120",
    excerptEn: "When raw silicon comparisons penalize mature lithography by 4-6x, Dual Logic+SRAM Iso-Node normalization tells a startling story: Loongson LA664 shrinks to ~0.92 mm2 iso-N3E Only-L1 at 1.72/GHz, while Huawei TaiShan V120 hits 2.07/GHz with SMT.",
    excerptZh: "原始面积对比往往让成熟制程吃尽 4 至 6 倍密度大亏；打开 Logic+SRAM 同工艺平衡视角，实测 115.7 mm2 龙芯 3A6000 的 LA664 折算 N3E 纯核等效仅约 0.92 mm2（1.72/GHz），华为泰山 V120 更是在 7nm 级跑出 2.07/GHz 扎实 IPC。",
    relatedLinks: [
      { labelEn: "Compare LA664 & TaiShan V120 in Iso-Node PPA", labelZh: "在同工艺 PPA 中对比龙芯与泰山核心", href: "ppa.html" },
      { labelEn: "Inspect Loongson 3A6000 115.7 mm2 Die Shot", labelZh: "查看龙芯 3A6000 精确标定原图", href: "dieshots.html#kurnal_loongson_3a6000" }
    ],
    sections: [
      {
        headingEn: "1. Dissecting Loongson 3A6000's 115.7 mm2 Die Shot: Clean, Textbook 4-Core Symmetry",
        headingZh: "1. 精确解剖 115.7 mm2 龙芯 3A6000：极其规整的四核对称布局",
        paragraphsEn: [
          "Open Kurnal's calibrated 9.98 x 11.59 mm (115.7 mm2) die shot of Loongson 3A6000. Even before running a single benchmark, its physical layout reveals extraordinary design discipline: four symmetric 6-wide LA664 cores sit cleanly on the left and right flanks wrapping four large 4 MB L3 cache banks (16 MB total) down the center, with dual-channel DDR4-3200 PHYs lined cleanly along the bottom edge and HyperTransport / PCIe I/O along the top.",
          "Directly measuring LA664 with our polygon ruler yields 4.80 mm2 Only-L1, 6.14 mm2 With-L2 (compact 256 KB private L2), and 14.63 mm2 With-L3 on mature 12nm-class FinFET silicon (~36 MTr/mm2). At 2.50 GHz, 3A6000 delivers 4.29 SPECint17 (GCC 12) = 1.72 SPECint17/GHz: virtually matching AMD Zen 2/3 and Intel Sunny Cove per clock on a completely clean-sheet RISC ISA (LoongArch)!"
        ],
        paragraphsZh: [
          "打开 Kurnal 精确标定的 9.98 x 11.59 mm（115.7 mm2）龙芯 3A6000 实拍原图，哪怕尚未看跑分，芯片布局本身的工业美感就已令人眼前一亮：四颗完全对称的 6 发射 LA664 核心居于左右两侧，正中整齐排布四块各 4 MB（共 16 MB）L3 缓存阵，底部为双通道 DDR4-3200 物理层，顶部为高速互联接口。",
          "通过本站多边形标尺直接测绘，LA664 在约 12nm 级成熟工艺（约 36 MTr/mm2）上单核 Only-L1 为 4.80 mm2、With-L2 6.14 mm2、With-L3 14.63 mm2。在仅 2.50 GHz 主频下，3A6000 跑出 4.29 SPECint17（1.72/GHz），在完全自主的精简 LoongArch 指令集上达成了媲美 Zen 2/3 与 Sunny Cove 的同频效率！"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_huawei_kunpeng930.webp",
          captionEn: "Huawei Kunpeng 930 server compute die (Kurnal Insights). Packs dense clusters of custom SMT-capable TaiShan V120 ARMv8 cores delivering 2.07 SPECint17/GHz on 7nm-class silicon.",
          captionZh: "华为鲲鹏 930 服务器计算芯片实拍（Kurnal 实拍）。密集集成支持超线程的自研泰山 V120 核心，7nm 级工艺跑出 2.07/GHz 同频效率。"
        }
      },
      {
        headingEn: "2. The Iso-Node Revelation: What Happens When You Strip Away the Lithography Gap?",
        headingZh: "2. 同工艺归一化的震撼瞬间：剥离制程代差后的真实微架构排名",
        paragraphsEn: [
          "Now open our CPU PPA Lab, select Huawei + Loongson + AMD + Intel in the left sidebar, and switch from Raw Silicon to Iso-Node (Logic+SRAM) targeting TSMC N3E! Because Loongson 3A6000 sits on a ~36 MTr/mm2 mature process (roughly 6x less dense in logic than N3E's 215.6 MTr/mm2), its 4.80 mm2 Only-L1 core scales down to an astonishing ~0.92 mm2 iso-N3E equivalent: close to an Apple M5 E-core while achieving 1.72 SPECint/GHz!",
          "Huawei's TaiShan V120 (measured across Kunpeng 930 and Kirin 9000S's SMIC N+2 silicon) reveals an equally impressive story: inside 3.15 mm2 Only-L1 on 7nm-class silicon (~89 MTr/mm2), TaiShan V120 achieves 6.00 SPECint17 at 2.90 GHz = 2.07 SPECint/GHz (beating AMD Zen 3's 1.87/GHz and matching Zen 4's 2.04/GHz!) while supporting 2-way SMT. Normalized to N3E, TaiShan V120 compresses to ~1.35 mm2 Only-L1, proving that both domestic design teams are already building world-class core microarchitectures constrained primarily by fab access rather than RTL engineering."
        ],
        paragraphsZh: [
          "现在打开 CPU PPA 实验室，在左侧边栏同时勾选 Loongson、Huawei、AMD 与 Intel，然后把模式从“原始面积”切换到“同工艺面积 (Iso-Area, 基准 TSMC N3E)”！由于 3A6000 所用的成熟 12nm 级工艺逻辑密度仅为 N3E 的约六分之一，其 4.80 mm2 纯核在剥离制程差距后等效仅约 0.92 mm2：与 Apple M5 小核体量接近，同频效率达到 1.72/GHz！",
          "华为泰山 V120 同样震撼：在 7nm 级工艺（约 89 MTr/mm2）上以 3.15 mm2 纯核实现 2.90 GHz 跑分 6.00（IPC 高达 2.07/GHz，超越 Zen 3 的 1.87/GHz 并追平 Zen 4 的 2.04/GHz！），且原生支持双路超线程。折算至 N3E 后泰山 V120 等效纯核仅约 1.35 mm2：数据雄辩地证明，两支团队的微架构设计水准已跻身世界一线，制约绝对高频与集成度的主要瓶颈在先进光刻工艺而非前端 RTL 能力。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_huawei_k9000s.webp",
          captionEn: "Huawei Kirin 9000S (SMIC N+2 7nm-class, Kurnal Insights). Mobile companion to Kunpeng's TaiShan V120 lineage showing custom SMT big/middle cores alongside Maleoon GPU.",
          captionZh: "华为麒麟 9000S（中芯国际 N+2 7nm 级工艺，Kurnal 实拍），展现移动端自研泰山大核与马良 GPU 的真实硅片布局。"
        }
      },
      {
        headingEn: "3. Why Cache Discipline Matters Even More on Older Lithography",
        headingZh: "3. 成熟工艺下为何必须精打细算每一兆 SRAM？",
        paragraphsEn: [
          "Notice one subtle contrast on Loongson 3A6000's die shot: its private L2 is kept razor-small at just 256 KB (+1.34 mm2 per core), while its 4 MB/core L3 adds a hefty +8.49 mm2 per core on 12nm-class SRAM. On mature nodes where SRAM costs ~3x more area per megabyte than on 3nm, keeping L2 compact and pooling SRAM in shared L3 was the exact right floorplan trade-off to hold total die size at an ultra-manufacturable 115.7 mm2."
        ],
        paragraphsZh: [
          "细看龙芯 3A6000 实拍图还有一个精妙取舍：每核私有 L2 严格克制在仅 256 KB（仅增 1.34 mm2），而每核分摊 4 MB L3 在成熟 SRAM 工艺上就吃掉了 8.49 mm2。在 SRAM 密度仅为 3nm 约三分之一的成熟工艺上，压缩私有 L2、将宝贵面积集中投向共享 L3，正是把整颗桌面四核死死压在 115.7 mm2 高良率甜点区的关键手笔。"
        ]
      }
    ]
  },
  {
    slug: "forgotten-silicon-giants-tulsa-knl-gt4",
    category: "chip",
    categoryLabelEn: "Silicon History | Wild Chips",
    categoryLabelZh: "硅片奇观 | 传奇巨芯",
    date: "2026-04-19",
    readTimeMin: 8,
    featured: false,
    coverImage: "assets/img/dieshots/commons_intel_xeon_tulsa.jpg",
    coverCredit: "Intel Xeon 7130M Tulsa (65nm, 435 mm2, 16 MB L3) by cole8888 (CC BY-SA 2.0)",
    titleEn: "Forgotten Silicon Giants: Xeon 7130M Tulsa (16 MB L3 on 65nm), Iris GT3e + eDRAM, and Knights Landing's 3D MCDRAM",
    titleZh: "被遗忘的硅片奇观：65nm 塞进 16 MB 缓存的至强 Tulsa、Iris GT3e + eDRAM 与 3D 堆叠至强融核",
    excerptEn: "Touring three of the wildest cache and packaging experiments newly added to InsightsLake: a 435 mm2 dual-core Xeon that was >65% SRAM, Intel's 48-EU Iris GT3e iGPU with 64 to 128 MB of on-package eDRAM, and 2016's 490 GB/s 3D HMC memory stack.",
    excerptZh: "盘点本站新收录的三颗脑洞大开的 x86 历史奇芯：单芯 65% 以上全是 16 MB 三级缓存的双核至强 Tulsa、配 64 至 128 MB 在封 eDRAM 的 48-EU Iris GT3e，以及早在十年前就跑出 490 GB/s 带宽的 3D HMC 堆叠内存。",
    relatedLinks: [
      { labelEn: "Inspect Xeon 7130M Tulsa 435 mm2 Die", labelZh: "查看 65nm 至强 Tulsa 巨型缓存原图", href: "dieshots.html#commons_intel_xeon_tulsa" },
      { labelEn: "Inspect Kaby Lake GT3e & HMC Memory Dies", labelZh: "浏览 Kaby Lake GT3e 与 HMC 实拍", href: "dieshots.html" }
    ],
    sections: [
      {
        headingEn: "1. Intel Xeon 7130M Tulsa (2006): A 435 mm2 Dual-Core Chip That Was Over 65% L3 SRAM!",
        headingZh: "1. 至强 7130M Tulsa（2006）：一块 65% 以上面积全是 SRAM 的 435 mm2 双核巨兽",
        paragraphsEn: [
          "Open commons_intel_xeon_tulsa.jpg in our Die Shot Gallery and prepare to laugh out loud at how extreme 2006 server engineering got. Intel's Xeon 7130M (codename Tulsa, 65nm, 1.328 billion transistors, 435 mm2) was the final swan song of the NetBurst Pentium 4 architecture: and it only had TWO CPU cores!",
          "Where did 1.328 billion transistors go on a dual-core chip? Straight into a monstrous, edge-to-edge sea of 16 MB 6T SRAM L3 cache occupying roughly two-thirds of the entire 435 mm2 silicon die! Because NetBurst's 31-stage pipeline and shared front-side bus starved whenever code missed cache, Intel literally built an SRAM warehouse with two small NetBurst cores bolted to the side: a 2006 spiritual ancestor to modern 3D V-Cache!"
        ],
        paragraphsZh: [
          "在 Die Shot 图库里点开新收录的至强 7130M Tulsa（65nm，435 mm2，13.28 亿晶体管）实拍原图，你一定会为 2006 年芯片架构师的极致疯狂而震撼：这颗 NetBurst 奔腾 4 时代的绝唱服务器巨芯，居然只有两颗 CPU 核心！",
          "那 13.28 亿晶体管全去哪了？超过三分之二的面积铺满了一片一望无际的 16 MB 6T SRAM 三级缓存海！因为 NetBurst 超长 31 级流水线与共享前端总线一旦遭遇缓存未命中就会性能雪崩，Intel 索性造了一座巨型 SRAM 仓库，再在边上挂两颗小小的计算核心：堪称近二十年前的平面版“X3D 超级缓存”奇观。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_intel_kaby_lake_gt3e.webp",
          captionEn: "Intel Kaby Lake-U GT3e, 159.1 mm2 (Kurnal Insights). The 48-EU Iris Plus GPU takes about 55% of the CPU die, paired on-package with 64 MB of 22nm eDRAM.",
          captionZh: "Intel Kaby Lake-U GT3e，159.1 mm2（Kurnal 实拍）。48 EU 的 Iris Plus 核显约占整颗处理器 55% 的面积，并在同一封装内外挂 64 MB 22nm eDRAM。"
        }
      },
      {
        headingEn: "2. Iris GT3e + 22nm eDRAM: Intel's Forgotten Pre-Strix-Halo Super-APU",
        headingZh: "2. Iris GT3e + 22nm eDRAM：比 Strix Halo 早十年的“超级核显”尝试",
        paragraphsEn: [
          "A full decade before AMD's 40-CU Strix Halo, Intel tried its own radical super-APU formula with Crystal Well / Iris GT3e. Open both kurnal_intel_kaby_lake_gt3e.webp and kurnal_intel_edram_64mb.webp in our gallery: Intel expanded the integrated GPU to consume about 55% of the entire 14nm CPU die, then solved dual-channel DDR3/DDR4 bandwidth starvation by placing a separate 22nm 64-128 MB eDRAM companion die right beside it on the CPU package!",
          "Because 1T-1C eDRAM achieved ~3x higher cache density than 22nm 6T SRAM, that tiny companion die acted as a blazing-fast 100+ GB/s L4 victim cache for BOTH the CPU cores AND the 48-EU GPU: letting a 2015 desktop Core i7-5775C crush higher-clocked Skylake chips in cache-sensitive games years later."
        ],
        paragraphsZh: [
          "早在 AMD Strix Halo 诞生整整十年前，Intel 就用 Iris GT3e 发起过一次极具前瞻性的超级核显冲锋。同时打开本站收录的 Kaby Lake GT3e 处理器实拍与 22nm 64MB eDRAM 副芯片实拍可以看到：Intel 把核显暴扩到占据整颗 CPU 芯片约 55% 的面积，并在封装基板旁外挂一颗独立的 22nm 64-128 MB eDRAM 硅片！",
          "凭借比同期 6T SRAM 高 3 倍的 1T-1C 嵌入式电容密度，这颗副芯片摇身一变成了 CPU 与核显共享的百 GB/s 级四级受害者缓存，让当年一代神 U i7-5775C 在不少网游中越级反杀更高频的后续架构。"
        ],
        figure: {
          image: "assets/img/dieshots/kurnal_intel_hmc_base.webp",
          captionEn: "Micron / Intel 3D HMC Logic Base Die (28nm logic, 106.9 mm2, Kurnal Insights). Sat beneath vertical TSV DRAM layers inside Knights Landing to deliver 490 GB/s on-package a decade before HBM4.",
          captionZh: "美光/Intel 3D HMC 底层逻辑 Base Die（28nm 逻辑工艺，106.9 mm2，Kurnal 实拍）。位于至强融核 MCDRAM 堆栈最底部，早在 2016 年就以逻辑底片 + TSV DRAM 的形态跑出 490 GB/s 带宽。"
        }
      },
      {
        headingEn: "3. Knights Landing's 3D HMC Stack: Seeing HBM4 Ten Years Early",
        headingZh: "3. 至强融核的 3D HMC 堆栈：提前十年预演 HBM4 形态",
        paragraphsEn: [
          "Completing our trio of wild silicon pioneers is Intel Xeon Phi Knights Landing's 16 GB on-package MCDRAM (co-built with Micron). Unlike early passive-interposer HBM stacks, Knights Landing placed an active 106.9 mm2 28nm Logic Base Die directly beneath 93.9 mm2 TSV-drilled DRAM layers, delivering 490 GB/s inside the CPU package in 2016. Looking at both dies in our Memory category today feels like peering into a time capsule of 2026's HBM4 base-die revolution."
        ],
        paragraphsZh: [
          "压轴登场的则是 2016 年至强融核 Knights Landing 上与美光联合打造的 16 GB 在封 MCDRAM：它没有等待无源硅中介层成熟，而是直接在 93.9 mm2 TSV 堆叠 DRAM 下方垫了一颗 106.9 mm2 的 28nm 有源逻辑 Base Die，在当时就飙出 490 GB/s 封装内带宽。今天在我们新增的内存芯片分类中回望这两张实拍图，仿佛提前十年看到了 2026 年 HBM4 逻辑底片革命的预告片。"
        ]
      }
    ]
  }
];
