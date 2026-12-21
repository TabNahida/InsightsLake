window.INSIGHTS_SILICON = {
  "version": "v0.7.0",
  "dieshots": [
    {
      "slug": "apple_m1_poly",
      "chipGroup": "Apple M1",
      "name": "Apple M1 (Polysilicon 5x, Fritzchens Fritz)",
      "nameZh": "Apple M1 全芯片多晶硅显微图 (Fritzchens Fritz)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Firestorm (4P) + Icestorm (4E) + AGX G13 (8-Core GPU)",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2020,
      "dieAreaMm2": 118.9,
      "dieWidthMm": 10.9,
      "dieHeightMm": 10.9,
      "transistorsB": 16.0,
      "shotType": "Polysilicon 5x",
      "featured": true,
      "summaryEn": "Full-die polysilicon capture of Apple M1 on TSMC N5. Resolves 4 Firestorm P-cores, 12 MB shared L2, 4 Icestorm E-cores, 8-core GPU, 16-core ANE, and dual-edge 128-bit LPDDR4X PHYs.",
      "summaryZh": "TSMC N5 工艺 Apple M1 多晶硅原图，清晰分辨 4 颗 Firestorm 大核与 12 MB 共享 L2、4 颗 Icestorm 小核、8 核 GPU、16 核神经网络引擎及 128-bit LPDDR4X PHY。",
      "regions": [
        {
          "label": "4x Firestorm P-Cores + 12MB L2",
          "labelZh": "4x Firestorm 大核 + 12MB 共享 L2",
          "type": "cpu",
          "areaMm2": 14.6,
          "shape": "polygon",
          "points": [
            [
              0.02,
              0.295
            ],
            [
              0.28,
              0.295
            ],
            [
              0.28,
              0.788
            ],
            [
              0.02,
              0.788
            ]
          ]
        },
        {
          "label": "4x Icestorm E-Cores + 4MB L2",
          "labelZh": "4x Icestorm 小核 + 4MB L2 (左下)",
          "type": "ecore",
          "areaMm2": 5.3,
          "shape": "polygon",
          "points": [
            [
              0.018,
              0.792
            ],
            [
              0.29,
              0.792
            ],
            [
              0.29,
              0.892
            ],
            [
              0.018,
              0.892
            ]
          ]
        },
        {
          "label": "8-Core Apple AGX G13 GPU (Stepped L)",
          "labelZh": "8 核 Apple AGX G13 GPU (倒 L 形含 7/8 核)",
          "type": "gpu",
          "areaMm2": 24.8,
          "shape": "polygon",
          "points": [
            [
              0.055,
              0.052
            ],
            [
              0.71,
              0.052
            ],
            [
              0.71,
              0.402
            ],
            [
              0.28,
              0.402
            ],
            [
              0.28,
              0.29
            ],
            [
              0.055,
              0.29
            ]
          ]
        },
        {
          "label": "16-Core Neural Engine (ANE, Center)",
          "labelZh": "16 核神经网络引擎 ANE (中央双列 16 阵)",
          "type": "npu",
          "areaMm2": 7.8,
          "shape": "polygon",
          "points": [
            [
              0.278,
              0.512
            ],
            [
              0.478,
              0.512
            ],
            [
              0.478,
              0.756
            ],
            [
              0.278,
              0.756
            ]
          ]
        },
        {
          "label": "128-bit LPDDR4X PHY + MC (Bottom)",
          "labelZh": "底部 LPDDR4X 物理层与控制器 (避开雷电/显示)",
          "type": "io",
          "areaMm2": 8.1,
          "shape": "polygon",
          "points": [
            [
              0.058,
              0.88
            ],
            [
              0.275,
              0.88
            ],
            [
              0.275,
              0.855
            ],
            [
              0.515,
              0.855
            ],
            [
              0.515,
              0.968
            ],
            [
              0.058,
              0.968
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/apple_m1_poly.jpg",
      "bytes": 612794,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0 Public Domain",
      "sourcePlatform": "Flickr",
      "sourceUrl": "https://www.flickr.com/photos/130561288@N04/55302205348/in/album-72177720333938768/"
    },
    {
      "slug": "intel_lunar_lake_poly",
      "chipGroup": "Intel Lunar Lake",
      "name": "Intel Lunar Lake Full Package (Polysilicon, 27.4x28.0 mm, Fritzchens Fritz)",
      "nameZh": "Intel Lunar Lake 全封装多晶硅俯视图 (Fritzchens Fritz)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Lion Cove (4P) + Skymont (4LPE) + Xe2 (8-Core) + PoP LPDDR5X",
      "processNode": "TSMC N3B + N6",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 767.2,
      "dieWidthMm": 27.4,
      "dieHeightMm": 28.0,
      "transistorsB": 17.8,
      "shotType": "Polysilicon 5x",
      "featured": true,
      "summaryEn": "Full-package polysilicon capture (calibrated to full 27.4 x 28.0 mm BGA frame so tracing any die or block yields exact physical mm2!) showing 2x Micron LPDDR5X-8533 PoP stacks, the 140.4 mm2 N3B Compute Tile (Xe2 left, Media/SLC/NPU4/Skymont/Display center, Lion Cove/IPU right), and the 47.6 mm2 N6 Platform Controller Tile.",
      "summaryZh": "Lunar Lake 封装级多晶硅俯视图（按完整 27.4 x 28.0 mm 封装帧标定，直接描边任意芯片或功能区即可测得真实物理 mm2！），顶部为双在封 LPDDR5X，下方为 140.4 mm2 N3B 计算砖与 47.6 mm2 N6 平台控制砖。",
      "regions": [
        {
          "label": "2x Micron LPDDR5X-8533 PoP (32 GB)",
          "labelZh": "2x 美光在封 PoP LPDDR5X-8533 内存",
          "type": "cache",
          "areaMm2": 110.0,
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.038
            ],
            [
              0.955,
              0.038
            ],
            [
              0.955,
              0.29
            ],
            [
              0.045,
              0.29
            ]
          ]
        },
        {
          "label": "128-bit LPDDR5X-8533 PHY",
          "labelZh": "128-bit LPDDR5X-8533 物理层",
          "type": "io",
          "areaMm2": 9.2,
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.372
            ],
            [
              0.798,
              0.372
            ],
            [
              0.798,
              0.398
            ],
            [
              0.305,
              0.398
            ]
          ]
        },
        {
          "label": "8-Core Xe2-LPG GPU + Render Slices + 8MB L2",
          "labelZh": "8 核 Xe2-LPG 核显 + Render Slice + 8MB L2",
          "type": "gpu",
          "areaMm2": 34.5,
          "shape": "polygon",
          "points": [
            [
              0.206,
              0.398
            ],
            [
              0.38,
              0.398
            ],
            [
              0.38,
              0.674
            ],
            [
              0.206,
              0.674
            ]
          ]
        },
        {
          "label": "Media Engine (AV1/HEVC/VVC)",
          "labelZh": "媒体编解码引擎 (Media Engine)",
          "type": "io",
          "areaMm2": 12.8,
          "shape": "polygon",
          "points": [
            [
              0.382,
              0.4
            ],
            [
              0.542,
              0.4
            ],
            [
              0.542,
              0.486
            ],
            [
              0.382,
              0.486
            ]
          ]
        },
        {
          "label": "Memory Controller + 2x 4MB SLC",
          "labelZh": "内存控制器 + 8MB 系统级缓存 (SLC)",
          "type": "cache",
          "areaMm2": 11.5,
          "shape": "polygon",
          "points": [
            [
              0.544,
              0.4
            ],
            [
              0.646,
              0.4
            ],
            [
              0.646,
              0.486
            ],
            [
              0.544,
              0.486
            ]
          ]
        },
        {
          "label": "Intel NPU 4 (6x NCE + 2MB Scratchpad + L2)",
          "labelZh": "Intel NPU 4 (6 神经引擎 + 2MB 缓存)",
          "type": "npu",
          "areaMm2": 14.5,
          "shape": "polygon",
          "points": [
            [
              0.382,
              0.488
            ],
            [
              0.518,
              0.488
            ],
            [
              0.518,
              0.595
            ],
            [
              0.494,
              0.595
            ],
            [
              0.494,
              0.674
            ],
            [
              0.382,
              0.674
            ]
          ]
        },
        {
          "label": "4x Skymont LP-E E-Cores + 4MB L2",
          "labelZh": "4x Skymont 低功耗小核岛 + 4MB L2",
          "type": "ecore",
          "areaMm2": 7.0,
          "shape": "polygon",
          "points": [
            [
              0.52,
              0.495
            ],
            [
              0.625,
              0.495
            ],
            [
              0.625,
              0.595
            ],
            [
              0.52,
              0.595
            ]
          ]
        },
        {
          "label": "Display Engine",
          "labelZh": "显示引擎 (Display Engine)",
          "type": "io",
          "areaMm2": 9.8,
          "shape": "polygon",
          "points": [
            [
              0.496,
              0.598
            ],
            [
              0.625,
              0.598
            ],
            [
              0.625,
              0.672
            ],
            [
              0.496,
              0.672
            ]
          ]
        },
        {
          "label": "4x Lion Cove P-Cores + 12MB L3 Ring",
          "labelZh": "4x Lion Cove 大核 + 12MB L3 环形缓存",
          "type": "cpu",
          "areaMm2": 21.4,
          "shape": "polygon",
          "points": [
            [
              0.646,
              0.4
            ],
            [
              0.8,
              0.4
            ],
            [
              0.8,
              0.625
            ],
            [
              0.646,
              0.625
            ]
          ]
        },
        {
          "label": "IPU (Image Processing Unit)",
          "labelZh": "图像信号处理器 (IPU)",
          "type": "npu",
          "areaMm2": 5.8,
          "shape": "polygon",
          "points": [
            [
              0.646,
              0.627
            ],
            [
              0.8,
              0.627
            ],
            [
              0.8,
              0.674
            ],
            [
              0.646,
              0.674
            ]
          ]
        },
        {
          "label": "TSMC N6 Platform Controller Tile",
          "labelZh": "TSMC N6 平台控制砖 (PCIe/TB4/Wi-Fi)",
          "type": "io",
          "areaMm2": 47.6,
          "shape": "polygon",
          "points": [
            [
              0.376,
              0.688
            ],
            [
              0.8,
              0.688
            ],
            [
              0.8,
              0.822
            ],
            [
              0.376,
              0.822
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/intel_lunar_lake_poly.jpg",
      "bytes": 1373052,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0 Public Domain",
      "sourcePlatform": "Flickr",
      "sourceUrl": "https://www.flickr.com/photos/130561288@N04/54494062639/in/album-72177720325828681/"
    },
    {
      "slug": "intel_arrow_lake",
      "chipGroup": "Intel Arrow Lake",
      "name": "Intel Arrow Lake-S LGA1851 Full Package (Optical, 45.0x37.5 mm, Fritzchens Fritz)",
      "nameZh": "Intel Arrow Lake-S LGA1851 全封装实拍 (Fritzchens Fritz)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Lion Cove (8P) + Skymont (16E) + N3B/N5P/N6 Foveros",
      "processNode": "TSMC N3B + N5P + N6",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 1687.5,
      "dieWidthMm": 45.0,
      "dieHeightMm": 37.5,
      "transistorsB": 17.8,
      "shotType": "Delidded Package Optical",
      "featured": false,
      "summaryEn": "Delidded top-down optical view of the full 45.0 x 37.5 mm Core Ultra 200S LGA1851 substrate showing all four active Foveros tiles (114.5 mm2 N3B Compute Tile, N5P Graphics Tile, N6 SoC Tile, N6 I/O Tile) plus filler tiles.",
      "summaryZh": "开盖顶视完整 45.0 x 37.5 mm Arrow Lake-S LGA1851 封装基板，清晰展示 Foveros 基底上的 114.5 mm2 N3B 计算砖、N5P 核显砖、N6 SoC 砖与 I/O 砖排布。",
      "regions": [],
      "image": "assets/img/dieshots/intel_arrow_lake.jpg",
      "bytes": 779407,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0 Public Domain",
      "sourcePlatform": "Flickr",
      "sourceUrl": "https://www.flickr.com/photos/130561288@N04/54493521226/in/album-72177720325839848/"
    },
    {
      "slug": "intel_raptor_lake_13900k_labelled",
      "chipGroup": "Intel Raptor Lake-S",
      "name": "Intel Core i9-13900K Annotated Floorplan (JmsDoug / Fritzchens Fritz)",
      "nameZh": "Intel Core i9-13900K 全模块标注图 (JmsDoug / Fritzchens Fritz)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Raptor Cove (8P) + Gracemont (16E) Monolithic",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 257.0,
      "dieWidthMm": 23.8,
      "dieHeightMm": 10.8,
      "transistorsB": 25.9,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Color-coded floorplan built on Fritzchens Fritz's 13900K die shot. Clearly shows 8 Raptor Cove P-cores (5.45 mm2 Only-L1 / 9.55 mm2 With-L3), four 4-core Gracemont clusters, 36 MB L3 ring, DDR5/DDR4 & PCIe 5.0 PHYs.",
      "summaryZh": "基于 Fritzchens Fritz 原图制作的 13900K 模块标注图，直观对比单颗 Raptor Cove 大核与 4 核 Gracemont 小核簇的面积等价关系，以及左侧 DDR5 与 PCIe 5.0 物理层。",
      "regions": [
        {
          "label": "Top 4x Raptor Cove P-Cores + L2",
          "labelZh": "上方 4x Raptor Cove 大核 + L2",
          "type": "cpu",
          "areaMm2": 31.4,
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.068
            ],
            [
              0.585,
              0.068
            ],
            [
              0.585,
              0.358
            ],
            [
              0.2,
              0.358
            ]
          ]
        },
        {
          "label": "Bottom 4x Raptor Cove P-Cores + L2",
          "labelZh": "下方 4x Raptor Cove 大核 + L2",
          "type": "cpu",
          "areaMm2": 31.4,
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.655
            ],
            [
              0.585,
              0.655
            ],
            [
              0.585,
              0.95
            ],
            [
              0.2,
              0.95
            ]
          ]
        },
        {
          "label": "36 MB Shared L3 Ring + Compute Fabric",
          "labelZh": "36 MB 共享 L3 环与互连织物",
          "type": "cache",
          "areaMm2": 34.0,
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.362
            ],
            [
              0.84,
              0.362
            ],
            [
              0.84,
              0.65
            ],
            [
              0.2,
              0.65
            ]
          ]
        },
        {
          "label": "Top 8x Gracemont E-Cores + L2",
          "labelZh": "上方 8x Gracemont 小核 (2 簇)",
          "type": "ecore",
          "areaMm2": 13.5,
          "shape": "polygon",
          "points": [
            [
              0.588,
              0.068
            ],
            [
              0.84,
              0.068
            ],
            [
              0.84,
              0.358
            ],
            [
              0.588,
              0.358
            ]
          ]
        },
        {
          "label": "Bottom 8x Gracemont E-Cores + L2",
          "labelZh": "下方 8x Gracemont 小核 (2 簇)",
          "type": "ecore",
          "areaMm2": 13.5,
          "shape": "polygon",
          "points": [
            [
              0.588,
              0.655
            ],
            [
              0.84,
              0.655
            ],
            [
              0.84,
              0.955
            ],
            [
              0.588,
              0.955
            ]
          ]
        },
        {
          "label": "T-Gamma DDR5/4 PHY + Dual-Ch MC",
          "labelZh": "T/倒 L 形 DDR5/4 PHY + 双通道内存控制器",
          "type": "io",
          "areaMm2": 16.7,
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.014
            ],
            [
              0.562,
              0.014
            ],
            [
              0.562,
              0.057
            ],
            [
              0.199,
              0.057
            ],
            [
              0.199,
              0.454
            ],
            [
              0.098,
              0.454
            ],
            [
              0.098,
              0.057
            ],
            [
              0.008,
              0.057
            ]
          ]
        },
        {
          "label": "PCIe 5.0 / 4.0 & DMI 4.0 PHYs",
          "labelZh": "PCIe 5.0 / 4.0 与 DMI 4.0 物理层",
          "type": "io",
          "areaMm2": 7.5,
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.064
            ],
            [
              0.096,
              0.064
            ],
            [
              0.096,
              0.708
            ],
            [
              0.008,
              0.708
            ]
          ]
        },
        {
          "label": "Intel UHD 770 iGPU + Media Engine",
          "labelZh": "Intel UHD 770 核显与媒体引擎",
          "type": "gpu",
          "areaMm2": 28.0,
          "shape": "polygon",
          "points": [
            [
              0.843,
              0.068
            ],
            [
              0.988,
              0.068
            ],
            [
              0.988,
              0.955
            ],
            [
              0.843,
              0.955
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/intel_raptor_lake_13900k_labelled.jpg",
      "bytes": 754643,
      "artist": "JmsDoug and Fritzchens Fritz",
      "artistGroup": "JmsDoug / Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Core_i9-13900K_Labelled_Die_Shot.jpg"
    },
    {
      "slug": "intel_skylake_sp_xcc",
      "chipGroup": "Intel Skylake-SP XCC",
      "name": "Intel Xeon Skylake-SP XCC (28-Core Monolithic)",
      "nameZh": "Intel Xeon Skylake-SP XCC 28 核巨型单芯片",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Skylake-SP 28-Core Mesh + 6-ch DDR4",
      "processNode": "Intel 14nm+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 698.0,
      "dieWidthMm": 32.0,
      "dieHeightMm": 21.8,
      "transistorsB": 8.0,
      "shotType": "Polysilicon Optical",
      "featured": false,
      "summaryEn": "Near-reticle 698 mm2 monolithic server die with 28 cores arranged in a 2D mesh. Textbook illustration of monolithic wafer edge loss versus chiplet EPYC.",
      "summaryZh": "逼近光罩极限的 698 mm2 单芯片 28 核至强处理器，是单芯片良率损耗与 Chiplet 路线对比的经典样本。",
      "regions": [],
      "image": "assets/img/dieshots/intel_skylake_sp_xcc.jpg",
      "bytes": 1447106,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel@14nm@Skylake@Skylake-SP(XCC)@Xeon(ES)@QJW5_DSCx10@5x.jpg"
    },
    {
      "slug": "intel_rocket_lake_cypress",
      "chipGroup": "Intel Rocket Lake",
      "name": "Intel Rocket Lake-S (Cypress Cove 14nm Backport)",
      "nameZh": "Intel Rocket Lake-S (14nm 回迁版 Cypress Cove)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Cypress Cove (8C) + Xe-LP iGPU",
      "processNode": "Intel 14nm+++",
      "nmTier": "12/14nm",
      "year": 2021,
      "dieAreaMm2": 276.0,
      "dieWidthMm": 23.4,
      "dieHeightMm": 11.8,
      "transistorsB": 6.0,
      "shotType": "Polysilicon Optical",
      "featured": false,
      "summaryEn": "Sunny Cove 10nm microarchitecture backported onto 14nm+++, showing how wider cores inflate die area on older lithography.",
      "summaryZh": "将 10nm Sunny Cove 微架构回迁至 14nm+++ 工艺的代表作品，单核占地巨大。",
      "regions": [],
      "image": "assets/img/dieshots/intel_rocket_lake_cypress.jpg",
      "bytes": 732215,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC BY 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel@14nm@Cypress_Cove@Rocket_Lake-S@Core_i5-11400@SRKP0_DSCx08_poly@5xDICLA.jpg"
    },
    {
      "slug": "intel_coffee_lake_9900k",
      "chipGroup": "Intel Coffee Lake",
      "name": "Intel Core i9-9900K (Coffee Lake-R 8C)",
      "nameZh": "Intel Core i9-9900K (Coffee Lake-R 8 核)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Skylake Derivative (8C) + UHD 630",
      "processNode": "Intel 14nm++",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 177.0,
      "dieWidthMm": 19.4,
      "dieHeightMm": 9.1,
      "transistorsB": 3.0,
      "shotType": "Polysilicon Optical",
      "featured": false,
      "summaryEn": "8-core monolithic ring-bus Coffee Lake Refresh die shot showing symmetric dual-column cores and large GT2 graphics slice.",
      "summaryZh": "经典 8 核环形总线 14nm++ 桌面处理器，左右对称排列 8 颗核心与大型核显区块。",
      "regions": [],
      "image": "assets/img/dieshots/intel_coffee_lake_9900k.jpg",
      "bytes": 975338,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel@14nm%2B%2B@CoffeeLake@Coffee_Lake-R@i9-9900K@SRG19_DSCx03_poly@5x.jpg"
    },
    {
      "slug": "intel_cannon_lake_10nm",
      "chipGroup": "Intel Cannon Lake",
      "name": "Intel Cannon Lake (First 10nm Palm Cove Die)",
      "nameZh": "Intel Cannon Lake (初代 10nm Palm Cove)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Palm Cove (2C) + Gen10 iGPU (disabled)",
      "processNode": "Intel 10nm",
      "nmTier": "7nm",
      "year": 2018,
      "dieAreaMm2": 70.5,
      "dieWidthMm": 8.2,
      "dieHeightMm": 8.6,
      "transistorsB": 2.0,
      "shotType": "Polysilicon Optical",
      "featured": false,
      "summaryEn": "Rare first-generation Intel 10nm die (2.7x shrink target that used cobalt local interconnects and COAG).",
      "summaryZh": "罕见的初代 Intel 10nm 芯片实拍，见证激进 2.7 倍微缩与钴互连的历史节点。",
      "regions": [],
      "image": "assets/img/dieshots/intel_cannon_lake_10nm.jpg",
      "bytes": 1362272,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel@10nm@CannonLake@PalmCoveCores_-_GT2-Gen10_IGP_RadeonRX540@Core_i3-8121U@NUC8I3CYSM_DSCx12_poly@5xDIC.jpg"
    },
    {
      "slug": "amd_zen2_matisse_ccd_ir",
      "chipGroup": "AMD Zen 2 CCD",
      "name": "AMD Zen 2 Matisse CCD (Infrared)",
      "nameZh": "AMD Zen 2 Matisse 计算小芯片 CCD (红外)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "Zen 2 (8-Core / 2x CCX + 32MB L3)",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2019,
      "dieAreaMm2": 74.0,
      "dieWidthMm": 10.6,
      "dieHeightMm": 7.0,
      "transistorsB": 3.8,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "High-contrast IR capture of AMD's pioneering 7nm chiplet CCD. Directly shows two 4-core CCXs where 32 MB L3 occupies nearly half the compute complex.",
      "summaryZh": "高对比度红外实拍 AMD 首代 7nm 计算小芯片，双 4 核 CCX 与占近半面积的 32 MB L3 缓存一目了然。",
      "regions": [
        {
          "label": "Left 4x Zen 2 Cores + 512KB L2",
          "labelZh": "左侧 4x Zen 2 核心 + L2",
          "type": "cpu",
          "areaMm2": 12.5,
          "shape": "polygon",
          "points": [
            [
              0.042,
              0.085
            ],
            [
              0.295,
              0.085
            ],
            [
              0.295,
              0.915
            ],
            [
              0.042,
              0.915
            ]
          ]
        },
        {
          "label": "Right 4x Zen 2 Cores + 512KB L2",
          "labelZh": "右侧 4x Zen 2 核心 + L2",
          "type": "cpu",
          "areaMm2": 12.5,
          "shape": "polygon",
          "points": [
            [
              0.705,
              0.085
            ],
            [
              0.958,
              0.085
            ],
            [
              0.958,
              0.915
            ],
            [
              0.705,
              0.915
            ]
          ]
        },
        {
          "label": "16 MB Top CCX L3 SRAM",
          "labelZh": "上方 CCX 16 MB 共享 L3",
          "type": "cache",
          "areaMm2": 9.7,
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.085
            ],
            [
              0.695,
              0.085
            ],
            [
              0.695,
              0.445
            ],
            [
              0.305,
              0.445
            ]
          ]
        },
        {
          "label": "16 MB Bottom CCX L3 SRAM",
          "labelZh": "下方 CCX 16 MB 共享 L3",
          "type": "cache",
          "areaMm2": 9.7,
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.555
            ],
            [
              0.695,
              0.555
            ],
            [
              0.695,
              0.915
            ],
            [
              0.305,
              0.915
            ]
          ]
        },
        {
          "label": "Central GMI2 IFOP & Uncore Spine",
          "labelZh": "中部 GMI2 互连与 Uncore 脊柱",
          "type": "io",
          "areaMm2": 4.2,
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.45
            ],
            [
              0.695,
              0.45
            ],
            [
              0.695,
              0.55
            ],
            [
              0.305,
              0.55
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/amd_zen2_matisse_ccd_ir.jpg",
      "bytes": 685765,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@7nm(12nmIO)@Zen2@Matisse@Ryzen_5_3600@100-000000031_BF_1923SUT_9HM6935R90062_DSCx5@CCD_Infrared.jpg"
    },
    {
      "slug": "amd_zen2_matisse_iod_ir",
      "chipGroup": "AMD Matisse cIOD",
      "name": "AMD Zen 2/3 Matisse Client I/O Die (Infrared)",
      "nameZh": "AMD Zen 2/3 Matisse 12nm 桌面 I/O Die (红外)",
      "vendor": "AMD",
      "category": "io",
      "architecture": "cIOD (Dual-Ch DDR4 + 24x PCIe 4.0 + 2x GMI2)",
      "processNode": "GF 12LP",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 125.0,
      "dieWidthMm": 13.0,
      "dieHeightMm": 9.6,
      "transistorsB": 2.09,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "Direct proof of the analog I/O scaling wall: 128-bit DDR4 (20.8 mm2) and 24-lane PCIe 4.0 (13.8 mm2) wrap the outer edges of this cost-optimized 12nm die.",
      "summaryZh": "高速模拟面积黑洞的直观实证：双通道 DDR4 (20.8 mm2) 与 24 通道 PCIe 4.0 (13.8 mm2) 环绕整颗低成本 12nm I/O Die 四周。",
      "regions": [
        {
          "label": "Dual-Channel DDR4 PHY + MC (Left, Stepped)",
          "labelZh": "左侧双通道 DDR4 PHY + 控制器 (不规则阶梯)",
          "type": "io",
          "areaMm2": 20.8,
          "shape": "polygon",
          "points": [
            [
              0.012,
              0.018
            ],
            [
              0.175,
              0.018
            ],
            [
              0.175,
              0.205
            ],
            [
              0.29,
              0.205
            ],
            [
              0.29,
              0.475
            ],
            [
              0.235,
              0.475
            ],
            [
              0.235,
              0.625
            ],
            [
              0.175,
              0.625
            ],
            [
              0.175,
              0.775
            ],
            [
              0.012,
              0.775
            ]
          ]
        },
        {
          "label": "PCIe 4.0 x24 SerDes PHY (Bottom)",
          "labelZh": "底部 PCIe 4.0 x24 SerDes PHY (避开左下 USB2)",
          "type": "io",
          "areaMm2": 13.8,
          "shape": "polygon",
          "points": [
            [
              0.245,
              0.835
            ],
            [
              0.905,
              0.835
            ],
            [
              0.905,
              0.985
            ],
            [
              0.245,
              0.985
            ]
          ]
        },
        {
          "label": "2x CCD IFOP / GMI2 Links (Top)",
          "labelZh": "顶部双路 CCD IFOP / GMI2 互连",
          "type": "cache",
          "areaMm2": 7.8,
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.015
            ],
            [
              0.765,
              0.015
            ],
            [
              0.765,
              0.148
            ],
            [
              0.18,
              0.148
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/amd_zen2_matisse_iod_ir.jpg",
      "bytes": 591997,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@7nm(12nmIO)@Zen2@Matisse@Ryzen_5_3600@100-000000031_BF_1923SUT_9HM6935R90062_DSCx4@IOD_Infrared.jpg"
    },
    {
      "slug": "amd_epyc_rome_siod_ir",
      "chipGroup": "AMD EPYC Rome sIOD",
      "name": "AMD EPYC Rome Server I/O Die (416 mm2 Infrared)",
      "nameZh": "AMD EPYC Rome 服务器 416 mm2 I/O Die (红外)",
      "vendor": "AMD",
      "category": "io",
      "architecture": "sIOD (8-Channel DDR4 + 128x PCIe 4.0 + 8x GMI2)",
      "processNode": "GF 14nm",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 416.0,
      "dieWidthMm": 26.8,
      "dieHeightMm": 15.5,
      "transistorsB": 8.34,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "Massive 416 mm2 symmetric server I/O die consolidating 8 DDR4 memory channels, 128 PCIe 4.0 lanes, and 8 GMI2 chiplet links on mature 14nm silicon.",
      "summaryZh": "416 mm2 对称服务器中央 I/O Die 红外实拍，在成熟 14nm 上集中承载 8 通道 DDR4、128 条 PCIe 4.0 与 8 路 CCD 互连。",
      "regions": [],
      "image": "assets/img/dieshots/amd_epyc_rome_mcm.jpg",
      "bytes": 492531,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@7nm(12nmIOD)@Zen2@Rome@EPYC_7702_ES@2S1404E2VJUG5_BB_ES_DSCx5@NIR.jpg"
    },
    {
      "slug": "amd_zenplus_pinnacle_ridge",
      "chipGroup": "AMD Pinnacle Ridge",
      "name": "AMD Ryzen 2000 Pinnacle Ridge (Zen+ 8C Monolithic)",
      "nameZh": "AMD 锐龙 2000 Pinnacle Ridge (Zen+ 单芯片 8 核)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "Zen+ (2x 4C CCX + 16MB L3 + DDR4 + PCIe 3.0)",
      "processNode": "GF 12LP",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 213.0,
      "dieWidthMm": 21.94,
      "dieHeightMm": 9.65,
      "transistorsB": 4.8,
      "shotType": "Polysilicon Optical",
      "featured": false,
      "summaryEn": "AMD's final monolithic desktop Ryzen die before Zen 2 disaggregated cores and I/O into chiplets.",
      "summaryZh": "AMD 转向 Chiplet 之前的最后一代单芯片桌面锐龙，左右对称排布双 4 核 CCX。",
      "regions": [],
      "image": "assets/img/dieshots/amd_zenplus_pinnacle_ridge.jpg",
      "bytes": 904481,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@12nm@Zen%2B@Pinnalce_Ridge@Ryzen_5_2600@YD2600BBM6IAF_UA_1841PGT_9HIO968W80588_DSCx3_polysilicon@5x.jpg"
    },
    {
      "slug": "amd_ps5_oberon_apu",
      "chipGroup": "AMD PS5 Oberon",
      "name": "Sony PlayStation 5 Oberon APU (Polysilicon 5xLED, Fritzchens Fritz)",
      "nameZh": "索尼 PS5 Oberon APU 光学全芯片原图 (Fritzchens Fritz)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "Zen 2 (8C) + RDNA 2 (36 CU) + 256-bit GDDR6",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 308.0,
      "dieWidthMm": 23.5,
      "dieHeightMm": 13.1,
      "transistorsB": 10.6,
      "shotType": "Polysilicon 5xLED",
      "featured": false,
      "summaryEn": "Full-die 5xLED polysilicon capture of the PS5 custom APU showing 8 Zen 2 cores on the left and 36 RDNA 2 CUs (40 physical with 4 harvested) filling the center.",
      "summaryZh": "PS5 定制 APU 完整 5xLED 多晶硅全芯片实拍，左侧为 8 核 Zen 2，中央密集排布 40 组物理 RDNA 2 CU（屏蔽 4 组冗余提升良率）。",
      "regions": [],
      "image": "assets/img/dieshots/amd_ps5_oberon_apu.jpg",
      "bytes": 1304136,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@7nm@Zen2_RDNA_APU@Oberon@PlayStation5@CXD90060GG_100-000000189_WM33440U00089_S_DSCx9_poly@5xLED.jpg"
    },
    {
      "slug": "amd_ps5_oberon_ir",
      "chipGroup": "AMD PS5 Oberon",
      "name": "Sony PlayStation 5 Oberon APU (Infrared, Fritzchens Fritz)",
      "nameZh": "索尼 PS5 Oberon APU 红外原图 (Fritzchens Fritz)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "Zen 2 (8C) + RDNA 2 (36 CU) + 256-bit GDDR6",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 308.0,
      "dieWidthMm": 23.5,
      "dieHeightMm": 13.1,
      "transistorsB": 10.6,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "Through-silicon infrared counterpart of PS5 Oberon APU highlighting power distribution and GDDR6 memory edge rings.",
      "summaryZh": "PS5 Oberon 红外透视对照图，可与光学原图一键切换比对电路分布。",
      "regions": [],
      "image": "assets/img/dieshots/amd_ps5_oberon_ir.jpg",
      "bytes": 478770,
      "artist": "Fritzchens Fritz from Berlin",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@7nm@Zen2_RDNA_APU@Oberon@PlayStation5@100-000000189_9JF8970V00437_S_DSCx2@IR_(50951750013).jpg"
    },
    {
      "slug": "amd_xbox_one_x_scorpio",
      "chipGroup": "AMD Scorpio",
      "name": "Microsoft Xbox One X Scorpio APU (Polysilicon)",
      "nameZh": "Xbox One X Scorpio 定制 APU (多晶硅)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "Jaguar (8C) + Polaris (40 CU) + 384-bit GDDR5",
      "processNode": "TSMC 16FF+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 359.0,
      "dieWidthMm": 22.8,
      "dieHeightMm": 15.7,
      "transistorsB": 7.0,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Large 359 mm2 16nm console SoC dominated by 40 Polaris CUs and a 384-bit GDDR5 memory interface spanning three sides.",
      "summaryZh": "359 mm2 16nm 主机巨芯，40 组 Polaris CU 与三面环绕的 384-bit GDDR5 接口占据主导。",
      "regions": [],
      "image": "assets/img/dieshots/amd_xbox_one_x_scorpio.jpg",
      "bytes": 1120414,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@16nm@Jaguar_Polaris_APU@Scorpio@XBoxOneX@DG5700GDA87IE_1721SUT_9GW3448T70061_DSCx5_poly@5xBF_NIC.jpg"
    },
    {
      "slug": "steamdeck_aerith",
      "chipGroup": "AMD Aerith",
      "name": "Valve Steam Deck Aerith / Van Gogh APU (Polysilicon)",
      "nameZh": "Valve Steam Deck Aerith 掌机 APU (多晶硅)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "Zen 2 (4C, 4MB L3) + RDNA 2 (8 CU) + 128-bit LPDDR5",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 162.0,
      "dieWidthMm": 13.6,
      "dieHeightMm": 11.9,
      "transistorsB": 6.2,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Compact 162 mm2 handheld APU pairing a single 4-core Zen 2 CCX (4 MB L3) with 8 RDNA 2 CUs and 128-bit LPDDR5.",
      "summaryZh": "162 mm2 紧凑掌机 APU，集成单 4 核 Zen 2（4 MB L3）与 8 CU RDNA 2。",
      "regions": [],
      "image": "assets/img/dieshots/steamdeck_aerith.jpg",
      "bytes": 483903,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0 1.0 Public Domain",
      "sourcePlatform": "Flickr",
      "sourceUrl": "https://www.flickr.com/photos/130561288@N04/53420758121/in/album-72177720313601115/"
    },
    {
      "slug": "nvidia_tu104_rtx2080",
      "chipGroup": "NVIDIA TU104",
      "name": "NVIDIA TU104 (RTX 2080, Polysilicon 5x)",
      "nameZh": "NVIDIA TU104 (RTX 2080 多晶硅原图)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Turing (48 SM / 6 GPC + 4MB L2 + 256-bit GDDR6)",
      "processNode": "TSMC 12FFN",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 545.0,
      "dieWidthMm": 24.4,
      "dieHeightMm": 22.3,
      "transistorsB": 13.6,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Ultra-sharp polysilicon die shot of Turing TU104. First GPU architecture embedding RT and Tensor cores inside every 6.10 mm2 SM, with a slim 4 MB L2 spine down the middle.",
      "summaryZh": "极致清晰的 Turing TU104 多晶硅原图，单组 SM 达 6.10 mm2，中央为纤细的 4 MB L2 缓存带。",
      "regions": [
        {
          "label": "Top 3x GPC / 24x Turing SMs",
          "labelZh": "上方 3 组 GPC / 24 组 Turing SM",
          "type": "gpu",
          "areaMm2": 146.4,
          "shape": "polygon",
          "points": [
            [
              0.072,
              0.078
            ],
            [
              0.928,
              0.078
            ],
            [
              0.928,
              0.39
            ],
            [
              0.072,
              0.39
            ]
          ]
        },
        {
          "label": "Bottom 3x GPC / 24x Turing SMs",
          "labelZh": "下方 3 组 GPC / 24 组 Turing SM",
          "type": "gpu",
          "areaMm2": 146.4,
          "shape": "polygon",
          "points": [
            [
              0.072,
              0.595
            ],
            [
              0.928,
              0.595
            ],
            [
              0.928,
              0.905
            ],
            [
              0.072,
              0.905
            ]
          ]
        },
        {
          "label": "4 MB Central L2 Cache + Crossbar",
          "labelZh": "横向中央 4 MB L2 缓存与交叉开关",
          "type": "cache",
          "areaMm2": 22.0,
          "shape": "polygon",
          "points": [
            [
              0.072,
              0.395
            ],
            [
              0.928,
              0.395
            ],
            [
              0.928,
              0.59
            ],
            [
              0.072,
              0.59
            ]
          ]
        },
        {
          "label": "256-bit GDDR6 Perimeter PHYs (U-Ring)",
          "labelZh": "倒 U 环 256-bit GDDR6 边缘显存 PHY",
          "type": "io",
          "areaMm2": 42.0,
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.01
            ],
            [
              0.992,
              0.01
            ],
            [
              0.992,
              0.925
            ],
            [
              0.942,
              0.925
            ],
            [
              0.942,
              0.062
            ],
            [
              0.058,
              0.062
            ],
            [
              0.058,
              0.925
            ],
            [
              0.008,
              0.925
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/nvidia_tu104_rtx2080.jpg",
      "bytes": 1812608,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@12nm@Turing@TU104@GeForce_RTX_2080@S_TAIWAN_1841A1_PKYN44.000_TU104-400-A1_DSCx7_poly@5xExt.jpg"
    },
    {
      "slug": "nvidia_tu106_rtx2060",
      "chipGroup": "NVIDIA TU106",
      "name": "NVIDIA TU106 (RTX 2060 / 2070, Polysilicon 5x)",
      "nameZh": "NVIDIA TU106 (RTX 2060/2070 多晶硅原图)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Turing (36 SM / 3 GPC + 4MB L2 + 256-bit GDDR6)",
      "processNode": "TSMC 12FFN",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 445.0,
      "dieWidthMm": 24.4,
      "dieHeightMm": 18.2,
      "transistorsB": 10.8,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Three-GPC mainstream Turing die shot showing symmetrical 12-SM clusters and GDDR6 perimeter PHYs.",
      "summaryZh": "三组 GPC 主流图灵核心，结构规整清晰。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_tu106_rtx2060.jpg",
      "bytes": 1462484,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@12nm@Turing@TU106@GeForce_RTX_2060@S_TAIWAN_1844A1_PM4F79.000_TU106-200A-KA-A1_DSCx5_poly@5xExt.jpg"
    },
    {
      "slug": "nvidia_gp102_gtx1080ti",
      "chipGroup": "NVIDIA GP102",
      "name": "NVIDIA GP102 (GTX 1080 Ti / Titan X Pascal)",
      "nameZh": "NVIDIA GP102 (GTX 1080 Ti Pascal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Pascal (30 SM / 6 GPC + 384-bit GDDR5X)",
      "processNode": "TSMC 16FF+",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 471.0,
      "dieWidthMm": 24.4,
      "dieHeightMm": 19.3,
      "transistorsB": 12.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Legendary Pascal gaming flagship on TSMC 16FF+ before RT and Tensor units expanded SM area.",
      "summaryZh": "经典的 16nm Pascal 旗舰核心，尚未引入光追与张量核时的纯光栅化时代代表作。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_gp102_gtx1080ti.jpg",
      "bytes": 1610107,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@16nm@Pascal@GP102@GeForce_GTX_1080_Ti@A_TAIWAN_1653A1_PBFV81.C00_GP102-350-K1-A1_DSCx3_top-metal-layer.jpg"
    },
    {
      "slug": "sony_ps5_ssd_controller",
      "chipGroup": "Sony PS5 SSD",
      "name": "Sony CXD90062GG Custom PS5 12-Ch SSD Controller",
      "nameZh": "索尼 PS5 定制 12 通道 SSD 主控芯片",
      "vendor": "Sony",
      "category": "io",
      "architecture": "12-Channel PCIe 4.0 + Hardware Kraken Decompressor",
      "processNode": "TSMC 12nm/16nm",
      "nmTier": "12/14nm",
      "year": 2020,
      "dieAreaMm2": 42.0,
      "dieWidthMm": 6.4,
      "dieHeightMm": 6.6,
      "transistorsB": 1.0,
      "shotType": "Top-Metal Brightfield",
      "featured": false,
      "summaryEn": "Custom 12-channel NVMe flash controller with hardware Kraken decompression engines enabling 5.5 GB/s raw throughput.",
      "summaryZh": "集成硬件 Kraken 解压引擎的 12 通道定制 NVMe 主控芯片。",
      "regions": [],
      "image": "assets/img/dieshots/sony_ps5_ssd_controller.jpg",
      "bytes": 2211617,
      "artist": "FritzchensFritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sony@SSD-Controller@PlayStation5@CXD90062GG_PSBK990.01_2029_A2P_TW_DSCx5_topmetal@BF.jpg"
    },
    {
      "slug": "samsung_qddr3_sdram",
      "chipGroup": "ZMD U2164C DRAM",
      "name": "ZMD U2164C 64Kbit DRAM Full Die (Nikon 20x, infosecdj)",
      "nameZh": "ZMD U2164C 64Kbit DRAM 完整裸片实拍 (infosecdj)",
      "vendor": "ZMD",
      "category": "memory",
      "architecture": "64Kbit (64Kx1) 1T-1C NMOS Dynamic RAM (8 Sub-Arrays)",
      "processNode": "2um NMOS DRAM",
      "nmTier": "classic",
      "year": 1988,
      "dieAreaMm2": 22.8,
      "dieWidthMm": 7.0,
      "dieHeightMm": 3.25,
      "transistorsB": 0.00014,
      "shotType": "Optical 20x Stitched",
      "featured": false,
      "summaryEn": "Razor-sharp full-die 20x stitched micrograph of a classic ZMD U2164C 64Kbit DRAM displaying 8 uniform capacitor sub-arrays, central row decoders, and left/right perimeter bond pads.",
      "summaryZh": "极其清晰的高倍拼接 ZMD U2164C 64Kbit DRAM 完整裸片实拍，8 组均匀电容存储子阵列、中央译码带与左右焊盘清晰可辨。",
      "regions": [],
      "image": "assets/img/dieshots/samsung_qddr3_sdram.jpg",
      "bytes": 988686,
      "artist": "infosecdj (Wikimedia Commons)",
      "artistGroup": "Wikimedia Commons",
      "license": "CC BY-SA 4.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zentrum-mikroelektronik-dresden_u2164c_infosecdj_mz_nikon20x.jpg"
    },
    {
      "slug": "amd_zen5_ccd_poly_ff",
      "chipGroup": "AMD Zen 5 CCD",
      "name": "AMD Zen 5 Granite Ridge CCD (Polysilicon 5xBF, Fritzchens Fritz)",
      "nameZh": "AMD Zen 5 Granite Ridge CCD 多晶硅全图 (Fritzchens Fritz)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "Zen 5 Eldora (8-Core + 32MB L3)",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 70.6,
      "dieWidthMm": 8.9,
      "dieHeightMm": 7.9,
      "transistorsB": 8.32,
      "shotType": "Polysilicon 5xBF",
      "featured": true,
      "summaryEn": "Full top-down polysilicon capture of the 70.6 mm2 Ryzen 9000 Zen 5 CCD. Clearly separates the 8 Zen 5 cores (4 left, 4 right), central 32 MB L3 SRAM array, and bottom GMI3 link.",
      "summaryZh": "70.6 mm2 锐龙 9000 Zen 5 计算小芯片完整顶视多晶硅图：左右各 4 颗 Zen 5 核心、正中 32 MB L3 SRAM 阵及底部 GMI3 互连清晰可测。",
      "regions": [
        {
          "label": "Left 4x Zen 5 Cores + 1MB L2",
          "labelZh": "左侧 4x Zen 5 核心 + 1MB L2",
          "type": "cpu",
          "areaMm2": 15.5,
          "shape": "polygon",
          "points": [
            [
              0.032,
              0.042
            ],
            [
              0.335,
              0.042
            ],
            [
              0.335,
              0.855
            ],
            [
              0.032,
              0.855
            ]
          ]
        },
        {
          "label": "Right 4x Zen 5 Cores + 1MB L2",
          "labelZh": "右侧 4x Zen 5 核心 + 1MB L2",
          "type": "cpu",
          "areaMm2": 15.5,
          "shape": "polygon",
          "points": [
            [
              0.665,
              0.042
            ],
            [
              0.968,
              0.042
            ],
            [
              0.968,
              0.855
            ],
            [
              0.665,
              0.855
            ]
          ]
        },
        {
          "label": "32 MB Unified L3 SRAM",
          "labelZh": "中央 32 MB 统一 L3 SRAM 缓存",
          "type": "cache",
          "areaMm2": 11.5,
          "shape": "polygon",
          "points": [
            [
              0.34,
              0.052
            ],
            [
              0.66,
              0.052
            ],
            [
              0.66,
              0.845
            ],
            [
              0.34,
              0.845
            ]
          ]
        },
        {
          "label": "GMI3 Die-to-Die PHY (Bottom-Right)",
          "labelZh": "底部右侧 GMI3 封装互连物理层",
          "type": "io",
          "areaMm2": 3.8,
          "shape": "polygon",
          "points": [
            [
              0.325,
              0.875
            ],
            [
              0.955,
              0.875
            ],
            [
              0.955,
              0.972
            ],
            [
              0.325,
              0.972
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/amd_zen5_ccd_poly_ff.jpg",
      "bytes": 1462029,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@4nmCCD(6nmIOD)@Zen5@Granite_Ridge@Ryzen_5_9600X@100-000001405_BY_2429SUY_9AEQ579S40073_DSCx15_CCD_poly@5xBF.jpg"
    },
    {
      "slug": "amd_zen5_iod_poly_ff",
      "chipGroup": "AMD Raphael cIOD",
      "name": "AMD Ryzen 7000/9000 6nm Client I/O Die (Polysilicon, Fritzchens Fritz)",
      "nameZh": "AMD 锐龙 7000/9000 6nm 桌面 I/O Die 多晶硅 (Fritzchens Fritz)",
      "vendor": "AMD",
      "category": "io",
      "architecture": "cIOD (DDR5-128b + 28x PCIe 5.0 + 2 CU RDNA 2)",
      "processNode": "TSMC N6",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 122.0,
      "dieWidthMm": 12.6,
      "dieHeightMm": 9.7,
      "transistorsB": 3.4,
      "shotType": "Polysilicon 5xExt",
      "featured": false,
      "summaryEn": "Top-down polysilicon shot of AMD's 122 mm2 TSMC N6 desktop I/O die used across both Ryzen 7000 and 9000. Compare directly against 12nm Matisse cIOD to see how DDR5 and PCIe 5.0 resisted scaling!",
      "summaryZh": "锐龙 7000/9000 共用的 122 mm2 TSMC N6 I/O Die 多晶硅原图，可与 12nm Matisse cIOD 直接对照验证高速模拟 I/O 的抗微缩特性。",
      "regions": [
        {
          "label": "128-bit DDR5-5600 PHY + MC (Right, Stepped)",
          "labelZh": "右侧 128-bit DDR5 PHY + 内存控制器 (阶梯)",
          "type": "io",
          "areaMm2": 18.4,
          "shape": "polygon",
          "points": [
            [
              0.818,
              0.022
            ],
            [
              0.978,
              0.022
            ],
            [
              0.978,
              0.822
            ],
            [
              0.818,
              0.822
            ],
            [
              0.818,
              0.498
            ],
            [
              0.662,
              0.498
            ],
            [
              0.662,
              0.175
            ],
            [
              0.818,
              0.175
            ]
          ]
        },
        {
          "label": "PCIe 5.0 x28 PHY (Bottom-Left L-Shape)",
          "labelZh": "左下 L 形 PCIe 5.0 x28 PHY (x16 + 3x4)",
          "type": "io",
          "areaMm2": 14.2,
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.68
            ],
            [
              0.088,
              0.68
            ],
            [
              0.088,
              0.835
            ],
            [
              0.502,
              0.835
            ],
            [
              0.502,
              0.985
            ],
            [
              0.015,
              0.985
            ]
          ]
        },
        {
          "label": "2x IFOP / GMI3 CCD Links (Top)",
          "labelZh": "顶部双路 IFOP / GMI3 互连",
          "type": "cache",
          "areaMm2": 6.5,
          "shape": "polygon",
          "points": [
            [
              0.285,
              0.018
            ],
            [
              0.818,
              0.018
            ],
            [
              0.818,
              0.112
            ],
            [
              0.285,
              0.112
            ]
          ]
        }
      ],
      "image": "assets/img/dieshots/amd_zen5_iod_poly_ff.jpg",
      "bytes": 1393346,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD@4nmCCD(6nmIOD)@Zen5@Granite_Ridge@Ryzen_5_9600X@100-000001405_BY_2429SUY_9AEQ579S40073_DSCx17_IOD_poly@5xExt.jpg"
    },
    {
      "slug": "nvidia_ad102_ir_ff",
      "chipGroup": "NVIDIA AD102",
      "name": "NVIDIA AD102 (RTX 4090, Through-Silicon IR, Fritzchens Fritz)",
      "nameZh": "NVIDIA AD102 (RTX 4090 穿硅红外实拍, Fritzchens Fritz)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ada Lovelace (144 SM / 12 GPC + 96MB L2 + 384-bit GDDR6X)",
      "processNode": "TSMC 4N",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 608.5,
      "dieWidthMm": 23.2,
      "dieHeightMm": 26.2,
      "transistorsB": 76.3,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "Non-destructive through-silicon infrared scan of RTX 4090 AD102 showing the 12 GPC rows behind the surface laser marking. Switch to Kurnal's AD102 view to compare the 96 MB L2 spine in detail.",
      "summaryZh": "RTX 4090 AD102 无损穿硅红外实拍，透过表面激光印字可见 12 组 GPC 阵列；可一键切换至 Kurnal 的 AD102 剖析图对照中央 96 MB L2 脊柱。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_ad102_ir_ff.jpg",
      "bytes": 947720,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@5nm@AdaLovelace@AD102@GeForce_RTX_4090@S_TW_2324A1_U2F028.MOW_AD102-301-A1_DSCx6@IR.jpg"
    },
    {
      "slug": "nvidia_ga102_ir_ff",
      "chipGroup": "NVIDIA GA102",
      "name": "NVIDIA GA102 (RTX 3090, Through-Silicon IR, Fritzchens Fritz)",
      "nameZh": "NVIDIA GA102 (RTX 3090 穿硅红外实拍, Fritzchens Fritz)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ampere (84 SM / 7 GPC + 6MB L2 + 384-bit GDDR6X)",
      "processNode": "Samsung 8N",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 628.4,
      "dieWidthMm": 23.4,
      "dieHeightMm": 26.8,
      "transistorsB": 28.3,
      "shotType": "Through-Silicon IR",
      "featured": false,
      "summaryEn": "Through-silicon infrared capture of Samsung 8N GA102 resolving all 7 GPC columns and perimeter GDDR6X PHYs. Compare side-by-side with Kurnal's stripped GA102 view.",
      "summaryZh": "三星 8N GA102 穿硅红外图，可清晰数出 7 组 GPC 纵向阵列；支持与 Kurnal GA102 剥离层视图对照。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_ga102_ir_ff.jpg",
      "bytes": 1000231,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@8nm@Ampere@GA102@GeForce_RTX_3090@S_TW_2032A1_SNNB9W.000_GA102-300-A1_DSCx2@IR_(50715462966).jpg"
    },
    {
      "slug": "nvidia_ga100_commons",
      "chipGroup": "NVIDIA GA100",
      "name": "NVIDIA GA100 (A100 Tensor Core GPU, Optical, Commons CC-BY)",
      "nameZh": "NVIDIA GA100 (A100 826 mm2 巨芯光学图, CC-BY)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ampere HPC (128 SM / 8 GPC + 40MB L2 + 6x HBM2e)",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 826.0,
      "dieWidthMm": 25.0,
      "dieHeightMm": 33.0,
      "transistorsB": 54.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Reticle-limit 826 mm2 AI/HPC monster on TSMC N7 featuring 128 FP64/Tensor SMs and six 1024-bit HBM2e PHYs along left and right edges.",
      "summaryZh": "触及 826 mm2 光罩极限的 TSMC N7 算力巨兽 A100，左右边缘集成 6 组 1024-bit HBM2e 接口。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_ga100_commons.jpg",
      "bytes": 1409464,
      "artist": "Wikimedia Commons Contributor",
      "artistGroup": "Wikimedia Commons",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:GA100_Die_Shot.jpg"
    },
    {
      "slug": "nvidia_tu116_gtx1660_ff",
      "chipGroup": "NVIDIA TU116",
      "name": "NVIDIA TU116 (GTX 1660 Ti, Polysilicon 5x)",
      "nameZh": "NVIDIA TU116 (GTX 1660 Ti 多晶硅原图)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Turing Raster-Only (24 SM / 3 GPC + 192-bit GDDR6)",
      "processNode": "TSMC 12FFN",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 284.0,
      "dieWidthMm": 21.5,
      "dieHeightMm": 13.2,
      "transistorsB": 6.6,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Turing silicon with RT and Tensor hardware stripped out, illustrating the exact area savings versus RTX TU106 on the same TSMC 12FFN node.",
      "summaryZh": "同为 TSMC 12FFN 工艺但移除光追与张量核的图灵核心，直观体现专用 AI/RT 硬件的面积占比。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_tu116_gtx1660_ff.jpg",
      "bytes": 1158588,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia@12nm@Turing@TU116@GeForce_GTX_1660@S_TAIWAN_1941A1_PPHV26.000_TU116-300-A1_DSCx5_poly@5xExt.jpg"
    },
    {
      "slug": "nvidia_tegra_x1_ff",
      "chipGroup": "NVIDIA Tegra X1",
      "name": "NVIDIA Tegra X1 Erista (Nintendo Switch / Shield TV, Annotated)",
      "nameZh": "NVIDIA Tegra X1 (Switch / Shield TV 标注多晶硅)",
      "vendor": "NVIDIA",
      "category": "apu",
      "architecture": "4x Cortex-A57 + 4x A53 + 256-Core Maxwell GPU",
      "processNode": "TSMC 20nm",
      "nmTier": "22-32nm",
      "year": 2015,
      "dieAreaMm2": 118.0,
      "dieWidthMm": 10.5,
      "dieHeightMm": 11.2,
      "transistorsB": 1.5,
      "shotType": "Annotated Polysilicon",
      "featured": false,
      "summaryEn": "Iconic 20nm SoC powering the original Nintendo Switch, annotated with two 6 mm2 Maxwell SMs and quad Cortex-A57 cluster.",
      "summaryZh": "初代任天堂 Switch 心脏 Tegra X1，标注了每组 6 mm2 的 Maxwell SM 与四核 A57 簇。",
      "regions": [],
      "image": "assets/img/dieshots/nvidia_tegra_x1_ff.jpg",
      "bytes": 1244871,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:NVIDIA@20nm@TegraX1@Erista@Shield_TV@S_Taiwan_1517A1_NPW020.M3W_TM670D-A1_dieshot_segments_(33260213216).jpg"
    },
    {
      "slug": "intel_13900k_ecore_poly_ff",
      "chipGroup": "Intel Raptor Lake-S",
      "name": "Intel Raptor Lake Single Gracemont E-Core (20x DIC Polysilicon Close-Up)",
      "nameZh": "Intel 13900K 单颗 Gracemont 小核 20x 显微特写",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "1x Gracemont E-Core + Adjacent L2/L3 Cache Column (20x Close-Up)",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 2.77,
      "dieWidthMm": 1.7,
      "dieHeightMm": 1.63,
      "transistorsB": null,
      "shotType": "Polysilicon 20x DIC",
      "featured": false,
      "summaryEn": "Ultra-high magnification 20x DIC polysilicon close-up of a single Gracemont E-core (~1.12-1.50 mm2) and adjacent cache edge inside Core i9-13900K.",
      "summaryZh": "20 倍微分干涉显微下的单颗 Gracemont 能效核与相邻缓存边缘特写，细粒度 SRAM 阵列与标准单元纹理清晰可见。",
      "regions": [],
      "image": "assets/img/dieshots/intel_13900k_ecore_poly_ff.jpg",
      "bytes": 1699435,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel@intel7(10nmESF)@RaptorLake@RPL(8P-16E)@i9-13900K@ES_DSCx10_poly_ECore@20xDIC_Lambda_-_Flickr_-_FritzchensFritz.jpg"
    },
    {
      "slug": "baikal_bes1000_arm_ff",
      "chipGroup": "Baikal BE-S1000",
      "name": "Baikal BE-S1000 (48-Core ARMv8 Server SoC, Polysilicon 5x)",
      "nameZh": "Baikal BE-S1000 48 核 ARM 服务器芯片 (多晶硅)",
      "vendor": "Baikal",
      "category": "cpu",
      "architecture": "48x Cortex-A75 + 6-Channel DDR4 + PCIe 4.0",
      "processNode": "TSMC 16FFC",
      "nmTier": "12/14nm",
      "year": 2021,
      "dieAreaMm2": 607.0,
      "dieWidthMm": 27.6,
      "dieHeightMm": 22.0,
      "transistorsB": 12.0,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Stunning 607 mm2 symmetric 48-core ARMv8 server die on TSMC 16FFC showing twelve 4-core clusters in mirror symmetry.",
      "summaryZh": "对称美学拉满的 607 mm2 16nm 48 核 ARM 服务器芯片，12 组四核簇呈镜面矩阵排列。",
      "regions": [],
      "image": "assets/img/dieshots/baikal_bes1000_arm_ff.jpg",
      "bytes": 1215205,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Baikal_Electronics@16nmTSMC@ARMv8_A57@Baikal_BE-S1000_DSCx07_poly@5x.jpg"
    },
    {
      "slug": "dfx_voodoo3_poly_ff",
      "chipGroup": "3dfx Voodoo3",
      "name": "3dfx Voodoo3 3000 Avenger (250nm Polysilicon)",
      "nameZh": "3dfx Voodoo3 3000 Avenger (250nm 经典显卡多晶硅)",
      "vendor": "3dfx",
      "category": "classic",
      "architecture": "Fixed-Pipeline 2D/3D GPU (Avenger)",
      "processNode": "TSMC 250nm",
      "nmTier": "classic",
      "year": 1999,
      "dieAreaMm2": 68.0,
      "dieWidthMm": 8.3,
      "dieHeightMm": 8.2,
      "transistorsB": 0.0082,
      "shotType": "Polysilicon 5x",
      "featured": false,
      "summaryEn": "Classic 1999 250nm 3D graphics milestone showing huge bond pads and discrete fixed-function raster pipelines.",
      "summaryZh": "1999 年 250nm 经典 3D 显卡多晶硅原图，展现固定管线时代的芯片美学。",
      "regions": [],
      "image": "assets/img/dieshots/dfx_voodoo3_poly_ff.jpg",
      "bytes": 1972040,
      "artist": "Fritzchens Fritz",
      "artistGroup": "Fritzchens Fritz",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:3Dfx@250nm@Fixed-pipeline@Avenger@Voodoo_3_3000@355-0024-030_F26660.10C_0025_20005_TAIWAN_1301_DSCx7_poly@5x.jpg"
    },
    {
      "slug": "zeptobars_esp32",
      "chipGroup": "ESP32",
      "name": "Espressif ESP32 Wi-Fi + Bluetooth SoC (ZeptoBars)",
      "nameZh": "乐鑫 ESP32 Wi-Fi/蓝牙微控制器 (ZeptoBars)",
      "vendor": "Espressif",
      "category": "classic",
      "architecture": "Dual Xtensa LX6 + 2.4 GHz RF Analog Front-End",
      "processNode": "TSMC 40nm",
      "nmTier": "classic",
      "year": 2016,
      "dieAreaMm2": 12.6,
      "dieWidthMm": 3.6,
      "dieHeightMm": 3.5,
      "transistorsB": 0.05,
      "shotType": "Optical Micrograph",
      "featured": false,
      "summaryEn": "Famous ZeptoBars capture showing huge spiral on-chip RF inductors (upper left) alongside dense digital standard-cell sea.",
      "summaryZh": "ZeptoBars 经典实拍：左上角巨大的片上射频螺旋电感与右侧致密数字逻辑形成鲜明对比。",
      "regions": [],
      "image": "assets/img/dieshots/zeptobars_esp32.jpg",
      "bytes": 1738922,
      "artist": "Mikhail Svarichevsky (ZeptoBars)",
      "artistGroup": "ZeptoBars",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ESP32-Dieshot.jpg"
    },
    {
      "slug": "siliconpr0n_mc14500",
      "chipGroup": "MC14500B",
      "name": "Motorola MC14500B 1-Bit Industrial Control Unit (Siliconpr0n)",
      "nameZh": "摩托罗拉 MC14500B 1 位处理器 (Siliconpr0n)",
      "vendor": "Motorola",
      "category": "classic",
      "architecture": "1-Bit CMOS Industrial Control Unit (ICU)",
      "processNode": "5 um Metal-Gate CMOS",
      "nmTier": "classic",
      "year": 1977,
      "dieAreaMm2": 10.2,
      "dieWidthMm": 3.3,
      "dieHeightMm": 3.1,
      "transistorsB": 0.0005,
      "shotType": "Metal-Layer 20x",
      "featured": false,
      "summaryEn": "Historic 1-bit CMOS processor scanned at 20x by John McMaster (Siliconpr0n), where individual transistors and routing traces are visible to the naked eye.",
      "summaryZh": "John McMaster (Siliconpr0n) 20 倍显微扫描的传奇 1 位 CMOS 处理器，单个晶体管与走线肉眼清晰可辨。",
      "regions": [],
      "image": "assets/img/dieshots/siliconpr0n_mc14500.jpg",
      "bytes": 1646664,
      "artist": "John McMaster (Siliconpr0n)",
      "artistGroup": "Siliconpr0n (John McMaster)",
      "license": "CC BY 4.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Moto_MC14500BCP_die_mcmaster_mz_mit20x.jpg"
    },
    {
      "slug": "pauli_mips_r4000",
      "chipGroup": "MIPS R4000",
      "name": "MIPS R4000 (First Commercial 64-Bit RISC CPU, Pauli Rautakorpi)",
      "nameZh": "MIPS R4000 全球首款商用 64 位 RISC 处理器",
      "vendor": "MIPS",
      "category": "classic",
      "architecture": "64-Bit MIPS III Superpipelined + 16KB L1",
      "processNode": "1000nm CMOS",
      "nmTier": "classic",
      "year": 1991,
      "dieAreaMm2": 213.0,
      "dieWidthMm": 16.0,
      "dieHeightMm": 13.3,
      "transistorsB": 0.00135,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Pioneering 64-bit RISC processor photographed by Pauli Rautakorpi, featuring clear on-die 8 KB I-cache and 8 KB D-cache SRAM banks.",
      "summaryZh": "Pauli Rautakorpi 拍摄的 1991 年 64 位 RISC 先驱，片上 8KB 指令与数据缓存阵列十分醒目。",
      "regions": [],
      "image": "assets/img/dieshots/pauli_mips_r4000.jpg",
      "bytes": 1054342,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MIPS_R4000_die.JPG"
    },
    {
      "slug": "pauli_arm610",
      "chipGroup": "ARM610",
      "name": "ARM610 32-Bit RISC Processor (Apple Newton Era, Pauli Rautakorpi)",
      "nameZh": "ARM610 早期 32 位 RISC 核心 (Apple Newton 时代)",
      "vendor": "ARM",
      "category": "classic",
      "architecture": "ARM6 Core + 4KB Unified Cache + MMU",
      "processNode": "800nm CMOS",
      "nmTier": "classic",
      "year": 1993,
      "dieAreaMm2": 72.0,
      "dieWidthMm": 8.6,
      "dieHeightMm": 8.4,
      "transistorsB": 0.00036,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Early 32-bit ARM processor showing how tiny the original RISC control core was compared to its 4 KB unified cache.",
      "summaryZh": "早期 32 位 ARM 核心实拍，直观见证早期精简指令集核心相较缓存的极端紧凑。",
      "regions": [],
      "image": "assets/img/dieshots/pauli_arm610.jpg",
      "bytes": 1274701,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:GPS_ARM610_die.JPG"
    },
    {
      "slug": "martijn_nv43",
      "chipGroup": "NVIDIA NV43",
      "name": "NVIDIA NV43 (GeForce 6600 GT, Martijn Boer)",
      "nameZh": "NVIDIA NV43 (GeForce 6600 GT 经典显卡, Martijn Boer)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Curie / Rankine Shader Model 3.0 GPU",
      "processNode": "TSMC 110nm",
      "nmTier": "classic",
      "year": 2004,
      "dieAreaMm2": 156.0,
      "dieWidthMm": 12.5,
      "dieHeightMm": 12.5,
      "transistorsB": 0.143,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Public-domain die shot of GeForce 6600 GT (NV43) on TSMC 110nm showing native PCIe 1.0 interface and 8 pixel pipelines.",
      "summaryZh": "Martijn Boer 公有领域实拍 GeForce 6600 GT，原生 PCIe 1.0 与早期可编程着色器管线。",
      "regions": [],
      "image": "assets/img/dieshots/martijn_nv43.jpg",
      "bytes": 1447613,
      "artist": "Martijn Boer",
      "artistGroup": "Martijn Boer",
      "license": "Public domain",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nvidia_NV43_die_shot_-_39350248694.jpg"
    },
    {
      "slug": "goodspeed_stm8",
      "chipGroup": "STM8L152",
      "name": "STMicroelectronics STM8L152 Ultra-Low-Power MCU (Travis Goodspeed)",
      "nameZh": "意法半导体 STM8L152 超低功耗 MCU (Travis Goodspeed)",
      "vendor": "STMicro",
      "category": "classic",
      "architecture": "8-Bit STM8 Core + Embedded Flash + Analog",
      "processNode": "130nm eFlash",
      "nmTier": "classic",
      "year": 2012,
      "dieAreaMm2": 6.2,
      "dieWidthMm": 2.1,
      "dieHeightMm": 3.0,
      "transistorsB": 0.005,
      "shotType": "Optical 10x",
      "featured": false,
      "summaryEn": "Clean CC0 micrograph showing embedded Flash memory blocks occupying over half the microcontroller silicon area.",
      "summaryZh": "Travis Goodspeed CC0 显微实拍，片上嵌入式 Flash 存储阵占据芯片过半面积。",
      "regions": [],
      "image": "assets/img/dieshots/goodspeed_stm8.jpg",
      "bytes": 615361,
      "artist": "Travis Goodspeed",
      "artistGroup": "Travis Goodspeed",
      "license": "CC0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Stmicro_stm8l152_goodspeed_mz_10x.jpg"
    },
    {
      "slug": "epop_intel_486dx",
      "chipGroup": "Intel 486DX",
      "name": "Intel 80486DX-33 (First Pipelined x86 with On-Die FPU & L1)",
      "nameZh": "Intel 80486DX-33 (初代集成 FPU 与 L1 缓存的 x86)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "i486 Pipelined x86 + x87 FPU + 8KB L1",
      "processNode": "Intel 1000nm",
      "nmTier": "classic",
      "year": 1989,
      "dieAreaMm2": 173.0,
      "dieWidthMm": 16.5,
      "dieHeightMm": 10.5,
      "transistorsB": 0.00118,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Landmark 1989 x86 processor integrating an 8 KB L1 cache (bottom center) and hardware x87 FPU directly onto the main CPU die.",
      "summaryZh": "1989 年里程碑式 x86 处理器，首次将 8 KB 一级缓存与硬件浮点单元集成于单颗芯片。",
      "regions": [],
      "image": "assets/img/dieshots/epop_intel_486dx.jpg",
      "bytes": 799406,
      "artist": "Epop",
      "artistGroup": "Epop",
      "license": "CC BY-SA 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:486DX-33_63G9145_PQ_IBM9314_9346_1745_C_INTEL_1989_1_77G2845.jpg"
    },
    {
      "slug": "kurnal_apple_m1",
      "chipGroup": "Apple M1",
      "name": "Apple M1 (Metal/Floorplan View, Kurnal)",
      "nameZh": "Apple M1 架构视图 (Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Firestorm (4P) + Icestorm (4E) + 8-Core GPU",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2020,
      "dieAreaMm2": 118.9,
      "dieWidthMm": 10.9,
      "dieHeightMm": 10.9,
      "transistorsB": 16.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Kurnal's high-contrast view of Apple M1 highlighting CPU clusters, GPU array, and ANE. Switch to Fritzchens Fritz's polysilicon capture to compare raw transistor structures.",
      "summaryZh": "Kurnal 出品的 Apple M1 高对比度视图，可与 Fritzchens Fritz 多晶硅原图一键切换对照。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m1.webp",
      "bytes": 1422504,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_m1pro",
      "chipGroup": "Apple M1 Pro",
      "name": "Apple M1 Pro (8P+2E + 16-Core GPU, Kurnal)",
      "nameZh": "Apple M1 Pro (8大2小 + 16核 GPU, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Firestorm (8P) + Icestorm (2E) + 16-Core GPU + 256-bit LPDDR5",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2021,
      "dieAreaMm2": 245.0,
      "dieWidthMm": 18.8,
      "dieHeightMm": 13.0,
      "transistorsB": 33.7,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Doubles M1's Firestorm cluster and GPU count while expanding memory bandwidth to 200 GB/s across 256-bit LPDDR5.",
      "summaryZh": "双 4 核 Firestorm 集群与双倍 16 核 GPU，外围升级为 256-bit LPDDR5 物理层。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m1pro.webp",
      "bytes": 1016836,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_m2",
      "chipGroup": "Apple M2",
      "name": "Apple M2 (Avalanche 4P + Blizzard 4E + 10-Core GPU, Kurnal)",
      "nameZh": "Apple M2 全芯片实拍 (Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Avalanche (4P) + Blizzard (4E) + 10-Core GPU + 128-bit LPDDR5",
      "processNode": "TSMC N5P",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 155.2,
      "dieWidthMm": 13.0,
      "dieHeightMm": 11.9,
      "transistorsB": 20.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Shows the +30% die area expansion from M1 (119 -> 155 mm2) driven by 16 MB shared L2, 10-core GPU, and the famous +73% LPDDR4X->LPDDR5 PHY jump.",
      "summaryZh": "相比 M1 面积扩大 30%，清晰展示 16 MB 共享 L2、10 核 GPU 与暴涨 73% 的 LPDDR5 物理层。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m2.webp",
      "bytes": 1317794,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_m3",
      "chipGroup": "Apple M3",
      "name": "Apple M3 (First 3nm N3B Mac SoC, Kurnal)",
      "nameZh": "Apple M3 首款 3nm N3B 芯片实拍 (Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Everest (4P) + Sawtooth (4E) + 10-Core RT GPU",
      "processNode": "TSMC N3B",
      "nmTier": "3nm",
      "year": 2023,
      "dieAreaMm2": 146.0,
      "dieWidthMm": 13.3,
      "dieHeightMm": 11.0,
      "transistorsB": 25.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "First 3nm (TSMC N3B) Mac chip packing 25B transistors into 146 mm2 with hardware ray tracing and Dynamic Caching GPU cores.",
      "summaryZh": "首款 TSMC N3B 桌面芯片，146 mm2 内集成 250 亿晶体管并引入硬件光追与动态缓存 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m3.webp",
      "bytes": 1319552,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_m4",
      "chipGroup": "Apple M4",
      "name": "Apple M4 (10-Core CPU + 10-Core GPU + SME, Kurnal)",
      "nameZh": "Apple M4 (4P+6E + SME + 10核 GPU, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "M4 10-Wide (4P + 6E) + 10-Core GPU + 38 TOPS ANE",
      "processNode": "TSMC N3E",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 165.9,
      "dieWidthMm": 12.7,
      "dieHeightMm": 13.1,
      "transistorsB": 28.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": true,
      "summaryEn": "TSMC N3E flagship featuring 10-wide decode P-cores with SME matrix acceleration (~2.15 mm2 Only-L1), 6 ultra-efficient E-cores, and 128-bit LPDDR5X.",
      "summaryZh": "TSMC N3E 旗舰芯片，集成 10 发射 SME 大核（纯核约 2.15 mm2）、6 颗高能效小核与 38 TOPS 神经网络引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m4.webp",
      "bytes": 1532026,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_a17pro",
      "chipGroup": "Apple A17 Pro",
      "name": "Apple A17 Pro (TSMC N3B Mobile Flagship, Kurnal)",
      "nameZh": "Apple A17 Pro (首款 3nm 手机旗舰, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "Everest (2P) + Sawtooth (4E) + 6-Core RT GPU",
      "processNode": "TSMC N3B",
      "nmTier": "3nm",
      "year": 2023,
      "dieAreaMm2": 103.8,
      "dieWidthMm": 8.2,
      "dieHeightMm": 12.7,
      "transistorsB": 19.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Industry's first mass-produced 3nm smartphone SoC (103.8 mm2 on TSMC N3B) introducing hardware ray tracing and AV1 decode.",
      "summaryZh": "全球首款量产 3nm 手机 SoC，103.8 mm2 内集成 190 亿晶体管。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a17pro.webp",
      "bytes": 880402,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_a18pro",
      "chipGroup": "Apple A18 Pro",
      "name": "Apple A18 Pro (TSMC N3E Smartphone SoC, Kurnal)",
      "nameZh": "Apple A18 Pro (TSMC N3E 手机旗舰, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "M4-Class (2P + 4E) + 6-Core GPU + 24MB SLC",
      "processNode": "TSMC N3E",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 105.0,
      "dieWidthMm": 8.3,
      "dieHeightMm": 12.7,
      "transistorsB": 20.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "TSMC N3E smartphone SoC sharing the M4 10-wide P-core microarchitecture with expanded 16 MB P-cluster L2 and 24 MB System-Level Cache.",
      "summaryZh": "与 M4 同源的 N3E 手机旗舰，2 颗超大核独享大容量 L2 并配备 24 MB 系统级缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a18pro.webp",
      "bytes": 945750,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_apple_a19pro",
      "chipGroup": "Apple A19 Pro",
      "name": "Apple A19 Pro (TSMC N3P Annotated, Kurnal)",
      "nameZh": "Apple A19 Pro (TSMC N3P 标注实拍, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "M5-Class S-Core (2P @ 4.26 GHz + 4E) + 6-Core GPU",
      "processNode": "TSMC N3P",
      "nmTier": "3nm",
      "year": 2025,
      "dieAreaMm2": 98.7,
      "dieWidthMm": 8.03,
      "dieHeightMm": 12.29,
      "transistorsB": 22.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.03 x 12.29 mm (98.7 mm2) TSMC N3P die shot annotated by Kurnal with dual 4.26 GHz P-cores, 4 E-cores, 6 GPU cores, and SLC blocks.",
      "summaryZh": "精确标定 8.03 x 12.29 mm（98.7 mm2）的 TSMC N3P 实拍标注图，清晰标出双 4.26 GHz 大核、4 小核与 6 核 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a19pro.webp",
      "bytes": 1004560,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_zen4_ccd",
      "chipGroup": "AMD Zen 4 CCD",
      "name": "AMD Zen 4 Raphael CCD (8-Core + 32MB L3, Kurnal)",
      "nameZh": "AMD Zen 4 Raphael 8核 CCD 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "Zen 4 (8C @ 3.84 mm2 w/ L2 + 32MB L3)",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 71.0,
      "dieWidthMm": 10.6,
      "dieHeightMm": 6.7,
      "transistorsB": 6.57,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Iconic 71 mm2 TSMC N5 compute chiplet where AMD officially confirmed 3.84 mm2 per core including 1 MB private L2.",
      "summaryZh": "经典的 71 mm2 TSMC N5 计算小芯片，AMD 官方确认单核含 1 MB 私有 L2 为 3.84 mm2。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_zen4_ccd.webp",
      "bytes": 751872,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_zen5_ccd",
      "chipGroup": "AMD Zen 5 CCD",
      "name": "AMD Zen 5 Granite Ridge CCD (Annotated, Kurnal)",
      "nameZh": "AMD Zen 5 9900X CCD 标注图 (Kurnal)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "Zen 5 Eldora (8C + 32MB L3 + Dual GMI3)",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 70.6,
      "dieWidthMm": 8.9,
      "dieHeightMm": 7.9,
      "transistorsB": 8.32,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Annotated Zen 5 CCD from Ryzen 9 9900X clearly marking all 8 cores, central 32 MB L3, and dual GMI3 links. Compare directly against Fritzchens Fritz's raw polysilicon shot!",
      "summaryZh": "锐龙 9 9900X 的 Zen 5 CCD 标注图，清晰标出 8 颗核心、32 MB L3 与双 GMI3 互连；可与 Fritzchens Fritz 原始多晶硅图切换对照。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_zen5_ccd.webp",
      "bytes": 913434,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_strix_point",
      "chipGroup": "AMD Strix Point",
      "name": "AMD Strix Point (4x Zen 5 + 8x Zen 5c + 16 CU RDNA 3.5, Kurnal)",
      "nameZh": "AMD Strix Point 大小核混合 APU 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "4x Zen 5 + 8x Zen 5c + 16 CU RDNA 3.5 + XDNA2 NPU",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 225.6,
      "dieWidthMm": 12.06,
      "dieHeightMm": 18.71,
      "transistorsB": 24.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 12.06 x 18.71 mm (225.6 mm2) N4P monolithic APU showcasing Zen 5 vs compact Zen 5c side-by-side on the exact same die.",
      "summaryZh": "精确尺寸 12.06 x 18.71 mm 的 N4P 混合架构 APU，同芯片直观对比 Zen 5 大核与高密 Zen 5c 核心面积差异。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_strix_point.webp",
      "bytes": 872378,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_strix_halo_igpu",
      "chipGroup": "AMD Strix Halo",
      "name": "AMD Strix Halo 40-CU RDNA 3.5 I/O & GPU Die (Annotated, Kurnal)",
      "nameZh": "AMD Strix Halo 40-CU 核显与 I/O 巨芯标注图 (Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "40 CU RDNA 3.5 + 32MB MALL + 256-bit LPDDR5X + XDNA2",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 307.6,
      "dieWidthMm": 19.2,
      "dieHeightMm": 16.02,
      "transistorsB": 30.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 19.20 x 16.02 mm (307.6 mm2) giant I/O + 40-CU RDNA 3.5 GPU die paired with two Zen 5 CCDs in Ryzen AI Max+ 395.",
      "summaryZh": "307.6 mm2 巨型核显与 I/O 主芯片，集成 40 组 RDNA 3.5 CU、32 MB MALL 缓存与 256-bit LPDDR5X 控制器。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_strix_halo_igpu.webp",
      "bytes": 1196054,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_phoenix1",
      "chipGroup": "AMD Phoenix1",
      "name": "AMD Phoenix1 (Ryzen 7040/8700G, 8x Zen 4 + 12 CU, Kurnal)",
      "nameZh": "AMD Phoenix1 (8核 Zen 4 + 12 CU RDNA 3, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "8x Zen 4 (16MB L3) + 12 CU RDNA 3 + XDNA NPU",
      "processNode": "TSMC N4",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 176.8,
      "dieWidthMm": 11.11,
      "dieHeightMm": 15.91,
      "transistorsB": 25.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 11.11 x 15.91 mm (176.8 mm2) monolithic Zen 4 APU demonstrating 16 MB L3 mobile cache sizing versus desktop 32 MB CCD.",
      "summaryZh": "11.11 x 15.91 mm 的单芯片 Zen 4 APU，采用 16 MB L3 缓存配置。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_phoenix1.webp",
      "bytes": 1136436,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_phoenix2",
      "chipGroup": "AMD Phoenix2",
      "name": "AMD Phoenix2 (2x Zen 4 + 4x Zen 4c Monolithic, Kurnal)",
      "nameZh": "AMD Phoenix2 (2x Zen 4 + 4x Zen 4c 同芯对照, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "2x Zen 4 + 4x Zen 4c + 4 CU RDNA 3",
      "processNode": "TSMC N4",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 136.0,
      "dieWidthMm": 9.06,
      "dieHeightMm": 15.01,
      "transistorsB": 15.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 9.06 x 15.01 mm (136.0 mm2) die putting Zen 4 and 35%-smaller Zen 4c cores directly next to each other on one piece of silicon.",
      "summaryZh": "9.06 x 15.01 mm 单芯片同屏展示 Zen 4 与面积缩小 35% 的 Zen 4c 核心，是标准单元库微缩的教科书实证。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_phoenix2.webp",
      "bytes": 881250,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_navi21",
      "chipGroup": "AMD Navi 21",
      "name": "AMD Navi 21 (RX 6900 XT, 80 CU + 128MB Infinity Cache, Kurnal)",
      "nameZh": "AMD Navi 21 (RX 6900 XT + 128MB 无限缓存, Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "RDNA 2 (80 CU + 128MB Infinity Cache + 256-bit GDDR6)",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 520.0,
      "dieWidthMm": 18.3,
      "dieHeightMm": 28.4,
      "transistorsB": 26.8,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Pioneered massive on-die 128 MB Infinity Cache SRAM flanking the 80 RDNA 2 CUs so a 256-bit bus could rival 384-bit rivals.",
      "summaryZh": "开创性在 80 组 RDNA 2 CU 两侧部署 128 MB 巨型无限缓存 SRAM，使 256-bit 显存位宽匹敌 384-bit 旗舰。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_navi21.webp",
      "bytes": 809762,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_amd_xsx",
      "chipGroup": "AMD Xbox Series X",
      "name": "Microsoft Xbox Series X Scarlett APU (52 CU RDNA 2, Kurnal)",
      "nameZh": "Xbox Series X Scarlett 定制 APU (52 CU, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "Zen 2 (8C) + RDNA 2 (52 CU / 56 Phys) + 320-bit GDDR6",
      "processNode": "TSMC N7e",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 360.4,
      "dieWidthMm": 22.8,
      "dieHeightMm": 15.8,
      "transistorsB": 15.3,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "360.4 mm2 custom console APU packing 56 physical RDNA 2 CUs (52 enabled) and a 320-bit GDDR6 memory bus.",
      "summaryZh": "360.4 mm2 定制主机芯片，拥有 56 组物理 RDNA 2 CU（开启 52 组）与 320-bit GDDR6。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_xsx.webp",
      "bytes": 929168,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_alder_lake",
      "chipGroup": "Intel Alder Lake-S",
      "name": "Intel Alder Lake-S (8P+8E, 10.20x20.39 mm, Kurnal)",
      "nameZh": "Intel Alder Lake-S 12900K 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Golden Cove (8P) + Gracemont (8E) + 30MB L3",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2021,
      "dieAreaMm2": 208.0,
      "dieWidthMm": 20.39,
      "dieHeightMm": 10.2,
      "transistorsB": 14.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.39 x 10.20 mm (208.0 mm2) Intel 7 hybrid x86 debut die where PCIe 5.0 x8 and PCIe 4.0 x8 PHYs sit side-by-side.",
      "summaryZh": "精确标定 20.39 x 10.20 mm 的首代桌面混合架构 x86 芯片，也是同节点对比 PCIe 5.0 与 4.0 PHY 的实测基准。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_alder_lake.webp",
      "bytes": 939908,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_raptor_lake",
      "chipGroup": "Intel Raptor Lake-S",
      "name": "Intel Raptor Lake-S 13900K (Clean Die, 10.78x23.40 mm, Kurnal)",
      "nameZh": "Intel 13900K 无遮挡裸片实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Raptor Cove (8P) + Gracemont (16E) + 36MB L3",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 252.3,
      "dieWidthMm": 23.4,
      "dieHeightMm": 10.78,
      "transistorsB": 25.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Clean unlabelled 23.40 x 10.78 mm Raptor Lake-S capture by Kurnal. Switch seamlessly to JmsDoug's annotated overlay or Fritzchens Fritz's 20x E-core close-up!",
      "summaryZh": "Kurnal 实拍的 23.40 x 10.78 mm 13900K 无标注原图，支持与 JmsDoug 标注图及 Fritzchens Fritz 20x 小核原图一键切换。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_raptor_lake.webp",
      "bytes": 775476,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_meteor_compute",
      "chipGroup": "Intel Meteor Lake",
      "name": "Intel Meteor Lake-U Compute Tile (2P+8E Intel 4 EUV, 8.00x4.94 mm, Kurnal)",
      "nameZh": "Intel Meteor Lake-U 2P+8E 计算砖 (首款 Intel 4 EUV, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Redwood Cove (2P) + Crestmont (8E) + 12MB L3",
      "processNode": "Intel 4",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 39.5,
      "dieWidthMm": 8.0,
      "dieHeightMm": 4.94,
      "transistorsB": 5.2,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.00 x 4.94 mm (39.5 mm2) Intel 4 EUV Meteor Lake-U 2P+8E Compute Tile housing 2 top Redwood Cove P-cores, central 12 MB L3 ring, and two bottom 4-core Crestmont clusters.",
      "summaryZh": "首款量产 Intel 4 EUV 2P+8E 计算砖（约 39.5 mm2）：顶部为 2 颗 Redwood Cove 大核，中央为 12 MB L3 环，底部为 2 组 4 核 Crestmont 小核簇。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_meteor_compute.webp",
      "bytes": 770008,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_lunar_compute",
      "chipGroup": "Intel Lunar Lake",
      "name": "Intel Lunar Lake Compute Tile (TSMC N3B, 8.58x16.27 mm, Kurnal)",
      "nameZh": "Intel Lunar Lake N3B 计算砖单芯片实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Lion Cove (4P) + Skymont (4LPE) + 8-Core Xe2 + NPU4",
      "processNode": "TSMC N3B",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 139.6,
      "dieWidthMm": 16.27,
      "dieHeightMm": 8.58,
      "transistorsB": 17.8,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 16.27 x 8.58 mm (139.6 mm2) isolated TSMC N3B Compute Tile (horizontally mirrored vs package shot: 4x Lion Cove + L3 on left, 4x Skymont LP-E + NPU4 + Media/Display in center, 8-core Xe2-LPG GPU on right).",
      "summaryZh": "精确标定 16.27 x 8.58 mm 的孤立 N3B 计算砖（与全封装图为左右镜像）：左侧为 4 颗 Lion Cove 大核 + 12MB L3，中部为 4 颗 Skymont 小核、Display、NPU 4 与 Media/SLC，右侧为 8 核 Xe2-LPG 核显。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_lunar_compute.webp",
      "bytes": 730324,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_arrow_compute",
      "chipGroup": "Intel Arrow Lake",
      "name": "Intel Arrow Lake-S Compute Tile (TSMC N3B, 7.82x15.01 mm, Kurnal)",
      "nameZh": "Intel Arrow Lake-S N3B 计算砖单芯片实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Lion Cove (8P) + Skymont (16E) + 36MB L3",
      "processNode": "TSMC N3B",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 117.4,
      "dieWidthMm": 15.01,
      "dieHeightMm": 7.82,
      "transistorsB": 17.8,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 15.01 x 7.82 mm (117.4 mm2) desktop Compute Tile on TSMC N3B displaying interleaved Lion Cove P-cores and 4-core Skymont clusters along the L3 ring.",
      "summaryZh": "精确标定 15.01 x 7.82 mm 的桌面端 N3B 计算砖，清晰展现交错排布的 8 颗 Lion Cove 大核与 4 组 16 核 Skymont 簇。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_arrow_compute.webp",
      "bytes": 856816,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_dg2_512",
      "chipGroup": "Intel ACM-G10",
      "name": "Intel Arc Alchemist ACM-G10 (DG2-512, 32 Xe-Cores, Kurnal)",
      "nameZh": "Intel Arc 锐炫 ACM-G10 (A770, 32 Xe 核, Kurnal)",
      "vendor": "Intel",
      "category": "gpu",
      "architecture": "Xe-HPG (32 Xe-Cores / 512 EU + 16MB L2 + 256-bit GDDR6)",
      "processNode": "TSMC N6",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 406.0,
      "dieWidthMm": 24.8,
      "dieHeightMm": 16.4,
      "transistorsB": 21.7,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Intel's 406 mm2 discrete gaming GPU on TSMC N6 with 32 Xe-Cores packing XMX matrix arrays and hardware ray tracing.",
      "summaryZh": "TSMC N6 工艺 406 mm2 独立显卡核心，32 组 Xe 核心集成 XMX 矩阵引擎与光追单元。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_dg2_512.webp",
      "bytes": 1101128,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_intel_sapphire_rapids",
      "chipGroup": "Intel Sapphire Rapids",
      "name": "Intel Xeon Sapphire Rapids XCC Tile (15-Core EMIB, Kurnal)",
      "nameZh": "Intel 至强 Sapphire Rapids 单颗 15 核 Tile (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "Golden Cove Server (15C + AMX + EMIB Links)",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2023,
      "dieAreaMm2": 417.6,
      "dieWidthMm": 20.31,
      "dieHeightMm": 20.56,
      "transistorsB": 25.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.31 x 20.56 mm (417.6 mm2) single compute tile; four such tiles join via EMIB bridges to build a 60-core Xeon Max/SP.",
      "summaryZh": "单颗面积即高达 417.6 mm2 的服务器 Tile，通过 EMIB 硅桥四片互连组成 60 核至强。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_sapphire_rapids.webp",
      "bytes": 1934028,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_gb202",
      "chipGroup": "NVIDIA GB202",
      "name": "NVIDIA GB202 (RTX 5090 Blackwell, 750 mm2, Kurnal)",
      "nameZh": "NVIDIA GB202 (RTX 5090 Blackwell 750 mm2 巨芯, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Blackwell (192 SM / 12 GPC + 128MB L2 + 512-bit GDDR7)",
      "processNode": "TSMC 4N",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 750.0,
      "dieWidthMm": 24.2,
      "dieHeightMm": 31.0,
      "transistorsB": 92.2,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Near-reticle 750 mm2 Blackwell flagship featuring 192 SMs across 12 GPCs, a massive central L2 spine, and 512-bit PAM3 GDDR7 PHYs wrapping the perimeter.",
      "summaryZh": "逼近光罩极限的 750 mm2 RTX 5090 旗舰芯片，集成 192 组 SM、巨型中央 L2 缓存与 512-bit GDDR7 PHY。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_gb202.webp",
      "bytes": 1458458,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_ad102",
      "chipGroup": "NVIDIA AD102",
      "name": "NVIDIA AD102 (RTX 4090, 96MB L2 Spine, Kurnal)",
      "nameZh": "NVIDIA AD102 (RTX 4090 96MB L2 脊柱标注图, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ada Lovelace (144 SM / 12 GPC + 96MB L2 + 384-bit GDDR6X)",
      "processNode": "TSMC 4N",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 608.5,
      "dieWidthMm": 24.0,
      "dieHeightMm": 25.4,
      "transistorsB": 76.3,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Stripped floorplan capture of RTX 4090 AD102 revealing the gigantic 96 MB central L2 cache wall (~36 mm2) and 12 GPC array. Compare directly with Fritzchens Fritz's IR scan!",
      "summaryZh": "清晰展示 AD102 中央约 36 mm2 的 96 MB 巨型 L2 缓存墙与 12 组 GPC；可与 Fritzchens Fritz 红外图切换对照。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_ad102.webp",
      "bytes": 1601868,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_ga100",
      "chipGroup": "NVIDIA GA100",
      "name": "NVIDIA GA100 (A100, Kurnal View)",
      "nameZh": "NVIDIA GA100 (A100 826 mm2 视图, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ampere HPC (128 SM + 40MB L2 + 6x HBM2e)",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 826.0,
      "dieWidthMm": 25.0,
      "dieHeightMm": 33.0,
      "transistorsB": 54.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Kurnal's high-detail capture of NVIDIA A100 GA100; compare side-by-side with the Wikimedia Commons CC-BY capture.",
      "summaryZh": "Kurnal 出品的 A100 GA100 实拍，支持与 Wikimedia Commons 原图双源切换对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_ga100.webp",
      "bytes": 1244324,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_ga102",
      "chipGroup": "NVIDIA GA102",
      "name": "NVIDIA GA102 (RTX 3090 Stripped Floorplan, Kurnal)",
      "nameZh": "NVIDIA GA102 (RTX 3090 剥离电路原图, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Ampere (84 SM / 7 GPC + 6MB L2 + 384-bit GDDR6X)",
      "processNode": "Samsung 8N",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 628.4,
      "dieWidthMm": 24.4,
      "dieHeightMm": 25.7,
      "transistorsB": 28.3,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Clean circuit-level capture of Samsung 8N GA102 showing all 7 GPCs and slim 6 MB L2 versus AD102's 96 MB L2. Switch to Fritzchens Fritz's IR capture to compare!",
      "summaryZh": "三星 8N GA102 清晰电路实拍，与 AD102 对比可见 L2 缓存从 6 MB 暴增至 96 MB 的震撼变化。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_ga102.webp",
      "bytes": 1229032,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_gb10",
      "chipGroup": "NVIDIA GB10",
      "name": "NVIDIA GB10 Grace Blackwell Desktop SoC (20-Core ARM + Blackwell, Kurnal)",
      "nameZh": "NVIDIA GB10 (10x X925 + 10x A725 + Blackwell GPU, Kurnal)",
      "vendor": "NVIDIA",
      "category": "apu",
      "architecture": "10x Cortex-X925 + 10x A725 (N3E) + Blackwell GPU Chiplet",
      "processNode": "TSMC N3E + 4N",
      "nmTier": "3nm",
      "year": 2025,
      "dieAreaMm2": 290.0,
      "dieWidthMm": 25.75,
      "dieHeightMm": 11.26,
      "transistorsB": 50.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Co-designed with MediaTek: pairs a 20-core ARM CPU die (two 5x X925 + 5x A725 clusters with 16MB + 8MB L3!) directly with a Blackwell GPU die via NVLink-C2C!",
      "summaryZh": "与联发科联合设计的双芯桌面 AI 超级计算芯片：左侧 ARM 计算砖集成 10 颗 X925（分 16MB 与 8MB L3 双簇）与 10 颗 A725，经由 NVLink-C2C 直连右侧 Blackwell GPU！",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_gb10.webp",
      "bytes": 609262,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_tu102",
      "chipGroup": "NVIDIA TU102",
      "name": "NVIDIA TU102 (RTX 2080 Ti, 754 mm2 Giant, Kurnal)",
      "nameZh": "NVIDIA TU102 (RTX 2080 Ti 754 mm2 巨芯, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "Turing (72 SM / 6 GPC + 6MB L2 + 384-bit GDDR6)",
      "processNode": "TSMC 12FFN",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 754.0,
      "dieWidthMm": 24.5,
      "dieHeightMm": 30.8,
      "transistorsB": 18.6,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Massive 754 mm2 first-gen ray-tracing flagship on TSMC 12FFN.",
      "summaryZh": "TSMC 12FFN 上面积高达 754 mm2 的初代光追消费级卡皇。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_tu102.webp",
      "bytes": 1135952,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_nvidia_thor",
      "chipGroup": "NVIDIA Thor",
      "name": "NVIDIA Drive Thor (14x Neoverse V3AE + Blackwell AI GPU, Kurnal)",
      "nameZh": "NVIDIA Thor 车载超算芯片 (Neoverse V3AE + Blackwell, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "14x Neoverse V3AE + Blackwell Automotive GPU",
      "processNode": "TSMC 4N",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 580.0,
      "dieWidthMm": 29.0,
      "dieHeightMm": 20.0,
      "transistorsB": 70.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Automotive AI superchip pairing 14 ARM Neoverse V3AE cores (upper right) with a huge Blackwell FP4/FP8 inference engine.",
      "summaryZh": "新一代车载自动驾驶超算芯片，右上角清晰排布 14 核 Neoverse V3AE CPU 与巨型 Blackwell 推理阵列。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_thor.webp",
      "bytes": 1155900,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_qc_8elite",
      "chipGroup": "Snapdragon 8 Elite",
      "name": "Qualcomm Snapdragon 8 Elite SM8750 (Oryon Gen 2, Kurnal)",
      "nameZh": "高通骁龙 8 至尊版 SM8750 标注实拍 (Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "2x Oryon-L + 6x Oryon-M (24MB L2) + Adreno 830",
      "processNode": "TSMC N3E",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 124.1,
      "dieWidthMm": 11.8,
      "dieHeightMm": 10.5,
      "transistorsB": 24.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Mobile debut of Qualcomm's custom Oryon core on TSMC N3E with dual 12 MB shared L2 clusters (24 MB total L2) and sliced Adreno 830 GPU.",
      "summaryZh": "高通自研 Oryon 手机首发，TSMC N3E 工艺配备双 12 MB 簇共享 L2（合计 24 MB）与切片式 Adreno 830 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8elite.webp",
      "bytes": 191998,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_qc_xelite",
      "chipGroup": "Snapdragon X Elite",
      "name": "Qualcomm Snapdragon X Elite SC8380 (12x Oryon, Kurnal)",
      "nameZh": "高通骁龙 X Elite (12核 Oryon PC 芯片, Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "12x Oryon (3x 4C Clusters, 42MB Cache) + Adreno X1",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 169.6,
      "dieWidthMm": 13.0,
      "dieHeightMm": 13.0,
      "transistorsB": 27.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "169.6 mm2 Windows-on-ARM laptop SoC clearly showing three symmetric 4-core Oryon clusters around 12 MB L2 blocks.",
      "summaryZh": "169.6 mm2 WoA 笔记本芯片，三组对称 4 核 Oryon 集群与 12 MB 共享 L2 结构十分规整。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_xelite.webp",
      "bytes": 1250828,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_qc_8elite_gen5",
      "chipGroup": "Snapdragon 8 Elite Gen 5",
      "name": "Qualcomm Snapdragon 8 Elite Gen 5 SM8850 (Oryon 3rd Gen, Kurnal)",
      "nameZh": "高通骁龙 8 至尊版 Gen 5 SM8850 标注实拍 (Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "2x Oryon 3rd Gen (4.61 GHz) + 6x Oryon-M + Adreno 840",
      "processNode": "TSMC N3P",
      "nmTier": "3nm",
      "year": 2025,
      "dieAreaMm2": 126.0,
      "dieWidthMm": 11.9,
      "dieHeightMm": 10.6,
      "transistorsB": 26.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "TSMC N3P 3rd-gen Oryon mobile flagship featuring 4.61 GHz prime cores with SME, 24 MB L2, and 1.2 GHz Adreno 840.",
      "summaryZh": "TSMC N3P 第三代自研 Oryon 手机旗舰，双超大核冲至 4.61 GHz 并新增 SME 矩阵单元。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8elite_gen5.webp",
      "bytes": 1149906,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_mtk_d9400",
      "chipGroup": "Dimensity 9400",
      "name": "MediaTek Dimensity 9400 MT6991 (Cortex-X925 + Immortalis-G925, Kurnal)",
      "nameZh": "联发科天玑 9400 标注实拍 (Cortex-X925, Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "1x Cortex-X925 + 3x X4 + 4x A720 + 12MB L3 + 10MB SLC",
      "processNode": "TSMC N3E",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 150.0,
      "dieWidthMm": 12.7,
      "dieHeightMm": 11.8,
      "transistorsB": 29.1,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "All-big-core TSMC N3E flagship pairing 1x Cortex-X925 (2 MB L2), 3x X4, 4x A720, 12 MB L3, 10 MB SLC, and 12-core Immortalis-G925.",
      "summaryZh": "全大核 N3E 旗舰，采用 1x X925 + 3x X4 + 4x A720 组合，配备 12 MB L3 与 10 MB 系统缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9400.webp",
      "bytes": 1477108,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_mtk_d9500",
      "chipGroup": "Dimensity 9500",
      "name": "MediaTek Dimensity 9500 MT6993 (ARM C1-Ultra @ 4.21 GHz, Kurnal)",
      "nameZh": "联发科天玑 9500 标注实拍 (ARM C1-Ultra 4.21 GHz, Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "1x C1-Ultra (4.21 GHz) + 3x C1-Prem + 4x C1-Pro + 16MB L3",
      "processNode": "TSMC N3P",
      "nmTier": "3nm",
      "year": 2025,
      "dieAreaMm2": 152.0,
      "dieWidthMm": 13.0,
      "dieHeightMm": 11.7,
      "transistorsB": 31.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "TSMC N3P mobile powerhouse pushing ARM's C1-Ultra to 4.21 GHz with 16 MB L3 and Mali G1-Ultra MP12.",
      "summaryZh": "TSMC N3P 手机旗舰，将 ARM C1-Ultra 推至 4.21 GHz 高频并配备 16 MB L3 缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9500.webp",
      "bytes": 1259420,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_samsung_e2600",
      "chipGroup": "Exynos 2600",
      "name": "Samsung Exynos 2600 (First Commercial 2nm SF2 GAA SoC, Kurnal)",
      "nameZh": "三星 Exynos 2600 首款商用 2nm SF2 标注实拍 (Kurnal)",
      "vendor": "Samsung",
      "category": "cpu",
      "architecture": "1x C1-Ultra (3.8 GHz) + C1-Pro + 16MB L3 + 24MB SLC + Xclipse 960",
      "processNode": "Samsung SF2",
      "nmTier": "2nm",
      "year": 2026,
      "dieAreaMm2": 141.2,
      "dieWidthMm": 12.95,
      "dieHeightMm": 10.9,
      "transistorsB": 28.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 12.95 x 10.90 mm (141.2 mm2) historic first commercial 2nm GAA mobile SoC (Samsung SF2), sporting C1-Ultra, 16 MB L3, 24 MB SLC, and RDNA 4-based Xclipse 960 GPU.",
      "summaryZh": "精确尺寸 12.95 x 10.90 mm 的全球首款商用 2nm GAA 手机芯片（三星 SF2），集成 C1-Ultra、16 MB L3、24 MB SLC 与基于 RDNA 4 的 Xclipse 960 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_samsung_e2600.webp",
      "bytes": 853954,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_samsung_e2400",
      "chipGroup": "Exynos 2400",
      "name": "Samsung Exynos 2400 (10-Core Cortex-X4 + Xclipse 940, Kurnal)",
      "nameZh": "三星 Exynos 2400 标注实拍 (Cortex-X4, Kurnal)",
      "vendor": "Samsung",
      "category": "cpu",
      "architecture": "1x X4 + 5x A720 + 4x A520 + RDNA 3 Xclipse 940",
      "processNode": "Samsung SF4",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 137.0,
      "dieWidthMm": 12.6,
      "dieHeightMm": 10.9,
      "transistorsB": 20.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "10-core Samsung 4LPP+ (SF4) mobile SoC with compact 1.24 mm2 Cortex-X4 core and 6-WGP RDNA 3 Xclipse 940 GPU.",
      "summaryZh": "三星 SF4 工艺十核手机 SoC，可直观观察 1.24 mm2 紧凑型 Cortex-X4 大核与 6-WGP RDNA 3 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_samsung_e2400.webp",
      "bytes": 1083230,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_xiaomi_xring_o1",
      "chipGroup": "Xiaomi XRING O1",
      "name": "Xiaomi XRING O1 (2x Cortex-X925 @ 3.9 GHz + 16-Core G925, Kurnal)",
      "nameZh": "小米玄戒 O1 标注实拍 (双 Cortex-X925, Kurnal)",
      "vendor": "Xiaomi",
      "category": "cpu",
      "architecture": "2x Cortex-X925 + 6x A725 + 2x A520 + 16MB L3 + G925 MP16",
      "processNode": "TSMC N3E",
      "nmTier": "3nm",
      "year": 2025,
      "dieAreaMm2": 109.0,
      "dieWidthMm": 10.5,
      "dieHeightMm": 10.4,
      "transistorsB": 19.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Xiaomi's flagship 3nm N3E SoC featuring dual Cortex-X925 cores sharing 16 MB L3, 16-core Immortalis-G925 GPU, and custom 3-core ISP. Great case study in mobile ARM physical backend tuning.",
      "summaryZh": "小米自研 3nm N3E 旗舰 SoC，集成双 Cortex-X925、16 MB L3、16 核 Immortalis-G925 GPU 与自研影像 ISP，是研究 ARM 不同厂商后端实现差异的绝佳样本。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xiaomi_xring_o1.webp",
      "bytes": 1235750,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_huawei_k9000s",
      "chipGroup": "Kirin 9000S",
      "name": "HiSilicon Kirin 9000S (TaiShan V120 + Maleoon 910, Kurnal)",
      "nameZh": "华为麒麟 9000S 标注实拍 (泰山 V120, Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "4x TaiShan V120 (SMT) + 4x A510 + Maleoon 910 + 5G Modem",
      "processNode": "SMIC N+2",
      "nmTier": "7nm",
      "year": 2023,
      "dieAreaMm2": 107.0,
      "dieWidthMm": 10.4,
      "dieHeightMm": 10.3,
      "transistorsB": 15.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Landmark DUV 7nm-class SoC integrating custom SMT-capable TaiShan V120 cores, Maleoon 910 GPU, Ascend NPU, and integrated 5G baseband.",
      "summaryZh": "国产 7nm 级工艺里程碑 SoC，集成支持超线程的自研泰山 V120 大核、马良 910 GPU 与 5G 基带。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k9000s.webp",
      "bytes": 1099716,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_huawei_k9030",
      "chipGroup": "Kirin 9030",
      "name": "HiSilicon Kirin 9030 (10.94x12.95 mm Annotated, Kurnal)",
      "nameZh": "华为麒麟 9030 标注实拍 (10.94x12.95 mm, Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "TaiShan Next + 12MB L3 + 12MB SLC + Maleoon 935",
      "processNode": "SMIC N+3",
      "nmTier": "7nm",
      "year": 2025,
      "dieAreaMm2": 141.7,
      "dieWidthMm": 10.94,
      "dieHeightMm": 12.95,
      "transistorsB": 18.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 10.94 x 12.95 mm (141.7 mm2) next-gen Kirin SoC with 12 MB L3, 12 MB SLC, Ascend NPU, and Maleoon 935 GPU.",
      "summaryZh": "精确尺寸 10.94 x 12.95 mm 的新一代麒麟旗舰 SoC，配备 12 MB L3、12 MB SLC 与马良 935 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k9030.webp",
      "bytes": 663632,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_google_tensor_g4",
      "chipGroup": "Google Tensor G4",
      "name": "Google Tensor G4 (Cortex-X4 + Custom TPU, Kurnal)",
      "nameZh": "Google Tensor G4 实拍 (Cortex-X4 + 自研 TPU, Kurnal)",
      "vendor": "Google",
      "category": "cpu",
      "architecture": "1x Cortex-X4 + 3x A720 + 4x A520 + Google TPU",
      "processNode": "Samsung SF4",
      "nmTier": "4/5nm",
      "year": 2024,
      "dieAreaMm2": 104.0,
      "dieWidthMm": 11.1,
      "dieHeightMm": 9.4,
      "transistorsB": 15.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Google's Pixel 9 SoC emphasizing on-die TPU AI silicon over peak CPU cache/clock density, illustrating why backend implementation heavily shapes ARM CPU PPA.",
      "summaryZh": "谷歌 Pixel 9 芯片，将大量硅片面积倾斜至自研 TPU 与影像引擎，CPU 缓存与后端频率相对保守。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_google_tensor_g4.webp",
      "bytes": 1064958,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_loongson_3a6000",
      "chipGroup": "Loongson 3A6000",
      "name": "Loongson 3A6000 (4x LA664, 11.59x9.98 mm, Kurnal)",
      "nameZh": "龙芯 3A6000 实拍 (11.59x9.98 mm, Kurnal)",
      "vendor": "Loongson",
      "category": "cpu",
      "architecture": "4x LA664 6-Wide LoongArch (SMT) + 16MB L3 + DDR4",
      "processNode": "12nm FinFET class",
      "nmTier": "12/14nm",
      "year": 2023,
      "dieAreaMm2": 115.7,
      "dieWidthMm": 11.59,
      "dieHeightMm": 9.98,
      "transistorsB": 4.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 11.59 x 9.98 mm (115.7 mm2) die shot of Loongson 3A6000! Four giant symmetric LA664 cores + 16 MB L3 dominate the die.",
      "summaryZh": "精确标定 11.59 x 9.98 mm（115.7 mm2）的龙芯 3A6000 实拍，四颗对称 6 发射 LA664 核心与 16 MB 共享 L3 极其工整。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_loongson_3a6000.webp",
      "bytes": 1332454,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_tesla_fsd",
      "chipGroup": "Tesla FSD",
      "name": "Tesla FSD Hardware 3 (HW3) Autonomous AI SoC (Dual NPU, Kurnal)",
      "nameZh": "特斯拉 FSD HW3 自动驾驶芯片实拍 (双 NPU 巨阵, Kurnal)",
      "vendor": "Tesla",
      "category": "gpu",
      "architecture": "Dual 96x96 MAC NPUs (32MB SRAM each) + 12x ARM Cortex-A72 CPU",
      "processNode": "Samsung 14nm LPC",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 260.0,
      "dieWidthMm": 20.5,
      "dieHeightMm": 12.7,
      "transistorsB": 6.0,
      "shotType": "Color-Enhanced Die Shot",
      "featured": false,
      "summaryEn": "Textbook AI inference floorplan on Samsung 14nm: two enormous symmetric NPU MAC + 32 MB SRAM arrays fill over 60% of the entire 260 mm2 HW3 die.",
      "summaryZh": "极具代表性的三星 14nm 专用 AI 推理布局：两组对称巨型 MAC 阵列与各 32 MB 本地 SRAM 占据 260 mm2 HW3 全芯超 60% 面积。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_tesla_fsd.webp",
      "bytes": 580498,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_ampere_altra",
      "chipGroup": "Ampere Altra",
      "name": "Ampere Altra 80-Core Cloud ARM Server CPU (Kurnal)",
      "nameZh": "Ampere Altra 80 核云原生 ARM 服务器实拍 (Kurnal)",
      "vendor": "Ampere",
      "category": "cpu",
      "architecture": "80x Neoverse N1 + 1MB L2/core + 8-Ch DDR4 + 128x PCIe 4.0",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 560.0,
      "dieWidthMm": 22.4,
      "dieHeightMm": 25.0,
      "transistorsB": 32.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Massive 560 mm2 monolithic cloud server CPU packing 80 single-threaded Neoverse N1 cores in a clean 2D coherent mesh.",
      "summaryZh": "560 mm2 单芯片云原生服务器处理器，80 颗 Neoverse N1 核心整齐排布于二维一致性网格中。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_ampere_altra.webp",
      "bytes": 1309216,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/"
    },
    {
      "slug": "kurnal_xiaomi_xring_o3",
      "chipGroup": "Xiaomi XRING O3",
      "name": "Xiaomi XRING O3 (2x ARM C1-Ultra @ 4.35 GHz + LPDDR6, Kurnal)",
      "nameZh": "小米玄戒 O3 标注实拍 (双 C1-Ultra 4.35 GHz + LPDDR6, Kurnal)",
      "vendor": "Xiaomi",
      "category": "cpu",
      "architecture": "2x C1-Ultra (4.35 GHz) + 4x C1-Prem + 4x C1-Pro + 16M L3 + 16M SLC + G2-Ultra MP16",
      "processNode": "TSMC N3P",
      "nmTier": "3nm",
      "year": 2026,
      "dieAreaMm2": 138.3,
      "dieWidthMm": 12.81,
      "dieHeightMm": 10.8,
      "transistorsB": 24.0,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Calibrated 12.81 x 10.80 mm (138.3 mm2, ~24B Tr) Xiaomi flagship SoC on TSMC N3P. Features dual C1-Ultra cores at 4.35 GHz, 16 MB CPU L3, 16 MB SLC, 4-core 200 TOPS NPU, Mali G2-Ultra MP16 GPU, and world-first 96-bit LPDDR6 PHYs.",
      "summaryZh": "精确标定 12.81 x 10.80 mm（约 240 亿晶体管）的小米新一代旗舰自研 SoC（TSMC N3P），集成双 4.35 GHz ARM C1-Ultra 超大核、16 MB L3 + 16 MB SLC、四核 NPU、G2-Ultra 16 核 GPU 与首发 96-bit LPDDR6。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xiaomi_xring_o3.webp",
      "bytes": 1124012,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/xiaomi-xring-o3"
    },
    {
      "slug": "kurnal_xiaomi_xring_t100",
      "chipGroup": "Xiaomi XRING T100",
      "name": "Xiaomi XRING T100 (Wearable & Baseband Companion SoC, Kurnal)",
      "nameZh": "小米玄戒 T100 穿戴与通信芯片实拍 (Kurnal)",
      "vendor": "Xiaomi",
      "category": "cpu",
      "architecture": "Low-Power ARM Cortex + Integrated 4G Baseband & RF",
      "processNode": "TSMC N6/N4 class",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 22.0,
      "dieWidthMm": 5.33,
      "dieHeightMm": 4.13,
      "transistorsB": 2.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Xiaomi's in-house companion wearable/baseband silicon integrating low-power compute clusters, SRAM banks, and baseband logic.",
      "summaryZh": "小米自研玄戒 T100 穿戴及基带芯片实拍，集成低功耗计算核心、片上 SRAM 与通信基带逻辑。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xiaomi_xring_t100.webp",
      "bytes": 566510,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/xiaomi-xring-t100"
    },
    {
      "slug": "kurnal_xiaomi_surge_s1",
      "chipGroup": "Xiaomi Surge S1",
      "name": "Xiaomi Pinecore Surge S1 (Historic 1st-Gen 28nm SoC, Kurnal)",
      "nameZh": "小米澎湃 S1 初代自研手机芯片标注实拍 (28nm, Kurnal)",
      "vendor": "Xiaomi",
      "category": "classic",
      "architecture": "8x Cortex-A53 (2.2 GHz + 1.4 GHz) + Mali-T860 MP4 + 4G Modem",
      "processNode": "TSMC 28HPC+",
      "nmTier": "22-32nm",
      "year": 2017,
      "dieAreaMm2": 68.5,
      "dieWidthMm": 8.9,
      "dieHeightMm": 7.7,
      "transistorsB": 1.5,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Xiaomi's historic 2017 debut mobile SoC (Pinecore Surge S1) on 28nm, contrasting a 9-year evolution up to 3nm XRING O1 and XRING O3.",
      "summaryZh": "小米 2017 年首款自研手机 SoC 澎湃 S1（28nm），与玄戒 O1/O3 并置可直观见证九年芯片架构跨越。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xiaomi_surge_s1.webp",
      "bytes": 1113600,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/xiaomi-pinecore-surge-s1"
    },
    {
      "slug": "commons_intel_80186",
      "chipGroup": "Intel 80186",
      "name": "Intel 80186 (16-Bit x86 Microprocessor, Pauli Rautakorpi)",
      "nameZh": "Intel 80186 经典 16 位 x86 芯片实拍 (Pauli Rautakorpi)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "16-Bit x86 Embedded Microprocessor + DMA & Timers",
      "processNode": "Intel 3um HMOS",
      "nmTier": "classic",
      "year": 1982,
      "dieAreaMm2": 42.0,
      "dieWidthMm": 6.8,
      "dieHeightMm": 6.2,
      "transistorsB": 5.5e-05,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Early 1982 Intel 80186 silicon die (55,000 transistors) integrating an enhanced 8086 core with on-chip interrupt controller, timers, and DMA.",
      "summaryZh": "1982 年 Intel 80186 实拍（5.5 万晶体管），在 8086 核心之上集成了片上定时、中断与 DMA 控制器。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_80186.jpg",
      "bytes": 1263649,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_80186_die.JPG"
    },
    {
      "slug": "commons_intel_80286",
      "chipGroup": "Intel 80286",
      "name": "Intel 80286 (Protected-Mode 16-Bit x86, Pauli Rautakorpi)",
      "nameZh": "Intel 80286 保护模式 16 位处理器实拍 (Pauli Rautakorpi)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "16-Bit x86 Protected Mode + 16MB MMU",
      "processNode": "Intel 1.5um HMOS",
      "nmTier": "classic",
      "year": 1982,
      "dieAreaMm2": 49.0,
      "dieWidthMm": 7.0,
      "dieHeightMm": 7.0,
      "transistorsB": 0.000134,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Landmark 134,000-transistor Intel 80286 introducing hardware memory protection and 24-bit addressing to the x86 ecosystem.",
      "summaryZh": "13.4 万晶体管的经典 Intel 80286，首次为 x86 带来硬件保护模式与 16 MB 寻址能力。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_80286.jpg",
      "bytes": 1279676,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_80286_die.JPG"
    },
    {
      "slug": "commons_intel_80386dx",
      "chipGroup": "Intel 80386",
      "name": "Intel 80386DX (First 32-Bit x86 CPU, Pauli Rautakorpi)",
      "nameZh": "Intel 80386DX 首款 32 位 x86 实拍 (Pauli Rautakorpi)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "IA-32 32-Bit x86 + Hardware Paging MMU",
      "processNode": "Intel 1.5um CHMOS",
      "nmTier": "classic",
      "year": 1985,
      "dieAreaMm2": 104.0,
      "dieWidthMm": 10.2,
      "dieHeightMm": 10.2,
      "transistorsB": 0.000275,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Historic 275,000-transistor 80386DX die that defined 32-bit IA-32 computing, flat 4 GB addressing, and virtual memory paging.",
      "summaryZh": "27.5 万晶体管的 80386DX 实拍，奠定了 32 位 IA-32 指令集与硬件分页虚拟内存的现代 PC 基础。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_80386dx.jpg",
      "bytes": 1384843,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_80386_DX_die.JPG"
    },
    {
      "slug": "commons_intel_pentium_mmx",
      "chipGroup": "Intel Pentium MMX",
      "name": "Intel Pentium MMX 166 P55C (First x86 SIMD, Wikimedia)",
      "nameZh": "Intel Pentium MMX 166 (P55C 首批 SIMD) 实拍",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "Dual-Issue Superscalar P55C + MMX SIMD + 32KB L1",
      "processNode": "Intel 350nm CMOS",
      "nmTier": "classic",
      "year": 1997,
      "dieAreaMm2": 141.0,
      "dieWidthMm": 12.6,
      "dieHeightMm": 11.2,
      "transistorsB": 0.0045,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Classic 4.5M-transistor Pentium MMX (P55C) die introducing 57 MMX SIMD multimedia instructions and doubled 32 KB L1 cache.",
      "summaryZh": "450 万晶体管的奔腾 MMX（P55C）经典金色硅片实拍，首次引入 MMX SIMD 多媒体指令与双倍 32 KB 一级缓存。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_pentium_mmx.jpg",
      "bytes": 1462379,
      "artist": "lhf (Wikimedia Commons)",
      "artistGroup": "Wikimedia Commons",
      "license": "CC BY-SA 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Die_of_Pentium_BP80503166_CPU.jpg"
    },
    {
      "slug": "kurnal_intel_pentium2_klamath",
      "chipGroup": "Intel Pentium II",
      "name": "Intel Pentium II Klamath (P6 Out-of-Order x86, Kurnal)",
      "nameZh": "Intel 奔腾 II Klamath (P6 乱序架构) 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "P6 3-Wide Out-of-Order Superscalar + MMX (Slot 1)",
      "processNode": "Intel 350nm CMOS",
      "nmTier": "classic",
      "year": 1997,
      "dieAreaMm2": 203.0,
      "dieWidthMm": 14.9,
      "dieHeightMm": 13.6,
      "transistorsB": 0.0075,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "7.5M-transistor P6 Klamath die featuring register renaming, speculative out-of-order execution, and micro-op translation.",
      "summaryZh": "750 万晶体管的 P6 架构奔腾 II Klamath 实拍，现代 x86 微指令译码与乱序执行引擎的开山鼻祖。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_pentium2_klamath.webp",
      "bytes": 1297116,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-pentium-ii-klamath"
    },
    {
      "slug": "kurnal_intel_willamette",
      "chipGroup": "Intel Pentium 4",
      "name": "Intel Pentium 4 Willamette (NetBurst 20-Stage Pipeline, Kurnal)",
      "nameZh": "Intel 奔腾 4 Willamette (NetBurst 20 级流水线) 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "NetBurst Hyper-Pipelined 20-Stage + Trace Cache + SSE2",
      "processNode": "Intel 180nm",
      "nmTier": "classic",
      "year": 2000,
      "dieAreaMm2": 217.0,
      "dieWidthMm": 15.9,
      "dieHeightMm": 13.6,
      "transistorsB": 0.042,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "42M-transistor Pentium 4 Willamette debuting Intel's deep 20-stage NetBurst pipeline, double-pumped ALUs, and SSE2 vector engine.",
      "summaryZh": "4200 万晶体管的奔腾 4 Willamette 实拍，采用激进的 20 级超深流水线、追踪缓存与 SSE2 指令集。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_willamette.webp",
      "bytes": 1257918,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-willamette"
    },
    {
      "slug": "kurnal_intel_atom_n280",
      "chipGroup": "Intel Atom Diamondville",
      "name": "Intel Atom N280 Diamondville (45nm In-Order, 25.7 mm2, Kurnal)",
      "nameZh": "Intel 凌动 Atom N280 Diamondville 实拍 (25.7 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "Bonnell 2-Wide In-Order SMT + 512KB L2",
      "processNode": "Intel 45nm HKMG",
      "nmTier": "classic",
      "year": 2008,
      "dieAreaMm2": 25.7,
      "dieWidthMm": 3.25,
      "dieHeightMm": 7.92,
      "transistorsB": 0.047,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 3.25 x 7.92 mm (25.7 mm2) ultra-small 45nm Bonnell Atom die that pioneered Intel's E-core low-power lineage.",
      "summaryZh": "精确尺寸 3.25 x 7.92 mm（25.7 mm2）的 45nm 初代凌动核心，是现代 Intel 能效小核家族的起点。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_atom_n280.webp",
      "bytes": 316270,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-atom-n280-diamondville"
    },
    {
      "slug": "kurnal_intel_clarkdale_cpu",
      "chipGroup": "Intel Clarkdale",
      "name": "Intel Core i3/i5 Clarkdale 32nm CPU Die (Westmere 2C, Kurnal)",
      "nameZh": "Intel Clarkdale 32nm 双核 CPU Die 实拍 (Westmere, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Westmere Cores + 4MB Shared L3 (MCM w/ 45nm GPU)",
      "processNode": "Intel 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2010,
      "dieAreaMm2": 77.5,
      "dieWidthMm": 8.33,
      "dieHeightMm": 9.3,
      "transistorsB": 0.382,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.33 x 9.30 mm (77.5 mm2) first 32nm Intel desktop CPU die, paired on-package with a separate 45nm IMC/GPU die.",
      "summaryZh": "精确标定 8.33 x 9.30 mm 的 Intel 首代 32nm 桌面双核 Westmere 硅片，与独立 45nm 核显共同封装。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_clarkdale_cpu.webp",
      "bytes": 1482974,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-clarkdale-8x9"
    },
    {
      "slug": "kurnal_intel_westmere_ex",
      "chipGroup": "Intel Westmere-EX",
      "name": "Intel Xeon E7 Westmere-EX (10-Core Server, 512 mm2, Kurnal)",
      "nameZh": "Intel 至强 Westmere-EX 10 核服务器硅片实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "10x Westmere Cores + 30MB L3 + Dual Ring Bus",
      "processNode": "Intel 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 512.0,
      "dieWidthMm": 25.2,
      "dieHeightMm": 20.3,
      "transistorsB": 2.6,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Massive 2.6B-transistor 32nm enterprise Xeon die packing 10 Westmere cores and 30 MB of central L3 SRAM arrays.",
      "summaryZh": "26 亿晶体管的 32nm 旗舰至强服务器大核心，10 颗核心对称环绕中央 30 MB 巨型 L3 缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_westmere_ex.webp",
      "bytes": 1053518,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-westmere-ex"
    },
    {
      "slug": "kurnal_intel_sandy_bridge_e",
      "chipGroup": "Intel Sandy Bridge-E",
      "name": "Intel Core i7-3820 / Xeon E5 Sandy Bridge-E M1 (4C, 283.2 mm2, Kurnal)",
      "nameZh": "Intel Sandy Bridge-E M1 四核 HEDT 实拍 (283.2 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "4x Sandy Bridge Cores + 10MB L3 + Quad-Channel DDR3 + AVX",
      "processNode": "Intel 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 283.2,
      "dieWidthMm": 20.43,
      "dieHeightMm": 13.86,
      "transistorsB": 1.27,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.43 x 13.86 mm (283.2 mm2) native 4-core M1 Sandy Bridge-E die (Core i7-3820 / Xeon E5-1620) introducing AVX 256-bit SIMD, micro-op cache, and ring bus.",
      "summaryZh": "精确标定 20.43 x 13.86 mm 的原生四核 M1 版 Sandy Bridge-E 芯片（i7-3820 / E5-1620），确立了微指令缓存、环形总线与 AVX 的现代范式。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_sandy_bridge_e.webp",
      "bytes": 872050,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-sandy-bridge-e"
    },
    {
      "slug": "kurnal_intel_sandy_bridge_ep",
      "chipGroup": "Intel Sandy Bridge-EP",
      "name": "Intel Xeon E5 Sandy Bridge-EP (8-Core, 415 mm2, Kurnal)",
      "nameZh": "Intel 至强 Sandy Bridge-EP 8 核服务器实拍 (415 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "8x Sandy Bridge Cores + 20MB L3 + 40x PCIe 3.0",
      "processNode": "Intel 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2012,
      "dieAreaMm2": 414.5,
      "dieWidthMm": 20.34,
      "dieHeightMm": 20.38,
      "transistorsB": 2.27,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.34 x 20.38 mm (414.5 mm2) iconic 8-core Xeon E5-2600 server die with quad-channel DDR3 and integrated PCIe 3.0.",
      "summaryZh": "精确标定 20.34 x 20.38 mm 的经典 E5-2600 至强 8 核硅片，集成四通道 DDR3 与 40 条 PCIe 3.0 通道。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_sandy_bridge_ep.webp",
      "bytes": 1312466,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-sandy-bridge-ep"
    },
    {
      "slug": "kurnal_intel_ivy_bridge_2c",
      "chipGroup": "Intel Ivy Bridge",
      "name": "Intel Ivy Bridge 2C GT1 (First 22nm Tri-Gate FinFET, Kurnal)",
      "nameZh": "Intel Ivy Bridge 双核实拍 (全球首批 22nm 3D FinFET, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Ivy Bridge Cores + 3MB L3 + HD Graphics GT1",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2012,
      "dieAreaMm2": 94.0,
      "dieWidthMm": 12.2,
      "dieHeightMm": 7.7,
      "transistorsB": 0.7,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Historic first commercial 3D Tri-Gate FinFET processor family (22nm Ivy Bridge) shrinking Sandy Bridge with major leakage reduction.",
      "summaryZh": "全球首批商用 3D Tri-Gate 鳍式晶体管（22nm）处理器实拍，标志着半导体工业正式迈入 FinFET 时代。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_ivy_bridge_2c.webp",
      "bytes": 981436,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-ivy-bridge-2c-gt1"
    },
    {
      "slug": "kurnal_intel_ivy_bridge_10c",
      "chipGroup": "Intel Ivy Bridge-EP",
      "name": "Intel Xeon E5 Ivy Bridge-EP (10-Core, 340.5 mm2, Kurnal)",
      "nameZh": "Intel 至强 Ivy Bridge-EP 10 核服务器实拍 (340.5 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "10x Ivy Bridge Cores + 25MB L3 + Quad-Channel DDR3",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 340.5,
      "dieWidthMm": 17.0,
      "dieHeightMm": 20.03,
      "transistorsB": 2.86,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.00 x 20.03 mm (340.5 mm2) 22nm FinFET 10-core server Xeon with 25 MB central L3 ring.",
      "summaryZh": "精确标定 17.00 x 20.03 mm 的 22nm 10 核至强服务器芯片，配备 25 MB 共享 L3 缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_ivy_bridge_10c.webp",
      "bytes": 1172078,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-ivy-bridge-10c"
    },
    {
      "slug": "kurnal_intel_haswell_8c",
      "chipGroup": "Intel Haswell-EP",
      "name": "Intel Xeon E5 Haswell-EP LCC (8-Core, 354.6 mm2, Kurnal)",
      "nameZh": "Intel 至强 Haswell-EP 8 核实拍 (354.6 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "8x Haswell Cores (AVX2/FMA3) + 20MB L3 + FIVR",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2014,
      "dieAreaMm2": 354.6,
      "dieWidthMm": 17.6,
      "dieHeightMm": 20.15,
      "transistorsB": 2.6,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.60 x 20.15 mm (354.6 mm2) 22nm Haswell-EP die introducing AVX2 256-bit FMA3 and integrated voltage regulation (FIVR).",
      "summaryZh": "精确标定 17.60 x 20.15 mm 的 Haswell-EP 实拍，首次引入 AVX2 浮点乘加引擎与全集成调压模块 FIVR。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_haswell_8c.webp",
      "bytes": 1266936,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-haswell-8c"
    },
    {
      "slug": "kurnal_intel_haswell_18c",
      "chipGroup": "Intel Haswell-EP HCC",
      "name": "Intel Xeon E5 Haswell-EP HCC (18-Core, 660.5 mm2, Kurnal)",
      "nameZh": "Intel 至强 Haswell-EP 18 核巨芯实拍 (660.5 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "18x Haswell Cores + 45MB L3 + Dual Buffered Ring",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2014,
      "dieAreaMm2": 660.5,
      "dieWidthMm": 31.91,
      "dieHeightMm": 20.7,
      "transistorsB": 5.56,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 31.91 x 20.70 mm (660.5 mm2, 5.56B Tr) monolithic 18-core Haswell HCC server giant with 3 columns of cores and 45 MB L3.",
      "summaryZh": "精确标定 31.91 x 20.70 mm（660.5 mm2）的 18 核至强巨型单芯片，三列核心夹带 45 MB 巨型三级缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_haswell_18c.webp",
      "bytes": 930800,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-haswell-18c"
    },
    {
      "slug": "kurnal_intel_broadwell_5775c",
      "chipGroup": "Intel Broadwell-H",
      "name": "Intel Core i7-5775C Broadwell-H (14nm + Iris Pro GT3e, Kurnal)",
      "nameZh": "Intel 酷睿 i7-5775C Broadwell 实拍 (14nm + 锐炬 Pro, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "4x Broadwell Cores + 48-EU Iris Pro 6200 + eDRAM Interface",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2015,
      "dieAreaMm2": 166.0,
      "dieWidthMm": 14.3,
      "dieHeightMm": 11.6,
      "transistorsB": 1.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Cult-favorite desktop Broadwell-H die (14nm) where 48-EU Iris Pro graphics occupy more than half the silicon, paired with 128 MB on-package eDRAM.",
      "summaryZh": "备受极客推崇的 14nm 桌面 Broadwell-H 芯片，48 EU 锐炬 Pro 核显占据半壁江山，外挂片上封装 eDRAM 大缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_broadwell_5775c.webp",
      "bytes": 930392,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-core-i7-5775c"
    },
    {
      "slug": "kurnal_intel_edram_64mb",
      "chipGroup": "Intel eDRAM",
      "name": "Intel Crystal Well 64MB eDRAM L4 Cache Die (45.8 mm2, Kurnal)",
      "nameZh": "Intel Crystal Well 64MB eDRAM L4 缓存芯片实拍 (45.8 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "memory",
      "architecture": "64MB Embedded DRAM (1T-1C High-Density L4 Cache)",
      "processNode": "Intel 22nm eDRAM",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 45.8,
      "dieWidthMm": 11.59,
      "dieHeightMm": 3.95,
      "transistorsB": 0.55,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 11.59 x 3.95 mm (45.8 mm2) dedicated 22nm eDRAM L4 cache companion die: roughly 2.5x denser per MB than 22nm 6T SRAM.",
      "summaryZh": "精确标定 11.59 x 3.95 mm 的独立 64 MB eDRAM L4 缓存芯片，单位面积容量可达同期 22nm 6T SRAM 的约 2.5 倍。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_edram_64mb.webp",
      "bytes": 497026,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-edram-64mb"
    },
    {
      "slug": "kurnal_intel_broadwell_24c",
      "chipGroup": "Intel Broadwell-EX",
      "name": "Intel Xeon E7 Broadwell-EX (24-Core HCC, 464.9 mm2, Kurnal)",
      "nameZh": "Intel 至强 Broadwell-EX 24 核实拍 (464.9 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "24x Broadwell Cores + 60MB L3 + Dual Ring Bus",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 464.9,
      "dieWidthMm": 25.49,
      "dieHeightMm": 18.24,
      "transistorsB": 7.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 25.49 x 18.24 mm (464.9 mm2, 7.2B Tr) 24-core 14nm Xeon flagship packing 60 MB of bright-blue L3 SRAM columns.",
      "summaryZh": "精确标定 25.49 x 18.24 mm（72 亿晶体管）的 14nm 24 核至强旗舰，亮蓝色 60 MB L3 阵列极为醒目。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_broadwell_24c.webp",
      "bytes": 1027502,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-broadwell-24c"
    },
    {
      "slug": "kurnal_intel_skylake_lcc_10c",
      "chipGroup": "Intel Skylake-SP LCC",
      "name": "Intel Xeon Skylake-SP LCC (10-Core 2D Mesh, 322 mm2, Kurnal)",
      "nameZh": "Intel 至强 Skylake-SP LCC 10 核网格架构实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "10x Skylake-SP Cores (AVX-512) + 13.75MB L3 + 2D Mesh",
      "processNode": "Intel 14nm+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 322.0,
      "dieWidthMm": 22.8,
      "dieHeightMm": 14.1,
      "transistorsB": 4.8,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Low-Core-Count Skylake-SP Xeon die migrating from Ring Bus to 2D Mesh interconnect with 1 MB private L2 and AVX-512.",
      "summaryZh": "Skylake-SP 服务器 10 核 LCC 硅片，全面告别环形总线转向二维 Mesh 网格并引入 AVX-512。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_skylake_lcc_10c.webp",
      "bytes": 907912,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-skylake-lcc-10c"
    },
    {
      "slug": "kurnal_intel_skylake_hcc_18c",
      "chipGroup": "Intel Skylake-SP HCC",
      "name": "Intel Xeon Skylake-SP HCC (18-Core Mesh, 485 mm2, Kurnal)",
      "nameZh": "Intel 至强 Skylake-SP HCC 18 核实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "18x Skylake-SP Cores (AVX-512) + 24.75MB L3 + 6-Ch DDR4",
      "processNode": "Intel 14nm+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 485.0,
      "dieWidthMm": 22.5,
      "dieHeightMm": 21.5,
      "transistorsB": 6.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Mid-tier 18-core Skylake-SP HCC server die sitting between 10-core LCC and 28-core XCC, also powering Core i9-7980XE HEDT.",
      "summaryZh": "18 核 Skylake-SP HCC 硅片，同时用于至强金牌服务器与桌面旗舰酷睿 i9-7980XE。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_skylake_hcc_18c.webp",
      "bytes": 1622224,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-skylake-hcc-18c"
    },
    {
      "slug": "kurnal_intel_kaby_lake_gt3e",
      "chipGroup": "Intel Kaby Lake-U",
      "name": "Intel Kaby Lake-U 2C + Iris Plus GT3e (14nm+, Kurnal)",
      "nameZh": "Intel Kaby Lake-U 双核 + Iris Plus GT3e 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Kaby Lake Cores + 48-EU Iris Plus GT3e + eDRAM",
      "processNode": "Intel 14nm+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 126.0,
      "dieWidthMm": 15.27,
      "dieHeightMm": 8.25,
      "transistorsB": 1.75,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Refined 14nm+ Kaby Lake-U mobile die with oversized 48-EU Iris Plus graphics occupying over half the die footprint.",
      "summaryZh": "14nm+ Kaby Lake-U 移动芯片实拍，48 EU 锐炬 Plus 核显占据过半硅片面积。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_kaby_lake_gt3e.webp",
      "bytes": 827548,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-kaby-lake-2c-gt3e"
    },
    {
      "slug": "kurnal_intel_coffee_lake_8c",
      "chipGroup": "Intel Coffee Lake",
      "name": "Intel Core i9-9900K Coffee Lake-S 8C (176.3 mm2, Kurnal)",
      "nameZh": "Intel 酷睿 i9-9900K Coffee Lake 8 核实拍 (176.3 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "8x Skylake-derived Cores + 16MB L3 + UHD 630 GT2",
      "processNode": "Intel 14nm++",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 176.3,
      "dieWidthMm": 19.39,
      "dieHeightMm": 9.09,
      "transistorsB": 3.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 19.39 x 9.09 mm (176.3 mm2) Kurnal top-down capture of Coffee Lake-S 8C GT2. Pairs directly with Fritzchens Fritz's 9900K polysilicon shot.",
      "summaryZh": "精确标定 19.39 x 9.09 mm 的 Kurnal 9900K 实拍，可与本站 Fritzchens Fritz 9900K 多晶硅版一键跨源对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_coffee_lake_8c.webp",
      "bytes": 833296,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-coffee-lake-8c-gt2"
    },
    {
      "slug": "kurnal_intel_cannon_lake_10nm",
      "chipGroup": "Intel Cannon Lake",
      "name": "Intel Core i3-8121U Cannon Lake (First 10nm Palm Cove, Kurnal)",
      "nameZh": "Intel Cannon Lake 首批 10nm 实拍 (Palm Cove, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Palm Cove AVX-512 Cores + Disabled Gen10 iGPU",
      "processNode": "Intel 10nm",
      "nmTier": "7nm",
      "year": 2018,
      "dieAreaMm2": 70.5,
      "dieWidthMm": 8.2,
      "dieHeightMm": 8.6,
      "transistorsB": 1.4,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Kurnal's high-contrast capture of Intel's legendary first 10nm CPU (Cannon Lake). Pairs with Fritzchens Fritz's polysilicon capture.",
      "summaryZh": "Intel 历史上颇具传奇色彩的首代 10nm 芯片实拍（Kurnal），可与 Fritzchens Fritz 同芯版本对照。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_cannon_lake_10nm.webp",
      "bytes": 1607440,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-cannon-lakei3-8121u-intel10"
    },
    {
      "slug": "kurnal_intel_cascade_lake_sp",
      "chipGroup": "Intel Cascade Lake-SP",
      "name": "Intel Xeon Cascade Lake-SP XCC (28-Core, 677.2 mm2, Kurnal)",
      "nameZh": "Intel 至强 Cascade Lake-SP 28 核巨芯实拍 (677.2 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "28x Cascade Lake Cores (AVX-512 VNNI) + 38.5MB L3",
      "processNode": "Intel 14nm++",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 677.2,
      "dieWidthMm": 31.78,
      "dieHeightMm": 21.31,
      "transistorsB": 8.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 31.78 x 21.31 mm (677.2 mm2) reticle-edge 28-core Xeon server giant adding AVX-512 VNNI AI inference instructions.",
      "summaryZh": "精确标定 31.78 x 21.31 mm（677.2 mm2）接近光罩极限的 28 核至强旗舰，新增 AVX-512 VNNI 深度学习加速。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_cascade_lake_sp.webp",
      "bytes": 1154502,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-cascade-lake-sp"
    },
    {
      "slug": "kurnal_intel_lakefield",
      "chipGroup": "Intel Lakefield",
      "name": "Intel Lakefield 1P+4E (First Foveros 3D Hybrid Compute Die, Kurnal)",
      "nameZh": "Intel Lakefield 首款 Foveros 3D 混合架构实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "1x Sunny Cove P-Core + 4x Tremont E-Cores + Gen11 GPU (3D Foveros)",
      "processNode": "Intel 10nm + 22FFL",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 82.0,
      "dieWidthMm": 10.6,
      "dieHeightMm": 7.7,
      "transistorsB": 4.05,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Pioneering 2020 hybrid x86 compute die stacking 1 Sunny Cove big core + 4 Tremont small cores atop a 22FFL active Foveros base die.",
      "summaryZh": "2020 年开创 x86 大小核与 Foveros 3D 堆叠先河的 Lakefield 1+4 混合计算芯片实拍。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_lakefield.webp",
      "bytes": 1117692,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-lakefield-1p4e"
    },
    {
      "slug": "kurnal_intel_tiger_lake_4c",
      "chipGroup": "Intel Tiger Lake-U",
      "name": "Intel Tiger Lake-U 4C (Willow Cove + 96-EU Xe-LP, 141 mm2, Kurnal)",
      "nameZh": "Intel Tiger Lake-U 四核实拍 (10nm SuperFin, 141 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "4x Willow Cove Cores + 12MB L3 + 96-EU Iris Xe-LP",
      "processNode": "Intel 10nm SuperFin",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 141.0,
      "dieWidthMm": 13.31,
      "dieHeightMm": 10.59,
      "transistorsB": 5.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 13.31 x 10.59 mm (141.0 mm2) 10nm SuperFin laptop SoC uniting 4 Willow Cove cores (1.25 MB L2 each) with 96-EU Xe graphics.",
      "summaryZh": "精确标定 13.31 x 10.59 mm 的 10nm SuperFin 轻薄本芯片，集齐 4 颗 Willow Cove 核心与 96 EU 锐炬 Xe 核显。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_tiger_lake_4c.webp",
      "bytes": 1466858,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-tiger-lake-4c"
    },
    {
      "slug": "kurnal_intel_tiger_lake_8c",
      "chipGroup": "Intel Tiger Lake-H",
      "name": "Intel Tiger Lake-H 8C (Willow Cove + 24MB L3, 200.5 mm2, Kurnal)",
      "nameZh": "Intel Tiger Lake-H 八核标压实拍 (200.5 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "8x Willow Cove Cores + 24MB L3 + 32-EU Xe + PCIe 4.0",
      "processNode": "Intel 10nm SuperFin",
      "nmTier": "7nm",
      "year": 2021,
      "dieAreaMm2": 200.5,
      "dieWidthMm": 18.95,
      "dieHeightMm": 10.58,
      "transistorsB": 6.8,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 18.95 x 10.58 mm (200.5 mm2) high-performance 8-core Willow Cove laptop die with doubled 24 MB L3 cache.",
      "summaryZh": "精确标定 18.95 x 10.58 mm 的 11 代八核标压移动芯片，L3 缓存倍增至 24 MB 并原生支持 PCIe 4.0。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_tiger_lake_8c.webp",
      "bytes": 811306,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-tiger-lake-8c"
    },
    {
      "slug": "kurnal_intel_emerald_rapids",
      "chipGroup": "Intel Emerald Rapids",
      "name": "Intel Xeon Emerald Rapids 33C Tile (Raptor Cove + 160MB L3, Kurnal)",
      "nameZh": "Intel 至强 Emerald Rapids 33 核大型 Tile 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "33x Raptor Cove Cores + 160MB L3 (2-Tile EMIB 64C Xeon)",
      "processNode": "Intel 7",
      "nmTier": "7nm",
      "year": 2023,
      "dieAreaMm2": 768.0,
      "dieWidthMm": 30.8,
      "dieHeightMm": 24.9,
      "transistorsB": 46.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Reticle-filling 33-core Raptor Cove server tile (Intel 7) with 3x larger L3 per core vs Sapphire Rapids; two tiles stitch via EMIB into 64C Xeons.",
      "summaryZh": "逼近光罩极限的 33 核 Raptor Cove 服务器大芯粒（Intel 7），每核 L3 达 5 MB，两颗通过 EMIB 拼接成 64 核五代至强。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_emerald_rapids.webp",
      "bytes": 1484972,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-emerald-rapids-33c"
    },
    {
      "slug": "kurnal_intel_knights_landing",
      "chipGroup": "Intel Knights Landing",
      "name": "Intel Xeon Phi Knights Landing (72-Core Manycore, 656 mm2, Kurnal)",
      "nameZh": "Intel 至强融核 Knights Landing 72 核众核实拍 (656 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "36x Dual-Core Silvermont-AVX512 Tiles (72C/288T) + 16GB MCDRAM",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 656.0,
      "dieWidthMm": 31.51,
      "dieHeightMm": 20.82,
      "transistorsB": 8.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 31.51 x 20.82 mm (656.0 mm2) iconic 6x6 tile grid of 72 AVX-512 cores (288 hardware threads) built for supercomputers.",
      "summaryZh": "精确标定 31.51 x 20.82 mm 的传奇 6x6 网格 72 核超算众核芯片（288 线程 + AVX-512），极具工业对称美感。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_knights_landing.webp",
      "bytes": 1048744,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-phi-knights-landing"
    },
    {
      "slug": "kurnal_intel_quark_x1000",
      "chipGroup": "Intel Quark X1000",
      "name": "Intel Quark X1000 (32nm IoT Pentium-Class SoC, 31.3 mm2, Kurnal)",
      "nameZh": "Intel Quark X1000 32nm 物联网微处理器实拍 (31.3 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "Single-Core Lakemont (i586 ISA) + 512KB eSRAM + PCIe",
      "processNode": "Intel 32nm",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 31.3,
      "dieWidthMm": 5.36,
      "dieHeightMm": 5.84,
      "transistorsB": 0.045,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 5.36 x 5.84 mm (31.3 mm2) 32nm IoT SoC shrinking an original Pentium-class in-order x86 core into a fraction of a square millimeter.",
      "summaryZh": "精确标定 5.36 x 5.84 mm（31.3 mm2）的 32nm 物联网微型 SoC 实拍，将初代奔腾级顺序 x86 核心微缩至不到 1 mm2。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_quark_x1000.webp",
      "bytes": 1032186,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-quark-x1000-galileo-gen2"
    },
    {
      "slug": "kurnal_intel_dg2_128",
      "chipGroup": "Intel Arc DG2-128",
      "name": "Intel Arc Alchemist ACM-G11 DG2-128 GPU (155.8 mm2, Kurnal)",
      "nameZh": "Intel 锐炫 Arc ACM-G11 (DG2-128) GPU 实拍 (155.8 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "gpu",
      "architecture": "8x Xe-Cores (128 EU) + 4MB L2 + 64-bit GDDR6 + AV1",
      "processNode": "TSMC N6",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 155.8,
      "dieWidthMm": 12.79,
      "dieHeightMm": 12.18,
      "transistorsB": 7.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 12.79 x 12.18 mm (155.8 mm2) mainstream Arc A380 GPU die on TSMC N6, with 8 symmetric Xe-Cores and dual media engines.",
      "summaryZh": "精确标定 12.79 x 12.18 mm 的 TSMC N6 入门独显 Arc A380 芯片实拍，集成 8 组 Xe 核心与双 AV1 媒体引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_dg2_128.webp",
      "bytes": 754454,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/DG2-128"
    },
    {
      "slug": "kurnal_apple_a6",
      "chipGroup": "Apple A6",
      "name": "Apple A6 (First Custom Apple Swift ARM Core, 32nm, Kurnal)",
      "nameZh": "Apple A6 首款苹果自研 Swift 核心实拍 (32nm, Kurnal)",
      "vendor": "Apple",
      "category": "classic",
      "architecture": "2x Custom Swift 32-bit ARM + PowerVR SGX543MP3",
      "processNode": "Samsung 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2012,
      "dieAreaMm2": 96.7,
      "dieWidthMm": 9.7,
      "dieHeightMm": 10.0,
      "transistorsB": 0.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Milestone 2012 iPhone 5 SoC marking Apple's very first custom CPU microarchitecture (Swift), hand-laid out for tight area efficiency.",
      "summaryZh": "2012 年 iPhone 5 芯片，苹果历史上首款全自研 CPU 微架构 Swift，开启苹果自研硅片时代。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a6.webp",
      "bytes": 728246,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a6"
    },
    {
      "slug": "kurnal_apple_a7",
      "chipGroup": "Apple A7",
      "name": "Apple A7 Cyclone (World's First 64-Bit Mobile ARM, Kurnal)",
      "nameZh": "Apple A7 Cyclone 全球首款 64 位手机芯片实拍 (Kurnal)",
      "vendor": "Apple",
      "category": "classic",
      "architecture": "2x Cyclone 6-Wide ARM64 + 4MB L3 + PowerVR G6430",
      "processNode": "Samsung 28nm HKMG",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 102.0,
      "dieWidthMm": 9.9,
      "dieHeightMm": 10.3,
      "transistorsB": 1.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Industry-shaking 2013 Cyclone core that caught the mobile industry years off-guard by shipping a desktop-wide 6-issue 64-bit ARMv8 core.",
      "summaryZh": "2013 年震撼业界的全球首款 64 位手机 SoC，桌面级 6 发射 Cyclone 架构领先安卓阵营数年。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a7.webp",
      "bytes": 910028,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a7"
    },
    {
      "slug": "kurnal_apple_a10",
      "chipGroup": "Apple A10",
      "name": "Apple A10 Fusion (First Big.LITTLE Hurricane + Zephyr, Kurnal)",
      "nameZh": "Apple A10 Fusion 首代大小核架构实拍 (TSMC 16FF, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Hurricane P + 2x Zephyr E + 6-Core GPU",
      "processNode": "TSMC 16FF+",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 125.0,
      "dieWidthMm": 10.9,
      "dieHeightMm": 11.5,
      "transistorsB": 3.3,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "First heterogeneous quad-core Apple SoC introducing dedicated efficiency cores on TSMC 16nm FinFET with InFO packaging.",
      "summaryZh": "苹果首款异构大小核芯片（TSMC 16nm + InFO 封装），集成 2 大核 Hurricane 与 2 小核 Zephyr。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a10.webp",
      "bytes": 868736,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a10-apl1w24"
    },
    {
      "slug": "kurnal_apple_a12",
      "chipGroup": "Apple A12",
      "name": "Apple A12 Bionic (First 7nm Mobile SoC, 85.2 mm2, Kurnal)",
      "nameZh": "Apple A12 仿生 首批 7nm 芯片实拍 (85.2 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Vortex P + 4x Tempest E + 8-Core Neural Engine",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2018,
      "dieAreaMm2": 85.2,
      "dieWidthMm": 8.49,
      "dieHeightMm": 10.04,
      "transistorsB": 6.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.49 x 10.04 mm (85.2 mm2, 6.9B Tr) TSMC N7 pioneer bringing an 8-core 5 TOPS Neural Engine into mainstream smartphones.",
      "summaryZh": "精确标定 8.49 x 10.04 mm 的首批 TSMC N7 芯片，8 核神经网络引擎成为现代手机 AI 硬件雏形。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a12.webp",
      "bytes": 1047636,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a12-apl1w81"
    },
    {
      "slug": "kurnal_apple_a13",
      "chipGroup": "Apple A13",
      "name": "Apple A13 Bionic (Lightning + AMX Matrix Engine, 101 mm2, Kurnal)",
      "nameZh": "Apple A13 仿生实拍 (首次引入 AMX 矩阵加速, 101 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Lightning P (AMX) + 4x Thunder E + 16MB SLC",
      "processNode": "TSMC N7P",
      "nmTier": "7nm",
      "year": 2019,
      "dieAreaMm2": 101.1,
      "dieWidthMm": 9.28,
      "dieHeightMm": 10.89,
      "transistorsB": 8.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 9.28 x 10.89 mm (101.1 mm2, 8.5B Tr) TSMC N7P chip introducing Apple's AMX matrix co-processor and 16 MB System Level Cache.",
      "summaryZh": "精确标定 9.28 x 10.89 mm（85 亿晶体管）的 N7P 芯片，首次集成 AMX 矩阵协处理器与 16 MB 系统缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a13.webp",
      "bytes": 1035254,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a13-apl1w85"
    },
    {
      "slug": "kurnal_apple_a14",
      "chipGroup": "Apple A14",
      "name": "Apple A14 Bionic (First 5nm Firestorm Core, 88 mm2, Kurnal)",
      "nameZh": "Apple A14 仿生 全球首款 5nm 芯片实拍 (88 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Firestorm (8-Wide) + 4x Icestorm + 16-Core ANE",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2020,
      "dieAreaMm2": 88.0,
      "dieWidthMm": 8.6,
      "dieHeightMm": 10.2,
      "transistorsB": 11.8,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "World's first commercial 5nm chip (TSMC N5, 11.8B Tr), debuting the 8-wide Firestorm microarchitecture that powered Apple M1.",
      "summaryZh": "全球首款商用 5nm 芯片（118 亿晶体管），首发后来用于 M1 的 8 发射 Firestorm 大核微架构。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a14.webp",
      "bytes": 694050,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a14-apl1w01"
    },
    {
      "slug": "kurnal_apple_a15",
      "chipGroup": "Apple A15",
      "name": "Apple A15 Bionic (Avalanche + 32MB SLC, 110.1 mm2, Kurnal)",
      "nameZh": "Apple A15 仿生实拍 (32MB 巨型系统缓存, 110.1 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Avalanche P + 4x Blizzard E + 32MB SLC + 5-Core GPU",
      "processNode": "TSMC N5P",
      "nmTier": "4/5nm",
      "year": 2021,
      "dieAreaMm2": 110.1,
      "dieWidthMm": 8.62,
      "dieHeightMm": 12.77,
      "transistorsB": 15.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "15B-transistor TSMC N5P powerhouse doubling System Level Cache to 32 MB for dramatic mobile memory-bandwidth efficiency.",
      "summaryZh": "150 亿晶体管的 TSMC N5P 经典神 U，系统级缓存翻倍至 32 MB，大幅压低移动端访存功耗。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a15.webp",
      "bytes": 705858,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a15-apl1w07"
    },
    {
      "slug": "kurnal_apple_a16",
      "chipGroup": "Apple A16",
      "name": "Apple A16 Bionic (Everest Core on TSMC N4P, 115.4 mm2, Kurnal)",
      "nameZh": "Apple A16 仿生实拍 (TSMC N4P, 115.4 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Everest P + 4x Sawtooth E + 24MB SLC + 5-Core GPU",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 115.4,
      "dieWidthMm": 8.47,
      "dieHeightMm": 13.62,
      "transistorsB": 16.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "16B-transistor TSMC N4P flagship featuring higher-clocked Everest cores, LPDDR5, and upgraded display/ISP engines.",
      "summaryZh": "160 亿晶体管的 TSMC N4P 旗舰，升级高频 Everest 核心与 LPDDR5 内存控制器。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a16.webp",
      "bytes": 795426,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a16-apl1w10"
    },
    {
      "slug": "kurnal_apple_a20pro",
      "chipGroup": "Apple A20 Pro",
      "name": "Apple A20 Pro (First 2nm TSMC N2 iPhone SoC, 98.8 mm2, Kurnal)",
      "nameZh": "Apple A20 Pro 首批 2nm TSMC N2 标注实拍 (98.8 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x N2 P-Cores (16MB Shared + 2x8MB Private L2) + 4x E-Cores (8MB L2) + 1x LPE + 36MB SLC + 7-Core Physical GPU (6 Active) + Dual ANE",
      "processNode": "TSMC N2",
      "nmTier": "2nm",
      "year": 2026,
      "dieAreaMm2": 98.8,
      "dieWidthMm": 8.0,
      "dieHeightMm": 12.35,
      "transistorsB": 32.0,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Calibrated 8.00 x 12.35 mm (98.8 mm2) landmark TSMC N2 (2nm Nanosheet GAA) flagship SoC! Packs 2 P-cores with 16 MB shared + 2x8 MB private L2, 4 E-cores + 1 LPE core, 36 MB SLC, 7 physical GPU cores (6 active), and Dual ANE.",
      "summaryZh": "精确标定 8.00 x 12.35 mm（98.8 mm2）的 TSMC N2（2nm GAA）里程碑手机芯片，集成 16 MB 共享 + 双 8 MB 私有大核 L2、4 小核 + 1 LPE、36 MB SLC、物理 7 核 GPU 与双 ANE！",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a20pro.webp",
      "bytes": 1090016,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a20-pro"
    },
    {
      "slug": "kurnal_apple_m2pro",
      "chipGroup": "Apple M2 Pro",
      "name": "Apple M2 Pro (8P+4E + 19-Core GPU, 289 mm2, Kurnal)",
      "nameZh": "Apple M2 Pro 实拍 (8P+4E + 19 核 GPU, 289 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "8x Avalanche P + 4x Blizzard E + 19-Core GPU + 256-bit LPDDR5",
      "processNode": "TSMC N5P",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 289.0,
      "dieWidthMm": 20.6,
      "dieHeightMm": 14.0,
      "transistorsB": 40.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "40B-transistor monolithic workstation SoC doubling M2's P-core count to 8 across two 16 MB L2 clusters with 200 GB/s unified memory.",
      "summaryZh": "400 亿晶体管单芯片工作站 SoC，配备双簇 8 颗性能大核、19 核 GPU 与 256-bit 统一内存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m2pro.webp",
      "bytes": 910344,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/Apple%20M"
    },
    {
      "slug": "kurnal_apple_m3pro",
      "chipGroup": "Apple M3 Pro",
      "name": "Apple M3 Pro (6P+6E + 18-Core Ray-Tracing GPU, 219.2 mm2, Kurnal)",
      "nameZh": "Apple M3 Pro 实拍 (TSMC N3B 光追 GPU, 219.2 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "6x Everest P + 6x Sawtooth E + 18-Core Dynamic Caching GPU",
      "processNode": "TSMC N3B",
      "nmTier": "3nm",
      "year": 2023,
      "dieAreaMm2": 219.2,
      "dieWidthMm": 13.77,
      "dieHeightMm": 15.92,
      "transistorsB": 37.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "37B-transistor TSMC N3B SoC introducing hardware ray tracing, mesh shading, and Dynamic Caching GPU architecture.",
      "summaryZh": "370 亿晶体管 TSMC N3B 芯片，在 6P+6E 均衡布局中首次引入硬件光线追踪与动态缓存 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_m3pro.webp",
      "bytes": 1339194,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/Apple%20M"
    },
    {
      "slug": "kurnal_amd_raven_ridge",
      "chipGroup": "AMD Raven Ridge",
      "name": "AMD Raven Ridge / Dali (First Zen 1 + Vega Monolithic APU, Kurnal)",
      "nameZh": "AMD Raven Ridge (首代 Zen 1 + Vega 核显 APU) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "4x Zen 1 Cores + 4MB L3 + 11-CU Vega iGPU",
      "processNode": "GF 14LPP",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 210.0,
      "dieWidthMm": 13.7,
      "dieHeightMm": 15.3,
      "transistorsB": 4.94,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "4.94B-transistor GlobalFoundries 14LPP APU uniting a 4-core Zen 1 CCX with an 11-CU Vega graphics engine on one die.",
      "summaryZh": "GF 14LPP 工艺 49.4 亿晶体管首代锐龙 APU，将四核 Zen 1 CCX 与 11 CU Vega 核显合二为一。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_raven_ridge.webp",
      "bytes": 1530854,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-notebook-raven-ridge-dali-zen1"
    },
    {
      "slug": "kurnal_amd_pinnacle_ridge",
      "chipGroup": "AMD Pinnacle Ridge",
      "name": "AMD Ryzen 5 2600 Pinnacle Ridge (Zen+ 12LP, 211.7 mm2, Kurnal)",
      "nameZh": "AMD 锐龙 R5 2600 Pinnacle Ridge 实拍 (211.7 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "8x Zen+ Cores (2x 4C CCX) + 16MB L3 + Dual-Ch DDR4",
      "processNode": "GF 12LP",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 211.7,
      "dieWidthMm": 21.94,
      "dieHeightMm": 9.65,
      "transistorsB": 4.8,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 21.94 x 9.65 mm (211.7 mm2) Kurnal die shot of Zen+ Pinnacle Ridge. Pairs directly with Fritzchens Fritz's Pinnacle Ridge capture.",
      "summaryZh": "精确标定 21.94 x 9.65 mm 的 Kurnal Zen+ 实拍，可与本站 Fritzchens Fritz 同芯片版本跨源对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_pinnacle_ridge.webp",
      "bytes": 744732,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-pinnacle-ridge"
    },
    {
      "slug": "kurnal_amd_cezanne",
      "chipGroup": "AMD Cezanne",
      "name": "AMD Ryzen 5000G Cezanne (Zen 3 8C + 16MB L3 APU, 179.6 mm2, Kurnal)",
      "nameZh": "AMD Cezanne 锐龙 5000G/H 实拍 (Zen 3 单芯 179.6 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "8x Zen 3 Cores (Unified 16MB L3) + 8-CU Vega iGPU",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2021,
      "dieAreaMm2": 179.6,
      "dieWidthMm": 12.91,
      "dieHeightMm": 13.91,
      "transistorsB": 10.7,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 12.91 x 13.91 mm (179.6 mm2, 10.7B Tr) TSMC N7 monolithic 8-core Zen 3 APU with unified 16 MB L3 cache.",
      "summaryZh": "精确标定 12.91 x 13.91 mm（107 亿晶体管）的 TSMC N7 统一 8 核 Zen 3 APU，16 MB L3 完整连通。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_cezanne.webp",
      "bytes": 1049320,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-cezanne"
    },
    {
      "slug": "kurnal_amd_rembrandt",
      "chipGroup": "AMD Rembrandt",
      "name": "AMD Ryzen 6000 Rembrandt (Zen 3+ + RDNA 2 12-CU, 208.7 mm2, Kurnal)",
      "nameZh": "AMD Rembrandt 锐龙 6000 实拍 (Zen 3+ & RDNA 2, 208.7 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "8x Zen 3+ Cores + 16MB L3 + 12-CU RDNA 2 + LPDDR5",
      "processNode": "TSMC N6",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 208.7,
      "dieWidthMm": 12.84,
      "dieHeightMm": 16.25,
      "transistorsB": 13.1,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 12.84 x 16.25 mm (208.7 mm2, 13.1B Tr) TSMC N6 laptop APU upgrading integrated graphics to RDNA 2 (Radeon 680M) and DDR5.",
      "summaryZh": "精确标定 12.84 x 16.25 mm 的 TSMC N6 笔记本 APU，首次将核显升级至 12 CU RDNA 2 与 DDR5/USB4。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_rembrandt.webp",
      "bytes": 936626,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-rembrandt-r"
    },
    {
      "slug": "kurnal_amd_strix_halo_cpu",
      "chipGroup": "AMD Zen 5 CCD",
      "name": "AMD Strix Halo Zen 5 CPU CCD (Annotated + IFOP, Kurnal)",
      "nameZh": "AMD Strix Halo Zen 5 CPU 芯粒标注实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "cpu",
      "architecture": "8x Zen 5 Cores + 32MB L3 + High-Density Fan-Out IFOP",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 67.0,
      "dieWidthMm": 9.2,
      "dieHeightMm": 7.3,
      "transistorsB": 8.3,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Strix Halo's dedicated Zen 5 CCD featuring a redesigned high-density Sea-of-Wires fan-out interconnect edge replacing standard SERDES GMI links. Pairs with desktop Zen 5 CCD.",
      "summaryZh": "Strix Halo 专属 Zen 5 芯粒，顶部采用全新高密扇出互连取代传统桌面 SERDES，可与桌面 9950X CCD 对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_strix_halo_cpu.webp",
      "bytes": 960880,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-strix-halo-zen5-cpu-die"
    },
    {
      "slug": "kurnal_amd_navi10",
      "chipGroup": "AMD Navi 10",
      "name": "AMD Navi 10 RX 5700 XT (First RDNA 1 GPU, 251 mm2, Kurnal)",
      "nameZh": "AMD Navi 10 (RX 5700 XT 初代 RDNA 1) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "20x RDNA 1 WGP (40 CU / 2560 SP) + 256-bit GDDR6",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2019,
      "dieAreaMm2": 251.0,
      "dieWidthMm": 14.3,
      "dieHeightMm": 17.6,
      "transistorsB": 10.3,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "10.3B-transistor TSMC N7 debut of AMD's RDNA dual-compute-unit (WGP) architecture, breaking from 8 years of GCN.",
      "summaryZh": "103 亿晶体管的 TSMC N7 初代 RDNA 架构显卡芯片，以双计算单元 WGP 彻底取代沿用八年的 GCN。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_navi10.webp",
      "bytes": 1038372,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-gpu-navi10"
    },
    {
      "slug": "kurnal_amd_navi23",
      "chipGroup": "AMD Navi 23",
      "name": "AMD Navi 23 RX 6600 XT (RDNA 2 + 32MB Infinity Cache, Kurnal)",
      "nameZh": "AMD Navi 23 (RX 6600 XT RDNA 2) 实拍 (237 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "16x RDNA 2 WGP (32 CU) + 32MB Infinity Cache + 128-bit GDDR6",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2021,
      "dieAreaMm2": 237.0,
      "dieWidthMm": 16.5,
      "dieHeightMm": 14.4,
      "transistorsB": 11.06,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "11.06B-transistor mainstream RDNA 2 GPU showing how 32 MB of on-die Infinity Cache compensates for a narrow 128-bit GDDR6 bus.",
      "summaryZh": "110.6 亿晶体管主流 RDNA 2 独显，直观展示 32 MB 无限缓存如何弥补 128-bit 显存位宽。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_navi23.webp",
      "bytes": 843714,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-navi23"
    },
    {
      "slug": "kurnal_amd_fiji",
      "chipGroup": "AMD Fiji",
      "name": "AMD Fiji R9 Fury X (World's First HBM1 GPU, 596 mm2, Kurnal)",
      "nameZh": "AMD Fiji (全球首款 HBM 显存巨芯 596 mm2) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "64x GCN 3 CUs (4096 SP) + 4096-bit HBM1 PHYs (CoWoS)",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2015,
      "dieAreaMm2": 596.0,
      "dieWidthMm": 22.8,
      "dieHeightMm": 26.1,
      "transistorsB": 8.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Historic 596 mm2 28nm GPU that pioneered 2.5D silicon interposer packaging and 4096-bit High Bandwidth Memory (HBM1).",
      "summaryZh": "596 mm2 历史性 28nm GPU，开创性地在消费级显卡上率先商用 2.5D 硅中介层与 4096-bit HBM 堆叠显存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_fiji.webp",
      "bytes": 1861974,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-fiji"
    },
    {
      "slug": "kurnal_amd_tahiti",
      "chipGroup": "AMD Tahiti",
      "name": "AMD Tahiti HD 7970 (First GCN 28nm GPU, 352 mm2, Kurnal)",
      "nameZh": "AMD Tahiti (HD 7970 首代 GCN 28nm) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "gpu",
      "architecture": "32x GCN 1.0 CUs (2048 SP) + 384-bit GDDR5",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 352.0,
      "dieWidthMm": 19.6,
      "dieHeightMm": 18.0,
      "transistorsB": 4.31,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "4.31B-transistor legendary Radeon HD 7970 die launching TSMC 28nm and AMD's Graphics Core Next (GCN) compute architecture.",
      "summaryZh": "43.1 亿晶体管的传奇 HD 7970 硅片，开创了 TSMC 28nm 黄金时代与长寿十年的 GCN 计算架构。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_tahiti.webp",
      "bytes": 1754678,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-tahiti"
    },
    {
      "slug": "kurnal_amd_xss",
      "chipGroup": "Xbox Series S",
      "name": "AMD Xbox Series S Lockhart APU (8x Zen 2 + 20-CU RDNA 2, Kurnal)",
      "nameZh": "AMD Xbox Series S 芯片实拍 (8 核 Zen 2 + 20 CU RDNA 2, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "8x Zen 2 Cores + 20-CU RDNA 2 + 128-bit GDDR6",
      "processNode": "TSMC N7e",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 197.0,
      "dieWidthMm": 12.1,
      "dieHeightMm": 16.3,
      "transistorsB": 8.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Compact 197 mm2 console APU packing the exact same 8-core Zen 2 CPU complex as Xbox Series X alongside a trimmed 20-CU RDNA 2 GPU.",
      "summaryZh": "197 mm2 紧凑型次世代主机芯片，保留完整 8 核 Zen 2 并以 20 CU RDNA 2 换取极低单颗硅成本。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_xss.webp",
      "bytes": 916318,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-xbox-series-s-"
    },
    {
      "slug": "kurnal_nvidia_g200",
      "chipGroup": "NVIDIA G200",
      "name": "NVIDIA GT200b GTX 285 (Tesla 2.0 55nm Shrink, 485.3 mm2, Kurnal)",
      "nameZh": "NVIDIA GT200b (GTX 285 55nm Tesla 巨芯) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "30x Tesla SMs (240 CUDA) + 512-bit GDDR3 + FP64",
      "processNode": "TSMC 55nm",
      "nmTier": "classic",
      "year": 2009,
      "dieAreaMm2": 485.3,
      "dieWidthMm": 22.05,
      "dieHeightMm": 22.01,
      "transistorsB": 1.4,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 22.05 x 22.01 mm (485.3 mm2, 1.4B Tr) classic 55nm G200b die with massive 512-bit memory ring and early CUDA FP64 units.",
      "summaryZh": "精确标定 22.05 x 22.01 mm 的经典 55nm G200b 巨芯，512-bit 显存环与早期双精度 CUDA 单元布局清晰可见。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_g200.webp",
      "bytes": 1640818,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-g200"
    },
    {
      "slug": "kurnal_nvidia_gk110",
      "chipGroup": "NVIDIA GK110",
      "name": "NVIDIA GK110 GTX Titan (Kepler Flagship, 563.8 mm2, Kurnal)",
      "nameZh": "NVIDIA GK110 (GTX Titan 开普勒旗舰 563.8 mm2) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "15x Kepler SMX (2880 CUDA, 1:3 FP64) + 384-bit GDDR5",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 563.8,
      "dieWidthMm": 23.25,
      "dieHeightMm": 24.25,
      "transistorsB": 7.08,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 23.25 x 24.25 mm (563.8 mm2, 7.08B Tr) iconic Kepler flagship powering both GTX Titan and the Titan supercomputer.",
      "summaryZh": "精确标定 23.25 x 24.25 mm（70.8 亿晶体管）的初代泰坦巨芯，同时驱动了当时的全球第一超算 Titan。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_gk110.webp",
      "bytes": 1703130,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-gk110titan"
    },
    {
      "slug": "kurnal_nvidia_gm200",
      "chipGroup": "NVIDIA GM200",
      "name": "NVIDIA GM200 GTX Titan X (Maxwell 609.1 mm2, Kurnal)",
      "nameZh": "NVIDIA GM200 (GTX Titan X 麦克斯韦 609.1 mm2) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "24x Maxwell SMM (3072 CUDA) + 3MB L2 + 384-bit GDDR5",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2015,
      "dieAreaMm2": 609.1,
      "dieWidthMm": 24.76,
      "dieHeightMm": 24.6,
      "transistorsB": 8.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 24.76 x 24.60 mm (609.1 mm2, 8.0B Tr) legendary Maxwell flagship delivering huge perf/W gains still on 28nm.",
      "summaryZh": "精确标定 24.76 x 24.60 mm（80 亿晶体管）的 28nm 封神之作 GM200，以精简调度实现跨越式能效跃升。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_gm200.webp",
      "bytes": 1586162,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-gm200titanx"
    },
    {
      "slug": "kurnal_nvidia_gp102",
      "chipGroup": "NVIDIA GP102",
      "name": "NVIDIA GP102 GTX 1080 Ti (Pascal 16FF, 471 mm2, Kurnal)",
      "nameZh": "NVIDIA GP102 (GTX 1080 Ti 帕斯卡) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "30x Pascal SMs (3840 CUDA) + 384-bit GDDR5X",
      "processNode": "TSMC 16FF+",
      "nmTier": "12/14nm",
      "year": 2017,
      "dieAreaMm2": 471.0,
      "dieWidthMm": 19.4,
      "dieHeightMm": 24.3,
      "transistorsB": 12.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Kurnal's sharp top-down GP102 capture. Pairs with Fritzchens Fritz's GP102 IR capture in the Inspector multi-source switcher.",
      "summaryZh": "Kurnal 拍摄的清晰 GP102 俯拍硅片，可在详情页与 Fritzchens Fritz 红外版 GP102 一键切换对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_gp102.webp",
      "bytes": 1125156,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-gp1021080ti"
    },
    {
      "slug": "kurnal_nvidia_ad103",
      "chipGroup": "NVIDIA AD103",
      "name": "NVIDIA AD103 RTX 4080 (Ada Lovelace, 386.0 mm2, Kurnal)",
      "nameZh": "NVIDIA AD103 (RTX 4080 386.0 mm2) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "80x Ada SMs (10240 CUDA) + 64MB L2 + 256-bit GDDR6X",
      "processNode": "TSMC 4N",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 386.0,
      "dieWidthMm": 24.76,
      "dieHeightMm": 15.59,
      "transistorsB": 45.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 24.76 x 15.59 mm (386.0 mm2, 45.9B Tr) Ada Lovelace die showing the giant central 64 MB L2 SRAM band that supercharged 256-bit bandwidth.",
      "summaryZh": "精确标定 24.76 x 15.59 mm（459 亿晶体管）的 RTX 4080 芯片，中央宽大的 64 MB 二级缓存带清晰可见。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_ad103.webp",
      "bytes": 980978,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-ad103"
    },
    {
      "slug": "kurnal_nvidia_ga104",
      "chipGroup": "NVIDIA GA104",
      "name": "NVIDIA GA104 RTX 3070 (Ampere 8N, 406.2 mm2, Kurnal)",
      "nameZh": "NVIDIA GA104 (RTX 3070 三星 8N, 406.2 mm2) 实拍 (Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "48x Ampere SMs (6144 CUDA) + 4MB L2 + 256-bit GDDR6",
      "processNode": "Samsung 8N",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 406.2,
      "dieWidthMm": 20.2,
      "dieHeightMm": 20.11,
      "transistorsB": 17.4,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.20 x 20.11 mm (406.2 mm2, 17.4B Tr) nearly square Samsung 8N Ampere die powering the RTX 3070 & 3070 Ti.",
      "summaryZh": "精确标定 20.20 x 20.11 mm 的近正方形三星 8N Ampere 核心，六组对称 GPC 排布极其工整。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_ga104.webp",
      "bytes": 1477030,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-ga104"
    },
    {
      "slug": "kurnal_nvidia_nvlink2",
      "chipGroup": "NVIDIA NVSwitch",
      "name": "NVIDIA NVSwitch 1.0 SV10 (18-Port NVLink 2.0 SerDes, 114.5 mm2, Kurnal)",
      "nameZh": "NVIDIA NVSwitch 1.0 SV10 (18 端口 NVLink 2.0 交换芯片 114.5 mm2, Kurnal)",
      "vendor": "NVIDIA",
      "category": "io",
      "architecture": "18x NVLink 2.0 Ports (900 GB/s Non-Blocking Crossbar)",
      "processNode": "TSMC 12FFN",
      "nmTier": "12/14nm",
      "year": 2018,
      "dieAreaMm2": 114.5,
      "dieWidthMm": 23.65,
      "dieHeightMm": 4.84,
      "transistorsB": 2.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 23.65 x 4.84 mm (114.5 mm2) extreme-aspect-ratio SerDes crossbar die (Volta DGX-2 NVSwitch 1.0) built to maximize perimeter beach-front for 18 NVLink 2.0 ports.",
      "summaryZh": "精确标定 23.65 x 4.84 mm 的极端狭长互连交换芯片（Volta DGX-2 NVSwitch 1.0），通过拉长芯片周长最大化布局 18 组高速 NVLink 2.0 SerDes PHY。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_nvlink2.webp",
      "bytes": 456300,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-nvlink2-sv10"
    },
    {
      "slug": "kurnal_nvidia_orin_x",
      "chipGroup": "NVIDIA Orin-X",
      "name": "NVIDIA Drive Orin-X (254 TOPS Autonomous SoC, 455 mm2, Kurnal)",
      "nameZh": "NVIDIA Orin-X 自动驾驶芯片实拍 (254 TOPS, Kurnal)",
      "vendor": "NVIDIA",
      "category": "gpu",
      "architecture": "12x Cortex-A78AE + 2048-CUDA Ampere GPU + 2x NVDLA",
      "processNode": "Samsung 8N",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 455.0,
      "dieWidthMm": 22.3,
      "dieHeightMm": 20.4,
      "transistorsB": 17.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "17B-transistor automotive workhorse integrating 12 Cortex-A78AE cores, Ampere Tensor GPU, dual DLA accelerators, and safety island.",
      "summaryZh": "170 亿晶体管主流高阶智驾芯片 Orin-X，集成 12 核 A78AE、Ampere GPU、双 DLA 加速器与功能安全岛。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_nvidia_orin_x.webp",
      "bytes": 1198308,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/nvidia-orin-x"
    },
    {
      "slug": "kurnal_qc_865",
      "chipGroup": "Snapdragon 865",
      "name": "Qualcomm Snapdragon 865 SM8250 (Annotated, TSMC N7P, Kurnal)",
      "nameZh": "高通骁龙 865 (SM8250) 标注实拍 (TSMC N7P, Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "1x A77 + 3x A77 + 4x A55 + Adreno 650 + 3MB SLC",
      "processNode": "TSMC N7P",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 86.9,
      "dieWidthMm": 8.57,
      "dieHeightMm": 10.14,
      "transistorsB": 10.3,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Beloved 83.5 mm2 TSMC N7P flagship (external X55 modem) showcasing ultra-clean CPU/GPU thermal balance and Adreno 650.",
      "summaryZh": "一代经典神 U 骁龙 865（外挂 5G 基带，83.5 mm2 TSMC N7P），标注清晰展示 Kryo 585 与 Adreno 650 布局。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_865.webp",
      "bytes": 1022532,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-865"
    },
    {
      "slug": "kurnal_qc_888",
      "chipGroup": "Snapdragon 888",
      "name": "Qualcomm Snapdragon 888 SM8350 (Cortex-X1 + X60 5G, Kurnal)",
      "nameZh": "高通骁龙 888 (SM8350 首批 Cortex-X1) 标注实拍 (Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "1x Cortex-X1 + 3x A78 + 4x A55 + Adreno 660 + X60 5G",
      "processNode": "Samsung 5LPE",
      "nmTier": "4/5nm",
      "year": 2021,
      "dieAreaMm2": 110.5,
      "dieWidthMm": 10.3,
      "dieHeightMm": 10.7,
      "transistorsB": 13.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "First Snapdragon integrating both ARM's Cortex-X1 super-core and an on-die X60 5G modem on Samsung 5LPE.",
      "summaryZh": "首款集成 Cortex-X1 超大核与片上 X60 5G 基带的骁龙旗舰（三星 5LPE）。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_888.webp",
      "bytes": 1130134,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-888sm8350"
    },
    {
      "slug": "kurnal_qc_8gen1",
      "chipGroup": "Snapdragon 8 Gen 1",
      "name": "Qualcomm Snapdragon 8 Gen 1 SM8450 (Cortex-X2, Samsung 4LPE, Kurnal)",
      "nameZh": "高通骁龙 8 Gen 1 (SM8450) 实拍 (Samsung 4LPE, Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "1x Cortex-X2 + 3x A710 + 4x A510 + Adreno 730 + X65",
      "processNode": "Samsung 4LPE",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 114.0,
      "dieWidthMm": 11.1,
      "dieHeightMm": 10.3,
      "transistorsB": 14.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "First ARMv9 Snapdragon debuting the redesigned Adreno 730 GPU and X65 5G modem on Samsung 4LPE.",
      "summaryZh": "首款 ARMv9 骁龙旗舰，首发全新架构 Adreno 730 GPU 与 6 MB L3 缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8gen1.webp",
      "bytes": 1365432,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-8gen1sm8450"
    },
    {
      "slug": "kurnal_qc_8gen2",
      "chipGroup": "Snapdragon 8 Gen 2",
      "name": "Qualcomm Snapdragon 8 Gen 2 SM8550 (Annotated, TSMC N4, Kurnal)",
      "nameZh": "高通骁龙 8 Gen 2 (SM8550) 标注实拍 (TSMC N4, Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "1x Cortex-X3 + 4x A715/A710 + 3x A510 + 8MB L3 + Adreno 740",
      "processNode": "TSMC N4",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 118.4,
      "dieWidthMm": 11.2,
      "dieHeightMm": 10.6,
      "transistorsB": 17.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "TSMC N4 efficiency resurgence featuring Cortex-X3, 8 MB L3, 6 MB SLC, and hardware ray-tracing Adreno 740 GPU.",
      "summaryZh": "回归 TSMC N4 的能效神 U 骁龙 8 Gen 2，采用 1+2+2+3 核心拓扑与 8 MB L3 缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8gen2.webp",
      "bytes": 1331886,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-8gen2sm8550"
    },
    {
      "slug": "kurnal_qc_8gen3",
      "chipGroup": "Snapdragon 8 Gen 3",
      "name": "Qualcomm Snapdragon 8 Gen 3 SM8650 (Cortex-X4 + 12MB L3, Kurnal)",
      "nameZh": "高通骁龙 8 Gen 3 (SM8650) 标注实拍 (TSMC N4P, Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "1x Cortex-X4 + 5x A720 + 2x A520 + 12MB L3 + Adreno 750",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 137.0,
      "dieWidthMm": 12.8,
      "dieHeightMm": 10.7,
      "transistorsB": 22.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Final ARM-CPU Snapdragon flagship before Oryon, expanding L3 to 12 MB and Adreno 750 to 1536 ALUs on TSMC N4P.",
      "summaryZh": "高通转向自研 Oryon 前最后一代 ARM 公版旗舰，L3 扩大至 12 MB、Adreno 750 增至 1536 ALU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8gen3.webp",
      "bytes": 1161694,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-8gen3"
    },
    {
      "slug": "kurnal_qc_8gen5",
      "chipGroup": "Snapdragon 8 Gen 5",
      "name": "Qualcomm Snapdragon 8 Gen 5 SM8845 (Oryon 3rd Gen, 103.6 mm2, Kurnal)",
      "nameZh": "高通骁龙 8 Gen 5 (SM8845 三代 Oryon) 标注实拍 (Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "2x Oryon 3rd L (3.8 GHz, 4M L2) + 6x Oryon 3rd M (12M L2) + Adreno 829",
      "processNode": "TSMC N3P",
      "nmTier": "3nm",
      "year": 2026,
      "dieAreaMm2": 103.6,
      "dieWidthMm": 12.8,
      "dieHeightMm": 8.09,
      "transistorsB": 24.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Trimmed-cache companion to 8 Elite Gen 5: showcases 4 MB Prime L2 + 12 MB Cluster L2 + 6 MB SLC + X80 5G modem on TSMC N3P.",
      "summaryZh": "骁龙 8 Elite Gen 5 的精简缓存姊妹版（SM8845），直观展现第三代 Oryon 4 MB + 12 MB L2 与 6 MB SLC 布局。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8gen5.webp",
      "bytes": 812292,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-snapdragon-8gen5sm8845"
    },
    {
      "slug": "kurnal_mtk_d1000",
      "chipGroup": "Dimensity 1000",
      "name": "MediaTek Dimensity 1000 MT6889 (First 5G Flagship, TSMC N7, Kurnal)",
      "nameZh": "联发科天玑 1000 (MT6889 初代 5G 旗舰) 实拍 (Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "4x Cortex-A77 + 4x A55 + Mali-G77 MC9 + 5G Modem",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 99.0,
      "dieWidthMm": 10.4,
      "dieHeightMm": 9.5,
      "transistorsB": 10.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "MediaTek's inaugural Dimensity flagship on TSMC N7 integrating dual-5G baseband and Mali-G77 MC9.",
      "summaryZh": "联发科天玑系列开山之作（TSMC N7），集成双 5G 基带与 9 核 Mali-G77。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d1000.webp",
      "bytes": 741682,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/mediatek-dimensity-1000-mt6889"
    },
    {
      "slug": "kurnal_mtk_d9000",
      "chipGroup": "Dimensity 9000",
      "name": "MediaTek Dimensity 9000 MT6983 (First TSMC N4 Mobile SoC, Kurnal)",
      "nameZh": "联发科天玑 9000 (首批 TSMC N4) 标注实拍 (Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "1x Cortex-X2 + 3x A710 + 4x A510 + 8MB L3 + 6MB SLC + G710 MC10",
      "processNode": "TSMC N4",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 114.0,
      "dieWidthMm": 10.3,
      "dieHeightMm": 11.1,
      "transistorsB": 15.3,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "World's first TSMC N4 smartphone chip (15.3B Tr) pairing 8 MB L3 + 6 MB SLC with 10-core Mali-G710.",
      "summaryZh": "全球首款 TSMC N4 手机旗舰（153 亿晶体管），凭借 8 MB L3 + 6 MB SLC 实现高能效逆袭。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9000.webp",
      "bytes": 957870,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/mediatek-dimensity-9000-mt6983"
    },
    {
      "slug": "kurnal_mtk_d9200",
      "chipGroup": "Dimensity 9200",
      "name": "MediaTek Dimensity 9200 MT6985 (Cortex-X3 + Immortalis-G715, Kurnal)",
      "nameZh": "联发科天玑 9200 (MT6985 光追 GPU) 标注实拍 (Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "1x Cortex-X3 + 3x A715 + 4x A510 + 8MB L3 + G715 MC11",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 120.5,
      "dieWidthMm": 11.4,
      "dieHeightMm": 10.6,
      "transistorsB": 17.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "17B-transistor TSMC N4P flagship debuting ARM's hardware ray-tracing Immortalis-G715 MC11 GPU.",
      "summaryZh": "170 亿晶体管 TSMC N4P 旗舰，首发支持硬件光追的 Immortalis-G715 MC11 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9200.webp",
      "bytes": 933762,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/mediatek-dimensity-9200-mt6985"
    },
    {
      "slug": "kurnal_mtk_d9300",
      "chipGroup": "Dimensity 9300",
      "name": "MediaTek Dimensity 9300 MT6989 (First All-Big-Core 4x X4, Kurnal)",
      "nameZh": "联发科天玑 9300 (开创全大核 4x X4) 标注实拍 (Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "4x Cortex-X4 + 4x A720 + 8MB L3 + 10MB SLC + G720 MC12",
      "processNode": "TSMC N4P",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 146.0,
      "dieWidthMm": 11.1,
      "dieHeightMm": 13.1,
      "transistorsB": 22.7,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "22.7B-transistor paradigm-shifting mobile SoC eliminating Cortex-A5xx little cores in favor of 4x Cortex-X4 + 4x A720.",
      "summaryZh": "227 亿晶体管颠覆性设计，彻底取消传统小核并开创“4x X4 + 4x A720”全大核移动时代。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9300.webp",
      "bytes": 1255234,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/mediatek-dimensity-9300-mt6989"
    },
    {
      "slug": "kurnal_mtk_d9600pro",
      "chipGroup": "Dimensity 9600 Pro",
      "name": "MediaTek Dimensity 9600 Pro MT6995 (2x C2-Ultra @ 4.55 GHz, 134 mm2, Kurnal)",
      "nameZh": "联发科天玑 9600 Pro (双 C2-Ultra 4.55 GHz, 134 mm2, Kurnal)",
      "vendor": "MediaTek",
      "category": "cpu",
      "architecture": "2x C2-Ultra (4.55 GHz) + 6x C2-Pro (3x 4.35 + 3x 3.1 GHz) + 16MB L3 + 10MB SLC + G2-Ultra MP12",
      "processNode": "TSMC N2P",
      "nmTier": "2nm",
      "year": 2026,
      "dieAreaMm2": 134.0,
      "dieWidthMm": 12.8,
      "dieHeightMm": 10.47,
      "transistorsB": 34.0,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Calibrated 12.80 x 10.47 mm (134.0 mm2) 2nm TSMC N2P flagship featuring dual ARM C2-Ultra cores up to 4.55 GHz, 6x C2-Pro, 16 MB L3, 10 MB SLC, NPU 1090, and Mali G2-Ultra MP12 @ 1.8 GHz.",
      "summaryZh": "精确标定 12.80 x 10.47 mm（134.0 mm2）的 2nm TSMC N2P 旗舰天玑 9600 Pro，集成双 4.55 GHz ARM C2-Ultra、6 颗 C2-Pro、16 MB L3、10 MB SLC 与 G2-Ultra MP12 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_mtk_d9600pro.webp",
      "bytes": 957992,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/mediatek-dimensity-9600-pro-mt6995"
    },
    {
      "slug": "kurnal_huawei_k970",
      "chipGroup": "Kirin 970",
      "name": "HiSilicon Kirin 970 (First Mobile Dedicated NPU, 10nm, Kurnal)",
      "nameZh": "华为麒麟 970 (全球首款手机独立 NPU) 标注实拍 (Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "4x A73 + 4x A53 + Mali-G72 MP12 + Dedicated Cambricon NPU",
      "processNode": "TSMC N10",
      "nmTier": "7nm",
      "year": 2017,
      "dieAreaMm2": 96.7,
      "dieWidthMm": 9.8,
      "dieHeightMm": 9.9,
      "transistorsB": 5.5,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "5.5B-transistor TSMC 10nm pioneer that introduced the industry's first dedicated smartphone AI NPU block alongside Mali-G72 MP12.",
      "summaryZh": "55 亿晶体管 TSMC 10nm 先驱芯片，在全球手机 SoC 中率先集成独立人工智能 NPU 模块。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k970.webp",
      "bytes": 861212,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi3670-kirin-970"
    },
    {
      "slug": "kurnal_huawei_k980",
      "chipGroup": "Kirin 980",
      "name": "HiSilicon Kirin 980 (First 7nm Android Flagship, Dual NPU, Kurnal)",
      "nameZh": "华为麒麟 980 (首批 7nm 安卓旗舰) 标注实拍 (Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "2x A76 + 2x A76 + 4x A55 + Mali-G76 MP10 + Dual NPU",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2018,
      "dieAreaMm2": 74.1,
      "dieWidthMm": 9.1,
      "dieHeightMm": 8.1,
      "transistorsB": 6.9,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Ultra-compact 74.1 mm2 (6.9B Tr) TSMC N7 debut of ARM Cortex-A76 and Mali-G76 with tri-cluster 2+2+4 topology.",
      "summaryZh": "仅 74.1 mm2 的极紧凑 TSMC N7 芯片（69 亿晶体管），首发 Cortex-A76 与三丛集 2+2+4 架构。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k980.webp",
      "bytes": 1092008,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi3680-kirin-980"
    },
    {
      "slug": "kurnal_huawei_k990_5g",
      "chipGroup": "Kirin 990 5G",
      "name": "HiSilicon Kirin 990 5G (TSMC N7+ EUV + Integrated 5G, Kurnal)",
      "nameZh": "华为麒麟 990 5G (TSMC N7+ EUV 集成 5G) 标注实拍 (Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "4x A76 + 4x A55 + Mali-G76 MP16 + DaVinci NPU + Balong 5000",
      "processNode": "TSMC N7+ EUV",
      "nmTier": "7nm",
      "year": 2019,
      "dieAreaMm2": 113.3,
      "dieWidthMm": 10.7,
      "dieHeightMm": 10.6,
      "transistorsB": 10.3,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "10.3B-transistor first integrated 5G flagship on TSMC N7+ EUV, pairing 16-core Mali-G76 with Huawei's first DaVinci 3D-cube NPU.",
      "summaryZh": "103 亿晶体管全球首款集成 5G 基带的 N7+ EUV 旗舰，首次搭载华为自研达芬奇架构 3D Cube NPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k990_5g.webp",
      "bytes": 1272724,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi3690v200-kirin-990-5g"
    },
    {
      "slug": "kurnal_huawei_k9000",
      "chipGroup": "Kirin 9000",
      "name": "HiSilicon Kirin 9000 (TSMC N5 + 24-Core Mali-G78, Kurnal)",
      "nameZh": "华为麒麟 9000 (TSMC N5 + 24 核 GPU) 标注实拍 (Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "1x A77 (3.13 GHz) + 3x A77 + 4x A55 + Mali-G78 MP24 + 5G",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2020,
      "dieAreaMm2": 114.0,
      "dieWidthMm": 10.2,
      "dieHeightMm": 11.2,
      "transistorsB": 15.3,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "15.3B-transistor TSMC N5 landmark packing a massive 24-core Mali-G78 GPU, DaVinci 2.0 NPU, and integrated 5G baseband.",
      "summaryZh": "153 亿晶体管 TSMC N5 巅峰作品，塞入罕见的 24 核 Mali-G78 GPU、双大核达芬奇 NPU 与 5G 基带。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k9000.webp",
      "bytes": 204296,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi36a0v100-kirin-9000"
    },
    {
      "slug": "kurnal_huawei_k9020",
      "chipGroup": "Kirin 9020",
      "name": "HiSilicon Kirin 9020 (TaiShan V123 Big + Maleoon 920, 140.5 mm2, Kurnal)",
      "nameZh": "华为麒麟 9020 (泰山 V123 大核 + 马良 920, 140.5 mm2) 标注实拍 (Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "1x TaiShan V123 Big (2.5 GHz) + 3x V120 Mid + 4x Small + 10MB L3 + 8MB SLC + Maleoon 920",
      "processNode": "SMIC N+2/N+3 class",
      "nmTier": "7nm",
      "year": 2024,
      "dieAreaMm2": 140.5,
      "dieWidthMm": 10.9,
      "dieHeightMm": 12.89,
      "transistorsB": 17.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 10.90 x 12.89 mm (140.5 mm2) domestic flagship expanding on-die cache to 10 MB L3 + 8 MB SLC with upgraded TaiShan V123 big core and 4-CU Maleoon 920 GPU.",
      "summaryZh": "精确标定 10.90 x 12.89 mm（140.5 mm2）的麒麟 9020 标注实拍，升级泰山 V123 大核（2.5 GHz）、10 MB L3 + 8 MB SLC 及马良 920 GPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k9020.webp",
      "bytes": 1033762,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi36c0-kirin-9020"
    },
    {
      "slug": "kurnal_huawei_k9050",
      "chipGroup": "Kirin 9050",
      "name": "HiSilicon Kirin 9050 Logic Die (Linxi Cores + Maleoon 955, 120.7 mm2, Kurnal)",
      "nameZh": "华为麒麟 9050 逻辑 Die 标注实拍 (灵犀大核 + 马良 955, 120.7 mm2, Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "1x LinXi-Big (3.1 GHz) + 6x LinXi-Mid + 2x Small + 4-Core DaVinci NPU + Maleoon 955 (6 CU)",
      "processNode": "SMIC N+3 class",
      "nmTier": "7nm",
      "year": 2026,
      "dieAreaMm2": 120.7,
      "dieWidthMm": 11.13,
      "dieHeightMm": 10.84,
      "transistorsB": 20.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 11.13 x 10.84 mm (120.7 mm2) 2026 Kirin 9050 logic die annotated with LinXi next-gen custom CPU cores, 6-CU Maleoon 955 GPU @ 1056 MHz, quad-core DaVinci NPU, and Balong 5G.",
      "summaryZh": "精确标定 11.13 x 10.84 mm（120.7 mm2）的 2026 年麒麟 9050 逻辑芯片实拍，完整呈现灵犀大/中核、6 CU 马良 955 GPU、四核达芬奇 NPU 与巴龙 5G 布局。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_k9050.webp",
      "bytes": 587802,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/hisilicon-hi36e0-kirin-9050"
    },
    {
      "slug": "kurnal_huawei_kunpeng930",
      "chipGroup": "Kunpeng 930",
      "name": "Huawei Kunpeng 930 Server Compute Die (40x TaiShan V120, 252.3 mm2, Kurnal)",
      "nameZh": "华为鲲鹏 930 服务器 40 核计算芯粒实拍 (TSMC N5, 252.3 mm2, Kurnal)",
      "vendor": "Huawei",
      "category": "cpu",
      "architecture": "40x TaiShan V120 SMT Cores (10x 4C Clusters) + 91MB L3",
      "processNode": "TSMC N5",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 252.3,
      "dieWidthMm": 23.47,
      "dieHeightMm": 10.75,
      "transistorsB": 25.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 23.47 x 10.75 mm (252.3 mm2) TSMC N5 chiplet-based ARM server compute die packing 10 clusters of 4 SMT-capable TaiShan V120 cores (40 cores total) and 91 MiB L3 SRAM.",
      "summaryZh": "精确标定 23.47 x 10.75 mm（252.3 mm2）的 TSMC N5 服务器级计算芯粒，集成 10 组 4 核（共 40 核）超线程泰山 V120 与 91 MiB 共享 L3。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_kunpeng930.webp",
      "bytes": 741046,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/huawei-kunpeng-930-cpu"
    },
    {
      "slug": "kurnal_huawei_ascend310p",
      "chipGroup": "Ascend 310P",
      "name": "Huawei Ascend 310P AI Inference Processor (408.7 mm2, Kurnal)",
      "nameZh": "华为昇腾 310P AI 推理芯片实拍 (408.7 mm2 达芬奇核心阵列, Kurnal)",
      "vendor": "Huawei",
      "category": "gpu",
      "architecture": "10x DaVinci AI Cores + 8x TaiShan CPU + Hardware Video Codec",
      "processNode": "7nm FinFET",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 408.7,
      "dieWidthMm": 20.19,
      "dieHeightMm": 20.24,
      "transistorsB": 14.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 20.19 x 20.24 mm (408.7 mm2) 10-core DaVinci Cube AI inference accelerator layout pairing high-utilization matrix blocks with 8 TaiShan CPU cores and media engines.",
      "summaryZh": "精确标定 20.19 x 20.24 mm（408.7 mm2）的 10 核达芬奇 AI 推理芯片实拍，中央密集矩阵阵列搭配上方 8 核泰山控制核心与视频编解码引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_huawei_ascend310p.webp",
      "bytes": 855448,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/huawei-ascend-310p"
    },
    {
      "slug": "kurnal_samsung_w1000",
      "chipGroup": "Exynos W1000",
      "name": "Samsung Exynos W1000 (First SF3 3nm GAA HVM Chip, 18.0 mm2, Kurnal)",
      "nameZh": "三星 Exynos W1000 (首款量产 SF3 3nm GAA, 18.0 mm2, Kurnal)",
      "vendor": "Samsung",
      "category": "cpu",
      "architecture": "1x Cortex-A78 + 4x A55 + Mali-G68 MP2",
      "processNode": "Samsung SF3 (3GAP)",
      "nmTier": "3nm",
      "year": 2024,
      "dieAreaMm2": 18.0,
      "dieWidthMm": 4.87,
      "dieHeightMm": 3.7,
      "transistorsB": 3.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 4.87 x 3.70 mm (18.0 mm2) historic first consumer product fabricated on Samsung Foundry's 2nd-gen 3nm MBCFET GAA (SF3).",
      "summaryZh": "精确标定 4.87 x 3.70 mm（18.0 mm2）的全球首款量产三星第二代 3nm GAA（SF3）消费级芯片。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_samsung_w1000.webp",
      "bytes": 879130,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/Exynos-W1000"
    },
    {
      "slug": "kurnal_samsung_e2100",
      "chipGroup": "Exynos 2100",
      "name": "Samsung Exynos 2100 (Cortex-X1 + Mali-G78 MP14, Kurnal)",
      "nameZh": "三星 Exynos 2100 标注实拍 (Cortex-X1 + G78 MP14, Kurnal)",
      "vendor": "Samsung",
      "category": "cpu",
      "architecture": "1x Cortex-X1 + 3x A78 + 4x A55 + Mali-G78 MP14 + 5G",
      "processNode": "Samsung 5LPE",
      "nmTier": "4/5nm",
      "year": 2021,
      "dieAreaMm2": 118.0,
      "dieWidthMm": 10.5,
      "dieHeightMm": 11.2,
      "transistorsB": 13.5,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Samsung's pivot from custom Mongoose cores to ARM Cortex-X1 on 5LPE EUV, integrating a 14-core Mali-G78 GPU and 5G baseband.",
      "summaryZh": "三星告别自研猫鼬转向 ARM Cortex-X1 的首代 5nm EUV 旗舰，集成 14 核 Mali-G78 与 5G 基带。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_samsung_e2100.webp",
      "bytes": 1084692,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/exynos-2100-s5e9840"
    },
    {
      "slug": "kurnal_samsung_e2200",
      "chipGroup": "Exynos 2200",
      "name": "Samsung Exynos 2200 (First Mobile AMD RDNA 2 Xclipse 920, Kurnal)",
      "nameZh": "三星 Exynos 2200 (首款手机 AMD RDNA 2 光追) 标注实拍 (Kurnal)",
      "vendor": "Samsung",
      "category": "cpu",
      "architecture": "1x Cortex-X2 + 3x A710 + 4x A510 + RDNA 2 Xclipse 920",
      "processNode": "Samsung 4LPE",
      "nmTier": "4/5nm",
      "year": 2022,
      "dieAreaMm2": 127.0,
      "dieWidthMm": 10.6,
      "dieHeightMm": 12.0,
      "transistorsB": 15.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "First smartphone SoC integrating AMD RDNA 2 ray-tracing graphics (Xclipse 920) alongside ARMv9 Cortex-X2.",
      "summaryZh": "全球首款集成 AMD RDNA 2 硬件光追 GPU（Xclipse 920）的手机芯片标注实拍。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_samsung_e2200.webp",
      "bytes": 970934,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/exynos-2200-s5e9925"
    },
    {
      "slug": "kurnal_google_tensor_g3",
      "chipGroup": "Google Tensor G3",
      "name": "Google Tensor G3 (9-Core Cortex-X3 + Rio TPU, Kurnal)",
      "nameZh": "Google Tensor G3 实拍 (9 核 CPU + 自研 Rio TPU, Kurnal)",
      "vendor": "Google",
      "category": "cpu",
      "architecture": "1x Cortex-X3 + 4x A715 + 4x A510 + Immortalis-G715 + Google TPU",
      "processNode": "Samsung 4LPP",
      "nmTier": "4/5nm",
      "year": 2023,
      "dieAreaMm2": 108.0,
      "dieWidthMm": 11.3,
      "dieHeightMm": 9.6,
      "transistorsB": 15.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Unusual 1+4+4 9-core mobile CPU topology paired with a large dedicated Google Tensor TPU and AV1 hardware encoder.",
      "summaryZh": "罕见的 1+4+4 九核 CPU 布局，硅片中大面积区域专供 Google 自研 TPU 与 AV1 编解码器。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_google_tensor_g3.webp",
      "bytes": 976984,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/google-tensor-g3"
    },
    {
      "slug": "kurnal_loongson_3a5000",
      "chipGroup": "Loongson 3A5000",
      "name": "Loongson 3A5000 (First Native LoongArch LA464, 142.6 mm2, Kurnal)",
      "nameZh": "龙芯 3A5000 (首代自主龙架构 LA464, 142.6 mm2, Kurnal)",
      "vendor": "Loongson",
      "category": "cpu",
      "architecture": "4x LA464 4-Wide LoongArch + 16MB L3 + Dual-Ch DDR4",
      "processNode": "12nm FinFET class",
      "nmTier": "12/14nm",
      "year": 2021,
      "dieAreaMm2": 142.6,
      "dieWidthMm": 11.55,
      "dieHeightMm": 12.35,
      "transistorsB": 2.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 11.55 x 12.35 mm (142.6 mm2) debut of the fully independent LoongArch ISA; compare directly with Loongson 3A6000's 115.7 mm2 shrink.",
      "summaryZh": "精确标定 11.55 x 12.35 mm（142.6 mm2）的首代纯自主龙架构处理器，可与 115.7 mm2 的 3A6000 直观对比演进。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_loongson_3a5000.webp",
      "bytes": 1241002,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/loongson-3a5000"
    },
    {
      "slug": "kurnal_phytium_d3000",
      "chipGroup": "Phytium D3000",
      "name": "Phytium D3000 (8x FTC862 Custom ARMv8 Desktop CPU, 223.9 mm2, Kurnal)",
      "nameZh": "飞腾腾锐 D3000 八核桌面处理器实拍 (223.9 mm2, Kurnal)",
      "vendor": "Phytium",
      "category": "cpu",
      "architecture": "8x Custom FTC862 Cores + 16MB L2/L3 + Dual-Ch DDR5 + PCIe 4.0",
      "processNode": "14nm/7nm-class",
      "nmTier": "7nm",
      "year": 2024,
      "dieAreaMm2": 223.9,
      "dieWidthMm": 17.63,
      "dieHeightMm": 12.7,
      "transistorsB": 6.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.63 x 12.70 mm (223.9 mm2) 8-core desktop ARM CPU from Phytium with striking green/blue symmetric core-and-cache quadrants.",
      "summaryZh": "精确标定 17.63 x 12.70 mm（223.9 mm2）的国产飞腾八核自研 FTC862 桌面芯片，四象限对称核心与缓存极易辨识。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_phytium_d3000.webp",
      "bytes": 1128016,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/phytium-d3000"
    },
    {
      "slug": "kurnal_moorethreads_s80",
      "chipGroup": "MooreThreads S80",
      "name": "Moore Threads MTT S80 Chunxiao GPU (4096 MUSA Cores, 411.8 mm2, Kurnal)",
      "nameZh": "摩尔线程 MTT S80 春晓独显实拍 (411.8 mm2, Kurnal)",
      "vendor": "MooreThreads",
      "category": "gpu",
      "architecture": "4096 MUSA Cores + 256-bit GDDR6 + PCIe 5.0 x16",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 411.8,
      "dieWidthMm": 18.06,
      "dieHeightMm": 22.8,
      "transistorsB": 22.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 18.06 x 22.80 mm (411.8 mm2, 22B Tr) domestic discrete gaming/compute GPU with PCIe 5.0 x16 and 4096 MUSA shader cores.",
      "summaryZh": "精确标定 18.06 x 22.80 mm（220 亿晶体管）的国产全功能独显春晓芯片，原生配备 PCIe 5.0 x16 与 4096 MUSA 核心。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_moorethreads_s80.webp",
      "bytes": 1296128,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/moore-threads-sd104-s80"
    },
    {
      "slug": "kurnal_xpeng_turing",
      "chipGroup": "XPENG Turing",
      "name": "XPENG Turing AI Automotive SoC (Dual NPU + 20x A78AE, 423.9 mm2, Kurnal)",
      "nameZh": "小鹏图灵自研智驾 AI 芯片标注实拍 (423.9 mm2, Kurnal)",
      "vendor": "XPENG",
      "category": "gpu",
      "architecture": "Dual 4-Slice NPU Arrays + 20x Cortex-A78AE CPU + 12x DSP + 12x VPU + Dual ISP + LPDDR5X",
      "processNode": "TSMC N4/N5 class",
      "nmTier": "4/5nm",
      "year": 2025,
      "dieAreaMm2": 423.9,
      "dieWidthMm": 25.85,
      "dieHeightMm": 16.4,
      "transistorsB": 30.0,
      "shotType": "Annotated Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 25.85 x 16.40 mm (423.9 mm2) automaker-designed AI chip combining two giant 4-slice NPU arrays, 20x Arm Cortex-A78AE CPU cores, 12x DSP, 12x VPU, and Dual ISP.",
      "summaryZh": "精确标定 25.85 x 16.40 mm（423.9 mm2）的小鹏自研图灵 AI 芯片，集成两组 4-Slice 巨型 NPU、20 核 Cortex-A78AE CPU、12x DSP 与 12x VPU。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xpeng_turing.webp",
      "bytes": 746252,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/xpeng-turing"
    },
    {
      "slug": "kurnal_rockchip_rk3588",
      "chipGroup": "Rockchip RK3588",
      "name": "Rockchip RK3588 (8nm Flagship Edge & SBC SoC, Kurnal)",
      "nameZh": "瑞芯微 RK3588 旗舰边缘与开发板 SoC 实拍 (Kurnal)",
      "vendor": "Rockchip",
      "category": "cpu",
      "architecture": "4x Cortex-A76 + 4x A55 + Mali-G610 MP4 + 6 TOPS NPU + 8K Codec",
      "processNode": "Samsung 8LPP",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 95.0,
      "dieWidthMm": 10.6,
      "dieHeightMm": 8.9,
      "transistorsB": 6.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Ubiquitous open-source SBC flagship integrating quad Cortex-A76, 6 TOPS NPU, 8K video engine, and PCIe 3.0.",
      "summaryZh": "广受极客与开源社区欢迎的 RK3588 实拍，集成四核 A76、6 TOPS NPU 与 8K 视频硬解引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_rockchip_rk3588.webp",
      "bytes": 1008568,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/rockchip-rk3588"
    },
    {
      "slug": "kurnal_xilinx_versal",
      "chipGroup": "Xilinx Versal",
      "name": "AMD Xilinx Versal AI Core (7nm ACAP FPGA + AI Engines, 450.4 mm2, Kurnal)",
      "nameZh": "赛灵思 Versal AI Core 异构 FPGA 实拍 (450.4 mm2, Kurnal)",
      "vendor": "Xilinx",
      "category": "gpu",
      "architecture": "400x VLIW AI Engine Tiles + Programmable FPGA Fabric + ARM + NoC",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2020,
      "dieAreaMm2": 450.4,
      "dieWidthMm": 17.72,
      "dieHeightMm": 25.42,
      "transistorsB": 37.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.72 x 25.42 mm (450.4 mm2, 37B Tr) adaptive compute SoC exhibiting razor-regular FPGA programmable columns and right-edge AI Engine array.",
      "summaryZh": "精确标定 17.72 x 25.42 mm（370 亿晶体管）的自适应计算加速平台，规整的 FPGA 可编程阵列与右侧边缘 AI 引擎极富视觉冲击。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_xilinx_versal.webp",
      "bytes": 673716,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/xilinx-versal-ai-core"
    },
    {
      "slug": "kurnal_qc_8ee6",
      "chipGroup": "Snapdragon 8 Elite Gen 6",
      "name": "Qualcomm Snapdragon 8 Elite Extreme Gen 6 SM8975 (TSMC N2P 2nm, 5.01 GHz, Kurnal)",
      "nameZh": "高通骁龙 8 Elite Extreme Gen 6 (SM8975 / 8EE6, TSMC N2P 2nm) 标注实拍 (Kurnal)",
      "vendor": "Qualcomm",
      "category": "cpu",
      "architecture": "2x Oryon-L (5.01 GHz) + 3x Oryon-M (4.03 GHz) + 3x Oryon-M (3.74 GHz) + 16MB L2 + 8MB SLC + Adreno 850 + X105 5G",
      "processNode": "TSMC N2P",
      "nmTier": "2nm",
      "year": 2026,
      "dieAreaMm2": 133.2,
      "dieWidthMm": 12.39,
      "dieHeightMm": 10.75,
      "transistorsB": 35.0,
      "shotType": "Annotated Die Shot",
      "featured": true,
      "summaryEn": "Calibrated 12.39 x 10.75 mm (133.2 mm2) 2026 TSMC N2P (2nm) mobile flagship pushing dual Oryon-L prime cores past 5.01 GHz with 3+3 Oryon-M (4.03/3.74 GHz), 16 MB L2, 8 MB SLC, 3-slice Adreno 850 @ 1.45 GHz, dual Hexagon V83 NPU, and LPDDR5X/6 PHYs.",
      "summaryZh": "精确标定 12.39 x 10.75 mm（133.2 mm2）的 2026 年 TSMC N2P 2nm 旗舰 8EE6（SM8975），双 Oryon-L 大核突破 5.01 GHz，搭配 3+3 Oryon-M（4.03/3.74 GHz）、16 MB L2、8 MB SLC、三切片 Adreno 850（1.45 GHz）与 X105 5G 基带。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_qc_8ee6.webp",
      "bytes": 733784,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/qualcomm-8elite-extreme-gen6sm8975"
    },
    {
      "slug": "commons_amd_interlagos_core",
      "chipGroup": "AMD Bulldozer Interlagos",
      "name": "AMD Opteron 6212 Interlagos Single Bulldozer CMT Module (32nm, 30.9 mm2, cole8888)",
      "nameZh": "AMD 推土机 Bulldozer 单 CMT 双核模块特写 (Opteron 6212, 30.9 mm2, cole8888)",
      "vendor": "AMD",
      "category": "classic",
      "architecture": "1x Bulldozer CMT Module (Shared Fetch/Decode/FPU + 2x Int Cores + 2MB L2)",
      "processNode": "GF 32nm SOI",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 30.9,
      "dieWidthMm": 6.1,
      "dieHeightMm": 5.06,
      "transistorsB": 0.213,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "High-magnification close-up of ONE complete 30.9 mm2 32nm SOI Bulldozer CMT module (~213M transistors) from the 315 mm2 Orochi/Interlagos die, isolating the dual integer schedulers, shared 256-bit FlexFP unit, and 2 MB L2 SRAM.",
      "summaryZh": "315 mm2 推土机 Orochi/Interlagos 芯片中单组 30.9 mm2 CMT 双核模块（约 2.13 亿晶体管）高倍显微特写，完整呈现双整数核、共享 256-bit 浮点单元与 2 MB L2 阵列。",
      "regions": [],
      "image": "assets/img/dieshots/commons_amd_interlagos_core.jpg",
      "bytes": 1419856,
      "artist": "cole8888",
      "artistGroup": "cole8888",
      "license": "CC BY 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Interlagos_Single_Core_Die_Shot_(Opteron_6212,_Bulldozer).jpg"
    },
    {
      "slug": "commons_amd_interlagos_nb",
      "chipGroup": "AMD Bulldozer Interlagos",
      "name": "AMD Opteron 6212 Interlagos Northbridge & HT3 Edge Slice (50.9 mm2, cole8888)",
      "nameZh": "AMD 推土机 Interlagos 北桥与 HT3 边缘切片特写 (50.9 mm2, cole8888)",
      "vendor": "AMD",
      "category": "io",
      "architecture": "Bulldozer Uncore: Dual-Ch DDR3 IMC + 4x HyperTransport 3.1 Links",
      "processNode": "GF 32nm SOI",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 50.9,
      "dieWidthMm": 17.5,
      "dieHeightMm": 2.91,
      "transistorsB": 0.25,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Dedicated high-magnification strip (~50.9 mm2) of the Bulldozer Interlagos memory controller and HyperTransport 3.1 uncore edge.",
      "summaryZh": "推土机 Interlagos 芯片边缘内存控制器与四路 HyperTransport 3.1 高速总线的高倍显微切片（约 50.9 mm2）。",
      "regions": [],
      "image": "assets/img/dieshots/commons_amd_interlagos_nb.jpg",
      "bytes": 307992,
      "artist": "cole8888",
      "artistGroup": "cole8888",
      "license": "CC BY-SA 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Interlagos_Northbridge_Die_Shot_(Opteron_6212,_Bulldozer).jpg"
    },
    {
      "slug": "kurnal_amd_bristol_ridge",
      "chipGroup": "AMD Bristol Ridge",
      "name": "AMD Bristol Ridge (Excavator 4-Core Final 'Construction' APU, 28nm, Kurnal)",
      "nameZh": "AMD Bristol Ridge (挖掘机 Excavator 末代农具四核 APU, 28nm, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "2x Excavator CMT Modules (4 Threads) + 8-CU GCN 3 GPU + DDR4",
      "processNode": "GF 28nm SHP",
      "nmTier": "22-32nm",
      "year": 2016,
      "dieAreaMm2": 250.0,
      "dieWidthMm": 13.0,
      "dieHeightMm": 19.2,
      "transistorsB": 3.1,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Final generation of AMD's Bulldozer/Piledriver/Steamroller/Excavator lineage (28nm SHP, 3.1B Tr), using HD libraries to shrink Excavator modules by ~23% before the Zen revolution.",
      "summaryZh": "AMD“农具系列”终章挖掘机（Excavator）四核桌面 APU（28nm SHP，31 亿晶体管），通过高密单元库大幅压缩核心面积，是迈向 Zen 架构前的最后演进。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_bristol_ridge.webp",
      "bytes": 1348236,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-bristol-ridge"
    },
    {
      "slug": "kurnal_amd_stoney_ridge",
      "chipGroup": "AMD Stoney Ridge",
      "name": "AMD Stoney Ridge (Excavator 2-Core Budget APU, 124.2 mm2, Kurnal)",
      "nameZh": "AMD Stoney Ridge (挖掘机 Excavator 双核轻薄 APU, 124.2 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "1x Excavator CMT Module (2 Cores + 1MB L2) + 3-CU GCN 3 GPU",
      "processNode": "GF 28nm SHP",
      "nmTier": "22-32nm",
      "year": 2016,
      "dieAreaMm2": 124.2,
      "dieWidthMm": 10.12,
      "dieHeightMm": 12.27,
      "transistorsB": 1.45,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 10.12 x 12.27 mm (124.2 mm2) single-module Excavator APU clearly isolating one complete 28nm CMT module in the upper-right quadrant.",
      "summaryZh": "精确标定 10.12 x 12.27 mm（124.2 mm2）的单模块挖掘机 APU，右上象限可清晰观察单组 Excavator 双核模块的物理占比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_stoney_ridge.webp",
      "bytes": 1390704,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-stoney-ridge"
    },
    {
      "slug": "commons_amd_phenom_k10",
      "chipGroup": "AMD Phenom K10",
      "name": "AMD Phenom K10 Agena (First Native Quad-Core x86, 65nm SOI, 285 mm2)",
      "nameZh": "AMD 羿龙 Phenom K10 Agena (首款原生四核 x86, 65nm SOI) 实拍",
      "vendor": "AMD",
      "category": "classic",
      "architecture": "4x K10 Stars Cores + 512KB L2/c + 2MB Shared L3 + DDR2 IMC",
      "processNode": "AMD 65nm SOI",
      "nmTier": "classic",
      "year": 2007,
      "dieAreaMm2": 285.0,
      "dieWidthMm": 15.8,
      "dieHeightMm": 18.0,
      "transistorsB": 0.45,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Classic 285 mm2 monolithic native quad-core K10 die featuring four symmetric cores flanking the central 2 MB shared L3 cache and integrated memory controller.",
      "summaryZh": "285 mm2 经典原生四核 K10 硅片，四颗 Stars 核心对称环绕中央共享 L3 缓存与整合内存控制器。",
      "regions": [],
      "image": "assets/img/dieshots/commons_amd_phenom_k10.jpg",
      "bytes": 2948955,
      "artist": "AMD / Der Messer (Wikimedia Commons)",
      "artistGroup": "Wikimedia Commons",
      "license": "Attribution",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Phenom_die_equalized.png"
    },
    {
      "slug": "commons_amd_athlonxp_barton",
      "chipGroup": "AMD Athlon XP",
      "name": "AMD Athlon XP Barton (K7 130nm + 512KB L2, Pauli Rautakorpi)",
      "nameZh": "AMD 速龙 Athlon XP Barton (K7 130nm + 512KB L2) 实拍 (Pauli Rautakorpi)",
      "vendor": "AMD",
      "category": "classic",
      "architecture": "K7 3-Wide Superscalar + 128KB L1 + 512KB On-Die L2",
      "processNode": "AMD 130nm Cu",
      "nmTier": "classic",
      "year": 2003,
      "dieAreaMm2": 101.4,
      "dieWidthMm": 13.7,
      "dieHeightMm": 7.4,
      "transistorsB": 0.0543,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Legendary 54.3M-transistor Barton core where the doubled 512 KB L2 SRAM array clearly occupies the left third of the die; compare directly with Thoroughbred's 256 KB L2.",
      "summaryZh": "5430 万晶体管的一代超频神 U Barton 实拍，左侧三分之一面积为翻倍至 512 KB 的 L2 缓存，可与 Thoroughbred 直观对比。",
      "regions": [],
      "image": "assets/img/dieshots/commons_amd_athlonxp_barton.jpg",
      "bytes": 653733,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Athlon_XP_Barton_die.JPG"
    },
    {
      "slug": "commons_amd_athlonxp_tbred",
      "chipGroup": "AMD Athlon XP",
      "name": "AMD Athlon XP Thoroughbred (K7 130nm + 256KB L2, Pauli Rautakorpi)",
      "nameZh": "AMD 速龙 Athlon XP Thoroughbred (K7 130nm + 256KB L2) 实拍 (Pauli Rautakorpi)",
      "vendor": "AMD",
      "category": "classic",
      "architecture": "K7 3-Wide Superscalar + 128KB L1 + 256KB On-Die L2",
      "processNode": "AMD 130nm Cu",
      "nmTier": "classic",
      "year": 2002,
      "dieAreaMm2": 83.6,
      "dieWidthMm": 11.3,
      "dieHeightMm": 7.4,
      "transistorsB": 0.0372,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Compact 84 mm2 130nm K7 die with 256 KB L2 on the left edge, pairing cleanly with Barton to illustrate the silicon area of 256 KB of 130nm SRAM (~17 mm2).",
      "summaryZh": "84 mm2 的 130nm K7 核心，与 Barton 同为 130nm 工艺但 L2 为 256 KB，两者面积差（17 mm2）正是 256 KB 130nm SRAM 的真实大小。",
      "regions": [],
      "image": "assets/img/dieshots/commons_amd_athlonxp_tbred.jpg",
      "bytes": 784236,
      "artist": "Pauli Rautakorpi",
      "artistGroup": "Pauli Rautakorpi",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AMD_Athlon_XP_Thoroughbred_die.JPG"
    },
    {
      "slug": "kurnal_amd_kabini",
      "chipGroup": "AMD Kabini",
      "name": "AMD Kabini (4x Jaguar Low-Power x86 SoC, 28nm, Kurnal)",
      "nameZh": "AMD Kabini (美洲豹 Jaguar 四核低功耗 SoC, 28nm, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "4x Jaguar Cores + 2MB L2 + 2-CU GCN + Integrated FCH",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 107.0,
      "dieWidthMm": 10.4,
      "dieHeightMm": 10.3,
      "transistorsB": 0.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "First true single-chip x86 SoC integrating Southbridge FCH with 4 compact Jaguar cores (the exact microarchitecture that powered PS4 and Xbox One).",
      "summaryZh": "AMD 首款真正意义上的单芯片 x86 SoC，集成了后来驱动 PS4/Xbox One 的四核 Jaguar 紧凑架构与南桥。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_kabini.webp",
      "bytes": 1658184,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-kabini"
    },
    {
      "slug": "kurnal_amd_a9_9820",
      "chipGroup": "AMD Xbox One APU",
      "name": "AMD A9-9820 / Xbox One 8C Jaguar APU (380.3 mm2, Kurnal)",
      "nameZh": "AMD A9-9820 (Xbox One 同源 8 核 Jaguar 巨芯 380.3 mm2, Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "8x Jaguar Cores (2x 4C) + 12-CU GCN + 32MB On-Die eSRAM",
      "processNode": "TSMC 28nm",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 380.3,
      "dieWidthMm": 17.17,
      "dieHeightMm": 22.15,
      "transistorsB": 5.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.17 x 22.15 mm (380.3 mm2, 5B Tr) Xbox One Durango silicon salvaged for desktop A9-9820, featuring two huge 16 MB eSRAM blocks at the bottom.",
      "summaryZh": "精确标定 17.17 x 22.15 mm（50 亿晶体管）的 Xbox One 同源芯片，底部两块巨型对称 16 MB eSRAM 阵列极具辨识度。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_a9_9820.webp",
      "bytes": 1318836,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-a9-9820"
    },
    {
      "slug": "kurnal_amd_picasso",
      "chipGroup": "AMD Picasso",
      "name": "AMD Ryzen 3000G/U Picasso (Zen+ 12LP Monolithic APU, 210 mm2, Kurnal)",
      "nameZh": "AMD Picasso 锐龙 3000G/U (Zen+ 12nm 单芯 APU) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "4x Zen+ Cores + 4MB L3 + 11-CU Vega iGPU",
      "processNode": "GF 12LP",
      "nmTier": "12/14nm",
      "year": 2019,
      "dieAreaMm2": 210.0,
      "dieWidthMm": 11.2,
      "dieHeightMm": 18.8,
      "transistorsB": 4.94,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "GlobalFoundries 12LP refinement of Raven Ridge pairing a 4-core Zen+ CCX with 11-CU Vega graphics.",
      "summaryZh": "GF 12LP 工艺 Zen+ 桌面/轻薄本单芯 APU，四核 Zen+ 与 11 CU Vega 核显紧凑排列。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_picasso.webp",
      "bytes": 1031162,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-picassozen"
    },
    {
      "slug": "kurnal_amd_mendocino",
      "chipGroup": "AMD Mendocino",
      "name": "AMD Ryzen 7020 Mendocino (TSMC N6 Zen 2 + RDNA 2, 100 mm2, Kurnal)",
      "nameZh": "AMD Mendocino 锐龙 7020 (TSMC N6 超紧凑 Zen 2 + RDNA 2) 实拍 (Kurnal)",
      "vendor": "AMD",
      "category": "apu",
      "architecture": "4x Zen 2 Cores + 4MB L3 + 2-CU RDNA 2 + LPDDR5",
      "processNode": "TSMC N6",
      "nmTier": "7nm",
      "year": 2022,
      "dieAreaMm2": 100.0,
      "dieWidthMm": 10.3,
      "dieHeightMm": 9.7,
      "transistorsB": 4.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Ultra-cost-optimized 100 mm2 TSMC N6 laptop SoC proving how small a quad-core Zen 2 + RDNA 2 + LPDDR5 chip becomes on mature EUV silicon.",
      "summaryZh": "仅 100 mm2 的 TSMC N6 极致成本优化 SoC，以极小硅片整合四核 Zen 2、RDNA 2 核显与 LPDDR5。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_amd_mendocino.webp",
      "bytes": 1015758,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/amd-mendocino"
    },
    {
      "slug": "commons_intel_coppermine_t",
      "chipGroup": "Intel Pentium III",
      "name": "Intel Pentium III Coppermine-T (180nm P6 + 256KB On-Die L2, Martijn Boer)",
      "nameZh": "Intel 奔腾 III Coppermine-T (180nm 首代片上全速 L2) 实拍 (Martijn Boer)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "P6 Out-of-Order + SSE + 256KB Full-Speed On-Die L2",
      "processNode": "Intel 180nm",
      "nmTier": "classic",
      "year": 2000,
      "dieAreaMm2": 95.0,
      "dieWidthMm": 10.9,
      "dieHeightMm": 8.7,
      "transistorsB": 0.0281,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Museum-grade top-down capture of the 28.1M-transistor Pentium III Coppermine-T where the 256 KB full-speed on-die L2 SRAM fills the right third of the die.",
      "summaryZh": "2810 万晶体管的经典奔腾 III Coppermine-T 顶视显微照，右侧规整的 256 KB 片上全速 L2 缓存清晰可见。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_coppermine_t.jpg",
      "bytes": 1353739,
      "artist": "Martijn Boer",
      "artistGroup": "Wikimedia Commons",
      "license": "Public domain",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Coppermine-T_die_shot.jpg"
    },
    {
      "slug": "commons_intel_xeon_tulsa",
      "chipGroup": "Intel Xeon Tulsa",
      "name": "Intel Xeon 7130M Tulsa (65nm NetBurst + Giant 16MB L3, 435 mm2, cole8888)",
      "nameZh": "Intel 老至强 Xeon 7130M Tulsa (65nm 16MB 巨型 L3 怪兽) 实拍 (cole8888)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "2x NetBurst HT Cores + 2MB L2 + Massive 16MB Shared L3",
      "processNode": "Intel 65nm",
      "nmTier": "classic",
      "year": 2006,
      "dieAreaMm2": 435.0,
      "dieWidthMm": 20.0,
      "dieHeightMm": 21.8,
      "transistorsB": 1.328,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Breathtaking 1.33B-transistor 65nm server relic: two NetBurst cores sit at the top while an enormous 16 MB L3 SRAM ocean consumes over 60% of the 435 mm2 die!",
      "summaryZh": "13.3 亿晶体管的 65nm 老至强奇观：顶部仅两颗 NetBurst 核心，下方 16 MB 巨型三级缓存海洋吞噬了整颗 435 mm2 硅片超 60% 面积！",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_xeon_tulsa.jpg",
      "bytes": 1042839,
      "artist": "cole8888",
      "artistGroup": "cole8888",
      "license": "CC BY-SA 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Xeon_7130M_Die-shot_(Tulsa).jpg"
    },
    {
      "slug": "commons_intel_xeon_woodcrest",
      "chipGroup": "Intel Core 2 Woodcrest",
      "name": "Intel Xeon 5150 Woodcrest (65nm First Core 2 Server Xeon, 143 mm2, Cole L)",
      "nameZh": "Intel 老至强 Xeon 5150 Woodcrest (65nm 初代酷睿 2 架构) 实拍 (Cole L)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "2x Core (Conroe/Woodcrest) 4-Wide Cores + 4MB Shared L2",
      "processNode": "Intel 65nm",
      "nmTier": "classic",
      "year": 2006,
      "dieAreaMm2": 143.0,
      "dieWidthMm": 13.7,
      "dieHeightMm": 10.4,
      "transistorsB": 0.291,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Historic 2006 Core microarchitecture debut (291M Tr): swept away NetBurst overnight with a 4-wide pipeline and 4 MB Smart Cache L2 occupying the left half of the die.",
      "summaryZh": "2006 年横扫 NetBurst 的初代酷睿 2（Conroe/Woodcrest）老至强实拍，左侧近半面积为 4 MB 共享二级缓存。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_xeon_woodcrest.jpg",
      "bytes": 1515724,
      "artist": "cole8888",
      "artistGroup": "cole8888",
      "license": "CC BY-SA 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Xeon_5150_40X_(49702830981).jpg"
    },
    {
      "slug": "commons_intel_wolfdale_e8400",
      "chipGroup": "Intel Core 2 Wolfdale",
      "name": "Intel Core 2 Duo E8400 Wolfdale (45nm HKMG + 6MB L2, 107 mm2, Martijn Boer)",
      "nameZh": "Intel 老酷睿 Core 2 Duo E8400 Wolfdale (45nm HKMG) 实拍 (Martijn Boer)",
      "vendor": "Intel",
      "category": "classic",
      "architecture": "2x Penryn/Wolfdale Cores (SSE4.1) + 6MB Shared L2",
      "processNode": "Intel 45nm HKMG",
      "nmTier": "classic",
      "year": 2008,
      "dieAreaMm2": 107.0,
      "dieWidthMm": 12.3,
      "dieHeightMm": 8.7,
      "transistorsB": 0.41,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Beloved 410M-transistor 45nm High-K Metal Gate legend (Core 2 Duo E8400): 6 MB L2 occupies the entire left half while two razor-tight cores occupy the right.",
      "summaryZh": "4.1 亿晶体管的一代神 U 酷睿 2 E8400（首批 45nm HKMG 高 K 金属栅极），左侧 6 MB 共享 L2 与右侧双核比例分明。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_wolfdale_e8400.jpg",
      "bytes": 1014619,
      "artist": "Martijn Boer",
      "artistGroup": "Wikimedia Commons",
      "license": "Public domain",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Wolfdale_die_shot_(E8400)_etched.jpg"
    },
    {
      "slug": "commons_intel_westmere_ex_c",
      "chipGroup": "Intel Westmere-EX",
      "name": "Intel Xeon E7-2850 Westmere-EX (10C 32nm Server, cole8888 Multi-Source)",
      "nameZh": "Intel 老至强 Xeon E7-2850 Westmere-EX (10 核 32nm) 实拍 (cole8888)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "10x Westmere Cores + 24-30MB Shared L3 + Dual Ring",
      "processNode": "Intel 32nm HKMG",
      "nmTier": "22-32nm",
      "year": 2011,
      "dieAreaMm2": 512.0,
      "dieWidthMm": 25.2,
      "dieHeightMm": 20.3,
      "transistorsB": 2.6,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "High-contrast optical capture of Xeon E7 Westmere-EX pairing directly with Kurnal's Westmere-EX capture in the multi-source inspector.",
      "summaryZh": "老至强 E7 Westmere-EX 的另一高清实拍源（cole8888），可与 Kurnal 同芯版本在详情页一键对比。",
      "regions": [],
      "image": "assets/img/dieshots/commons_intel_westmere_ex_c.jpg",
      "bytes": 1264974,
      "artist": "cole8888",
      "artistGroup": "cole8888",
      "license": "CC BY-SA 2.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Intel_Xeon_E7-2850_Die_Shot_(Westmere-EX).jpg"
    },
    {
      "slug": "kurnal_intel_cooper_lake_sp",
      "chipGroup": "Intel Cooper Lake-SP",
      "name": "Intel Xeon Cooper Lake-SP (28C 14nm++ + BF16 AI, Kurnal)",
      "nameZh": "Intel 至强 Cooper Lake-SP (28 核 14nm++ 新增 BF16) 实拍 (Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "28x Cooper Lake Cores (AVX-512 BF16) + 38.5MB L3 + 6x UPI",
      "processNode": "Intel 14nm++",
      "nmTier": "12/14nm",
      "year": 2020,
      "dieAreaMm2": 694.0,
      "dieWidthMm": 31.8,
      "dieHeightMm": 21.8,
      "transistorsB": 8.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "4-socket/8-socket 28-core Xeon server giant adding hardware BFloat16 matrix acceleration to Intel's 14nm++ Skylake mesh.",
      "summaryZh": "面向四路/八路服务器的 28 核至强巨芯，在 14nm++ 网格架构上首次引入硬件 BFloat16 AI 加速指令。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_cooper_lake_sp.webp",
      "bytes": 1120190,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-cooper-lake-sp"
    },
    {
      "slug": "kurnal_intel_broadwell_10c",
      "chipGroup": "Intel Broadwell-EP LCC",
      "name": "Intel Xeon E5 Broadwell-EP LCC (10-Core, 250.3 mm2, Kurnal)",
      "nameZh": "Intel 老至强 Broadwell-EP LCC 10 核实拍 (250.3 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "10x Broadwell Cores + 25MB L3 + Quad-Ch DDR4",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 250.3,
      "dieWidthMm": 15.28,
      "dieHeightMm": 16.38,
      "transistorsB": 3.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 15.28 x 16.38 mm (250.3 mm2) 10-core Broadwell-EP/E die powering Xeon E5-2640 v4 and Core i7-6950X HEDT.",
      "summaryZh": "精确标定 15.28 x 16.38 mm 的 10 核 Broadwell-EP 硅片，同款模具亦用于一代桌面十核旗舰 i7-6950X。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_broadwell_10c.webp",
      "bytes": 1299768,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-broadwell-10c"
    },
    {
      "slug": "kurnal_intel_broadwell_15c",
      "chipGroup": "Intel Broadwell-EP MCC",
      "name": "Intel Xeon E5 Broadwell-EP MCC (15-Core, 314.8 mm2, Kurnal)",
      "nameZh": "Intel 老至强 Broadwell-EP MCC 15 核实拍 (314.8 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "15x Broadwell Cores + 37.5MB L3 + Dual Ring Bus",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 314.8,
      "dieWidthMm": 19.3,
      "dieHeightMm": 16.31,
      "transistorsB": 4.7,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 19.30 x 16.31 mm (314.8 mm2) mid-core-count 15-core Broadwell-EP server die sitting cleanly between 10C LCC and 24C HCC.",
      "summaryZh": "精确标定 19.30 x 16.31 mm 的 15 核中规模 Broadwell 至强硅片，与 10 核、24 核构成完整三挡位家族对比。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_broadwell_15c.webp",
      "bytes": 1346086,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-broadwell-15c"
    },
    {
      "slug": "kurnal_intel_haswell_12c",
      "chipGroup": "Intel Haswell-EP MCC",
      "name": "Intel Xeon E5 Haswell-EP MCC (12-Core, 483.4 mm2, Kurnal)",
      "nameZh": "Intel 老至强 Haswell-EP MCC 12 核实拍 (483.4 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "12x Haswell Cores + 30MB L3 + Dual Ring + Quad-Ch DDR4",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2014,
      "dieAreaMm2": 483.4,
      "dieWidthMm": 24.0,
      "dieHeightMm": 20.14,
      "transistorsB": 3.84,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 24.00 x 20.14 mm (483.4 mm2) classic E5-2680 v3 12-core Xeon die that pioneered DDR4 in data centers.",
      "summaryZh": "精确标定 24.00 x 20.14 mm 的“洋垃圾神 U”E5-2680 v3 同源 12 核 Haswell-EP 硅片。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_haswell_12c.webp",
      "bytes": 1309258,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-haswell-12c"
    },
    {
      "slug": "kurnal_intel_ivy_bridge_6c",
      "chipGroup": "Intel Ivy Bridge-EP LCC",
      "name": "Intel Xeon E5 Ivy Bridge-EP LCC (6-Core, 255.9 mm2, Kurnal)",
      "nameZh": "Intel 老至强 Ivy Bridge-EP LCC 6 核实拍 (255.9 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "6x Ivy Bridge Cores + 15MB L3 + 40x PCIe 3.0",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2013,
      "dieAreaMm2": 255.9,
      "dieWidthMm": 17.08,
      "dieHeightMm": 14.98,
      "transistorsB": 1.86,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 17.08 x 14.98 mm (255.9 mm2) 6-core 22nm server/HEDT die (Core i7-4960X & Xeon E5-1650 v2).",
      "summaryZh": "精确标定 17.08 x 14.98 mm 的 6 核 22nm 老至强/HEDT 硅片（i7-4960X / E5-1650 v2）。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_ivy_bridge_6c.webp",
      "bytes": 1380414,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-ivy-bridge-6c"
    },
    {
      "slug": "kurnal_intel_ivy_bridge_15c",
      "chipGroup": "Intel Ivy Bridge-EX",
      "name": "Intel Xeon E7 Ivy Bridge-EX (15-Core 3-Column, 539.6 mm2, Kurnal)",
      "nameZh": "Intel 老至强 Ivy Bridge-EX 15 核三列巨芯实拍 (539.6 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "15x Ivy Bridge Cores + 37.5MB L3 + Triple Ring Bus",
      "processNode": "Intel 22nm FinFET",
      "nmTier": "22-32nm",
      "year": 2014,
      "dieAreaMm2": 539.6,
      "dieWidthMm": 25.38,
      "dieHeightMm": 21.26,
      "transistorsB": 4.31,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 25.38 x 21.26 mm (539.6 mm2, 4.31B Tr) 22nm 15-core enterprise monster featuring three columns of cores and 37.5 MB L3.",
      "summaryZh": "精确标定 25.38 x 21.26 mm（43.1 亿晶体管）的 15 核 22nm 企业级巨芯，三列核心夹带 37.5 MB 三级缓存。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_ivy_bridge_15c.webp",
      "bytes": 1139666,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-xeon-ivy-bridge-15c"
    },
    {
      "slug": "kurnal_intel_broadwell_gt4",
      "chipGroup": "Intel Broadwell-U",
      "name": "Intel Broadwell-U 2C + Iris GT3 (14nm Dual-Core Mobile, Kurnal)",
      "nameZh": "Intel 酷睿 Broadwell-U 双核 + 高配核显实拍 (14nm, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Broadwell Cores + 4MB L3 + 48-EU Iris 6100",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2015,
      "dieAreaMm2": 133.0,
      "dieWidthMm": 17.2,
      "dieHeightMm": 7.7,
      "transistorsB": 1.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Slim 14nm laptop die where the 48-EU Iris GPU occupies the entire right half beside two Broadwell CPU cores.",
      "summaryZh": "狭长型 14nm 轻薄本处理器实拍，右侧一半面积为 48 EU 锐炬核显，左侧为两颗 Broadwell 核心。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_broadwell_gt4.webp",
      "bytes": 785230,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-broadwell-2c-gt4"
    },
    {
      "slug": "kurnal_intel_kaby_lake_2c",
      "chipGroup": "Intel Kaby Lake-U 2C",
      "name": "Intel Kaby Lake-U 2C GT2 (7th-Gen Core i5/i7 Mobile, Kurnal)",
      "nameZh": "Intel 七代酷睿 Kaby Lake-U 双核 GT2 实拍 (14nm+, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "2x Kaby Lake Cores + 4MB L3 + 24-EU HD 620 + 4K VP9/HEVC",
      "processNode": "Intel 14nm+",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 102.0,
      "dieWidthMm": 11.2,
      "dieHeightMm": 9.1,
      "transistorsB": 1.45,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Mainstream 7th-gen ultrabook die introducing hardware 10-bit HEVC/VP9 decode on refined 14nm+ FinFET.",
      "summaryZh": "七代酷睿轻薄本主力双核芯片，14nm+ 工艺并升级 10-bit HEVC/VP9 硬件编解码引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_kaby_lake_2c.webp",
      "bytes": 1420240,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-kaby-lake-2c-gt2"
    },
    {
      "slug": "kurnal_intel_braswell_n3160",
      "chipGroup": "Intel Braswell",
      "name": "Intel Celeron N3160 Braswell (4x Airmont 14nm Atom SoC, 71.7 mm2, Kurnal)",
      "nameZh": "Intel 赛扬 N3160 Braswell (14nm Airmont 四核小核, 71.7 mm2, Kurnal)",
      "vendor": "Intel",
      "category": "cpu",
      "architecture": "4x Airmont Atom Cores + 2MB L2 + 16-EU Gen8 GPU",
      "processNode": "Intel 14nm FinFET",
      "nmTier": "12/14nm",
      "year": 2016,
      "dieAreaMm2": 71.7,
      "dieWidthMm": 8.52,
      "dieHeightMm": 8.42,
      "transistorsB": 0.9,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.52 x 8.42 mm (71.7 mm2) square 14nm Atom-class SoC connecting Intel's Bonnell Atom heritage to modern Gracemont/Skymont E-cores.",
      "summaryZh": "精确标定 8.52 x 8.42 mm 的 14nm Airmont 四核低功耗 SoC，是衔接初代凌动与现代 Gracemont/Skymont 小核的关键代际。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_braswell_n3160.webp",
      "bytes": 1609332,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-n3160-braswell"
    },
    {
      "slug": "kurnal_intel_x58",
      "chipGroup": "Intel X58",
      "name": "Intel X58 Tylersburg IOH Northbridge (Nehalem 36x PCIe 2.0 + QPI, Kurnal)",
      "nameZh": "Intel X58 经典北桥芯片实拍 (Nehalem 双路 QPI + 36x PCIe 2.0, Kurnal)",
      "vendor": "Intel",
      "category": "io",
      "architecture": "2x QPI Links + 36 Lanes PCIe 2.0 I/O Hub",
      "processNode": "Intel 65nm",
      "nmTier": "classic",
      "year": 2008,
      "dieAreaMm2": 128.0,
      "dieWidthMm": 13.0,
      "dieHeightMm": 9.8,
      "transistorsB": 0.25,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Legendary X58 chipset that paired with Nehalem/Westmere Xeons and Core i7-920; massive PCIe 2.0 & QPI SerDes arrays wrap left and right edges.",
      "summaryZh": "陪伴一代玩家与 X5650 折腾党的传奇 X58 北桥实拍，左右两侧密布 36 条 PCIe 2.0 与 QPI 物理层。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_x58.webp",
      "bytes": 1464794,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-x58-ac5500"
    },
    {
      "slug": "kurnal_intel_ich10",
      "chipGroup": "Intel ICH10",
      "name": "Intel ICH10 Southbridge (Classic Core 2 / X58 Platform I/O Hub, Kurnal)",
      "nameZh": "Intel ICH10 经典南桥芯片实拍 (SATA / USB / PCIe, Kurnal)",
      "vendor": "Intel",
      "category": "io",
      "architecture": "6x SATA-II + 12x USB 2.0 + 6x PCIe 1.1 + Gigabit MAC",
      "processNode": "Intel 130nm/90nm",
      "nmTier": "classic",
      "year": 2008,
      "dieAreaMm2": 72.0,
      "dieWidthMm": 8.6,
      "dieHeightMm": 8.4,
      "transistorsB": 0.08,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Classic peripheral southbridge showcasing how legacy I/O pad rings completely surround a relatively small digital logic core.",
      "summaryZh": "经典酷睿 2 与 X58 时代主力南桥实拍，直观呈现外围 I/O 焊盘环如何完全包围内部数字逻辑。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_ich10.webp",
      "bytes": 1747220,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-ich10"
    },
    {
      "slug": "kurnal_apple_a4",
      "chipGroup": "Apple A4",
      "name": "Apple A4 (First Apple-Branded iPhone 4 / iPad SoC, 45nm, Kurnal)",
      "nameZh": "Apple A4 (初代 iPhone 4 / iPad 里程碑芯片, 45nm, Kurnal)",
      "vendor": "Apple",
      "category": "classic",
      "architecture": "1x Intrinsity-Tuned Cortex-A8 (1 GHz) + PowerVR SGX535",
      "processNode": "Samsung 45nm",
      "nmTier": "classic",
      "year": 2010,
      "dieAreaMm2": 53.3,
      "dieWidthMm": 7.3,
      "dieHeightMm": 7.3,
      "transistorsB": 0.2,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Apple's inaugural 2010 custom-tuned mobile SoC (53.3 mm2), marking the very start of Apple's 16-year silicon journey from A4 to 2nm A20 Pro.",
      "summaryZh": "2010 年 iPhone 4 首发苹果自研起点 A4 芯片（53.3 mm2），由此开启通向 2nm A20 Pro 的十六年传奇。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a4.webp",
      "bytes": 1228636,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a4"
    },
    {
      "slug": "kurnal_apple_a8",
      "chipGroup": "Apple A8",
      "name": "Apple A8 Typhoon (First TSMC 20nm Apple SoC, 89 mm2, Kurnal)",
      "nameZh": "Apple A8 (苹果首批转向台积电 TSMC 20nm 实拍, 89 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Typhoon ARM64 Cores + 4MB L3 + PowerVR GX6450",
      "processNode": "TSMC 20nm",
      "nmTier": "22-32nm",
      "year": 2014,
      "dieAreaMm2": 89.0,
      "dieWidthMm": 10.5,
      "dieHeightMm": 8.5,
      "transistorsB": 2.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "2B-transistor TSMC 20nm landmark that kicked off Apple's decade-long foundry partnership with TSMC.",
      "summaryZh": "20 亿晶体管 TSMC 20nm 里程碑芯片，正式开启苹果与台积电长达十余年的深度代工合作。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a8.webp",
      "bytes": 925092,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a8"
    },
    {
      "slug": "kurnal_apple_a9",
      "chipGroup": "Apple A9",
      "name": "Apple A9 Twister (Dual-Foundry Samsung 14nm / TSMC 16nm, Kurnal)",
      "nameZh": "Apple A9 Twister (著名“芯片门”双代工厂对比世代, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Twister ARM64 Cores + 4MB L3 + PowerVR GT7600",
      "processNode": "TSMC 16FF / Samsung 14LPE",
      "nmTier": "12/14nm",
      "year": 2015,
      "dieAreaMm2": 104.5,
      "dieWidthMm": 9.3,
      "dieHeightMm": 11.2,
      "transistorsB": 2.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Famous 2015 'Chipgate' SoC fabricated simultaneously on Samsung 14nm (96 mm2) and TSMC 16nm (104.5 mm2), delivering a rare real-world foundry comparison.",
      "summaryZh": "历史上唯一同时交由三星 14nm（96 mm2）与台积电 16nm（104.5 mm2）双代工的苹果旗舰芯片，成为研究工艺密度与功耗的绝佳教材。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a9.webp",
      "bytes": 883614,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a9-apl1022apl0898"
    },
    {
      "slug": "kurnal_apple_a11",
      "chipGroup": "Apple A11",
      "name": "Apple A11 Bionic (First Apple Custom GPU + Neural Engine, 10nm, Kurnal)",
      "nameZh": "Apple A11 仿生 (首款苹果自研 GPU 与初代神经网络引擎, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "2x Monsoon P + 4x Mistral E + 3-Core Custom GPU + 2-Core ANE",
      "processNode": "TSMC N10",
      "nmTier": "7nm",
      "year": 2017,
      "dieAreaMm2": 87.7,
      "dieWidthMm": 8.2,
      "dieHeightMm": 10.7,
      "transistorsB": 4.3,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "4.3B-transistor TSMC 10nm milestone debuting Apple's first in-house GPU architecture and first Neural Engine (600 GOPS).",
      "summaryZh": "43 亿晶体管 TSMC 10nm 里程碑，首次换装苹果全自研 GPU 并引入初代神经网络引擎。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a11.webp",
      "bytes": 995750,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a11-apl1w72"
    },
    {
      "slug": "kurnal_apple_a12x",
      "chipGroup": "Apple A12X",
      "name": "Apple A12X / A12Z Bionic (Precursor to Apple M1, 122 mm2, Kurnal)",
      "nameZh": "Apple A12X / A12Z 仿生 (Apple M1 前身 4大4小 122 mm2, Kurnal)",
      "vendor": "Apple",
      "category": "cpu",
      "architecture": "4x Vortex P + 4x Tempest E + 8-Core GPU + 128-bit LPDDR4X",
      "processNode": "TSMC N7",
      "nmTier": "7nm",
      "year": 2018,
      "dieAreaMm2": 122.0,
      "dieWidthMm": 12.2,
      "dieHeightMm": 10.0,
      "transistorsB": 10.0,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "10B-transistor TSMC N7 tablet/DTK powerhouse that laid the exact 4P+4E + 8-GPU + 128-bit floorplan template for Apple M1.",
      "summaryZh": "100 亿晶体管 TSMC N7 芯片，曾用于苹果 Mac 开发者过渡套件，直接奠定了 M1 的 4P+4E+8GPU 布局模板。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_apple_a12x.webp",
      "bytes": 1277130,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/apple-a12x-a12z"
    },
    {
      "slug": "kurnal_intel_hmc_dram",
      "chipGroup": "Micron HMC DRAM",
      "name": "Micron / Intel 3D-Stacked HMC DRAM Die (Knights Landing MCDRAM, 93.9 mm2, Kurnal)",
      "nameZh": "美光/Intel 3D 堆叠 HMC 高带宽 DRAM 内存芯片实拍 (93.9 mm2, Kurnal)",
      "vendor": "Micron",
      "category": "memory",
      "architecture": "3D-Stacked Hybrid Memory Cube (16-Vault 1T-1C DRAM + TSV Rows)",
      "processNode": "Micron 20nm-class DRAM",
      "nmTier": "22-32nm",
      "year": 2016,
      "dieAreaMm2": 93.9,
      "dieWidthMm": 8.57,
      "dieHeightMm": 10.96,
      "transistorsB": 2.5,
      "shotType": "Optical Die Shot",
      "featured": true,
      "summaryEn": "Calibrated 8.57 x 10.96 mm (93.9 mm2) 3D-stacked DRAM memory die from Knights Landing's 16 GB MCDRAM package (490 GB/s!), clearly showing uniform 1T-1C DRAM banks bisected by TSV logic spines.",
      "summaryZh": "精确标定 8.57 x 10.96 mm 的 3D 堆叠高带宽 HMC DRAM 实拍（Knights Landing 490 GB/s 片上 MCDRAM），整齐的 1T-1C 存储阵列与贯穿 TSV 硅通孔带一目了然。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_hmc_dram.webp",
      "bytes": 823306,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-knights-landing-hmc"
    },
    {
      "slug": "kurnal_intel_hmc_base",
      "chipGroup": "Micron HMC DRAM",
      "name": "Micron / Intel HMC 3D Memory Logic Base Die (TSV Vault Controllers, 106.9 mm2, Kurnal)",
      "nameZh": "美光/Intel HMC 3D 内存底层逻辑 Base Die 实拍 (106.9 mm2, Kurnal)",
      "vendor": "Micron",
      "category": "memory",
      "architecture": "16-Vault HMC Logic Base Die + High-Speed SerDes + TSV Array",
      "processNode": "28nm Logic Process",
      "nmTier": "22-32nm",
      "year": 2016,
      "dieAreaMm2": 106.9,
      "dieWidthMm": 8.75,
      "dieHeightMm": 12.22,
      "transistorsB": 1.5,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Calibrated 8.75 x 12.22 mm (106.9 mm2) active logic base die sitting beneath the 3D-stacked DRAM layers: the direct architectural cousin of modern HBM3E/HBM4 logic base dies!",
      "summaryZh": "精确标定 8.75 x 12.22 mm 的 3D 内存底层有源逻辑控制芯片，集成多通道 Vault 控制器与高速串行接口，堪称现代 HBM4 逻辑 Base Die 的先驱。",
      "regions": [],
      "image": "assets/img/dieshots/kurnal_intel_hmc_base.webp",
      "bytes": 1055084,
      "artist": "Kurnal (Kurnal Insights)",
      "artistGroup": "Kurnal",
      "license": "Attributed Source (Kurnal Insights)",
      "sourcePlatform": "Kurnal Insights",
      "sourceUrl": "https://kurnal-insights.com/dieshot/intel-knights-landing-hmc-base"
    },
    {
      "slug": "commons_mem_micron_sdram_16m",
      "chipGroup": "ZMD DRAM",
      "name": "ZMD UD61256DC 256Kbit DRAM Full Die (Pauli Rautakorpi)",
      "nameZh": "ZMD UD61256DC 256Kbit DRAM 全芯片实拍 (Pauli Rautakorpi)",
      "vendor": "ZMD",
      "category": "memory",
      "architecture": "256Kbit (256Kx1) 1T-1C DRAM (4-Column Symmetric Array)",
      "processNode": "1.2um CMOS DRAM",
      "nmTier": "classic",
      "year": 1994,
      "dieAreaMm2": 28.5,
      "dieWidthMm": 3.9,
      "dieHeightMm": 7.3,
      "transistorsB": 0.0003,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Intact full-die portrait optical capture by Pauli Rautakorpi showcasing four ultra-regular vertical 1T-1C DRAM capacitor columns flanked by central row decoders and peripheral bond pads.",
      "summaryZh": "Pauli Rautakorpi 拍摄的完整竖版 DRAM 全芯片实拍，四列高度规整的 1T-1C 存储电容阵列与中央行译码器、周边键合焊盘清晰可见。",
      "regions": [],
      "image": "assets/img/dieshots/commons_mem_micron_sdram_16m.jpg",
      "bytes": 442580,
      "artist": "John McMaster (Siliconpr0n)",
      "artistGroup": "Siliconpr0n (John McMaster)",
      "license": "CC BY 4.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Overview_mit2x_-_MT_48LC16M8A2_-_John_McMaster.jpg"
    },
    {
      "slug": "commons_mem_micron_sdram_4m",
      "chipGroup": "Cypress 6T SRAM",
      "name": "Cypress CY62127VLL 1Mbit Low-Power 6T SRAM Full Die (Pauli Rautakorpi)",
      "nameZh": "赛普拉斯 Cypress CY62127VLL 1Mbit 低功耗 6T SRAM 全芯片实拍 (Pauli Rautakorpi)",
      "vendor": "Cypress",
      "category": "memory",
      "architecture": "1Mbit (64Kx16) Low-Power 6T CMOS Static RAM",
      "processNode": "250nm CMOS SRAM",
      "nmTier": "classic",
      "year": 2000,
      "dieAreaMm2": 18.2,
      "dieWidthMm": 3.9,
      "dieHeightMm": 4.7,
      "transistorsB": 0.0065,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Complete full-die capture of Cypress's 1 Mbit (~6.5M-transistor) 6T CMOS SRAM with eight symmetric sub-array banks surrounding the central decoder and peripheral I/O bond ring.",
      "summaryZh": "赛普拉斯 1 Mbit（约 650 万晶体管）6T CMOS 静态随机存储器完整全芯片实拍，八组对称存储子阵列环绕中央译码通道。",
      "regions": [],
      "image": "assets/img/dieshots/commons_mem_micron_sdram_4m.jpg",
      "bytes": 464351,
      "artist": "John McMaster (Siliconpr0n)",
      "artistGroup": "Siliconpr0n (John McMaster)",
      "license": "CC BY 4.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Overview_mit2x_-_MT_48LC4M16A2_-_John_McMaster.jpg"
    },
    {
      "slug": "commons_mem_micron_mt4c1024",
      "chipGroup": "Micron MT4C1024",
      "name": "Micron MT4C1024 1Mbit Fast-Page DRAM Full Die (ZeptoBars)",
      "nameZh": "美光 Micron MT4C1024 1Mbit 经典 DRAM 全芯片实拍 (ZeptoBars)",
      "vendor": "Micron",
      "category": "memory",
      "architecture": "1Mbit (1Mx1) Fast-Page Mode DRAM (32 Sub-Arrays)",
      "processNode": "Micron 0.5um DRAM",
      "nmTier": "classic",
      "year": 1994,
      "dieAreaMm2": 34.4,
      "dieWidthMm": 8.66,
      "dieHeightMm": 3.97,
      "transistorsB": 0.0011,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Crystal-clear full-die ZeptoBars capture showing 32 rectangular DRAM capacitor sub-arrays divided by horizontal/vertical row decoders and outer left/right bond-pad columns.",
      "summaryZh": "ZeptoBars 高清全芯片实拍，32 块规整的 DRAM 电容子阵列被行列译码器整齐切分，键合焊盘分布于芯片左右两端。",
      "regions": [],
      "image": "assets/img/dieshots/commons_mem_micron_mt4c1024.jpg",
      "bytes": 682215,
      "artist": "Mikhail Svarichevsky (ZeptoBars)",
      "artistGroup": "ZeptoBars",
      "license": "CC BY 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MT4C1024-HD.jpg"
    },
    {
      "slug": "commons_mem_sanyo_1m_dram",
      "chipGroup": "Sanyo 1M DRAM",
      "name": "Sanyo Fast 1Mbit DRAM Full Die (Dual-Bank Topology, Wikimedia)",
      "nameZh": "三洋 Sanyo 1Mbit 高速 DRAM 全芯片实拍 (双存储体拓扑)",
      "vendor": "Sanyo",
      "category": "memory",
      "architecture": "1Mbit Fast-Page DRAM + Dual Symmetric Trench/Stacked Banks",
      "processNode": "0.8um DRAM",
      "nmTier": "classic",
      "year": 1991,
      "dieAreaMm2": 44.0,
      "dieWidthMm": 9.5,
      "dieHeightMm": 4.6,
      "transistorsB": 0.0011,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Ultra-clean full-die optical photo illustrating how over 75% of a DRAM chip is pure repetitive capacitor cells with peripheral decoders squeezed onto the ends.",
      "summaryZh": "极其清晰的全芯片实拍，超过 75% 面积由纯存储电容单元铺满，外围译码与接口电路被压缩到两侧边缘。",
      "regions": [],
      "image": "assets/img/dieshots/commons_mem_sanyo_1m_dram.jpg",
      "bytes": 171828,
      "artist": "Feinhals pengo",
      "artistGroup": "Wikimedia Commons",
      "license": "CC BY-SA 4.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sanyo_Fast_1M_DRAM.jpg"
    },
    {
      "slug": "commons_mem_cypress_sram",
      "chipGroup": "Cypress 6T SRAM",
      "name": "Cypress CY62147BV18 4Mbit High-Speed Async 6T SRAM Full Die (Epop)",
      "nameZh": "赛普拉斯 Cypress 4Mbit 独立高速 6T SRAM 芯片实拍 (Epop)",
      "vendor": "Cypress",
      "category": "memory",
      "architecture": "4Mbit (256Kx16) Standalone 6T CMOS Static RAM",
      "processNode": "180nm CMOS SRAM",
      "nmTier": "classic",
      "year": 2001,
      "dieAreaMm2": 24.5,
      "dieWidthMm": 4.8,
      "dieHeightMm": 5.1,
      "transistorsB": 0.026,
      "shotType": "Optical Die Shot",
      "featured": false,
      "summaryEn": "Standalone 6-transistor SRAM die (~26M transistors for just 4 Mbits!) contrasting directly against 1T-1C DRAM dies of the same era to visualize SRAM's 5-6x cell area cost.",
      "summaryZh": "独立 6T SRAM 芯片实拍（仅 4 Mbit 就消耗约 2600 万晶体管），与同代 1T-1C DRAM 并置即可直观看到 6T 静态存储的面积代价。",
      "regions": [],
      "image": "assets/img/dieshots/commons_mem_cypress_sram.jpg",
      "bytes": 725803,
      "artist": "Epop",
      "artistGroup": "Epop",
      "license": "CC BY-SA 3.0",
      "sourcePlatform": "Wikimedia Commons",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CY62147BV18_LL-70BAI_0136_B_04_TWN_CYP_629332.jpg"
    }
  ],
  "cpuPpa": [
    {
      "core_id": "apple_m6_s",
      "vendor": "Apple",
      "arch_group": "Apple M6 S-Core",
      "implementer": "Apple M6 (TSMC N2 @ 4.79 GHz)",
      "microarch": "Apple M6 S-Core (N2)",
      "core_type": "P-Core",
      "reference_chip": "Apple M6 (macOS 27, 16K page, 4.79 GHz)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N2",
      "node_logic_density": 236.2,
      "year": 2026,
      "clock_ghz": 4.79,
      "specint2017_1t": 16.95,
      "specfp2017_1t": 18.6,
      "spec2026_int": 9.81,
      "spec2026_fp": 13.38,
      "spec2006_int": 138.0,
      "core_power_w": 5.9,
      "area_only_l1_mm2": 2.25,
      "area_with_l2_mm2": 3.4,
      "area_with_l3_mm2": 4.25,
      "cache_config": "4MB L2/c + 3MB SLC (TSMC N2)",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal A20 Pro 98.8 mm2 TSMC N2 die shot scaled to M6 S-Core",
      "spec_source": "David Huang benchview.hjc.im (SPECrate2026 exact 9.81 INT / 13.38 FP, 2026-09)",
      "notes_en": "First 2nm TSMC N2 Apple flagship core breaking 2.05/GHz in SPECrate2026 INT (9.81) and 2.79/GHz in FP (13.38)! Watch how Iso-Node N3E normalization strips away the N2 shrink.",
      "notes_zh": "首代 TSMC N2 2nm 苹果旗舰核心，在 SPECrate2026 实测中冲上 9.81（2.05/GHz）与 FP 13.38；切换 Iso-N3E 模式可剥离 2nm 制程红利观察纯架构效率。",
      "node_sram_density": 38.1,
      "process_link_query": "TSMC N2",
      "nm_tier": "2nm",
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026 exact 9.81 INT / 13.38 FP, 2026-09)",
      "die_shot_slug": "kurnal_apple_a20pro",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.255,
              0.62
            ],
            [
              0.435,
              0.62
            ],
            [
              0.435,
              0.782
            ],
            [
              0.255,
              0.782
            ]
          ],
          "label": "Only L1 (A20 Pro / M6 P-Core #1)",
          "labelZh": "Only L1 (A20 Pro / M6 大核 #1)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.195,
              0.504
            ],
            [
              0.34,
              0.504
            ],
            [
              0.34,
              0.62
            ],
            [
              0.435,
              0.62
            ],
            [
              0.435,
              0.782
            ],
            [
              0.255,
              0.782
            ],
            [
              0.255,
              0.62
            ],
            [
              0.195,
              0.62
            ]
          ],
          "label": "With L2 (Stepped +P-Core L2 Cache #1)",
          "labelZh": "With L2 (阶梯 +P核 L2 #1 共享区)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.112,
              0.504
            ],
            [
              0.34,
              0.504
            ],
            [
              0.34,
              0.62
            ],
            [
              0.435,
              0.62
            ],
            [
              0.435,
              0.782
            ],
            [
              0.255,
              0.782
            ],
            [
              0.255,
              0.62
            ],
            [
              0.112,
              0.62
            ]
          ],
          "label": "With L3/SLC (+Full P-L2 #1 / SLC)",
          "labelZh": "With L3/SLC (+完整 P-L2 #1 / SLC)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m6_p",
      "vendor": "Apple",
      "arch_group": "Apple M6 Mid-P",
      "implementer": "Apple M6 (Mid-P @ 4.50 GHz)",
      "microarch": "Apple M6 Mid P-Core (N2)",
      "core_type": "P-Core",
      "reference_chip": "Apple M6 (P-core, macOS 27, 4.50 GHz)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N2",
      "node_logic_density": 236.2,
      "year": 2026,
      "clock_ghz": 4.5,
      "specint2017_1t": 11.9,
      "specfp2017_1t": 13.1,
      "spec2026_int": 6.91,
      "spec2026_fp": 9.05,
      "spec2006_int": 97.5,
      "core_power_w": 3.5,
      "area_only_l1_mm2": 1.42,
      "area_with_l2_mm2": 2.08,
      "area_with_l3_mm2": 2.65,
      "cache_config": "Cluster L2 + SLC share (TSMC N2)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "M6 / A20 Pro N2 middle-tier core estimate",
      "spec_source": "David Huang benchview.hjc.im (SPECrate2026 exact 6.91 INT / 9.05 FP, 2026-09)",
      "notes_en": "2nm N2 mid-tier P-core delivering +15.6% SPECrate2026 jump over M5 Pro Mid-P (6.91 vs 5.98) inside 1.42 mm2 Only-L1.",
      "notes_zh": "2nm N2 中大核在 SPECrate2026 跑出 6.91（比 M5 Pro 中核跃升 15.6%），纯核面积仅 1.42 mm2。",
      "node_sram_density": 38.1,
      "process_link_query": "TSMC N2",
      "nm_tier": "2nm",
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026 exact 6.91 INT / 9.05 FP, 2026-09)",
      "die_shot_slug": "kurnal_apple_a20pro",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.435,
              0.62
            ],
            [
              0.618,
              0.62
            ],
            [
              0.618,
              0.782
            ],
            [
              0.435,
              0.782
            ]
          ],
          "label": "Only L1 (A20 Pro P-Core #2 Ref)",
          "labelZh": "Only L1 (A20 Pro 大核 #2 参考)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.344,
              0.504
            ],
            [
              0.65,
              0.504
            ],
            [
              0.65,
              0.62
            ],
            [
              0.618,
              0.62
            ],
            [
              0.618,
              0.782
            ],
            [
              0.435,
              0.782
            ],
            [
              0.435,
              0.62
            ],
            [
              0.344,
              0.62
            ]
          ],
          "label": "With L2 (Stepped +P-Core L2 Cache #2)",
          "labelZh": "With L2 (阶梯 +P核 L2 #2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.344,
              0.504
            ],
            [
              0.732,
              0.504
            ],
            [
              0.732,
              0.62
            ],
            [
              0.618,
              0.62
            ],
            [
              0.618,
              0.782
            ],
            [
              0.435,
              0.782
            ],
            [
              0.435,
              0.62
            ],
            [
              0.344,
              0.62
            ]
          ],
          "label": "With L3/SLC (+Full P-Core L2 #2 / SLC)",
          "labelZh": "With L3/SLC (+完整 P-L2 #2 / SLC)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m5_s",
      "vendor": "Apple",
      "arch_group": "Apple M5 S-Core",
      "implementer": "Apple M5 (4.61 GHz)",
      "microarch": "Apple M5 S-Core",
      "core_type": "P-Core",
      "reference_chip": "Apple M5 (macOS 26.4, 16K page)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2025,
      "clock_ghz": 4.61,
      "specint2017_1t": 15.4,
      "specfp2017_1t": 16.9,
      "core_power_w": 5.8,
      "area_only_l1_mm2": 2.35,
      "area_with_l2_mm2": 3.55,
      "area_with_l3_mm2": 4.45,
      "cache_config": "4MB L2/c (16MB/4) + 3MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "A19 Pro N3P 98.7 mm2 die shot scaled to M5 S-Core",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "Flagship 10-wide ARMv9.2 S-core on TSMC N3P achieving 15.4 SPECint (3.34/GHz); macOS 16K page adds ~3-4% vs 4K Linux.",
      "notes_zh": "TSMC N3P 旗舰 10 宽 S 大核，SPECint2017 达 15.4（3.34/GHz）；注：macOS 16K 页约比 4K Linux 高 3-4%。",
      "spec2026_int": 8.93,
      "spec2026_fp": 12.48,
      "spec2006_int": 125.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_a19pro",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.164,
              0.735
            ],
            [
              0.347,
              0.735
            ],
            [
              0.347,
              0.864
            ],
            [
              0.164,
              0.864
            ]
          ],
          "label": "Only L1 (A19 Pro P-Core #1, 2.35 mm2)",
          "labelZh": "Only L1 (A19 Pro 大核 #1, 2.35 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.164,
              0.652
            ],
            [
              0.312,
              0.652
            ],
            [
              0.312,
              0.735
            ],
            [
              0.347,
              0.735
            ],
            [
              0.347,
              0.864
            ],
            [
              0.164,
              0.864
            ]
          ],
          "label": "With L2 (Stepped +P Cluster L2 #1 above, 3.55 mm2)",
          "labelZh": "With L2 (阶梯 +上方 P簇 L2 #1, 3.55 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.055,
              0.652
            ],
            [
              0.312,
              0.652
            ],
            [
              0.312,
              0.735
            ],
            [
              0.347,
              0.735
            ],
            [
              0.347,
              0.864
            ],
            [
              0.164,
              0.864
            ],
            [
              0.164,
              0.735
            ],
            [
              0.055,
              0.735
            ]
          ],
          "label": "With L3/SLC (T-Wrap +8MiB P-L2/SLC, 4.45 mm2)",
          "labelZh": "With L3/SLC (T形 +完整 8MiB L2/SLC, 4.45 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m5pro_p_mid",
      "vendor": "Apple",
      "arch_group": "Apple M5 Mid-P",
      "implementer": "Apple M5 Pro (P-Mid @ 4.38 GHz)",
      "microarch": "Apple M5 Pro Mid P-Core",
      "core_type": "P-Core",
      "reference_chip": "Apple M5 Pro (P-core, macOS 26.4)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2026,
      "clock_ghz": 4.38,
      "specint2017_1t": 10.3,
      "specfp2017_1t": 11.4,
      "core_power_w": 3.4,
      "area_only_l1_mm2": 1.48,
      "area_with_l2_mm2": 2.15,
      "area_with_l3_mm2": 2.75,
      "cache_config": "Cluster L2 + SLC share",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "M5 Pro N3P middle-tier core estimate",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "Apple's brand-new middle P-core tier introduced in M5 Pro (2.35 SPECint/GHz at high multi-core area efficiency).",
      "notes_zh": "M5 Pro 新增的中核档位（2.35/GHz），在显著缩小单核面积的同时兼顾多线程高吞吐。",
      "spec2026_int": 5.98,
      "spec2026_fp": 7.72,
      "spec2006_int": 84.5,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_a19pro",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.347,
              0.735
            ],
            [
              0.53,
              0.735
            ],
            [
              0.53,
              0.864
            ],
            [
              0.347,
              0.864
            ]
          ],
          "label": "Only L1 (A19 Pro P-Core #2 Ref)",
          "labelZh": "Only L1 (A19 Pro 大核 #2 参考)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.422,
              0.652
            ],
            [
              0.56,
              0.652
            ],
            [
              0.56,
              0.735
            ],
            [
              0.53,
              0.735
            ],
            [
              0.53,
              0.864
            ],
            [
              0.347,
              0.864
            ],
            [
              0.347,
              0.735
            ],
            [
              0.422,
              0.735
            ]
          ],
          "label": "With L2 (Stepped +P Cluster L2 #2)",
          "labelZh": "With L2 (阶梯 +P簇 L2 #2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.422,
              0.652
            ],
            [
              0.655,
              0.652
            ],
            [
              0.655,
              0.735
            ],
            [
              0.53,
              0.735
            ],
            [
              0.53,
              0.864
            ],
            [
              0.347,
              0.864
            ],
            [
              0.347,
              0.735
            ],
            [
              0.422,
              0.735
            ]
          ],
          "label": "With L3/SLC (+Full P Cluster L2 #2/SLC)",
          "labelZh": "With L3/SLC (+完整 P簇 L2 #2/SLC)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m5_e",
      "vendor": "Apple",
      "arch_group": "Apple M5 E-Core",
      "implementer": "Apple M5 (E-Core @ 3.05 GHz)",
      "microarch": "Apple M5 E-Core",
      "core_type": "E-Core",
      "reference_chip": "Apple M5 (E-core, macOS 26.4)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2025,
      "clock_ghz": 3.05,
      "specint2017_1t": 6.99,
      "specfp2017_1t": 7.6,
      "core_power_w": 1.15,
      "area_only_l1_mm2": 0.88,
      "area_with_l2_mm2": 1.24,
      "area_with_l3_mm2": 1.58,
      "cache_config": "1MB L2/c (4MB/4) + 1MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "A19 Pro / M5 N3P E-core breakdown",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "Huge E-core jump: 6.99 SPECint at 3.05 GHz (~6.08 SPECint/W and 7.94 SPECint/mm2 Only-L1!).",
      "notes_zh": "苹果小核大跃升：3.05 GHz 跑出 6.99 分，纯核面积效率达 7.94 SPECint/mm2、能效超 6.0/W。",
      "spec2026_int": 4.25,
      "spec2026_fp": 5.35,
      "spec2006_int": 58.0,
      "spec2026_source": "Scaled from M4 E / M5 E benchview",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_a19pro",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.538,
              0.58
            ],
            [
              0.665,
              0.58
            ],
            [
              0.665,
              0.648
            ],
            [
              0.538,
              0.648
            ]
          ],
          "label": "Only L1 (1x E Core #4 @2.6GHz, 0.88 mm2)",
          "labelZh": "Only L1 (单颗小核 E Core #4, 0.88 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.562,
              0.525
            ],
            [
              0.665,
              0.525
            ],
            [
              0.665,
              0.648
            ],
            [
              0.538,
              0.648
            ],
            [
              0.538,
              0.58
            ],
            [
              0.562,
              0.58
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 E-Cluster L2, 1.24 mm2)",
          "labelZh": "With L2 (L形 +1/4 小核簇 L2, 1.24 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.538,
              0.525
            ],
            [
              0.695,
              0.525
            ],
            [
              0.695,
              0.58
            ],
            [
              0.665,
              0.58
            ],
            [
              0.665,
              0.648
            ],
            [
              0.538,
              0.648
            ]
          ],
          "label": "With L3/SLC (+SLC Share, 1.58 mm2)",
          "labelZh": "With L3/SLC (+SLC 分摊, 1.58 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m4_p",
      "vendor": "Apple",
      "arch_group": "Apple M4 P-Core",
      "implementer": "Apple M4 Pro (4.51 GHz)",
      "microarch": "Apple M4 P-Core",
      "core_type": "P-Core",
      "reference_chip": "Apple M4 Pro (macOS 15.1, 16K)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2024,
      "clock_ghz": 4.51,
      "specint2017_1t": 13.7,
      "specfp2017_1t": 15.2,
      "core_power_w": 5.4,
      "area_only_l1_mm2": 2.15,
      "area_with_l2_mm2": 3.25,
      "area_with_l3_mm2": 4.0,
      "cache_config": "4MB L2/c (16MB/4) + 2.4MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal M4 165.9 mm2 N3E die shot measurement",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "10-wide decode + SME on TSMC N3E; 6.37 SPECint/mm2 Only-L1.",
      "notes_zh": "TSMC N3E 10 宽大核并集成 SME 矩阵加速，纯核面积效率 6.37 SPECint/mm2。",
      "spec2026_int": 7.95,
      "spec2026_fp": 11.29,
      "spec2006_int": 112.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_m4",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.335
            ],
            [
              0.132,
              0.335
            ],
            [
              0.132,
              0.457
            ],
            [
              0.025,
              0.457
            ]
          ],
          "label": "Only L1 (M4 P-Core #1, 2.17 mm2)",
          "labelZh": "Only L1 (M4 左侧大核 #1, 2.17 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.335
            ],
            [
              0.132,
              0.335
            ],
            [
              0.132,
              0.457
            ],
            [
              0.18,
              0.457
            ],
            [
              0.18,
              0.495
            ],
            [
              0.025,
              0.495
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 16MB P-L2 below, 3.19 mm2)",
          "labelZh": "With L2 (L形 +下方 1/4 16MB 共享 L2, 3.19 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.335
            ],
            [
              0.132,
              0.335
            ],
            [
              0.132,
              0.457
            ],
            [
              0.215,
              0.457
            ],
            [
              0.215,
              0.515
            ],
            [
              0.025,
              0.515
            ]
          ],
          "label": "With L3/SLC (+SLC Share, 4.05 mm2)",
          "labelZh": "With L3/SLC (+SLC 分摊, 4.05 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m4_e",
      "vendor": "Apple",
      "arch_group": "Apple M4 E-Core",
      "implementer": "Apple M4 Pro (E-Core @ 2.59 GHz)",
      "microarch": "Apple M4 E-Core",
      "core_type": "E-Core",
      "reference_chip": "Apple M4 Pro (E-core)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2024,
      "clock_ghz": 2.59,
      "specint2017_1t": 5.16,
      "specfp2017_1t": 5.65,
      "core_power_w": 0.85,
      "area_only_l1_mm2": 0.82,
      "area_with_l2_mm2": 1.16,
      "area_with_l3_mm2": 1.5,
      "cache_config": "1MB L2/c (4MB/4) + 1MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal M4 N3E die shot measurement",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Sub-1W efficiency benchmark at 6.07 SPECint/W.",
      "notes_zh": "不到 1W 实现 5.16 分，每瓦性能高达 6.07 SPECint/W。",
      "spec2026_int": 3.2,
      "spec2026_fp": 4.08,
      "spec2006_int": 43.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_m4",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.405,
              0.305
            ],
            [
              0.492,
              0.305
            ],
            [
              0.492,
              0.368
            ],
            [
              0.405,
              0.368
            ]
          ],
          "label": "Only L1 (1x M4 E-Core in 6E Cluster, 0.82 mm2)",
          "labelZh": "Only L1 (M4 顶部 6 小核簇单核, 0.82 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.365,
              0.305
            ],
            [
              0.492,
              0.305
            ],
            [
              0.492,
              0.368
            ],
            [
              0.405,
              0.368
            ],
            [
              0.405,
              0.362
            ],
            [
              0.365,
              0.362
            ]
          ],
          "label": "With L2 (Stepped +1/6 E-Cluster L2, 1.16 mm2)",
          "labelZh": "With L2 (阶梯 +左侧 1/6 小核簇 L2, 1.16 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.365,
              0.305
            ],
            [
              0.492,
              0.305
            ],
            [
              0.492,
              0.368
            ],
            [
              0.405,
              0.368
            ],
            [
              0.405,
              0.405
            ],
            [
              0.365,
              0.405
            ]
          ],
          "label": "With L3/SLC (+SLC Share, 1.50 mm2)",
          "labelZh": "With L3/SLC (+SLC 分摊, 1.50 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m3_p",
      "vendor": "Apple",
      "arch_group": "Apple M3 P-Core",
      "implementer": "Apple M3 Pro (4.05 GHz)",
      "microarch": "Apple M3 P-Core (Everest)",
      "core_type": "P-Core",
      "reference_chip": "Apple M3 Pro (macOS 14.1, 16K)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2023,
      "clock_ghz": 4.05,
      "specint2017_1t": 11.8,
      "specfp2017_1t": 13.1,
      "core_power_w": 4.8,
      "area_only_l1_mm2": 1.82,
      "area_with_l2_mm2": 2.92,
      "area_with_l3_mm2": 3.55,
      "cache_config": "4MB L2/c (16MB/4) + 2MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal M3 146 mm2 N3B die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Compact 1.82 mm2 N3B P-core taking advantage of N3B's tighter 0.0199 um2 SRAM.",
      "notes_zh": "受益于 N3B 更致密的微缩，纯核心面积紧缩至 1.82 mm2。",
      "spec2026_int": 6.85,
      "spec2026_fp": 9.4,
      "spec2006_int": 95.0,
      "spec2026_source": "Geekerwan / scaled benchview",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_apple_m3",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.352
            ],
            [
              0.13,
              0.352
            ],
            [
              0.13,
              0.482
            ],
            [
              0.035,
              0.482
            ]
          ],
          "label": "Only L1 (M3 Everest P-Core #1, 1.81 mm2)",
          "labelZh": "Only L1 (M3 左侧大核 #1, 1.81 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.352
            ],
            [
              0.13,
              0.352
            ],
            [
              0.13,
              0.482
            ],
            [
              0.215,
              0.482
            ],
            [
              0.215,
              0.522
            ],
            [
              0.035,
              0.522
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 16MB P-L2 below, 2.91 mm2)",
          "labelZh": "With L2 (L形 +下方 1/4 16MB P-L2, 2.91 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.352
            ],
            [
              0.13,
              0.352
            ],
            [
              0.13,
              0.482
            ],
            [
              0.24,
              0.482
            ],
            [
              0.24,
              0.542
            ],
            [
              0.035,
              0.542
            ]
          ],
          "label": "With L3/SLC (+SLC Share, 3.59 mm2)",
          "labelZh": "With L3/SLC (+SLC 分摊, 3.59 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m2_p",
      "vendor": "Apple",
      "arch_group": "Apple M2 P-Core",
      "implementer": "Apple M2 Pro (Linux 16K)",
      "microarch": "Apple M2 P-Core (Avalanche)",
      "core_type": "P-Core",
      "reference_chip": "Apple M2 Pro (Linux 16K page)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N5P",
      "node_logic_density": 137.6,
      "year": 2023,
      "clock_ghz": 3.5,
      "specint2017_1t": 9.95,
      "specfp2017_1t": 11.2,
      "core_power_w": 4.1,
      "area_only_l1_mm2": 2.68,
      "area_with_l2_mm2": 4.08,
      "area_with_l3_mm2": 4.78,
      "cache_config": "4MB L2/c (16MB/4) + 2MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal M2 155.2 mm2 N5P die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, Linux 16K)",
      "notes_en": "N5P baseline; Linux 16K (9.95) matches macOS (10.0) closely.",
      "notes_zh": "TSMC N5P 基准，原生 Linux 16K 成绩（9.95）与 macOS（10.0）几乎一致。",
      "spec2026_int": 5.86,
      "spec2026_fp": 7.59,
      "spec2006_int": 80.5,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_apple_m2",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.33
            ],
            [
              0.158,
              0.33
            ],
            [
              0.158,
              0.458
            ],
            [
              0.025,
              0.458
            ]
          ],
          "label": "Only L1 (M2 Avalanche P-Core #1, 2.68 mm2)",
          "labelZh": "Only L1 (M2 左侧大核 #1, 2.68 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.33
            ],
            [
              0.158,
              0.33
            ],
            [
              0.158,
              0.458
            ],
            [
              0.12,
              0.458
            ],
            [
              0.12,
              0.555
            ],
            [
              0.025,
              0.555
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 16MB L2 below, 4.08 mm2)",
          "labelZh": "With L2 (L形 +下方 1/4 16MB 橙色 L2, 4.08 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.33
            ],
            [
              0.158,
              0.33
            ],
            [
              0.158,
              0.458
            ],
            [
              0.12,
              0.458
            ],
            [
              0.12,
              0.605
            ],
            [
              0.025,
              0.605
            ]
          ],
          "label": "With L3/SLC (+SLC Share, 4.78 mm2)",
          "labelZh": "With L3/SLC (+SLC 分摊, 4.78 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m1_p_linux",
      "vendor": "Apple",
      "arch_group": "Apple M1 P-Core",
      "implementer": "Apple M1 Max (Linux 4K/16K)",
      "microarch": "Apple M1 P-Core (Linux)",
      "core_type": "P-Core",
      "reference_chip": "Apple M1 Max (Linux)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N5",
      "node_logic_density": 137.6,
      "year": 2020,
      "clock_ghz": 3.23,
      "specint2017_1t": 8.4,
      "specfp2017_1t": 9.75,
      "core_power_w": 3.6,
      "area_only_l1_mm2": 2.46,
      "area_with_l2_mm2": 3.66,
      "area_with_l3_mm2": 4.36,
      "cache_config": "3MB L2/c (12MB/4) + 2MB SLC",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Fritzchens Fritz M1 poly die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, Linux)",
      "notes_en": "Linux 4K-equivalent baseline (8.40) on the exact same M1 Max hardware that scores 9.20 on macOS 16K.",
      "notes_zh": "同硬件 Linux 下得分 8.40，与 macOS 16K（9.20）直接对比可量化系统页大小影响。",
      "spec2026_int": 4.78,
      "spec2026_fp": 6.6,
      "spec2006_int": 68.5,
      "spec2026_source": "benchview M1 Max Linux / AnandTech SPEC2006",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5",
      "nm_tier": "4/5nm",
      "die_shot_slug": "apple_m1_poly",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.025,
              0.452
            ]
          ],
          "label": "Only L1 (M1 Firestorm P-Core #1, 2.46 mm2)",
          "labelZh": "Only L1 (M1 左侧 Firestorm 大核 #1, 2.46 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.145,
              0.452
            ],
            [
              0.145,
              0.545
            ],
            [
              0.025,
              0.545
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 12MB L2 below, 3.66 mm2)",
          "labelZh": "With L2 (L形 +下方 1/4 12MB 共享 L2, 3.66 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.145,
              0.452
            ],
            [
              0.145,
              0.592
            ],
            [
              0.025,
              0.592
            ]
          ],
          "label": "With L3/SLC (+2MB SLC Share, 4.36 mm2)",
          "labelZh": "With L3/SLC (+2MB SLC 分摊, 4.36 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "apple_m1_p_macos",
      "vendor": "Apple",
      "arch_group": "Apple M1 P-Core",
      "implementer": "Apple M1 Max (macOS 16K)",
      "microarch": "Apple M1 P-Core (macOS)",
      "core_type": "P-Core",
      "reference_chip": "Apple M1 Max (macOS 12.6, 16K)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N5",
      "node_logic_density": 137.6,
      "year": 2020,
      "clock_ghz": 3.23,
      "specint2017_1t": 9.2,
      "specfp2017_1t": 10.2,
      "core_power_w": 3.6,
      "area_only_l1_mm2": 2.46,
      "area_with_l2_mm2": 3.66,
      "area_with_l3_mm2": 4.36,
      "cache_config": "3MB L2/c (12MB/4) + 2MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Fritzchens Fritz M1 poly die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, macOS 16K)",
      "notes_en": "Peak M1 score on macOS 16K page (2.85/GHz), directly measured on our local M1 polysilicon die shot.",
      "notes_zh": "macOS 16K 下 M1 峰值成绩（2.85/GHz），面积基于本站 M1 多晶硅原图实测。",
      "spec2026_int": 5.06,
      "spec2026_fp": 7.0,
      "spec2006_int": 74.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026) / AnandTech",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5",
      "nm_tier": "4/5nm",
      "die_shot_slug": "apple_m1_poly",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.025,
              0.452
            ]
          ],
          "label": "Only L1 (M1 Firestorm P-Core #1, 2.46 mm2)",
          "labelZh": "Only L1 (M1 左侧 Firestorm 大核 #1, 2.46 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.145,
              0.452
            ],
            [
              0.145,
              0.545
            ],
            [
              0.025,
              0.545
            ]
          ],
          "label": "With L2 (L-Wrap +1/4 12MB L2 below, 3.66 mm2)",
          "labelZh": "With L2 (L形 +下方 1/4 12MB 共享 L2, 3.66 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.025,
              0.312
            ],
            [
              0.168,
              0.312
            ],
            [
              0.168,
              0.452
            ],
            [
              0.145,
              0.452
            ],
            [
              0.145,
              0.592
            ],
            [
              0.025,
              0.592
            ]
          ],
          "label": "With L3/SLC (+2MB SLC Share, 4.36 mm2)",
          "labelZh": "With L3/SLC (+2MB SLC 分摊, 4.36 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_c1u_d9500",
      "vendor": "ARM",
      "arch_group": "ARM C1-Ultra",
      "implementer": "MediaTek Dimensity 9500 (TSMC N3P)",
      "microarch": "ARM C1-Ultra (Dimensity 9500)",
      "core_type": "P-Core",
      "reference_chip": "Dimensity 9500 (4.21 GHz, 16M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2025,
      "clock_ghz": 4.21,
      "specint2017_1t": 13.1,
      "specfp2017_1t": 15.1,
      "core_power_w": 7.4,
      "area_only_l1_mm2": 2.4,
      "area_with_l2_mm2": 3.25,
      "area_with_l3_mm2": 4.18,
      "cache_config": "2MB L2 + 16MB L3 (N3P)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Dimensity 9500 152 mm2 N3P die shot",
      "spec_source": "Geekerwan SPECint2017 (+10% vs X925) normalized to benchview scale",
      "notes_en": "Strongest C1-Ultra physical backend (TSMC N3P @ 4.21 GHz) pushing ~13.1 SPECint; noticeably higher peak power (~7.4W) than Samsung SF2's 3.8 GHz tuning.",
      "notes_zh": "C1-Ultra 最强后端实现（联发科 TSMC N3P @ 4.21 GHz），单核冲上约 13.1，但高频峰值功耗也升至约 7.4W。",
      "spec2026_int": 7.38,
      "spec2026_fp": 10.65,
      "spec2006_int": 106.0,
      "spec2026_source": "Geekerwan C1-Ultra N3P scaled to benchview",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_mtk_d9500",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.628,
              0.4
            ],
            [
              0.765,
              0.4
            ],
            [
              0.765,
              0.517
            ],
            [
              0.628,
              0.517
            ]
          ],
          "label": "Only L1 (Dimensity 9500 C1-Ultra @4.21GHz, 2.40 mm2)",
          "labelZh": "Only L1 (天玑 9500 C1-Ultra, 2.40 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.628,
              0.332
            ],
            [
              0.72,
              0.332
            ],
            [
              0.72,
              0.4
            ],
            [
              0.765,
              0.4
            ],
            [
              0.765,
              0.517
            ],
            [
              0.628,
              0.517
            ]
          ],
          "label": "With L2 (L-Step +2MiB L2 above, 3.25 mm2)",
          "labelZh": "With L2 (L形 +上方 2MiB L2, 3.25 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.675,
              0.292
            ],
            [
              0.765,
              0.292
            ],
            [
              0.765,
              0.517
            ],
            [
              0.628,
              0.517
            ],
            [
              0.628,
              0.332
            ],
            [
              0.675,
              0.332
            ]
          ],
          "label": "With L3 (Stepped +4MiB L3 above, 4.18 mm2)",
          "labelZh": "With L3 (阶梯 +上方 4MiB L3，避开 C1-Pro)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_c1u_e2600",
      "vendor": "ARM",
      "arch_group": "ARM C1-Ultra",
      "implementer": "Samsung Exynos 2600 (SF2 2nm)",
      "microarch": "ARM C1-Ultra (Exynos 2600)",
      "core_type": "P-Core",
      "reference_chip": "Samsung Exynos 2600 (3.8 GHz, 3M L2+16M L3)",
      "isa": "ARM64",
      "foundry": "Samsung Foundry",
      "process_node": "Samsung SF2",
      "node_logic_density": 231.0,
      "year": 2026,
      "clock_ghz": 3.8,
      "specint2017_1t": 11.9,
      "specfp2017_1t": 13.6,
      "core_power_w": 5.1,
      "area_only_l1_mm2": 2.32,
      "area_with_l2_mm2": 3.3,
      "area_with_l3_mm2": 4.18,
      "cache_config": "3MB L2 + 16MB L3 + 24MB SLC",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Exynos 2600 141.2 mm2 SF2 die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-03)",
      "notes_en": "First commercial 2nm GAA mobile backend (Samsung SF2 @ 3.8 GHz): achieves superb 3.13 SPECint/GHz IPC with 3 MB private L2 at lower 5.1W power.",
      "notes_zh": "首款商用三星 2nm SF2 后端实现（3.8 GHz），3 MB L2 带来极高的 3.13/GHz IPC，且功耗控制在 5.1W。",
      "spec2026_int": 6.72,
      "spec2026_fp": 9.65,
      "spec2006_int": 96.5,
      "spec2026_source": "benchview / Geekerwan SF2 3.8 GHz",
      "node_sram_density": 33.5,
      "process_link_query": "Samsung SF2",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_samsung_e2600",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.78,
              0.368
            ],
            [
              0.915,
              0.368
            ],
            [
              0.915,
              0.495
            ],
            [
              0.78,
              0.495
            ]
          ],
          "label": "Only L1 (Exynos 2600 C1-Ultra @3.8GHz, 2.32 mm2)",
          "labelZh": "Only L1 (Exynos 2600 C1-Ultra, 2.32 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.78,
              0.312
            ],
            [
              0.915,
              0.312
            ],
            [
              0.915,
              0.495
            ],
            [
              0.78,
              0.495
            ]
          ],
          "label": "With L2 (+3MiB Private L2 above, 3.30 mm2)",
          "labelZh": "With L2 (+正上方 3MiB L2, 3.30 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.78,
              0.242
            ],
            [
              0.855,
              0.242
            ],
            [
              0.855,
              0.312
            ],
            [
              0.915,
              0.312
            ],
            [
              0.915,
              0.495
            ],
            [
              0.78,
              0.495
            ]
          ],
          "label": "With L3 (L-Step +4MiB L3 Share above, 4.18 mm2)",
          "labelZh": "With L3 (L形 +正上方 L3 分摊, 4.18 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x925_gb10_16m",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X925",
      "implementer": "NVIDIA GB10 (16MB L3 Cluster)",
      "microarch": "ARM Cortex-X925 (GB10 16M L3)",
      "core_type": "P-Core",
      "reference_chip": "NVIDIA GB10 (3.9 GHz, 2M L2+16M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2025,
      "clock_ghz": 3.9,
      "specint2017_1t": 12.0,
      "specfp2017_1t": 13.8,
      "core_power_w": 5.6,
      "area_only_l1_mm2": 2.48,
      "area_with_l2_mm2": 3.22,
      "area_with_l3_mm2": 4.15,
      "cache_config": "2MB L2 + 16MB L3 (2.67MB/c)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal GB10 & Dimensity 9400 N3E die shots",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Peak measured X925 backend (3.08/GHz on 4K Linux!). Outperforms GB10's own 8MB-L3 cluster (+8.1%) and Xiaomi O1 sustained (+23%).",
      "notes_zh": "实测最强 Cortex-X925 后端与缓存配置（4K Linux 下达 3.08/GHz），比同芯片 8MB L3 簇高 8.1%。",
      "spec2026_int": 6.67,
      "spec2026_fp": 9.74,
      "spec2006_int": 77.2,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, ARMv9.2 SVE)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_nvidia_gb10",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.057,
              0.06
            ],
            [
              0.129,
              0.06
            ],
            [
              0.129,
              0.179
            ],
            [
              0.057,
              0.179
            ]
          ],
          "label": "Only L1 (1x GB10 X925 #1 @3.9GHz, 2.48 mm2)",
          "labelZh": "Only L1 (GB10 单颗 X925 #1, 2.48 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.057,
              0.06
            ],
            [
              0.129,
              0.06
            ],
            [
              0.129,
              0.222
            ],
            [
              0.057,
              0.222
            ]
          ],
          "label": "With L2 (+2MB L2 below, 3.22 mm2)",
          "labelZh": "With L2 (+下方 2MB L2, 3.22 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.057,
              0.06
            ],
            [
              0.129,
              0.06
            ],
            [
              0.129,
              0.2
            ],
            [
              0.168,
              0.2
            ],
            [
              0.168,
              0.268
            ],
            [
              0.129,
              0.268
            ],
            [
              0.129,
              0.222
            ],
            [
              0.057,
              0.222
            ]
          ],
          "label": "With L3 (L-Wrap +16MiB L3 Share, 4.15 mm2)",
          "labelZh": "With L3 (L形 +右侧 16MiB L3 分摊, 4.15 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x925_gb10_8m",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X925",
      "implementer": "NVIDIA GB10 (8MB L3 Cluster)",
      "microarch": "ARM Cortex-X925 (GB10 8M L3)",
      "core_type": "P-Core",
      "reference_chip": "NVIDIA GB10 (3.9 GHz, 2M L2+8M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2025,
      "clock_ghz": 3.9,
      "specint2017_1t": 11.1,
      "specfp2017_1t": 12.8,
      "core_power_w": 5.4,
      "area_only_l1_mm2": 2.48,
      "area_with_l2_mm2": 3.22,
      "area_with_l3_mm2": 3.68,
      "cache_config": "2MB L2 + 8MB L3 (1.33MB/c)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal GB10 N3E die shot (8MB L3 cluster)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Controlled cache experiment on the EXACT same GB10 die: cutting L3 from 16 MB to 8 MB saves 0.47 mm2/core but slashes SPECint from 12.0 to 11.1 (-7.5% IPC)!",
      "notes_zh": "同一颗 GB10 芯片内的完美缓存对照：L3 从 16 MB 减半至 8 MB 虽省下 0.47 mm2/核，但 SPECint 直接从 12.0 跌至 11.1（-7.5%）！",
      "spec2026_int": 6.23,
      "spec2026_fp": 8.75,
      "spec2006_int": 72.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, 8M L3)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_nvidia_gb10",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.058,
              0.783
            ],
            [
              0.128,
              0.783
            ],
            [
              0.128,
              0.903
            ],
            [
              0.058,
              0.903
            ]
          ],
          "label": "Only L1 (1x GB10 X925 #8 8M Cluster, 2.48 mm2)",
          "labelZh": "Only L1 (GB10 8M 簇单颗 X925 #8, 2.48 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.058,
              0.742
            ],
            [
              0.128,
              0.742
            ],
            [
              0.128,
              0.903
            ],
            [
              0.058,
              0.903
            ]
          ],
          "label": "With L2 (+2MB L2 above, 3.22 mm2)",
          "labelZh": "With L2 (+上方 2MB L2, 3.22 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.058,
              0.742
            ],
            [
              0.128,
              0.742
            ],
            [
              0.128,
              0.715
            ],
            [
              0.166,
              0.715
            ],
            [
              0.166,
              0.783
            ],
            [
              0.128,
              0.783
            ],
            [
              0.128,
              0.903
            ],
            [
              0.058,
              0.903
            ]
          ],
          "label": "With L3 (L-Wrap +8MiB L3 Share, 3.68 mm2)",
          "labelZh": "With L3 (L形 +右侧 8MiB L3 分摊, 3.68 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x925_xring_o1",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X925",
      "implementer": "Xiaomi XRING O1 (3.4 GHz sust.)",
      "microarch": "ARM Cortex-X925 (Xiaomi O1)",
      "core_type": "P-Core",
      "reference_chip": "Xiaomi XRING O1 (3.4 GHz sustained, 2M L2+16M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2025,
      "clock_ghz": 3.4,
      "specint2017_1t": 9.77,
      "specfp2017_1t": 11.2,
      "core_power_w": 4.2,
      "area_only_l1_mm2": 2.52,
      "area_with_l2_mm2": 3.26,
      "area_with_l3_mm2": 4.18,
      "cache_config": "2MB L2 + 16MB L3 (Mobile)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Xiaomi XRING O1 109 mm2 N3E die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-05)",
      "notes_en": "Xiaomi's mobile physical backend (2.87/GHz sustained at 3.4 GHz vs GB10's 3.08/GHz): shows how mobile memory latency & backend tuning separate identical ARM IP by >20% in raw score.",
      "notes_zh": "小米玄戒 O1 移动端后端（3.4 GHz 持续稳频，2.87/GHz）：直观说明同为 X925 IP，不同厂商物理后端与访存子系统可带来显著性能差异。",
      "spec2026_int": 5.55,
      "spec2026_fp": 8.05,
      "spec2006_int": 68.1,
      "spec2026_source": "benchview O1 3.4 GHz sustained Linux",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_xiaomi_xring_o1",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "Only L1 (XRING O1 X925 #1, 2.52 mm2)",
          "labelZh": "Only L1 (玄戒 O1 X925 #1, 2.52 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.265
            ],
            [
              0.435,
              0.265
            ],
            [
              0.435,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "With L2 (Stepped +2MiB L2 above, 3.26 mm2)",
          "labelZh": "With L2 (阶梯 +上方 2MiB L2，避开 128KiB 杂项缓存)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.212
            ],
            [
              0.472,
              0.212
            ],
            [
              0.472,
              0.265
            ],
            [
              0.435,
              0.265
            ],
            [
              0.435,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "With L3 (+16MiB L3 Share above, 4.18 mm2)",
          "labelZh": "With L3 (+上方 16MiB L3 分摊, 4.18 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x925_d9400",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X925",
      "implementer": "MediaTek Dimensity 9400 (3.63 GHz)",
      "microarch": "ARM Cortex-X925 (Dimensity 9400)",
      "core_type": "P-Core",
      "reference_chip": "Dimensity 9400 (3.63 GHz, 2M L2+12M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2024,
      "clock_ghz": 3.63,
      "specint2017_1t": 10.65,
      "specfp2017_1t": 12.1,
      "core_power_w": 5.3,
      "area_only_l1_mm2": 2.48,
      "area_with_l2_mm2": 3.22,
      "area_with_l3_mm2": 4.02,
      "cache_config": "2MB L2 + 12MB L3 + 10MB SLC",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Dimensity 9400 150 mm2 N3E die shot",
      "spec_source": "Geekerwan / public Dimensity 9400 SPECint2017 scaled",
      "notes_en": "MediaTek's 3.63 GHz mobile X925 backend (12 MB L3 + 10 MB SLC) sitting right between Xiaomi O1 sustained and desktop GB10.",
      "notes_zh": "天玑 9400 移动端 3.63 GHz 后端（12 MB L3 + 10 MB SLC），性能介于玄戒 O1 稳频版与桌面级 GB10 之间。",
      "spec2026_int": 6.02,
      "spec2026_fp": 8.65,
      "spec2006_int": 71.8,
      "spec2026_source": "Geekerwan D9400 3.63 GHz mobile",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_mtk_d9400",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.648,
              0.355
            ],
            [
              0.798,
              0.355
            ],
            [
              0.798,
              0.468
            ],
            [
              0.648,
              0.468
            ]
          ],
          "label": "Only L1 (Dimensity 9400 X925 @3.62GHz, 2.48 mm2)",
          "labelZh": "Only L1 (天玑 9400 X925, 2.48 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.648,
              0.295
            ],
            [
              0.75,
              0.295
            ],
            [
              0.75,
              0.355
            ],
            [
              0.798,
              0.355
            ],
            [
              0.798,
              0.468
            ],
            [
              0.648,
              0.468
            ]
          ],
          "label": "With L2 (L-Step +2MiB L2 above, 3.22 mm2)",
          "labelZh": "With L2 (L形 +上方 2MiB L2, 3.22 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.665,
              0.24
            ],
            [
              0.75,
              0.24
            ],
            [
              0.75,
              0.355
            ],
            [
              0.798,
              0.355
            ],
            [
              0.798,
              0.468
            ],
            [
              0.648,
              0.468
            ],
            [
              0.648,
              0.295
            ],
            [
              0.665,
              0.295
            ]
          ],
          "label": "With L3 (Stepped +3MiB L3 above, 4.02 mm2)",
          "labelZh": "With L3 (阶梯 +上方 3MiB L3，避开 SLC)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_c1pro_e2600",
      "vendor": "ARM",
      "arch_group": "ARM C1-Pro",
      "implementer": "Samsung Exynos 2600 (SF2)",
      "microarch": "ARM C1-Pro (Exynos 2600)",
      "core_type": "E-Core",
      "reference_chip": "Exynos 2600 (C1-Pro @ 3.2 GHz)",
      "isa": "ARM64",
      "foundry": "Samsung Foundry",
      "process_node": "Samsung SF2",
      "node_logic_density": 231.0,
      "year": 2026,
      "clock_ghz": 3.2,
      "specint2017_1t": 7.16,
      "specfp2017_1t": 8.0,
      "core_power_w": 2.1,
      "area_only_l1_mm2": 0.96,
      "area_with_l2_mm2": 1.38,
      "area_with_l3_mm2": 1.85,
      "cache_config": "1MB L2 + 16MB L3 share",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal Exynos 2600 SF2 die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-03)",
      "notes_en": "Compact 2nm middle/efficiency core hitting 2.24 SPECint/GHz and 7.46 SPECint/mm2 Only-L1.",
      "notes_zh": "2nm 中小核实现 2.24/GHz 与 7.46 SPECint/mm2 纯核面积效率。",
      "spec2026_int": 4.1,
      "spec2026_fp": 5.35,
      "spec2006_int": 56.0,
      "spec2026_source": "benchview Exynos 2600 C1-Pro",
      "node_sram_density": 33.5,
      "process_link_query": "Samsung SF2",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_samsung_e2600",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.46,
              0.345
            ],
            [
              0.538,
              0.345
            ],
            [
              0.538,
              0.442
            ],
            [
              0.46,
              0.442
            ]
          ],
          "label": "Only L1 (Exynos 2600 C1-Pro #1 @3.25GHz, 0.96 mm2)",
          "labelZh": "Only L1 (Exynos 2600 C1-Pro #1, 0.96 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.46,
              0.315
            ],
            [
              0.538,
              0.315
            ],
            [
              0.538,
              0.442
            ],
            [
              0.46,
              0.442
            ]
          ],
          "label": "With L2 (+1MiB L2 above, 1.38 mm2)",
          "labelZh": "With L2 (+上方 1MiB L2, 1.38 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.49,
              0.265
            ],
            [
              0.555,
              0.265
            ],
            [
              0.555,
              0.315
            ],
            [
              0.538,
              0.315
            ],
            [
              0.538,
              0.442
            ],
            [
              0.46,
              0.442
            ],
            [
              0.46,
              0.315
            ],
            [
              0.49,
              0.315
            ]
          ],
          "label": "With L3 (Stepped +1/10 L3 Share, 1.85 mm2)",
          "labelZh": "With L3 (阶梯 +上方 1/10 L3 分摊, 1.85 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x4_e2400",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X4",
      "implementer": "Samsung Exynos 2400 (SF4)",
      "microarch": "ARM Cortex-X4 (Exynos 2400)",
      "core_type": "P-Core",
      "reference_chip": "Exynos 2400 (3.21 GHz, 2M L2+8M L3)",
      "isa": "ARM64",
      "foundry": "Samsung Foundry",
      "process_node": "Samsung SF4",
      "node_logic_density": 136.5,
      "year": 2023,
      "clock_ghz": 3.21,
      "specint2017_1t": 8.2,
      "specfp2017_1t": 9.4,
      "core_power_w": 4.3,
      "area_only_l1_mm2": 1.24,
      "area_with_l2_mm2": 2.02,
      "area_with_l3_mm2": 2.68,
      "cache_config": "2MB L2 + 8MB L3",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Exynos 2400 SF4 die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Remarkably compact 1.24 mm2 core logic on 4nm-class silicon (6.61 SPECint/mm2 Only-L1).",
      "notes_zh": "4nm 工艺上极度紧凑的 1.24 mm2 大核，纯核面积效率达 6.61 SPECint/mm2。",
      "spec2026_int": 4.72,
      "spec2026_fp": 6.2,
      "spec2006_int": 63.0,
      "spec2026_source": "benchview / Geekerwan X4",
      "node_sram_density": 25.6,
      "process_link_query": "Samsung 4LPE",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_samsung_e2400",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.25,
              0.512
            ],
            [
              0.358,
              0.512
            ],
            [
              0.358,
              0.595
            ],
            [
              0.25,
              0.595
            ]
          ],
          "label": "Only L1 (Exynos 2400 Cortex-X4 @3.2GHz, 1.24 mm2)",
          "labelZh": "Only L1 (Exynos 2400 紫色 X4 大核, 1.24 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.275,
              0.45
            ],
            [
              0.37,
              0.45
            ],
            [
              0.37,
              0.512
            ],
            [
              0.358,
              0.512
            ],
            [
              0.358,
              0.595
            ],
            [
              0.25,
              0.595
            ],
            [
              0.25,
              0.512
            ],
            [
              0.275,
              0.512
            ]
          ],
          "label": "With L2 (Stepped +2MiB L2 above, 2.02 mm2)",
          "labelZh": "With L2 (阶梯 +正上方 2MiB L2, 2.02 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.265,
              0.395
            ],
            [
              0.35,
              0.395
            ],
            [
              0.35,
              0.45
            ],
            [
              0.37,
              0.45
            ],
            [
              0.37,
              0.512
            ],
            [
              0.358,
              0.512
            ],
            [
              0.358,
              0.595
            ],
            [
              0.25,
              0.595
            ],
            [
              0.25,
              0.512
            ],
            [
              0.275,
              0.512
            ],
            [
              0.275,
              0.45
            ],
            [
              0.265,
              0.45
            ]
          ],
          "label": "With L3 (+L3 Cache 4*2MiB Share, 2.68 mm2)",
          "labelZh": "With L3 (+上方 8MiB L3 分摊, 2.68 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_a725_gb10_16m",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-A725",
      "implementer": "NVIDIA GB10 (16MB L3)",
      "microarch": "ARM Cortex-A725 (GB10 16M L3)",
      "core_type": "E-Core",
      "reference_chip": "NVIDIA GB10 (A725 @ 2.8 GHz, 16M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2025,
      "clock_ghz": 2.8,
      "specint2017_1t": 6.06,
      "specfp2017_1t": 6.7,
      "core_power_w": 1.6,
      "area_only_l1_mm2": 0.86,
      "area_with_l2_mm2": 1.12,
      "area_with_l3_mm2": 1.65,
      "cache_config": "512KB L2 + 16MB L3",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Kurnal NVIDIA GB10 S-Die (Cortex A725 #3 @2.8GHz + 1MB L2 + 16MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Compact N3E middle core delivering 2.16/GHz and 7.05 SPECint/mm2 Only-L1.",
      "notes_zh": "紧凑型 N3E 中核，纯核面积效率达 7.05 SPECint/mm2。",
      "spec2026_int": 3.34,
      "spec2026_fp": 4.28,
      "spec2006_int": 47.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, ARMv9.2 SVE)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_nvidia_gb10",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.13,
              0.412
            ],
            [
              0.164,
              0.412
            ],
            [
              0.164,
              0.478
            ],
            [
              0.13,
              0.478
            ]
          ],
          "label": "Only L1 (GB10 Cortex-A725 #3 @2.8GHz, 0.86 mm2)",
          "labelZh": "Only L1 (GB10 中左 A725 #3, 0.86 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.13,
              0.39
            ],
            [
              0.164,
              0.39
            ],
            [
              0.164,
              0.478
            ],
            [
              0.13,
              0.478
            ]
          ],
          "label": "With L2 (+1MB L2 above, 1.12 mm2)",
          "labelZh": "With L2 (+正上方 1MB L2, 1.12 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.13,
              0.31
            ],
            [
              0.164,
              0.31
            ],
            [
              0.164,
              0.478
            ],
            [
              0.13,
              0.478
            ]
          ],
          "label": "With L3 (+16MB L3 Share above, 1.66 mm2)",
          "labelZh": "With L3 (+上方 16MB L3 分摊, 1.66 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_v3ae_thor",
      "vendor": "ARM",
      "arch_group": "ARM Neoverse V3AE",
      "implementer": "NVIDIA Drive Thor (4N @ 2.6 GHz)",
      "microarch": "ARM Neoverse V3AE (Thor)",
      "core_type": "P-Core",
      "reference_chip": "NVIDIA Thor (2.6 GHz, 1M L2+16M SLC)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC 4N",
      "node_logic_density": 146.0,
      "year": 2025,
      "clock_ghz": 2.6,
      "specint2017_1t": 6.8,
      "specfp2017_1t": 8.2,
      "core_power_w": 3.4,
      "area_only_l1_mm2": 2.1,
      "area_with_l2_mm2": 2.85,
      "area_with_l3_mm2": 3.7,
      "cache_config": "1MB L2 + 16MB SLC (No L3)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal NVIDIA Thor die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Automotive safety-rated Neoverse V3AE running conservative 2.6 GHz clocks without dedicated L3 (2.62/GHz).",
      "notes_zh": "车规级 Neoverse V3AE，运行在保守 2.6 GHz 且无独立 L3（2.62/GHz）。",
      "spec2026_int": 3.85,
      "spec2026_fp": 5.4,
      "spec2006_int": 53.0,
      "spec2026_source": "benchview Thor V3AE",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_nvidia_thor",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.665,
              0.365
            ],
            [
              0.712,
              0.365
            ],
            [
              0.712,
              0.442
            ],
            [
              0.665,
              0.442
            ]
          ],
          "label": "Only L1 (Thor 14C Neoverse V3AE #1, 2.10 mm2)",
          "labelZh": "Only L1 (Thor 右侧 14 核 V3AE 单核, 2.10 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.665,
              0.338
            ],
            [
              0.712,
              0.338
            ],
            [
              0.712,
              0.442
            ],
            [
              0.665,
              0.442
            ]
          ],
          "label": "With L2 (+Orange 1MB L2 above, 2.85 mm2)",
          "labelZh": "With L2 (+上方橙色 1MB L2, 2.85 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.665,
              0.308
            ],
            [
              0.712,
              0.308
            ],
            [
              0.712,
              0.442
            ],
            [
              0.665,
              0.442
            ]
          ],
          "label": "With L3/SLC (+L3 Slice above, 3.70 mm2)",
          "labelZh": "With L3/SLC (+上方 L3 切片, 3.70 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5_9800x3d_oc",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5 (3D V-Cache)",
      "implementer": "Ryzen 7 9800X3D @ 5.7 GHz (96MB L3)",
      "microarch": "AMD Zen 5 3D V-Cache (9800X3D OC)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 7 9800X3D @ 5.7 GHz (96MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 5.7,
      "specint2017_1t": 13.8,
      "specfp2017_1t": 16.9,
      "core_power_w": 16.2,
      "area_only_l1_mm2": 3.02,
      "area_with_l2_mm2": 3.88,
      "area_with_l3_mm2": 9.82,
      "cache_config": "1MB L2 + 12MB/c L3 (64MB 3D stack)",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Zen 5 70.6 mm2 CCD + 36 mm2 3D V-Cache die (+4.5 mm2/core silicon)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Peak x86 1T score (13.8 @ 5.7 GHz, 2.42/GHz = +9.5% IPC over 9950X!). Notice how counting the 3D-stacked 64 MB L3 die inflates With-L3 silicon to 9.82 mm2/core.",
      "notes_zh": "桌面 x86 单核巅峰（5.7 GHz 达 13.8 分，IPC 比 9950X 高 9.5%！）；计入下方 3D 堆叠 64 MB L3 硅片后 With-L3 升至 9.82 mm2/核。",
      "spec2026_int": 7.82,
      "spec2026_fp": 12.1,
      "spec2006_int": 116.0,
      "spec2026_source": "Scaled from 9950X SPECrate2026 + X3D delta",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_zen5_ccd",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.688,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.688,
              0.341
            ]
          ],
          "label": "Only L1 (Zen 5 Core #5, 3.02 mm2)",
          "labelZh": "Only L1 (Zen 5 核心 #5, 3.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.618,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.618,
              0.341
            ]
          ],
          "label": "With L2 (+1MB L2, 3.88 mm2)",
          "labelZh": "With L2 (+1MB L2, 3.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.502,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.502,
              0.341
            ]
          ],
          "label": "With Base L3 (+3D V-Cache below = 9.82 mm2)",
          "labelZh": "含基础 L3 (+下方 3D 堆叠 L3 = 9.82 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5_9800x3d_stock",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5 (3D V-Cache)",
      "implementer": "Ryzen 7 9800X3D Stock (5.2 GHz)",
      "microarch": "AMD Zen 5 3D V-Cache (9800X3D Stock)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 7 9800X3D Stock (5.2 GHz, 96MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 5.2,
      "specint2017_1t": 12.5,
      "specfp2017_1t": 15.6,
      "core_power_w": 13.0,
      "area_only_l1_mm2": 3.02,
      "area_with_l2_mm2": 3.88,
      "area_with_l3_mm2": 9.82,
      "cache_config": "1MB L2 + 12MB/c L3 (3D V-Cache)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Zen 5 CCD + 3D V-Cache die",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Matches 5.7 GHz 9950X at 500 MHz lower clock (2.40/GHz) thanks to 96 MB L3.",
      "notes_zh": "凭 96 MB 巨型 L3 在低 500 MHz 频率下几乎追平 5.7 GHz 9950X（2.40/GHz）。",
      "spec2026_int": 7.12,
      "spec2026_fp": 11.15,
      "spec2006_int": 106.0,
      "spec2026_source": "Scaled from 9950X SPECrate2026",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_zen5_ccd",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.688,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.688,
              0.341
            ]
          ],
          "label": "Only L1 (Zen 5 Core #5, 3.02 mm2)",
          "labelZh": "Only L1 (Zen 5 核心 #5, 3.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.618,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.618,
              0.341
            ]
          ],
          "label": "With L2 (+1MB L2, 3.88 mm2)",
          "labelZh": "With L2 (+1MB L2, 3.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.502,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.502,
              0.341
            ]
          ],
          "label": "With Base L3 (+3D V-Cache below = 9.82 mm2)",
          "labelZh": "含基础 L3 (+下方 3D 堆叠 L3 = 9.82 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5_9950x",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5",
      "implementer": "Ryzen 9 9950X (32MB L3 Desktop)",
      "microarch": "AMD Zen 5 (9950X 32M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 9 9950X (5.7 GHz, 32MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 5.7,
      "specint2017_1t": 12.6,
      "specfp2017_1t": 15.8,
      "core_power_w": 15.5,
      "area_only_l1_mm2": 3.02,
      "area_with_l2_mm2": 3.88,
      "area_with_l3_mm2": 5.32,
      "cache_config": "1MB L2 + 4MB/c L3 (32MB/8)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Fritzchens Fritz Poly + Kurnal 9900XCPU Granite Ridge Zen 5 CCD (TSMC N4P, 70.6 mm2, 32 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Best non-X3D Zen 5 representative (2.21/GHz). Iso-node normalized from N4P to N3E, Only-L1 shrinks to ~2.05 mm2, rivaling Apple M4!",
      "notes_zh": "非 X3D 最强 Zen 5 代表（2.21/GHz）；同工艺归一化至 N3E 后纯核等效 2.05 mm2，面积效率直追 Apple M4。",
      "spec2026_int": 7.25,
      "spec2026_fp": 11.45,
      "spec2006_int": 107.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, AVX512)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_zen5_ccd",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.688,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.688,
              0.341
            ]
          ],
          "label": "Only L1 (Zen 5 Core #5, 3.02 mm2)",
          "labelZh": "Only L1 (Zen 5 核心 #5, 3.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.618,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.618,
              0.341
            ]
          ],
          "label": "With L2 (+1MB L2, 3.88 mm2)",
          "labelZh": "With L2 (+1MB L2, 3.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.502,
              0.165
            ],
            [
              0.935,
              0.165
            ],
            [
              0.935,
              0.341
            ],
            [
              0.502,
              0.341
            ]
          ],
          "label": "With L3 (+4MB/c L3, 5.32 mm2)",
          "labelZh": "With L3 (+4MB/核 L3, 5.32 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5_strix_halo",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5",
      "implementer": "AI Max+ 395 Strix Halo (32MB L3)",
      "microarch": "AMD Zen 5 (Strix Halo 32M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen AI Max+ 395 (5.1 GHz, 32MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2025,
      "clock_ghz": 5.1,
      "specint2017_1t": 10.6,
      "specfp2017_1t": 13.6,
      "core_power_w": 11.2,
      "area_only_l1_mm2": 3.02,
      "area_with_l2_mm2": 3.88,
      "area_with_l3_mm2": 5.32,
      "cache_config": "1MB L2 + 4MB/c L3 (256b LPDDR5X)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Strix Halo Zen 5 CCD (LYHalo-CPU-Die, TSMC N4P, 32 MB L3 + Fan-Out IFOP)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-04)",
      "notes_en": "Mobile workstation Zen 5 CCD keeping full 32 MB L3 (2.08/GHz) paired with 256-bit LPDDR5X.",
      "notes_zh": "保留完整 32 MB L3 与 256-bit LPDDR5X 的移动端工作站芯片（2.08/GHz），显著强于 16 MB L3 轻薄本版本。",
      "spec2026_int": 6.08,
      "spec2026_fp": 9.73,
      "spec2006_int": 91.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, AVX512)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_strix_halo_cpu",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.7,
              0.136
            ],
            [
              0.934,
              0.136
            ],
            [
              0.934,
              0.332
            ],
            [
              0.7,
              0.332
            ]
          ],
          "label": "Only L1 (Strix Halo Zen 5 #5, 3.02 mm2)",
          "labelZh": "Only L1 (Strix Halo Zen 5 #5, 3.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.616,
              0.136
            ],
            [
              0.934,
              0.136
            ],
            [
              0.934,
              0.332
            ],
            [
              0.616,
              0.332
            ]
          ],
          "label": "With L2 (+1MB L2, 3.88 mm2)",
          "labelZh": "With L2 (+1MB L2, 3.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.502,
              0.136
            ],
            [
              0.934,
              0.136
            ],
            [
              0.934,
              0.332
            ],
            [
              0.502,
              0.332
            ]
          ],
          "label": "With L3 (+4MB/c L3, 5.32 mm2)",
          "labelZh": "With L3 (+4MB/核 L3, 5.32 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5_hx370",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5",
      "implementer": "AI 9 HX 370 Strix Point (16MB L3)",
      "microarch": "AMD Zen 5 (HX 370 16M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen AI 9 HX 370 (5.1 GHz, 16MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 5.1,
      "specint2017_1t": 9.9,
      "specfp2017_1t": 12.2,
      "core_power_w": 10.5,
      "area_only_l1_mm2": 3.02,
      "area_with_l2_mm2": 3.88,
      "area_with_l3_mm2": 5.2,
      "cache_config": "1MB L2 + 16MB L3 / 4P",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Strix Point Monolithic APU (12.06x18.71 mm = 225.6 mm2, TSMC N4P, 16 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Same 5.1 GHz clock as Strix Halo, but cutting CCX L3 from 32 MB to 16 MB drops SPECint from 10.6 to 9.90 (-6.6% IPC!).",
      "notes_zh": "与 Strix Halo 同为 5.1 GHz，但 L3 从 32 MB 砍半至 16 MB 导致 SPECint 从 10.6 跌至 9.90（-6.6% IPC）。",
      "spec2026_int": 5.75,
      "spec2026_fp": 8.95,
      "spec2006_int": 86.0,
      "spec2026_source": "benchview AI 7 PRO 350 / HX 370",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_strix_point",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.735,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.735,
              0.135
            ]
          ],
          "label": "Only L1 (1x Strix Point Zen 5 P-Core #1, 3.02 mm2)",
          "labelZh": "Only L1 (Strix Point 右上单颗 Zen 5 大核, 3.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.69,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.69,
              0.135
            ]
          ],
          "label": "With L2 (+1MB L2 left, 3.88 mm2)",
          "labelZh": "With L2 (+左侧 1MB L2, 3.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.615,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.615,
              0.135
            ]
          ],
          "label": "With L3 (+1/4 of 16MB L3, 5.20 mm2)",
          "labelZh": "With L3 (+左侧 1/4 16MB L3, 5.20 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5c_h350",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5c",
      "implementer": "Ryzen 7 H 350 Krackan (3.5 GHz)",
      "microarch": "AMD Zen 5c (H 350 @ 3.5 GHz)",
      "core_type": "E-Core",
      "reference_chip": "Ryzen 7 H 350 (Zen 5c @ 3.5 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2025,
      "clock_ghz": 3.5,
      "specint2017_1t": 7.42,
      "specfp2017_1t": 9.3,
      "core_power_w": 3.6,
      "area_only_l1_mm2": 1.58,
      "area_with_l2_mm2": 2.22,
      "area_with_l3_mm2": 2.75,
      "cache_config": "1MB L2 (HD) + 8MB L3 / 4c",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal Strix Point / Krackan N4P Monolithic APU (8x Zen 5c HD cores + 8 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Best measured Zen 5c config (2.12/GHz with 2 MB L3/core on DDR5-5600), beating HX 370's 1 MB/c Zen 5c by +13%!",
      "notes_zh": "实测最强 Zen 5c 配置（2.12/GHz，DDR5-5600 + 每核 2 MB L3），比 HX 370 上的 Zen 5c 快 13%。",
      "spec2026_int": 4.33,
      "spec2026_fp": 6.57,
      "spec2006_int": 63.5,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, AI 7 PRO 350 E)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_strix_point",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.235,
              0.055
            ],
            [
              0.235,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "Only L1 (1x Strix Point Zen 5c E-Core, 1.58 mm2)",
          "labelZh": "Only L1 (Strix Point 左上单颗 Zen 5c 小核, 1.58 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.27,
              0.055
            ],
            [
              0.27,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "With L2 (+1MB HD L2 right, 2.22 mm2)",
          "labelZh": "With L2 (+右侧 1MB HD L2, 2.22 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.3,
              0.055
            ],
            [
              0.3,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "With L3 (+1/8 of 8MB L3, 2.62-2.75 mm2)",
          "labelZh": "With L3 (+右侧 1/8 8MB L3, 2.62-2.75 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen5c_hx370",
      "vendor": "AMD",
      "arch_group": "AMD Zen 5c",
      "implementer": "AI 9 HX 370 Strix (3.3 GHz, 8M/8c)",
      "microarch": "AMD Zen 5c (HX 370 @ 3.3 GHz)",
      "core_type": "E-Core",
      "reference_chip": "Ryzen AI 9 HX 370 (Zen 5c @ 3.3 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4P",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 3.3,
      "specint2017_1t": 6.58,
      "specfp2017_1t": 8.45,
      "core_power_w": 3.2,
      "area_only_l1_mm2": 1.58,
      "area_with_l2_mm2": 2.22,
      "area_with_l3_mm2": 2.62,
      "cache_config": "1MB L2 (HD) + 8MB L3 / 8c",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Strix Point Monolithic APU (12.06x18.71 mm = 225.6 mm2, 8x Zen 5c cluster)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "8 Zen 5c cores sharing an 8 MB L3 (1 MB/core) in ultra-compact 2.62 mm2 With-L3 footprint.",
      "notes_zh": "8 颗 Zen 5c 共享 8 MB L3，含 L3 总面积压低至 2.62 mm2。",
      "spec2026_int": 3.92,
      "spec2026_fp": 5.95,
      "spec2006_int": 57.5,
      "spec2026_source": "Scaled from AI 7 PRO 350 E",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4P",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_strix_point",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.235,
              0.055
            ],
            [
              0.235,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "Only L1 (1x Strix Point Zen 5c E-Core, 1.58 mm2)",
          "labelZh": "Only L1 (Strix Point 左上单颗 Zen 5c 小核, 1.58 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.27,
              0.055
            ],
            [
              0.27,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "With L2 (+1MB HD L2 right, 2.22 mm2)",
          "labelZh": "With L2 (+右侧 1MB HD L2, 2.22 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.145,
              0.055
            ],
            [
              0.3,
              0.055
            ],
            [
              0.3,
              0.135
            ],
            [
              0.145,
              0.135
            ]
          ],
          "label": "With L3 (+1/8 of 8MB L3, 2.62-2.75 mm2)",
          "labelZh": "With L3 (+右侧 1/8 8MB L3, 2.62-2.75 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen4_7950x",
      "vendor": "AMD",
      "arch_group": "AMD Zen 4",
      "implementer": "Ryzen 9 7950X3D non-X3D (32MB L3)",
      "microarch": "AMD Zen 4 (Desktop 32M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 9 7950X3D (non-X3D CCD @ 5.7 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N5",
      "node_logic_density": 137.6,
      "year": 2022,
      "clock_ghz": 5.7,
      "specint2017_1t": 11.6,
      "specfp2017_1t": 13.8,
      "core_power_w": 16.5,
      "area_only_l1_mm2": 2.62,
      "area_with_l2_mm2": 3.84,
      "area_with_l3_mm2": 5.28,
      "cache_config": "1MB L2 + 4MB/c L3 (32MB/8)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "AMD Official Raphael/Genoa Zen 4 CCD (TSMC N5, 71 mm2 CCD, 3.84 mm2 With-L2) + Kurnal Zen4-cpu-die",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "AMD officially confirmed 3.84 mm2 With-L2 on TSMC N5.",
      "notes_zh": "AMD 官方公布含 1 MB L2 面积 3.84 mm2（TSMC N5），32 MB L3 桌面基准。",
      "spec2026_int": 6.18,
      "spec2026_fp": 8.45,
      "spec2006_int": 98.0,
      "spec2026_source": "David Huang benchview.hjc.im (7945HX3D non-X3D 5.89 @ 5.4 GHz scaled to 5.7)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_zen4_ccd",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.73,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.73,
              0.34
            ]
          ],
          "label": "Only L1 (Raphael Zen 4 CCD, 2.62 mm2)",
          "labelZh": "Only L1 (Zen 4 CCD 核心, 2.62 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.638,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.638,
              0.34
            ]
          ],
          "label": "With L2 (AMD Official 3.84 mm2)",
          "labelZh": "With L2 (AMD 官方 3.84 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.524,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.524,
              0.34
            ]
          ],
          "label": "With L3 (+4MB/c L3, 5.28 mm2)",
          "labelZh": "With L3 (+4MB/核 L3, 5.28 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen4_7950x3d",
      "vendor": "AMD",
      "arch_group": "AMD Zen 4",
      "implementer": "Ryzen 9 7950X3D X3D (96MB L3)",
      "microarch": "AMD Zen 4 (3D V-Cache 5.2 GHz)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 9 7950X3D (X3D CCD @ 5.2 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N5",
      "node_logic_density": 137.6,
      "year": 2023,
      "clock_ghz": 5.2,
      "specint2017_1t": 11.5,
      "specfp2017_1t": 13.9,
      "core_power_w": 13.5,
      "area_only_l1_mm2": 2.62,
      "area_with_l2_mm2": 3.84,
      "area_with_l3_mm2": 9.78,
      "cache_config": "1MB L2 + 12MB/c L3 (3D V-Cache)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Zen 4 CCD + 36 mm2 3D V-Cache stack",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "+8.6% IPC lift (2.21 vs 2.04/GHz) from 3D V-Cache offsets the 500 MHz lower frequency.",
      "notes_zh": "3D V-Cache 带来 +8.6% IPC 增幅（2.21 vs 2.04/GHz），几乎抵消 500 MHz 降频。",
      "spec2026_int": 5.88,
      "spec2026_fp": 7.95,
      "spec2006_int": 97.5,
      "spec2026_source": "David Huang benchview.hjc.im (7945HX3D X3D 5.58 @ 4.9 GHz)",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_zen4_ccd",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.73,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.73,
              0.34
            ]
          ],
          "label": "Only L1 (Raphael Zen 4 CCD, 2.62 mm2)",
          "labelZh": "Only L1 (Zen 4 CCD 核心, 2.62 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.638,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.638,
              0.34
            ]
          ],
          "label": "With L2 (AMD Official 3.84 mm2)",
          "labelZh": "With L2 (AMD 官方 3.84 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.524,
              0.167
            ],
            [
              0.948,
              0.167
            ],
            [
              0.948,
              0.34
            ],
            [
              0.524,
              0.34
            ]
          ],
          "label": "With L3 (+4MB/c L3, 5.28 mm2)",
          "labelZh": "With L3 (+4MB/核 L3, 5.28 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen4_8700g",
      "vendor": "AMD",
      "arch_group": "AMD Zen 4",
      "implementer": "Ryzen 7 8700G Phoenix (16MB L3)",
      "microarch": "AMD Zen 4 (8700G 16M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 7 8700G (5.1 GHz, 16MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N4",
      "node_logic_density": 146.0,
      "year": 2024,
      "clock_ghz": 5.1,
      "specint2017_1t": 9.65,
      "specfp2017_1t": 11.7,
      "core_power_w": 11.5,
      "area_only_l1_mm2": 2.55,
      "area_with_l2_mm2": 3.72,
      "area_with_l3_mm2": 4.44,
      "cache_config": "1MB L2 + 2MB/c L3 (16MB/8)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Phoenix 1 Monolithic APU (TSMC N4, 15.91x11.11 mm = 176.8 mm2, 16 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
      "notes_en": "Desktop Phoenix APU with half the L3 (16 MB) drops IPC from 2.04 to 1.89/GHz (-7.3%).",
      "notes_zh": "L3 减半至 16 MB 的桌面 Phoenix APU，IPC 从 2.04 降至 1.89/GHz（-7.3%）。",
      "spec2026_int": 5.25,
      "spec2026_fp": 7.15,
      "spec2006_int": 82.0,
      "spec2026_source": "benchview Phoenix 16M L3",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N4",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_phoenix1",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.225,
              0.055
            ],
            [
              0.405,
              0.055
            ],
            [
              0.405,
              0.135
            ],
            [
              0.225,
              0.135
            ]
          ],
          "label": "Only L1 (1x Phoenix 1 Zen 4 #1, 2.55 mm2)",
          "labelZh": "Only L1 (Phoenix 1 单颗 Zen 4 #1, 2.55 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.225,
              0.055
            ],
            [
              0.475,
              0.055
            ],
            [
              0.475,
              0.135
            ],
            [
              0.225,
              0.135
            ]
          ],
          "label": "With L2 (+1MB L2 right, 3.72 mm2)",
          "labelZh": "With L2 (+右侧 1MB L2, 3.72 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.225,
              0.055
            ],
            [
              0.545,
              0.055
            ],
            [
              0.545,
              0.135
            ],
            [
              0.225,
              0.135
            ]
          ],
          "label": "With L3 (+1/8 of 16MB L3, 4.44 mm2)",
          "labelZh": "With L3 (+中央 1/8 16MB L3, 4.44 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen4c_phoenix2",
      "vendor": "AMD",
      "arch_group": "AMD Zen 4c",
      "implementer": "AMD Zen 4c (TSMC N5/N4 Compact E-Core)",
      "microarch": "AMD Zen 4c (E-Core)",
      "core_type": "E-Core",
      "reference_chip": "Ryzen Z1 / Phoenix2 (Zen 4c @ 3.3 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N5",
      "node_logic_density": 137.6,
      "year": 2023,
      "clock_ghz": 3.3,
      "specint2017_1t": 6.1,
      "specfp2017_1t": 7.5,
      "core_power_w": 3.4,
      "area_only_l1_mm2": 1.54,
      "area_with_l2_mm2": 2.48,
      "area_with_l3_mm2": 3.22,
      "cache_config": "1MB L2 (HD) + 2MB/c L3",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "AMD ISSCC/Hot Chips Bergamo Zen 4c CCD (TSMC N5: 2.48 mm2 With-L2, -35% vs Zen 4) + Kurnal Phoenix 2 (TSMC N4, 9.06x15.01 mm = 136 mm2 APU die shot)",
      "spec_source": "Public Zen 4c SPECint2017 measurements",
      "notes_en": "Dual-verified Zen 4c source: AMD officially disclosed 2.48 mm2 With-L2 on Bergamo N5 Zen 4c CCD (-35.4% vs 3.84 mm2 Zen 4), cross-verified on Kurnal's Phoenix 2 N4 die shot (4 compact Zen 4c cores stacked on the upper-right opposite 2 full Zen 4 cores on the upper-left).",
      "notes_zh": "双源核验 Zen 4c 面积：AMD 官方在 ISSCC/Hot Chips 公布 Bergamo N5 Zen 4c CCD 含 L2 为 2.48 mm2（比 Zen 4 缩减 35.4%），并经 Kurnal Phoenix 2 N4 实拍图（右侧上方紧凑堆叠的 4 颗 Zen 4c，正对左侧 2 颗 Zen 4）交叉印证。",
      "spec2026_int": 3.45,
      "spec2026_fp": 4.85,
      "spec2006_int": 52.0,
      "spec2026_source": "Scaled from Zen 4c",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N5",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_amd_phoenix2",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.765,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.765,
              0.135
            ]
          ],
          "label": "Only L1 (1x Phoenix 2 Zen 4c E-Core, 1.54 mm2)",
          "labelZh": "Only L1 (Phoenix 2 右上单颗 Zen 4c 小核, 1.54 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.678,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.678,
              0.135
            ]
          ],
          "label": "With L2 (+1MB L2 left, 2.48 mm2)",
          "labelZh": "With L2 (+左侧 1MB L2, 官方 2.48 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.608,
              0.055
            ],
            [
              0.905,
              0.055
            ],
            [
              0.905,
              0.135
            ],
            [
              0.608,
              0.135
            ]
          ],
          "label": "With L3 (+1/6 of 16MB L3, 3.22 mm2)",
          "labelZh": "With L3 (+左侧 1/6 共享 L3, 3.22 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen3_5950x",
      "vendor": "AMD",
      "arch_group": "AMD Zen 3",
      "implementer": "Ryzen 9 5950X (32MB L3)",
      "microarch": "AMD Zen 3 (5950X 32M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 9 5950X (4.9 GHz, 32MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N7",
      "node_logic_density": 91.2,
      "year": 2020,
      "clock_ghz": 4.9,
      "specint2017_1t": 9.15,
      "specfp2017_1t": 11.1,
      "core_power_w": 14.8,
      "area_only_l1_mm2": 2.86,
      "area_with_l2_mm2": 3.72,
      "area_with_l3_mm2": 6.08,
      "cache_config": "512KB L2 + 4MB/c L3 (32MB/8)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "AMD Vermeer Zen 3 CCD (80.7 mm2, 32 MB L3) + Kurnal Cezanne N7 APU (12.91x13.91 mm)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Unified 8-core 32 MB L3 on TSMC N7 (1.87/GHz).",
      "notes_zh": "TSMC N7 统一 8 核 32 MB L3 基准（1.87/GHz）。",
      "spec2026_int": 4.95,
      "spec2026_fp": 6.75,
      "spec2006_int": 84.5,
      "spec2026_source": "AnandTech SPEC2006 / benchview Zen 3",
      "node_sram_density": 25.0,
      "process_link_query": "TSMC N7",
      "nm_tier": "7nm",
      "die_shot_slug": "kurnal_amd_cezanne",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.258,
              0.055
            ],
            [
              0.258,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "Only L1 (1x Cezanne Zen 3 Core, 2.86 mm2)",
          "labelZh": "Only L1 (Cezanne 左上单颗 Zen 3, 2.86 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.308,
              0.055
            ],
            [
              0.308,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "With L2 (+512KB L2 right, 3.72 mm2)",
          "labelZh": "With L2 (+右侧 512KB L2, 3.72 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.41,
              0.055
            ],
            [
              0.41,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "With L3 (+1/8 Unified L3 Share)",
          "labelZh": "With L3 (+中央 1/8 统一 L3 分摊)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen3_5800x3d",
      "vendor": "AMD",
      "arch_group": "AMD Zen 3",
      "implementer": "Ryzen 7 5800X3D (96MB L3)",
      "microarch": "AMD Zen 3 (5800X3D 96M L3)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 7 5800X3D (4.5 GHz, 96MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N7",
      "node_logic_density": 91.2,
      "year": 2022,
      "clock_ghz": 4.5,
      "specint2017_1t": 9.11,
      "specfp2017_1t": 11.2,
      "core_power_w": 12.2,
      "area_only_l1_mm2": 2.86,
      "area_with_l2_mm2": 3.72,
      "area_with_l3_mm2": 10.6,
      "cache_config": "512KB L2 + 12MB/c L3 (3D V-Cache)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Vermeer CCD + 36 mm2 7nm 3D V-Cache",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "First 3D V-Cache CPU boosts Zen 3 IPC +8.4% (2.02 vs 1.87/GHz).",
      "notes_zh": "初代 3D V-Cache 将 Zen 3 IPC 推高 8.4%（2.02 vs 1.87/GHz）。",
      "spec2026_int": 4.92,
      "spec2026_fp": 6.8,
      "spec2006_int": 84.0,
      "spec2026_source": "AnandTech / benchview 5800X3D",
      "node_sram_density": 25.0,
      "process_link_query": "TSMC N7",
      "nm_tier": "7nm",
      "die_shot_slug": "kurnal_amd_cezanne",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.258,
              0.055
            ],
            [
              0.258,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "Only L1 (1x Cezanne Zen 3 Core, 2.86 mm2)",
          "labelZh": "Only L1 (Cezanne 左上单颗 Zen 3, 2.86 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.308,
              0.055
            ],
            [
              0.308,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "With L2 (+512KB L2 right, 3.72 mm2)",
          "labelZh": "With L2 (+右侧 512KB L2, 3.72 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.1,
              0.055
            ],
            [
              0.41,
              0.055
            ],
            [
              0.41,
              0.155
            ],
            [
              0.1,
              0.155
            ]
          ],
          "label": "With L3 (+1/8 Unified L3 Share)",
          "labelZh": "With L3 (+中央 1/8 统一 L3 分摊)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen2_3600",
      "vendor": "AMD",
      "arch_group": "AMD Zen 2",
      "implementer": "Ryzen 5 3600 (32MB L3 Desktop)",
      "microarch": "AMD Zen 2 (3600 16M/CCX)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 5 3600 (4.2 GHz, 16M/CCX)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N7",
      "node_logic_density": 91.2,
      "year": 2019,
      "clock_ghz": 4.2,
      "specint2017_1t": 6.57,
      "specfp2017_1t": 8.2,
      "core_power_w": 11.2,
      "area_only_l1_mm2": 2.35,
      "area_with_l2_mm2": 3.13,
      "area_with_l3_mm2": 5.56,
      "cache_config": "512KB L2 + 4MB/c L3",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Fritzchens Fritz Matisse Zen 2 CCD IR (TSMC N7, 74 mm2, 32 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Directly measured from our local Zen 2 CCD IR die shot; 4 MB L3/core nearly doubles core size.",
      "notes_zh": "基于本站 Zen 2 CCD 红外原图实测，4 MB L3/核令单核总面积几乎翻倍。",
      "spec2026_int": 3.65,
      "spec2026_fp": 5.05,
      "spec2006_int": 64.5,
      "spec2026_source": "AnandTech SPEC2006 / benchview Zen 2",
      "node_sram_density": 25.0,
      "process_link_query": "TSMC N7",
      "nm_tier": "7nm",
      "die_shot_slug": "amd_zen2_matisse_ccd_ir",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.11
            ],
            [
              0.22,
              0.11
            ],
            [
              0.22,
              0.285
            ],
            [
              0.205,
              0.285
            ],
            [
              0.205,
              0.3
            ],
            [
              0.045,
              0.3
            ]
          ],
          "label": "Only L1 (Matisse CCD Zen 2, 2.35 mm2)",
          "labelZh": "Only L1 (Matisse CCD Zen 2, 2.35 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.11
            ],
            [
              0.285,
              0.11
            ],
            [
              0.285,
              0.3
            ],
            [
              0.045,
              0.3
            ]
          ],
          "label": "With L2 (+512KB L2, 3.13 mm2)",
          "labelZh": "With L2 (+512KB L2, 3.13 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.11
            ],
            [
              0.455,
              0.11
            ],
            [
              0.455,
              0.3
            ],
            [
              0.045,
              0.3
            ]
          ],
          "label": "With L3 (+4MB/c L3, 5.56 mm2)",
          "labelZh": "With L3 (+4MB/核 L3, 5.56 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen2_steamdeck",
      "vendor": "AMD",
      "arch_group": "AMD Zen 2",
      "implementer": "Steam Deck Aerith (4MB L3)",
      "microarch": "AMD Zen 2 (Steam Deck 4M L3)",
      "core_type": "P-Core",
      "reference_chip": "Steam Deck (3.5 GHz, 4MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N7",
      "node_logic_density": 91.2,
      "year": 2022,
      "clock_ghz": 3.5,
      "specint2017_1t": 4.9,
      "specfp2017_1t": 6.1,
      "core_power_w": 4.2,
      "area_only_l1_mm2": 2.35,
      "area_with_l2_mm2": 3.13,
      "area_with_l3_mm2": 3.74,
      "cache_config": "512KB L2 + 1MB/c L3 (4MB/4)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Fritzchens Fritz Steam Deck Aerith APU (TSMC N7, 4 MB L3)",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "4x smaller L3 (4 MB vs 16 MB/CCX) cuts IPC from 1.56 to 1.40/GHz (-10.5%) while saving 1.82 mm2/core.",
      "notes_zh": "基于本站 Steam Deck 原图：L3 缩减至 1/4（4 MB），省下 1.82 mm2/核但 IPC 降低 10.5%。",
      "spec2026_int": 2.75,
      "spec2026_fp": 3.75,
      "spec2006_int": 48.0,
      "spec2026_source": "benchview Steam Deck",
      "node_sram_density": 25.0,
      "process_link_query": "TSMC N7",
      "nm_tier": "7nm",
      "die_shot_slug": "steamdeck_aerith",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.016,
              0.198
            ],
            [
              0.12,
              0.198
            ],
            [
              0.12,
              0.33
            ],
            [
              0.016,
              0.33
            ]
          ],
          "label": "Only L1 (Aerith Zen 2 Core #1 in 4C CCX, 2.35 mm2)",
          "labelZh": "Only L1 (Aerith 左侧 4 核 CCX Zen 2 #1, 2.35 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.016,
              0.198
            ],
            [
              0.12,
              0.198
            ],
            [
              0.12,
              0.372
            ],
            [
              0.016,
              0.372
            ]
          ],
          "label": "With L2 (+512KB L2 below, 3.13 mm2)",
          "labelZh": "With L2 (+下方 512KB L2, 3.13 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.016,
              0.198
            ],
            [
              0.12,
              0.198
            ],
            [
              0.12,
              0.406
            ],
            [
              0.016,
              0.406
            ]
          ],
          "label": "With L3 (+1/4 of 4MB L3 below, 3.74 mm2)",
          "labelZh": "With L3 (+下方 1/4 4MB L3, 3.74 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_lion_270k_plus",
      "vendor": "Intel",
      "arch_group": "Intel Lion Cove",
      "implementer": "Core Ultra 7 270K Plus (36MB L3)",
      "microarch": "Intel Lion Cove (270K Plus)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra 7 270K Plus (5.5 GHz, 36MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2025,
      "clock_ghz": 5.5,
      "specint2017_1t": 11.6,
      "specfp2017_1t": 14.5,
      "core_power_w": 16.0,
      "area_only_l1_mm2": 3.43,
      "area_with_l2_mm2": 4.53,
      "area_with_l3_mm2": 5.52,
      "cache_config": "3MB L2 + 3MB/c L3 (Arrow Lake Refresh)",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal Arrow Lake 117.4 mm2 N3B Compute Tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026)",
      "notes_en": "Best measured Lion Cove desktop implementation (2.11/GHz), recovering ~4.5% IPC over original 265K via faster fabric/L3.",
      "notes_zh": "实测最强 Lion Cove 桌面实现（2.11/GHz），凭借更优总线下行延迟与 36 MB L3 较 265K 提升 4.5%。",
      "spec2026_int": 7.09,
      "spec2026_fp": 9.25,
      "spec2006_int": 103.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.22
            ],
            [
              0.105,
              0.22
            ],
            [
              0.105,
              0.335
            ],
            [
              0.062,
              0.335
            ],
            [
              0.062,
              0.22
            ],
            [
              0.017,
              0.22
            ]
          ],
          "label": "Only L1 (T-Core around Split 2x1.5MB L2$, 3.43 mm2)",
          "labelZh": "Only L1 (绕开底角双 1.5MB L2 的 T 形纯核, 3.43 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.017,
              0.335
            ]
          ],
          "label": "With L2 (+Split 3MB Private L2$, 4.53 mm2)",
          "labelZh": "With L2 (+内嵌双 1.5MB 共 3MB L2, 4.53 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.088,
              0.335
            ],
            [
              0.088,
              0.465
            ],
            [
              0.017,
              0.465
            ]
          ],
          "label": "With L3 (L-Step +1x 3MB L3 Ring Stop, 5.52 mm2)",
          "labelZh": "With L3 (L形 +下方 3MB L3 环切片, 5.52 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_lion_265k",
      "vendor": "Intel",
      "arch_group": "Intel Lion Cove",
      "implementer": "Core Ultra 7 265K (30MB L3)",
      "microarch": "Intel Lion Cove (265K)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra 7 265K (5.5 GHz, 30MB L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2024,
      "clock_ghz": 5.5,
      "specint2017_1t": 11.1,
      "specfp2017_1t": 13.9,
      "core_power_w": 16.0,
      "area_only_l1_mm2": 3.43,
      "area_with_l2_mm2": 4.53,
      "area_with_l3_mm2": 5.52,
      "cache_config": "3MB L2 + 3MB/c L3 (Arrow Lake-S)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Arrow Lake N3B Compute Tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Original Arrow Lake-S launch tuning (2.02/GHz) impacted by off-tile DRAM latency.",
      "notes_zh": "首发版 Arrow Lake-S（2.02/GHz），跨 Tile 内存延迟拖累了部分 SPECint 表现。",
      "spec2026_int": 6.8,
      "spec2026_fp": 8.9,
      "spec2006_int": 99.0,
      "spec2026_source": "benchview Arrow Lake-S",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.22
            ],
            [
              0.105,
              0.22
            ],
            [
              0.105,
              0.335
            ],
            [
              0.062,
              0.335
            ],
            [
              0.062,
              0.22
            ],
            [
              0.017,
              0.22
            ]
          ],
          "label": "Only L1 (T-Core around Split 2x1.5MB L2$, 3.43 mm2)",
          "labelZh": "Only L1 (绕开底角双 1.5MB L2 的 T 形纯核, 3.43 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.017,
              0.335
            ]
          ],
          "label": "With L2 (+Split 3MB Private L2$, 4.53 mm2)",
          "labelZh": "With L2 (+内嵌双 1.5MB 共 3MB L2, 4.53 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.088,
              0.335
            ],
            [
              0.088,
              0.465
            ],
            [
              0.017,
              0.465
            ]
          ],
          "label": "With L3 (L-Step +1x 3MB L3 Ring Stop, 5.52 mm2)",
          "labelZh": "With L3 (L形 +下方 3MB L3 环切片, 5.52 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_lion_258v",
      "vendor": "Intel",
      "arch_group": "Intel Lion Cove",
      "implementer": "Core Ultra 7 258V Lunar Lake (2.5M L2)",
      "microarch": "Intel Lion Cove (Lunar Lake 258V)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra 7 258V (4.8 GHz, 2.5M L2+12M L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2024,
      "clock_ghz": 4.8,
      "specint2017_1t": 9.46,
      "specfp2017_1t": 11.8,
      "core_power_w": 8.2,
      "area_only_l1_mm2": 3.43,
      "area_with_l2_mm2": 4.35,
      "area_with_l3_mm2": 5.34,
      "cache_config": "2.5MB L2 + 12MB L3 (On-Pkg LPDDR5X)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal & Fritzchens Fritz Lunar Lake N3B die shots",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Mobile Lunar Lake trims L2 to 2.5 MB and slashes power nearly in half (8.2W vs 16W) while keeping 1.97/GHz.",
      "notes_zh": "移动端 Lunar Lake 将 L2 缩为 2.5 MB、单核功耗近乎腰斩（8.2W），同时保持 1.97/GHz。",
      "spec2026_int": 5.82,
      "spec2026_fp": 7.55,
      "spec2006_int": 85.0,
      "spec2026_source": "benchview Lunar Lake 258V",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_lunar_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.014,
              0.078
            ],
            [
              0.138,
              0.078
            ],
            [
              0.138,
              0.242
            ],
            [
              0.088,
              0.242
            ],
            [
              0.088,
              0.34
            ],
            [
              0.056,
              0.34
            ],
            [
              0.056,
              0.242
            ],
            [
              0.014,
              0.242
            ]
          ],
          "label": "Only L1 (T-Core around Split 2x1.25MB L2$, 3.43 mm2)",
          "labelZh": "Only L1 (左侧 Lion Cove T形纯核，绕开双 1.25MB L2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.014,
              0.078
            ],
            [
              0.138,
              0.078
            ],
            [
              0.138,
              0.34
            ],
            [
              0.014,
              0.34
            ]
          ],
          "label": "With L2 (+Split 2.5MB Private L2$, 4.35 mm2)",
          "labelZh": "With L2 (+底部双 1.25MB 共 2.5MB L2, 4.35 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.014,
              0.078
            ],
            [
              0.138,
              0.078
            ],
            [
              0.138,
              0.34
            ],
            [
              0.072,
              0.34
            ],
            [
              0.072,
              0.48
            ],
            [
              0.022,
              0.48
            ],
            [
              0.022,
              0.34
            ],
            [
              0.014,
              0.34
            ]
          ],
          "label": "With L3 (Stepped +3MB L3$ Ring Stop below, 5.34 mm2)",
          "labelZh": "With L3 (阶梯 +正下方 3MB L3 环切片, 5.34 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_skymont_270k_plus",
      "vendor": "Intel",
      "arch_group": "Intel Skymont",
      "implementer": "Core Ultra 7 270K Plus (4.7 GHz + L3)",
      "microarch": "Intel Skymont (270K Plus E)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra 7 270K Plus (E-core @ 4.7 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2025,
      "clock_ghz": 4.7,
      "specint2017_1t": 9.4,
      "specfp2017_1t": 11.1,
      "core_power_w": 4.8,
      "area_only_l1_mm2": 1.1,
      "area_with_l2_mm2": 1.73,
      "area_with_l3_mm2": 2.02,
      "cache_config": "1MB L2/c (4MB/4) + 0.75MB L3/c",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal Arrow Lake N3B Compute Tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026)",
      "notes_en": "Area-efficiency monster! Hits 9.40 SPECint (2.00/GHz!) inside 1.10 mm2 Only-L1 = 8.55 SPECint/mm2 (#1 in the entire dataset!).",
      "notes_zh": "全库面积效率之王！在 1.10 mm2 纯核内跑出 9.40 分（2.00/GHz），纯核效率达 8.55 SPECint/mm2！",
      "spec2026_int": 5.22,
      "spec2026_fp": 6.73,
      "spec2006_int": 79.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.148
            ],
            [
              0.18,
              0.148
            ]
          ],
          "label": "Only L1 (Top-Left Skymont E-Core #1, 1.10 mm2)",
          "labelZh": "Only L1 (簇左上单颗 Skymont 小核, 1.10 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L2 (+1/4 Middle 4MB L2$ below, 1.73 mm2)",
          "labelZh": "With L2 (+中央 1/4 4MB 共享 L2, 1.73 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.445
            ],
            [
              0.236,
              0.445
            ],
            [
              0.236,
              0.34
            ],
            [
              0.255,
              0.34
            ],
            [
              0.255,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L3 (C-Bridge along Seam +1/4 L3 Ring Stop, 2.02 mm2)",
          "labelZh": "With L3 (沿中缝绕开下核 +1/4 L3 切片, 2.02 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_skymont_265k",
      "vendor": "Intel",
      "arch_group": "Intel Skymont",
      "implementer": "Core Ultra 7 265K (4.6 GHz + L3)",
      "microarch": "Intel Skymont (265K E)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra 7 265K (E-core @ 4.6 GHz)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2024,
      "clock_ghz": 4.6,
      "specint2017_1t": 8.95,
      "specfp2017_1t": 10.6,
      "core_power_w": 4.6,
      "area_only_l1_mm2": 1.1,
      "area_with_l2_mm2": 1.73,
      "area_with_l3_mm2": 2.02,
      "cache_config": "1MB L2/c + 0.75MB L3/c",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Arrow Lake N3B Compute Tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Arrow Lake-S launch E-core scoring 8.95 SPECint (8.14 SPECint/mm2 Only-L1).",
      "notes_zh": "首发版 265K 小核，纯核面积效率高达 8.14 SPECint/mm2。",
      "spec2026_int": 4.98,
      "spec2026_fp": 6.42,
      "spec2006_int": 75.5,
      "spec2026_source": "benchview 265K E-core",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.148
            ],
            [
              0.18,
              0.148
            ]
          ],
          "label": "Only L1 (Top-Left Skymont E-Core #1, 1.10 mm2)",
          "labelZh": "Only L1 (簇左上单颗 Skymont 小核, 1.10 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L2 (+1/4 Middle 4MB L2$ below, 1.73 mm2)",
          "labelZh": "With L2 (+中央 1/4 4MB 共享 L2, 1.73 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.445
            ],
            [
              0.236,
              0.445
            ],
            [
              0.236,
              0.34
            ],
            [
              0.255,
              0.34
            ],
            [
              0.255,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L3 (C-Bridge along Seam +1/4 L3 Ring Stop, 2.02 mm2)",
          "labelZh": "With L3 (沿中缝绕开下核 +1/4 L3 切片, 2.02 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_skymont_258v_lpe",
      "vendor": "Intel",
      "arch_group": "Intel Skymont",
      "implementer": "Lunar Lake 258V LP-E (No L3!)",
      "microarch": "Intel Skymont LP-E (258V No L3)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra 7 258V (LP E-core @ 3.7 GHz, No L3)",
      "isa": "x86_64",
      "foundry": "TSMC",
      "process_node": "TSMC N3B",
      "node_logic_density": 220.0,
      "year": 2024,
      "clock_ghz": 3.7,
      "specint2017_1t": 6.38,
      "specfp2017_1t": 7.5,
      "core_power_w": 2.1,
      "area_only_l1_mm2": 1.1,
      "area_with_l2_mm2": 1.73,
      "area_with_l3_mm2": 1.73,
      "cache_config": "1MB L2/c (4MB/4), NO L3",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Lunar Lake N3B Compute Tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Identical Skymont microarchitecture without L3 access: IPC drops from 2.00 to 1.72/GHz (-14%) while power drops to 2.1W!",
      "notes_zh": "同为 Skymont 核心但无 L3 缓存（With L3 = With L2 = 1.73 mm2）：IPC 从 2.00 降至 1.72/GHz（-14%），换取 2.1W 极低功耗。",
      "spec2026_int": 3.6,
      "spec2026_fp": 4.65,
      "spec2006_int": 54.0,
      "spec2026_source": "benchview 258V LP-E",
      "node_sram_density": 33.55,
      "process_link_query": "TSMC N3B",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_intel_lunar_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.438
            ],
            [
              0.378,
              0.438
            ],
            [
              0.378,
              0.546
            ],
            [
              0.305,
              0.546
            ]
          ],
          "label": "Only L1 (Skymont LP-E #1 in Center Cluster, 1.10 mm2)",
          "labelZh": "Only L1 (中左 Skymont LP-E 簇单核, 1.10 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.305,
              0.438
            ],
            [
              0.38,
              0.438
            ],
            [
              0.38,
              0.602
            ],
            [
              0.305,
              0.602
            ]
          ],
          "label": "With L2 = With L3 (+1/4 4MB Shared L2$, No L3! 1.72 mm2)",
          "labelZh": "With L2 = With L3 (+下方 1/4 4MB L2，无 L3! 1.72 mm2)",
          "color": "#38bdf8"
        }
      ]
    },
    {
      "core_id": "intel_cougar_358h",
      "vendor": "Intel",
      "arch_group": "Intel Cougar Cove",
      "implementer": "Panther Lake 358H (LPDDR5X-8533)",
      "microarch": "Intel Cougar Cove (358H 18A)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra X7 358H (Intel 18A, 4.8 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 18A",
      "node_logic_density": 184.2,
      "year": 2026,
      "clock_ghz": 4.8,
      "specint2017_1t": 10.3,
      "specfp2017_1t": 12.1,
      "core_power_w": 11.5,
      "area_only_l1_mm2": 3.18,
      "area_with_l2_mm2": 4.08,
      "area_with_l3_mm2": 5.02,
      "cache_config": "2.5MB L2 + 3MB/c L3 (LPDDR5X)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Intel 18A RibbonFET + PowerVia scaled estimate",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
      "notes_en": "First HVM Intel 18A (RibbonFET + PowerVia) P-core delivering 2.15 SPECint/GHz on LPDDR5X-8533.",
      "notes_zh": "首款量产 Intel 18A 大核（Panther Lake 358H），LPDDR5X-8533 下 IPC 达 2.15/GHz。",
      "spec2026_int": 6.55,
      "spec2026_fp": 8.28,
      "spec2006_int": 93.0,
      "spec2026_source": "benchview Panther Lake 358H",
      "node_sram_density": 34.3,
      "process_link_query": "Intel 18A",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.22
            ],
            [
              0.105,
              0.22
            ],
            [
              0.105,
              0.335
            ],
            [
              0.062,
              0.335
            ],
            [
              0.062,
              0.22
            ],
            [
              0.017,
              0.22
            ]
          ],
          "label": "Only L1 (18A Cougar Cove T-Ref on ARL, 3.18 mm2)",
          "labelZh": "Only L1 (18A Cougar Cove T形参考, 3.18 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.017,
              0.335
            ]
          ],
          "label": "With L2 (+Private L2$ Ref, 4.08 mm2)",
          "labelZh": "With L2 (+私有 L2 参考, 4.08 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.088,
              0.335
            ],
            [
              0.088,
              0.465
            ],
            [
              0.017,
              0.465
            ]
          ],
          "label": "With L3 (L-Step +L3 Ring Slice Ref, 5.02 mm2)",
          "labelZh": "With L3 (L形 +L3 环切片参考, 5.02 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_cougar_386h",
      "vendor": "Intel",
      "arch_group": "Intel Cougar Cove",
      "implementer": "Panther Lake 386H (DDR5-5600)",
      "microarch": "Intel Cougar Cove (386H DDR5)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra 7 386H (Intel 18A, 4.9 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 18A",
      "node_logic_density": 184.2,
      "year": 2026,
      "clock_ghz": 4.9,
      "specint2017_1t": 10.0,
      "specfp2017_1t": 11.8,
      "core_power_w": 12.0,
      "area_only_l1_mm2": 3.18,
      "area_with_l2_mm2": 4.08,
      "area_with_l3_mm2": 5.02,
      "cache_config": "2.5MB L2 + 3MB/c L3 (DDR5-5600)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Intel 18A scaled estimate",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
      "notes_en": "Same 18A Cougar Cove core on DDR5-5600 SO-DIMM trails LPDDR5X-8533 358H by ~5% in IPC (2.04 vs 2.15/GHz).",
      "notes_zh": "同为 18A Cougar Cove，但受限于插槽 DDR5-5600 延迟与带宽，IPC 较 358H 低约 5%。",
      "spec2026_int": 6.34,
      "spec2026_fp": 8.0,
      "spec2006_int": 90.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, Ultra 9 386H)",
      "node_sram_density": 34.3,
      "process_link_query": "Intel 18A",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.22
            ],
            [
              0.105,
              0.22
            ],
            [
              0.105,
              0.335
            ],
            [
              0.062,
              0.335
            ],
            [
              0.062,
              0.22
            ],
            [
              0.017,
              0.22
            ]
          ],
          "label": "Only L1 (18A Cougar Cove T-Ref on ARL, 3.18 mm2)",
          "labelZh": "Only L1 (18A Cougar Cove T形参考, 3.18 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.017,
              0.335
            ]
          ],
          "label": "With L2 (+Private L2$ Ref, 4.08 mm2)",
          "labelZh": "With L2 (+私有 L2 参考, 4.08 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.017,
              0.043
            ],
            [
              0.152,
              0.043
            ],
            [
              0.152,
              0.335
            ],
            [
              0.088,
              0.335
            ],
            [
              0.088,
              0.465
            ],
            [
              0.017,
              0.465
            ]
          ],
          "label": "With L3 (L-Step +L3 Ring Slice Ref, 5.02 mm2)",
          "labelZh": "With L3 (L形 +L3 环切片参考, 5.02 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_darkmont_358h_e",
      "vendor": "Intel",
      "arch_group": "Intel Darkmont",
      "implementer": "Panther Lake 358H E-Core (w/ L3)",
      "microarch": "Intel Darkmont E-Core (358H 18A)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra X7 358H (E-core @ 3.5 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 18A",
      "node_logic_density": 184.2,
      "year": 2026,
      "clock_ghz": 3.5,
      "specint2017_1t": 7.15,
      "specfp2017_1t": 8.5,
      "core_power_w": 2.6,
      "area_only_l1_mm2": 1.02,
      "area_with_l2_mm2": 1.58,
      "area_with_l3_mm2": 1.86,
      "cache_config": "1MB L2/c + 0.75MB L3/c",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Intel 18A scaled from Skymont",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
      "notes_en": "Intel 18A evolution of Skymont hitting 2.04 SPECint/GHz at 2.6W (7.01 SPECint/mm2 Only-L1).",
      "notes_zh": "Intel 18A 工艺 Darkmont 小核，3.5 GHz 实现 2.04/GHz 与 7.01 SPECint/mm2 纯核效率。",
      "spec2026_int": 4.18,
      "spec2026_fp": 5.34,
      "spec2006_int": 62.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, Ultra 9 386H E)",
      "node_sram_density": 34.3,
      "process_link_query": "Intel 18A",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.148
            ],
            [
              0.18,
              0.148
            ]
          ],
          "label": "Only L1 (18A Darkmont Ref on ARL, 1.02 mm2)",
          "labelZh": "Only L1 (18A Darkmont 参考, 1.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L2 (+1/4 Middle Cluster L2, 1.58 mm2)",
          "labelZh": "With L2 (+中央 1/4 簇 L2, 1.58 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.445
            ],
            [
              0.236,
              0.445
            ],
            [
              0.236,
              0.34
            ],
            [
              0.255,
              0.34
            ],
            [
              0.255,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L3 (C-Bridge along Seam +1/4 L3, 1.86 mm2)",
          "labelZh": "With L3 (沿中缝绕开下核 +1/4 L3, 1.86 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_darkmont_358h_lpe",
      "vendor": "Intel",
      "arch_group": "Intel Darkmont",
      "implementer": "Panther Lake 358H LP-E (No L3)",
      "microarch": "Intel Darkmont LP-E (358H No L3)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra X7 358H (LPE @ 3.3 GHz, No L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 18A",
      "node_logic_density": 184.2,
      "year": 2026,
      "clock_ghz": 3.3,
      "specint2017_1t": 6.23,
      "specfp2017_1t": 7.3,
      "core_power_w": 1.8,
      "area_only_l1_mm2": 1.02,
      "area_with_l2_mm2": 1.58,
      "area_with_l3_mm2": 1.58,
      "cache_config": "1MB L2/c, NO L3",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Intel 18A scaled",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
      "notes_en": "L3-less LP-E island drops IPC by 7.6% (1.89 vs 2.04/GHz) while running at just 1.8W.",
      "notes_zh": "无 L3 的超低功耗岛版 Darkmont，IPC 低 7.6% 但功耗降至仅 1.8W。",
      "spec2026_int": 3.74,
      "spec2026_fp": 4.79,
      "spec2006_int": 55.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, Ultra 9 386H LP-E)",
      "node_sram_density": 34.3,
      "process_link_query": "Intel 18A",
      "nm_tier": "2nm",
      "die_shot_slug": "kurnal_intel_arrow_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.148
            ],
            [
              0.18,
              0.148
            ]
          ],
          "label": "Only L1 (18A Darkmont Ref on ARL, 1.02 mm2)",
          "labelZh": "Only L1 (18A Darkmont 参考, 1.02 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L2 (+1/4 Middle Cluster L2, 1.58 mm2)",
          "labelZh": "With L2 (+中央 1/4 簇 L2, 1.58 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.18,
              0.042
            ],
            [
              0.261,
              0.042
            ],
            [
              0.261,
              0.445
            ],
            [
              0.236,
              0.445
            ],
            [
              0.236,
              0.34
            ],
            [
              0.255,
              0.34
            ],
            [
              0.255,
              0.212
            ],
            [
              0.18,
              0.212
            ]
          ],
          "label": "With L3 (C-Bridge along Seam +1/4 L3, 1.86 mm2)",
          "labelZh": "With L3 (沿中缝绕开下核 +1/4 L3, 1.86 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_redwood_155h",
      "vendor": "Intel",
      "arch_group": "Intel Redwood Cove",
      "implementer": "Meteor Lake 155H (Intel 4)",
      "microarch": "Intel Redwood Cove (155H)",
      "core_type": "P-Core",
      "reference_chip": "Core Ultra 7 155H (4.8 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 4",
      "node_logic_density": 122.8,
      "year": 2023,
      "clock_ghz": 4.8,
      "specint2017_1t": 8.44,
      "specfp2017_1t": 10.2,
      "core_power_w": 13.8,
      "area_only_l1_mm2": 3.85,
      "area_with_l2_mm2": 5.05,
      "area_with_l3_mm2": 6.45,
      "cache_config": "2MB L2 + 3MB/c L3 (Tile DRAM latency)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Meteor Lake 68.1 mm2 Intel 4 compute tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Intel 4 shrink of Raptor Cove (-36% w/ L2), though cross-tile SoC memory latency penalized SPECint.",
      "notes_zh": "Raptor Cove 的 Intel 4 微缩版，面积缩小 36%，但跨 Tile 内存延迟拖累了 SPECint。",
      "spec2026_int": 4.88,
      "spec2026_fp": 6.55,
      "spec2006_int": 76.0,
      "spec2026_source": "benchview Meteor Lake 155H",
      "node_sram_density": 27.8,
      "process_link_query": "Intel 4",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_intel_meteor_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.058
            ],
            [
              0.38,
              0.058
            ],
            [
              0.38,
              0.158
            ],
            [
              0.232,
              0.158
            ],
            [
              0.232,
              0.422
            ],
            [
              0.015,
              0.422
            ]
          ],
          "label": "Only L1 (Gamma-Core around 2MB L2$, 3.85 mm2)",
          "labelZh": "Only L1 (倒 L 形纯核，绕开内侧 2MB L2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.058
            ],
            [
              0.38,
              0.058
            ],
            [
              0.38,
              0.422
            ],
            [
              0.015,
              0.422
            ]
          ],
          "label": "With L2 (Full Redwood Cove Top-Left + 2MB L2$, 5.05 mm2)",
          "labelZh": "With L2 (左上完整 Redwood Cove + 2MB L2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.058
            ],
            [
              0.448,
              0.058
            ],
            [
              0.448,
              0.422
            ],
            [
              0.015,
              0.422
            ]
          ],
          "label": "With L3 (+Central 3MB L3$ Slice, 6.45 mm2)",
          "labelZh": "With L3 (+中央 3MB L3 切片)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_crestmont_155h",
      "vendor": "Intel",
      "arch_group": "Intel Crestmont",
      "implementer": "Meteor Lake 155H (Intel 4)",
      "microarch": "Intel Crestmont (155H)",
      "core_type": "E-Core",
      "reference_chip": "Core Ultra 7 155H (E-core @ 3.8 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 4",
      "node_logic_density": 122.8,
      "year": 2023,
      "clock_ghz": 3.8,
      "specint2017_1t": 5.55,
      "specfp2017_1t": 6.2,
      "core_power_w": 3.5,
      "area_only_l1_mm2": 0.78,
      "area_with_l2_mm2": 1.05,
      "area_with_l3_mm2": 1.4,
      "cache_config": "512KB L2/c + 0.75MB L3/c",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Meteor Lake Intel 4 compute tile",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Ultra-tiny 0.78 mm2 Only-L1 core on Intel 4.",
      "notes_zh": "Intel 4 上极紧凑的 0.78 mm2 纯核小核。",
      "spec2026_int": 3.15,
      "spec2026_fp": 3.7,
      "spec2006_int": 49.0,
      "spec2026_source": "benchview Meteor Lake E-core",
      "node_sram_density": 27.8,
      "process_link_query": "Intel 4",
      "nm_tier": "4/5nm",
      "die_shot_slug": "kurnal_intel_meteor_compute",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.068,
              0.76
            ],
            [
              0.19,
              0.76
            ],
            [
              0.19,
              0.956
            ],
            [
              0.068,
              0.956
            ]
          ],
          "label": "Only L1 (Bottom-Left Crestmont E-Core, 0.78 mm2)",
          "labelZh": "Only L1 (左下簇单颗 Crestmont 小核)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.02,
              0.76
            ],
            [
              0.19,
              0.76
            ],
            [
              0.19,
              0.956
            ],
            [
              0.02,
              0.956
            ]
          ],
          "label": "With L2 (+Far-Left 1/4 of 2MB L2$, 1.05 mm2)",
          "labelZh": "With L2 (+最左侧 1/4 2MB L2 边带)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.02,
              0.76
            ],
            [
              0.382,
              0.76
            ],
            [
              0.382,
              0.695
            ],
            [
              0.448,
              0.695
            ],
            [
              0.448,
              0.765
            ],
            [
              0.19,
              0.765
            ],
            [
              0.19,
              0.956
            ],
            [
              0.02,
              0.956
            ]
          ],
          "label": "With L3 (Stepped +Central L3$ 1.5MB Share, 1.40 mm2)",
          "labelZh": "With L3 (阶梯 +中央 L3 切片分摊)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_raptor_13900k",
      "vendor": "Intel",
      "arch_group": "Intel Raptor Cove",
      "implementer": "Core i9-13900K (Intel 7 HP)",
      "microarch": "Intel Raptor Cove (13900K)",
      "core_type": "P-Core",
      "reference_chip": "Core i9-13900K (5.8 GHz, 36MB L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 7",
      "node_logic_density": 65.0,
      "year": 2022,
      "clock_ghz": 5.8,
      "specint2017_1t": 11.5,
      "specfp2017_1t": 13.7,
      "core_power_w": 26.5,
      "area_only_l1_mm2": 5.45,
      "area_with_l2_mm2": 7.85,
      "area_with_l3_mm2": 9.55,
      "cache_config": "2MB L2 + 3MB/c L3",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on 13900K Labelled & Kurnal die shots",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Tall HP cell library hits 5.8 GHz at the cost of 9.55 mm2 With-L3 and 26.5W 1T power.",
      "notes_zh": "高库高性能单元换取 5.8 GHz 高频，含 L3 面积达 9.55 mm2、单核峰值 26.5W。",
      "spec2026_int": 6.66,
      "spec2026_fp": 9.19,
      "spec2006_int": 101.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 21.5,
      "process_link_query": "Intel 7",
      "nm_tier": "7nm",
      "die_shot_slug": "intel_raptor_lake_13900k_labelled",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.068
            ],
            [
              0.298,
              0.068
            ],
            [
              0.298,
              0.28
            ],
            [
              0.2,
              0.28
            ]
          ],
          "label": "Only L1 (Raptor Cove P-Core #1, 5.45 mm2)",
          "labelZh": "Only L1 (Raptor Cove 大核 #1, 5.45 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.068
            ],
            [
              0.298,
              0.068
            ],
            [
              0.298,
              0.362
            ],
            [
              0.2,
              0.362
            ]
          ],
          "label": "With L2 (+2MB P-Core L2 below, 7.85 mm2)",
          "labelZh": "With L2 (+下方 2MB L2, 7.85 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.2,
              0.068
            ],
            [
              0.298,
              0.068
            ],
            [
              0.298,
              0.45
            ],
            [
              0.2,
              0.45
            ]
          ],
          "label": "With L3 (+3MB L3 Slice below, 9.55 mm2)",
          "labelZh": "With L3 (+下方 3MB L3 切片, 9.55 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_gracemont_13900k",
      "vendor": "Intel",
      "arch_group": "Intel Gracemont",
      "implementer": "Core i9-13900K (Intel 7 HD)",
      "microarch": "Intel Gracemont (13900K)",
      "core_type": "E-Core",
      "reference_chip": "Core i9-13900K (E-core @ 4.3 GHz)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 7",
      "node_logic_density": 100.0,
      "year": 2022,
      "clock_ghz": 4.3,
      "specint2017_1t": 7.3,
      "specfp2017_1t": 7.9,
      "core_power_w": 5.4,
      "area_only_l1_mm2": 1.12,
      "area_with_l2_mm2": 1.68,
      "area_with_l3_mm2": 2.12,
      "cache_config": "1MB L2/c (4MB/4) + 0.75MB L3/c",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on 13900K Labelled & Fritzchens Fritz 20x DIC",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "4 Gracemont cores + 4 MB L2 equal one Raptor Cove P-core on Intel 7.",
      "notes_zh": "4 颗 Gracemont 加 4 MB L2 面积等于 1 颗 Raptor Cove 大核。",
      "spec2026_int": 3.83,
      "spec2026_fp": 4.18,
      "spec2006_int": 62.5,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, LLVM 22)",
      "node_sram_density": 21.5,
      "process_link_query": "Intel 7",
      "nm_tier": "7nm",
      "die_shot_slug": "intel_raptor_lake_13900k_labelled",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.588,
              0.14
            ],
            [
              0.642,
              0.14
            ],
            [
              0.642,
              0.248
            ],
            [
              0.588,
              0.248
            ]
          ],
          "label": "Only L1 (1x Gracemont E-Core Top-Left, 1.12 mm2)",
          "labelZh": "Only L1 (单颗 Gracemont 小核, 1.12 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.588,
              0.104
            ],
            [
              0.642,
              0.104
            ],
            [
              0.642,
              0.248
            ],
            [
              0.588,
              0.248
            ]
          ],
          "label": "With L2 (+1/4 E-Core 4MB L2 above, 1.68 mm2)",
          "labelZh": "With L2 (+上方 1/4 4MB 小核簇 L2, 1.68 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.588,
              0.104
            ],
            [
              0.642,
              0.104
            ],
            [
              0.642,
              0.248
            ],
            [
              0.592,
              0.248
            ],
            [
              0.592,
              0.358
            ],
            [
              0.616,
              0.358
            ],
            [
              0.616,
              0.448
            ],
            [
              0.588,
              0.448
            ]
          ],
          "label": "With L3 (Stepped along Seam +1/4 L3 below, 2.12 mm2)",
          "labelZh": "With L3 (沿边缝绕开下核 +1/4 簇 L3, 2.12 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "qc_oryon3_x2_p",
      "vendor": "Qualcomm",
      "arch_group": "Qualcomm Oryon 3rd Gen",
      "implementer": "Snapdragon X2 Elite Extreme (4.7 GHz)",
      "microarch": "Qualcomm Oryon 3rd Gen P-Core",
      "core_type": "P-Core",
      "reference_chip": "Snapdragon X2 Elite Extreme (X2E94100)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2026,
      "clock_ghz": 4.7,
      "specint2017_1t": 13.0,
      "specfp2017_1t": 14.8,
      "core_power_w": 6.8,
      "area_only_l1_mm2": 1.92,
      "area_with_l2_mm2": 2.98,
      "area_with_l3_mm2": 3.66,
      "cache_config": "3MB L2/c + 2MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal SM8850 Oryon 3rd Gen N3P die shot scaled",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "3rd-gen Oryon on TSMC N3P hits 13.0 SPECint (2.77/GHz) and 6.77 SPECint/mm2 Only-L1.",
      "notes_zh": "TSMC N3P 第三代自研 Oryon 将 WoA 单核推至 13.0（6.77 SPECint/mm2 纯核效率）。",
      "spec2026_int": 7.4,
      "spec2026_fp": 11.0,
      "spec2006_int": 108.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, ARMv9.2 SVE)",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_qc_8elite_gen5",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.5,
              0.032
            ],
            [
              0.572,
              0.032
            ],
            [
              0.572,
              0.046
            ],
            [
              0.618,
              0.046
            ],
            [
              0.618,
              0.198
            ],
            [
              0.5,
              0.198
            ]
          ],
          "label": "Only L1 (Oryon 3rd L Core @4.61GHz, 1.92 mm2)",
          "labelZh": "Only L1 (三代 Oryon-L 大核, 1.92 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.5,
              0.032
            ],
            [
              0.572,
              0.032
            ],
            [
              0.572,
              0.046
            ],
            [
              0.618,
              0.046
            ],
            [
              0.618,
              0.285
            ],
            [
              0.5,
              0.285
            ]
          ],
          "label": "With L2 (+1/2 of 12MiB L-Cluster L2, 2.98 mm2)",
          "labelZh": "With L2 (+下方 1/2 12MiB L2 分摊, 2.98 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.464,
              0.456
            ],
            [
              0.53,
              0.456
            ],
            [
              0.53,
              0.52
            ],
            [
              0.464,
              0.52
            ]
          ],
          "label": "SLC#1 Share (True SLC Block below, +0.68 mm2)",
          "labelZh": "真实 SLC#1 分摊块 (+0.68 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "qc_oryon3_x2_e",
      "vendor": "Qualcomm",
      "arch_group": "Qualcomm Oryon 3rd Gen E",
      "implementer": "Snapdragon X2 Elite Extreme (E-Core)",
      "microarch": "Qualcomm Oryon 3rd Gen E-Core",
      "core_type": "E-Core",
      "reference_chip": "Snapdragon X2 Elite Extreme (E-core @ 3.6 GHz)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2026,
      "clock_ghz": 3.6,
      "specint2017_1t": 6.93,
      "specfp2017_1t": 7.8,
      "core_power_w": 2.4,
      "area_only_l1_mm2": 1.15,
      "area_with_l2_mm2": 1.85,
      "area_with_l3_mm2": 2.25,
      "cache_config": "Cluster shared L2 + SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal SM8850 Oryon-M N3P die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "Compact Oryon 3rd-gen efficiency core scoring 6.93 at 3.6 GHz.",
      "notes_zh": "第三代 Oryon 能效核，3.6 GHz 跑出 6.93 分。",
      "spec2026_int": 4.0,
      "spec2026_fp": 5.3,
      "spec2006_int": 58.0,
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026, ARMv9.2 SVE)",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_qc_8elite_gen5",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.848,
              0.032
            ],
            [
              0.938,
              0.032
            ],
            [
              0.938,
              0.165
            ],
            [
              0.848,
              0.165
            ]
          ],
          "label": "Only L1 (Oryon 3rd M Core @3.63GHz, 1.15 mm2)",
          "labelZh": "Only L1 (三代 Oryon-M 能效核, 1.15 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.778,
              0.032
            ],
            [
              0.938,
              0.032
            ],
            [
              0.938,
              0.165
            ],
            [
              0.848,
              0.165
            ],
            [
              0.848,
              0.155
            ],
            [
              0.778,
              0.155
            ]
          ],
          "label": "With L2 (Stepped +1/6 M-Cluster L2, 1.85 mm2)",
          "labelZh": "With L2 (阶梯 +1/6 12MiB M簇 L2, 1.85 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.736,
              0.422
            ],
            [
              0.818,
              0.422
            ],
            [
              0.818,
              0.468
            ],
            [
              0.736,
              0.468
            ]
          ],
          "label": "SLC#3 Share (True SLC Block below, +0.40 mm2)",
          "labelZh": "真实 SLC#3 分摊块 (+0.40 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "qc_oryon2_8e_p",
      "vendor": "Qualcomm",
      "arch_group": "Qualcomm Oryon 2nd Gen",
      "implementer": "Snapdragon 8 Elite for Galaxy (4.47 GHz)",
      "microarch": "Qualcomm Oryon-L (SD 8 Elite)",
      "core_type": "P-Core",
      "reference_chip": "Snapdragon 8 Elite for Galaxy",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2024,
      "clock_ghz": 4.47,
      "specint2017_1t": 11.1,
      "specfp2017_1t": 12.6,
      "core_power_w": 5.2,
      "area_only_l1_mm2": 1.68,
      "area_with_l2_mm2": 2.55,
      "area_with_l3_mm2": 3.08,
      "cache_config": "12MB Cluster L2 + SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Snapdragon 8 Elite SM8750 124.1 mm2 N3E die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
      "notes_en": "Compact 1.68 mm2 mobile Oryon-L achieving 6.61 SPECint/mm2 Only-L1.",
      "notes_zh": "1.68 mm2 紧凑型二代自研大核，纯核面积效率 6.61 SPECint/mm2。",
      "spec2026_int": 6.32,
      "spec2026_fp": 9.3,
      "spec2006_int": 91.5,
      "spec2026_source": "Geekerwan / benchview SD 8 Elite",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_qc_8elite",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.465,
              0.108
            ],
            [
              0.58,
              0.108
            ],
            [
              0.58,
              0.26
            ],
            [
              0.452,
              0.26
            ],
            [
              0.452,
              0.125
            ],
            [
              0.465,
              0.125
            ]
          ],
          "label": "Only L1 (Phoenix-L #1 @4.32GHz, 1.68 mm2)",
          "labelZh": "Only L1 (二代 Oryon-L #1, 1.68 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.465,
              0.108
            ],
            [
              0.58,
              0.108
            ],
            [
              0.58,
              0.335
            ],
            [
              0.452,
              0.335
            ],
            [
              0.452,
              0.125
            ],
            [
              0.465,
              0.125
            ]
          ],
          "label": "With L2 (+1/2 12MB L-Cluster L2 below, 2.55 mm2)",
          "labelZh": "With L2 (+下方 1/2 12MB L2, 2.55 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.44,
              0.448
            ],
            [
              0.562,
              0.448
            ],
            [
              0.562,
              0.502
            ],
            [
              0.44,
              0.502
            ]
          ],
          "label": "SLC#1 Share (True SLC Block below, +0.53 mm2)",
          "labelZh": "真实 SLC#1 分摊块 (+0.53 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "qc_oryon2_8e_e",
      "vendor": "Qualcomm",
      "arch_group": "Qualcomm Oryon 2nd Gen E",
      "implementer": "Snapdragon 8 Elite (Oryon-M @ 3.53 GHz)",
      "microarch": "Qualcomm Oryon-M (SD 8 Elite)",
      "core_type": "E-Core",
      "reference_chip": "Snapdragon 8 Elite (E-core @ 3.53 GHz)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2024,
      "clock_ghz": 3.53,
      "specint2017_1t": 6.34,
      "specfp2017_1t": 7.1,
      "core_power_w": 2.3,
      "area_only_l1_mm2": 1.18,
      "area_with_l2_mm2": 1.88,
      "area_with_l3_mm2": 2.28,
      "cache_config": "2MB L2/c (12MB/6) + SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal SM8750 N3E die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "6-core Oryon-M cluster sharing 12 MB L2.",
      "notes_zh": "6 核共享 12 MB L2 的 Oryon-M 能效簇。",
      "spec2026_int": 3.65,
      "spec2026_fp": 4.85,
      "spec2006_int": 52.5,
      "spec2026_source": "benchview SD 8 Elite E",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "die_shot_slug": "kurnal_qc_8elite",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.822,
              0.32
            ],
            [
              0.9,
              0.32
            ],
            [
              0.9,
              0.418
            ],
            [
              0.822,
              0.418
            ]
          ],
          "label": "Only L1 (Phoenix-M @3.53GHz, 1.18 mm2)",
          "labelZh": "Only L1 (二代 Oryon-M 能效核, 1.18 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.822,
              0.22
            ],
            [
              0.9,
              0.22
            ],
            [
              0.9,
              0.418
            ],
            [
              0.822,
              0.418
            ]
          ],
          "label": "With L2 (+1/6 M-Cluster 12MB L2 above, 1.88 mm2)",
          "labelZh": "With L2 (+上方 1/6 M簇 L2, 1.88 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.835,
              0.432
            ],
            [
              0.9,
              0.432
            ],
            [
              0.9,
              0.486
            ],
            [
              0.835,
              0.486
            ]
          ],
          "label": "SLC#3 Share (True SLC Block below, +0.40 mm2)",
          "labelZh": "真实 SLC#3 分摊块 (+0.40 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "huawei_tsv120",
      "vendor": "Huawei",
      "arch_group": "Huawei TaiShan V120",
      "implementer": "Kunpeng Server (2.9 GHz, 2M L2+32M L3)",
      "microarch": "Huawei TaiShan V120 (Kunpeng)",
      "core_type": "P-Core",
      "reference_chip": "Kunpeng (TSV120 @ 2.9 GHz, 2M L2+32M L3)",
      "isa": "ARM64",
      "foundry": "SMIC / 7nm-class",
      "process_node": "7nm-class FinFET",
      "node_logic_density": 89.0,
      "year": 2023,
      "clock_ghz": 2.9,
      "specint2017_1t": 6.0,
      "specfp2017_1t": 6.9,
      "core_power_w": 4.8,
      "area_only_l1_mm2": 3.15,
      "area_with_l2_mm2": 4.45,
      "area_with_l3_mm2": 6.1,
      "cache_config": "2MB L2 + 32MB L3 share",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Kurnal Kirin 9000S & Kunpeng TaiShan V120 breakdown",
      "spec_source": "David Huang benchview.hjc.im (Public Domain)",
      "notes_en": "Custom SMT-capable ARMv8 server core achieving strong 2.07 SPECint/GHz IPC on 7nm-class silicon.",
      "notes_zh": "支持超线程的自研泰山 V120 核心，7nm 级工艺实现 2.07/GHz 的扎实 IPC。",
      "spec2026_int": 3.4,
      "spec2026_fp": 4.45,
      "spec2006_int": 54.0,
      "spec2026_source": "benchview TaiShan V120",
      "node_sram_density": 21.0,
      "process_link_query": "SMIC N+2",
      "nm_tier": "7nm",
      "die_shot_slug": "kurnal_huawei_kunpeng930",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.095,
              0.105
            ],
            [
              0.183,
              0.105
            ],
            [
              0.183,
              0.23
            ],
            [
              0.095,
              0.23
            ]
          ],
          "label": "Only L1 (TaiShan V120, 3.15 mm2)",
          "labelZh": "Only L1 (泰山 V120, 3.15 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.095,
              0.105
            ],
            [
              0.22,
              0.105
            ],
            [
              0.22,
              0.23
            ],
            [
              0.095,
              0.23
            ]
          ],
          "label": "With L2 (4.45 mm2)",
          "labelZh": "With L2 (4.45 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.095,
              0.105
            ],
            [
              0.265,
              0.105
            ],
            [
              0.265,
              0.23
            ],
            [
              0.095,
              0.23
            ]
          ],
          "label": "With L3 (6.10 mm2)",
          "labelZh": "With L3 (6.10 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "loongson_la664",
      "vendor": "Loongson",
      "arch_group": "Loongson LA664",
      "implementer": "Loongson 3A6000 (2.5 GHz, 115.7 mm2)",
      "microarch": "Loongson LA664 (3A6000)",
      "core_type": "P-Core",
      "reference_chip": "Loongson 3A6000 (2.5 GHz, 16MB L3)",
      "isa": "LoongArch",
      "foundry": "Mature 12nm-class",
      "process_node": "12nm FinFET class",
      "node_logic_density": 36.0,
      "year": 2023,
      "clock_ghz": 2.5,
      "specint2017_1t": 4.29,
      "specfp2017_1t": 4.95,
      "core_power_w": 5.5,
      "area_only_l1_mm2": 4.95,
      "area_with_l2_mm2": 5.65,
      "area_with_l3_mm2": 8.85,
      "cache_config": "256KB L2 + 4MB/c L3 (16MB/4)",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Direct measurement on Kurnal 3A6000 9.98x11.59 mm (115.7 mm2) die shot",
      "spec_source": "David Huang benchview.hjc.im (Public Domain, GCC 12)",
      "notes_en": "Refined using Kurnal's exact 115.7 mm2 3A6000 die shot: 6-wide LoongArch core hits 1.72 SPECint/GHz on 12nm-class silicon (~0.83 mm2 iso-N3E Only-L1!).",
      "notes_zh": "依据 Kurnal 精确测量的 115.7 mm2 3A6000 原图修正面积：12nm 级工艺跑出 1.72/GHz，归一化至 N3E 后纯核等效仅约 0.83 mm2。",
      "spec2026_int": 2.45,
      "spec2026_fp": 3.15,
      "spec2006_int": 44.5,
      "spec2026_source": "benchview / Loongson 3A6000 SPEC2006",
      "node_sram_density": 9.5,
      "process_link_query": "GlobalFoundries 12LP",
      "nm_tier": "12/14nm",
      "die_shot_slug": "kurnal_loongson_3a6000",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.125
            ],
            [
              0.22,
              0.125
            ],
            [
              0.22,
              0.355
            ],
            [
              0.045,
              0.355
            ]
          ],
          "label": "Only L1 (LA664 Core, 4.95 mm2)",
          "labelZh": "Only L1 (龙芯 LA664, 4.95 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.125
            ],
            [
              0.265,
              0.125
            ],
            [
              0.265,
              0.355
            ],
            [
              0.045,
              0.355
            ]
          ],
          "label": "With L2 (+256KB L2, 5.65 mm2)",
          "labelZh": "With L2 (+256KB L2, 5.65 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.125
            ],
            [
              0.39,
              0.125
            ],
            [
              0.39,
              0.355
            ],
            [
              0.045,
              0.355
            ]
          ],
          "label": "With L3 (+1/4 Central 16MB L3, 8.85 mm2)",
          "labelZh": "With L3 (+中央 1/4 16MB L3, 8.85 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_c1u_xring_o3",
      "vendor": "ARM",
      "arch_group": "ARM C1-Ultra",
      "implementer": "Xiaomi XRING O3 (TSMC N3P @ 4.35 GHz)",
      "microarch": "ARM C1-Ultra (Xiaomi XRING O3)",
      "core_type": "P-Core",
      "reference_chip": "Xiaomi XRING O3 (4.35 GHz, 2M L2+16M L3+16M SLC, LPDDR6)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2026,
      "clock_ghz": 4.35,
      "specint2017_1t": 13.85,
      "specfp2017_1t": 15.9,
      "spec2026_int": 7.72,
      "spec2026_fp": 11.15,
      "spec2006_int": 112.5,
      "core_power_w": 6.8,
      "area_only_l1_mm2": 2.38,
      "area_with_l2_mm2": 3.24,
      "area_with_l3_mm2": 4.22,
      "cache_config": "2MB L2 + 16MB L3 + 16MB SLC (LPDDR6)",
      "is_best_for_arch": true,
      "is_best_for_vendor": true,
      "area_source": "Direct measurement on Kurnal Xiaomi XRING O3 12.81x10.80 mm (138.3 mm2) die shot",
      "spec_source": "Geekerwan XRING O3 dev-board & multi-source ARM C1-Ultra evaluation (2026-08)",
      "notes_en": "Strongest ARM reference C1-Ultra physical backend (4.35 GHz on TSMC N3P + 32 MB combined L3/SLC + 82 ns LPDDR6), outperforming Dimensity 9500 (4.21 GHz) and Exynos 2600 (3.8 GHz).",
      "notes_zh": "目前实测最强的 ARM 公版 C1-Ultra 后端实现（玄戒 O3，TSMC N3P 4.35 GHz + 16M L3 + 16M SLC + 82ns LPDDR6），领先天玑 9500 与 Exynos 2600。",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "spec2026_source": "Geekerwan XRING O3 dev-board & multi-source ARM C1-Ultra evaluation (2026-08)",
      "die_shot_slug": "kurnal_xiaomi_xring_o3",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.578,
              0.198
            ],
            [
              0.716,
              0.198
            ],
            [
              0.716,
              0.326
            ],
            [
              0.578,
              0.326
            ]
          ],
          "label": "Only L1 (XRING O3 C1-Ultra #1 @4.35GHz, 2.38 mm2)",
          "labelZh": "Only L1 (玄戒 O3 C1-Ultra #1, 2.38 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.578,
              0.148
            ],
            [
              0.716,
              0.148
            ],
            [
              0.716,
              0.326
            ],
            [
              0.578,
              0.326
            ]
          ],
          "label": "With L2 (+2MiB L2 directly above, 3.24 mm2)",
          "labelZh": "With L2 (+正上方 2MiB 私有 L2, 3.24 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.502,
              0.165
            ],
            [
              0.578,
              0.165
            ],
            [
              0.578,
              0.148
            ],
            [
              0.716,
              0.148
            ],
            [
              0.716,
              0.326
            ],
            [
              0.578,
              0.326
            ],
            [
              0.578,
              0.265
            ],
            [
              0.502,
              0.265
            ]
          ],
          "label": "With L3 (L-Wrap +Left 4MiB L3 Share, 4.22 mm2)",
          "labelZh": "With L3 (L形 +左侧 16MiB L3 分摊, 4.22 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_c1prem_xring_o3",
      "vendor": "ARM",
      "arch_group": "ARM C1-Premium",
      "implementer": "Xiaomi XRING O3 (TSMC N3P @ 3.68 GHz)",
      "microarch": "ARM C1-Premium (Xiaomi XRING O3)",
      "core_type": "P-Core",
      "reference_chip": "Xiaomi XRING O3 (4x C1-Premium @ 3.68 GHz)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3P",
      "node_logic_density": 224.6,
      "year": 2026,
      "clock_ghz": 3.68,
      "specint2017_1t": 10.65,
      "specfp2017_1t": 12.2,
      "spec2026_int": 6.02,
      "spec2026_fp": 8.6,
      "spec2006_int": 86.5,
      "core_power_w": 3.8,
      "area_only_l1_mm2": 1.56,
      "area_with_l2_mm2": 2.12,
      "area_with_l3_mm2": 3.1,
      "cache_config": "1MB L2 + 16MB L3 + 16MB SLC",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Kurnal Xiaomi XRING O3 138.3 mm2 die shot",
      "spec_source": "Geekerwan XRING O3 cluster analysis (2026-08)",
      "notes_en": "High-efficiency ARM C1-Premium big core on XRING O3 delivering 6.83 SPECint/mm2 Only-L1 inside 1.56 mm2.",
      "notes_zh": "玄戒 O3 四颗 C1-Premium 大核兼顾单核吞吐与高面积效率，1.56 mm2 纯核跑出 6.83 SPECint/mm2。",
      "node_sram_density": 33.0,
      "process_link_query": "TSMC N3P",
      "nm_tier": "3nm",
      "spec2026_source": "Geekerwan XRING O3 cluster analysis (2026-08)",
      "die_shot_slug": "kurnal_xiaomi_xring_o3",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.203,
              0.192
            ],
            [
              0.312,
              0.192
            ],
            [
              0.312,
              0.3
            ],
            [
              0.203,
              0.3
            ]
          ],
          "label": "Only L1 (XRING O3 C1-Prem #2, 1.56 mm2)",
          "labelZh": "Only L1 (玄戒 O3 C1-Prem #2, 1.56 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.203,
              0.192
            ],
            [
              0.312,
              0.192
            ],
            [
              0.312,
              0.332
            ],
            [
              0.203,
              0.332
            ]
          ],
          "label": "With L2 (+1MiB L2 directly below, 2.12 mm2)",
          "labelZh": "With L2 (+正下方 1MiB L2, 2.12 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.203,
              0.192
            ],
            [
              0.312,
              0.192
            ],
            [
              0.312,
              0.215
            ],
            [
              0.4,
              0.215
            ],
            [
              0.4,
              0.305
            ],
            [
              0.312,
              0.305
            ],
            [
              0.312,
              0.332
            ],
            [
              0.203,
              0.332
            ]
          ],
          "label": "With L3 (Stepped +Right L3 Share, 3.10 mm2)",
          "labelZh": "With L3 (阶梯 +右侧 L3 分摊, 3.10 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x925_xring_o1_peak",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X925",
      "implementer": "Xiaomi XRING O1 Peak (3.90 GHz N3E)",
      "microarch": "ARM Cortex-X925 (XRING O1 3.9 GHz)",
      "core_type": "P-Core",
      "reference_chip": "Xiaomi XRING O1 (3.90 GHz Peak, 2M L2+16M L3)",
      "isa": "ARM64",
      "foundry": "TSMC",
      "process_node": "TSMC N3E",
      "node_logic_density": 215.6,
      "year": 2025,
      "clock_ghz": 3.9,
      "specint2017_1t": 12.25,
      "specfp2017_1t": 14.05,
      "spec2026_int": 6.76,
      "spec2026_fp": 9.82,
      "spec2006_int": 78.1,
      "core_power_w": 6.6,
      "area_only_l1_mm2": 2.52,
      "area_with_l2_mm2": 3.26,
      "area_with_l3_mm2": 4.18,
      "cache_config": "2MB L2 + 16MB L3 (Peak 3.9 GHz)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Xiaomi XRING O1 109 mm2 N3E die shot",
      "spec_source": "Geekerwan / NamuWiki SPECint2006 (78.1 @ 3.9 GHz) & SPECint2017 mobile flagship peak",
      "notes_en": "Peak 3.9 GHz Xiaomi XRING O1 physical backend (78.1 SPECint2006, ~12.25 SPECint2017) leading ARM Cortex-X925 mobile peers and edging out GB10 16M L3; contrast with O1 3.4 GHz sustained row below.",
      "notes_zh": "小米玄戒 O1 满血 3.9 GHz 物理后端（SPECint2006 达 78.1，领先天玑 9400 3.63 GHz 并小胜 GB10），成为 Cortex-X925 公版最强实现；下表同时保留 3.4 GHz 稳频版以供对照。",
      "node_sram_density": 31.8,
      "process_link_query": "TSMC N3E",
      "nm_tier": "3nm",
      "spec2026_source": "Geekerwan / NamuWiki SPECint2006 (78.1 @ 3.9 GHz) & SPECint2017 mobile flagship peak",
      "die_shot_slug": "kurnal_xiaomi_xring_o1",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "Only L1 (XRING O1 X925 #1, 2.52 mm2)",
          "labelZh": "Only L1 (玄戒 O1 X925 #1, 2.52 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.265
            ],
            [
              0.435,
              0.265
            ],
            [
              0.435,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "With L2 (Stepped +2MiB L2 above, 3.26 mm2)",
          "labelZh": "With L2 (阶梯 +上方 2MiB L2，避开 128KiB 杂项缓存)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.312,
              0.212
            ],
            [
              0.472,
              0.212
            ],
            [
              0.472,
              0.265
            ],
            [
              0.435,
              0.265
            ],
            [
              0.435,
              0.322
            ],
            [
              0.476,
              0.322
            ],
            [
              0.476,
              0.468
            ],
            [
              0.34,
              0.468
            ],
            [
              0.34,
              0.435
            ],
            [
              0.312,
              0.435
            ]
          ],
          "label": "With L3 (+16MiB L3 Share above, 4.18 mm2)",
          "labelZh": "With L3 (+上方 16MiB L3 分摊, 4.18 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "arm_x4_tensor_g4",
      "vendor": "ARM",
      "arch_group": "ARM Cortex-X4",
      "implementer": "Google Tensor G4 (SF4 @ 3.10 GHz)",
      "microarch": "ARM Cortex-X4 (Tensor G4)",
      "core_type": "P-Core",
      "reference_chip": "Google Tensor G4 (3.10 GHz, 1M L2+8M L3)",
      "isa": "ARM64",
      "foundry": "Samsung Foundry",
      "process_node": "Samsung SF4",
      "node_logic_density": 136.5,
      "year": 2024,
      "clock_ghz": 3.1,
      "specint2017_1t": 7.45,
      "specfp2017_1t": 8.55,
      "spec2026_int": 4.28,
      "spec2026_fp": 5.6,
      "spec2006_int": 57.5,
      "core_power_w": 4.1,
      "area_only_l1_mm2": 1.28,
      "area_with_l2_mm2": 1.82,
      "area_with_l3_mm2": 2.48,
      "cache_config": "1MB L2 + 8MB L3 (Mobile TPU-first)",
      "is_best_for_arch": false,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Google Tensor G4 104 mm2 SF4 die shot",
      "spec_source": "Geekerwan / public Tensor G4 SPEC evaluation",
      "notes_en": "Classic ARM backend contrast: half the private L2 (1 MB vs 2 MB) and conservative physical synthesis leaves Tensor G4 X4 ~9% behind Exynos 2400 X4 on the same SF4 node.",
      "notes_zh": "经典 ARM 后端反差案例：同为三星 SF4 工艺的 X4，Tensor G4 因 L2 减半至 1 MB 且频率/后端保守，比 Exynos 2400 X4 低约 9%。",
      "node_sram_density": 25.6,
      "process_link_query": "Samsung 4LPE",
      "nm_tier": "4/5nm",
      "spec2026_source": "Geekerwan / public Tensor G4 SPEC evaluation",
      "die_shot_slug": "kurnal_google_tensor_g4",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.342,
              0.252
            ],
            [
              0.456,
              0.252
            ],
            [
              0.456,
              0.358
            ],
            [
              0.342,
              0.358
            ]
          ],
          "label": "Only L1 (Tensor G4 Cortex-X4, 1.28 mm2)",
          "labelZh": "Only L1 (Tensor G4 X4, 1.28 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.342,
              0.204
            ],
            [
              0.456,
              0.204
            ],
            [
              0.456,
              0.358
            ],
            [
              0.342,
              0.358
            ]
          ],
          "label": "With L2 (+1MB L2 above, 1.82 mm2)",
          "labelZh": "With L2 (+上方 1MB L2, 1.82 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.342,
              0.204
            ],
            [
              0.515,
              0.204
            ],
            [
              0.515,
              0.31
            ],
            [
              0.456,
              0.31
            ],
            [
              0.456,
              0.358
            ],
            [
              0.342,
              0.358
            ]
          ],
          "label": "With L3 (L-Wrap +8MB L3 Share, 2.48 mm2)",
          "labelZh": "With L3 (L形 +右侧 8MB L3 分摊, 2.48 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_golden_1235u",
      "vendor": "Intel",
      "arch_group": "Intel Golden Cove",
      "implementer": "Core i5-1235U (Intel 7 @ 4.4 GHz)",
      "microarch": "Intel Golden Cove (Alder Lake 1235U)",
      "core_type": "P-Core",
      "reference_chip": "Core i5-1235U (4.4 GHz, 1.25M L2+12M L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 7",
      "node_logic_density": 65.0,
      "year": 2022,
      "clock_ghz": 4.4,
      "specint2017_1t": 8.12,
      "specfp2017_1t": 9.85,
      "spec2026_int": 4.61,
      "spec2026_fp": 6.3,
      "spec2006_int": 73.5,
      "core_power_w": 11.0,
      "area_only_l1_mm2": 5.3,
      "area_with_l2_mm2": 6.95,
      "area_with_l3_mm2": 8.65,
      "cache_config": "1.25MB L2 + 12MB L3 (LPDDR4X)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Kurnal Alder Lake-S Intel 7 die shot",
      "spec_source": "David Huang benchview.hjc.im (SPECrate2026 exact 4.61 INT, 2026)",
      "notes_en": "First Intel hybrid P-core (Golden Cove) measured directly in SPECrate2026 (4.61 @ 4.4 GHz on LPDDR4X).",
      "notes_zh": "Intel 初代混合架构大核 Golden Cove，SPECrate2026 实测 4.61 分。",
      "node_sram_density": 21.5,
      "process_link_query": "Intel 7",
      "nm_tier": "7nm",
      "spec2026_source": "David Huang benchview.hjc.im (SPECrate2026 exact 4.61 INT, 2026)",
      "die_shot_slug": "kurnal_intel_alder_lake",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.21,
              0.095
            ],
            [
              0.328,
              0.095
            ],
            [
              0.328,
              0.375
            ],
            [
              0.292,
              0.375
            ],
            [
              0.292,
              0.285
            ],
            [
              0.21,
              0.285
            ]
          ],
          "label": "Only L1 (L-Notched around 1.25MB L2$, 5.30 mm2)",
          "labelZh": "Only L1 (L形绕开 1.25MB L2 槽位, 5.30 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.21,
              0.095
            ],
            [
              0.328,
              0.095
            ],
            [
              0.328,
              0.375
            ],
            [
              0.21,
              0.375
            ]
          ],
          "label": "With L2 (+1.25MB Private L2$, 6.95 mm2)",
          "labelZh": "With L2 (+1.25MB 私有 L2, 6.95 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.21,
              0.095
            ],
            [
              0.328,
              0.095
            ],
            [
              0.328,
              0.468
            ],
            [
              0.21,
              0.468
            ]
          ],
          "label": "With L3 (+3MB L3$ Slice below, 8.65 mm2)",
          "labelZh": "With L3 (+下方 3MB L3 切片, 8.65 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_skylake_6700k",
      "vendor": "Intel",
      "arch_group": "Intel Skylake",
      "implementer": "Core i7-6700K / 9900K (Intel 14nm)",
      "microarch": "Intel Skylake (6700K 14nm)",
      "core_type": "P-Core",
      "reference_chip": "Core i7-6700K (4.2 GHz, 256KB L2 + 8MB L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 14nm",
      "node_logic_density": 37.5,
      "year": 2015,
      "clock_ghz": 4.2,
      "specint2017_1t": 5.55,
      "specfp2017_1t": 6.8,
      "spec2026_int": 3.12,
      "spec2026_fp": 4.15,
      "spec2006_int": 72.5,
      "core_power_w": 14.5,
      "area_only_l1_mm2": 6.45,
      "area_with_l2_mm2": 7.4,
      "area_with_l3_mm2": 10.65,
      "cache_config": "256KB L2 + 2MB/c L3 (8MB/4)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Coffee Lake 9900K & Skylake-SP die shots",
      "spec_source": "AnandTech / SPEC.org historical SPECint2006 (72.5) & benchview 2017",
      "notes_en": "Iconic 14nm Skylake anchor (72.5 SPECint2006). Switch to Iso-N3E to see how compact Skylake's 6.45 mm2 14nm logic actually was (~1.38 mm2 eq. at N3E!).",
      "notes_zh": "经典的 14nm Skylake 历史锚点（SPECint2006 达 72.5）；切换 Iso-N3E 即可看到 14nm 6.45 mm2 纯核折算到 N3E 仅约 1.38 mm2！",
      "node_sram_density": 11.4,
      "process_link_query": "Intel 14nm",
      "nm_tier": "12/14nm",
      "spec2026_source": "AnandTech / SPEC.org historical SPECint2006 (72.5) & benchview 2017",
      "die_shot_slug": "kurnal_intel_coffee_lake_8c",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.161,
              0.075
            ],
            [
              0.27,
              0.075
            ],
            [
              0.27,
              0.388
            ],
            [
              0.24,
              0.388
            ],
            [
              0.24,
              0.42
            ],
            [
              0.161,
              0.42
            ]
          ],
          "label": "Only L1 (Skylake 14nm, 6.46 mm2)",
          "labelZh": "Only L1 (Skylake 14nm, 6.46 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.161,
              0.075
            ],
            [
              0.27,
              0.075
            ],
            [
              0.27,
              0.468
            ],
            [
              0.161,
              0.468
            ]
          ],
          "label": "With L2 (+256KB L2, 7.55 mm2)",
          "labelZh": "With L2 (+256KB L2, 7.55 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.161,
              0.075
            ],
            [
              0.27,
              0.075
            ],
            [
              0.27,
              0.63
            ],
            [
              0.161,
              0.63
            ]
          ],
          "label": "With L3 (+2MB L3 Ring Stop, 10.67 mm2)",
          "labelZh": "With L3 (+2MB L3 环切片, 10.67 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_haswell_4790k",
      "vendor": "Intel",
      "arch_group": "Intel Haswell",
      "implementer": "Core i7-4790K (Intel 22nm)",
      "microarch": "Intel Haswell (4790K 22nm)",
      "core_type": "P-Core",
      "reference_chip": "Core i7-4790K (4.4 GHz, 256KB L2 + 8MB L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 22nm",
      "node_logic_density": 15.3,
      "year": 2014,
      "clock_ghz": 4.4,
      "specint2017_1t": 4.65,
      "specfp2017_1t": 5.75,
      "spec2026_int": 2.62,
      "spec2026_fp": 3.5,
      "spec2006_int": 63.5,
      "core_power_w": 16.5,
      "area_only_l1_mm2": 9.8,
      "area_with_l2_mm2": 11.4,
      "area_with_l3_mm2": 16.5,
      "cache_config": "256KB L2 + 2MB/c L3 (22nm FinFET)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Kurnal Haswell-EP 22nm die shot",
      "spec_source": "AnandTech / SPEC.org historical SPECint2006 (63.5)",
      "notes_en": "Classic 22nm Tri-Gate Haswell introducing AVX2 (63.5 SPECint2006). Great test of cross-decade Iso-Node density normalization.",
      "notes_zh": "经典 22nm Haswell（SPECint2006 63.5 分，首发 AVX2），跨越 12 年制程缩微对比的绝佳基准。",
      "node_sram_density": 7.3,
      "process_link_query": "Intel 14nm",
      "nm_tier": "22-32nm",
      "spec2026_source": "AnandTech / SPEC.org historical SPECint2006 (63.5)",
      "die_shot_slug": "kurnal_intel_haswell_8c",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.25
            ],
            [
              0.23,
              0.25
            ],
            [
              0.23,
              0.388
            ],
            [
              0.035,
              0.388
            ]
          ],
          "label": "Only L1 (Haswell-EP Core #1, 9.80 mm2)",
          "labelZh": "Only L1 (Haswell 22nm 核心 #1, 9.80 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.25
            ],
            [
              0.275,
              0.25
            ],
            [
              0.275,
              0.388
            ],
            [
              0.035,
              0.388
            ]
          ],
          "label": "With L2 (+256KB L2, 11.4 mm2)",
          "labelZh": "With L2 (+256KB L2, 11.4 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.25
            ],
            [
              0.38,
              0.25
            ],
            [
              0.38,
              0.388
            ],
            [
              0.035,
              0.388
            ]
          ],
          "label": "With L3 (+1/8 Central 20MB L3, 16.5 mm2)",
          "labelZh": "With L3 (+中央 1/8 L3 切片, 16.5 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "intel_sandy_2600k",
      "vendor": "Intel",
      "arch_group": "Intel Sandy Bridge",
      "implementer": "Core i7-2600K (Intel 32nm)",
      "microarch": "Intel Sandy Bridge (2600K 32nm)",
      "core_type": "P-Core",
      "reference_chip": "Core i7-2600K (3.8 GHz, 256KB L2 + 8MB L3)",
      "isa": "x86_64",
      "foundry": "Intel Foundry",
      "process_node": "Intel 32nm",
      "node_logic_density": 7.5,
      "year": 2011,
      "clock_ghz": 3.8,
      "specint2017_1t": 3.55,
      "specfp2017_1t": 4.25,
      "spec2026_int": 1.98,
      "spec2026_fp": 2.55,
      "spec2006_int": 49.0,
      "core_power_w": 17.5,
      "area_only_l1_mm2": 14.2,
      "area_with_l2_mm2": 16.4,
      "area_with_l3_mm2": 23.1,
      "cache_config": "256KB L2 + 2MB/c L3 (32nm Planar)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Kurnal Sandy Bridge-E/EP 32nm die shots",
      "spec_source": "AnandTech / SPEC.org canonical SPECint2006 baseline (49.0 = 100 IPC index)",
      "notes_en": "Canonical 2011 SPECint2006 anchor (49.0 @ 3.8 GHz) occupying 23.1 mm2 With-L3 on 32nm planar silicon.",
      "notes_zh": "半导体史上著名的 2011 年 SPECint2006 基准锚点（49.0 分），32nm 平面工艺下含 L3 单核高达 23.1 mm2。",
      "node_sram_density": 3.9,
      "process_link_query": "Intel 14nm",
      "nm_tier": "22-32nm",
      "spec2026_source": "AnandTech / SPEC.org canonical SPECint2006 baseline (49.0 = 100 IPC index)",
      "die_shot_slug": "kurnal_intel_sandy_bridge_e",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.065,
              0.215
            ],
            [
              0.3,
              0.215
            ],
            [
              0.3,
              0.405
            ],
            [
              0.28,
              0.405
            ],
            [
              0.28,
              0.43
            ],
            [
              0.065,
              0.43
            ]
          ],
          "label": "Only L1 (Sandy Bridge 32nm, 14.2 mm2)",
          "labelZh": "Only L1 (Sandy Bridge 32nm, 14.2 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.065,
              0.215
            ],
            [
              0.335,
              0.215
            ],
            [
              0.335,
              0.43
            ],
            [
              0.065,
              0.43
            ]
          ],
          "label": "With L2 (+256KB L2, 16.4 mm2)",
          "labelZh": "With L2 (+256KB L2, 16.4 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.065,
              0.215
            ],
            [
              0.445,
              0.215
            ],
            [
              0.445,
              0.43
            ],
            [
              0.065,
              0.43
            ]
          ],
          "label": "With L3 (+2.5MB Central L3, 23.1 mm2)",
          "labelZh": "With L3 (+2.5MB 中央 L3, 23.1 mm2)",
          "color": "#f59e0b"
        }
      ]
    },
    {
      "core_id": "amd_zen1_1800x",
      "vendor": "AMD",
      "arch_group": "AMD Zen 1",
      "implementer": "Ryzen 7 1800X (GF 14LPP)",
      "microarch": "AMD Zen 1 (1800X 14LPP)",
      "core_type": "P-Core",
      "reference_chip": "Ryzen 7 1800X (4.0 GHz, 512KB L2 + 16MB L3)",
      "isa": "x86_64",
      "foundry": "GlobalFoundries",
      "process_node": "GF 14LPP",
      "node_logic_density": 27.6,
      "year": 2017,
      "clock_ghz": 4.0,
      "specint2017_1t": 4.75,
      "specfp2017_1t": 5.85,
      "spec2026_int": 2.68,
      "spec2026_fp": 3.55,
      "spec2006_int": 57.5,
      "core_power_w": 13.5,
      "area_only_l1_mm2": 4.9,
      "area_with_l2_mm2": 7.0,
      "area_with_l3_mm2": 11.0,
      "cache_config": "512KB L2 + 2MB/c L3 (8MB/4C CCX)",
      "is_best_for_arch": true,
      "is_best_for_vendor": false,
      "area_source": "Direct measurement on Kurnal & Fritzchens Fritz Zen/Zen+ die shots",
      "spec_source": "AnandTech SPECint2006 (57.5) & SPECint2017 baseline",
      "notes_en": "AMD's 2017 turnaround microarchitecture matching Haswell IPC inside a remarkably compact 4.90 mm2 GF 14LPP logic footprint.",
      "notes_zh": "AMD 2017 年翻身之作 Zen 1，在 GF 14LPP 上用仅 4.90 mm2 纯核面积追平 Intel Haswell IPC。",
      "node_sram_density": 7.4,
      "process_link_query": "GlobalFoundries 14LPP",
      "nm_tier": "12/14nm",
      "spec2026_source": "AnandTech SPECint2006 (57.5) & SPECint2017 baseline",
      "die_shot_slug": "kurnal_amd_pinnacle_ridge",
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.25
            ],
            [
              0.16,
              0.25
            ],
            [
              0.16,
              0.44
            ],
            [
              0.148,
              0.44
            ],
            [
              0.148,
              0.46
            ],
            [
              0.045,
              0.46
            ]
          ],
          "label": "Only L1 (Zen 1/Zen+ Core, 4.90 mm2)",
          "labelZh": "Only L1 (Zen 1 核心, 4.90 mm2)",
          "color": "#14b8a6"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.25
            ],
            [
              0.21,
              0.25
            ],
            [
              0.21,
              0.46
            ],
            [
              0.045,
              0.46
            ]
          ],
          "label": "With L2 (+512KB L2, 7.00 mm2)",
          "labelZh": "With L2 (+512KB L2, 7.00 mm2)",
          "color": "#38bdf8"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.045,
              0.25
            ],
            [
              0.29,
              0.25
            ],
            [
              0.29,
              0.46
            ],
            [
              0.045,
              0.46
            ]
          ],
          "label": "With L3 (+2MB/c L3, 11.0 mm2)",
          "labelZh": "With L3 (+2MB/核 L3, 11.0 mm2)",
          "color": "#f59e0b"
        }
      ]
    }
  ],
  "siliconIp": [
    {
      "id": "gpu_gb202_sm",
      "category": "gpu_unit",
      "chip": "NVIDIA GB202 (RTX 5090)",
      "vendor": "NVIDIA",
      "block": "1x Blackwell SM (128 FP32 + 5th-Gen Tensor + RT)",
      "blockZh": "单组 Blackwell SM 计算单元",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 2.85,
      "unit_metric": "2.85 mm2 / SM",
      "normalized_metric": 192.0,
      "normalized_label": "192 SMs in 750 mm2 die",
      "bandwidth_or_scale": "750 mm2 die / 92.2B Tr",
      "source": "Blackwell GB202 floorplan & TechPowerUp",
      "notes_en": "Near-reticle 750 mm2 monolithic GPU; SM array accounts for ~73% of die area before 96MB L2 and 512-bit GDDR7.",
      "notes_zh": "逼近光罩极限的 750 mm2 单芯片 GPU，192 组 SM 主体约占芯片面积 73%。",
      "die_shot_slug": "kurnal_nvidia_gb202",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.069,
              0.055
            ],
            [
              0.129,
              0.055
            ],
            [
              0.129,
              0.118
            ],
            [
              0.069,
              0.118
            ]
          ],
          "label": "1x Blackwell SM #1 (~2.85 mm2 active)",
          "labelZh": "单组 Blackwell SM #1 (~2.85 mm2)",
          "color": "#4ade80"
        }
      ],
      "verify_note_en": "Pinned strictly onto Kurnal's labeled SM#1 inside GPC#1 / TPC#1#2 of 750 mm2 GB202 (Shoelace area ~2.84 mm2 vs 2.85 mm2 stated; 192 SMs total).",
      "verify_note_zh": "精确框选 750 mm2 GB202 左上 GPC#1 内标注的单个 SM#1（Shoelace 面积 2.84 mm2 vs 2.85 mm2，全芯 192 SM），完全贴合单元边界。"
    },
    {
      "id": "gpu_ad102_sm",
      "category": "gpu_unit",
      "chip": "NVIDIA AD102 (RTX 4090)",
      "vendor": "NVIDIA",
      "block": "1x Ada Lovelace SM (128 FP32 + 4th-Gen Tensor + RT)",
      "blockZh": "单组 Ada Lovelace SM 计算单元",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 2.62,
      "unit_metric": "2.62 mm2 / SM",
      "normalized_metric": 144.0,
      "normalized_label": "144 SMs in 608.5 mm2 die",
      "bandwidth_or_scale": "608.5 mm2 die / 76.3B Tr",
      "source": "SemiAnalysis / Locuza AD102 breakdown",
      "notes_en": "Shrank SM footprint ~41% vs Samsung 8N GA102 while quadrupling L2 cache to 96 MB (~36 mm2).",
      "notes_zh": "相比三星 8N GA102，单 SM 面积缩小约 41%，同时将 L2 缓存暴增至 96 MB（约 36 mm2）。",
      "die_shot_slug": "kurnal_nvidia_ad102",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.07,
              0.062
            ],
            [
              0.133,
              0.062
            ],
            [
              0.133,
              0.13
            ],
            [
              0.07,
              0.13
            ]
          ],
          "label": "1x Ada SM #1 (~2.62 mm2 active)",
          "labelZh": "单组 Ada SM #1 (~2.62 mm2)",
          "color": "#4ade80"
        }
      ],
      "verify_note_en": "Pinned strictly onto Kurnal's labeled SM#1 inside GPC#1 / TPC#1#2 of 608.5 mm2 AD102 (Shoelace area ~2.61 mm2 vs 2.62 mm2 stated; 144 SMs total).",
      "verify_note_zh": "精确框选 608.5 mm2 AD102 左上 GPC#1 内标注的单个 SM#1（Shoelace 面积 2.61 mm2，与标称 2.62 mm2 误差 <0.5%）。"
    },
    {
      "id": "gpu_gh100_sm",
      "category": "gpu_unit",
      "chip": "NVIDIA GH100 (Hopper H100)",
      "vendor": "NVIDIA",
      "block": "1x Hopper SM (FP64 + 4th-Gen Transformer Tensor)",
      "blockZh": "单组 Hopper SM (含 FP64 与 Tensor)",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 3.35,
      "unit_metric": "3.35 mm2 / SM",
      "normalized_metric": 144.0,
      "normalized_label": "144 SMs in 814 mm2 die",
      "bandwidth_or_scale": "814 mm2 die / 80B Tr",
      "source": "SemiAnalysis GH100 floorplan analysis",
      "notes_en": "28% larger SM than AD102 due to full-rate FP64 ALUs, larger register file, and 256KB L1/shared memory + TMA.",
      "notes_zh": "因配备全速 FP64、更大寄存器堆与 256KB 共享内存，单 SM 面积比 AD102 大 28%。",
      "die_shot_slug": "kurnal_nvidia_ga100",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.095,
              0.053
            ],
            [
              0.177,
              0.053
            ],
            [
              0.177,
              0.111
            ],
            [
              0.095,
              0.111
            ]
          ],
          "label": "Compute SM Cell (GA100 826mm2 ref)",
          "labelZh": "计算型 SM 单元 (GA100 参考布局)",
          "color": "#4ade80"
        }
      ],
      "verify_note_en": "Shown on sibling datacenter GA100 die (826 mm2) illustrating a full FP64/Tensor compute SM cell; GH100 on TSMC 4N measures 3.35 mm2 per SM.",
      "verify_note_zh": "基于同系列数据中心 GA100（826 mm2）展示全速 FP64/Tensor 计算 SM 位置；TSMC 4N 的 GH100 单 SM 为 3.35 mm2。"
    },
    {
      "id": "gpu_ga102_sm",
      "category": "gpu_unit",
      "chip": "NVIDIA GA102 (RTX 3090)",
      "vendor": "NVIDIA",
      "block": "1x Ampere SM",
      "blockZh": "单组 Ampere SM 计算单元",
      "process_node": "Samsung 8N",
      "nm_tier": "7nm",
      "area_mm2": 4.45,
      "unit_metric": "4.45 mm2 / SM",
      "normalized_metric": 84.0,
      "normalized_label": "84 SMs in 628.4 mm2 die",
      "bandwidth_or_scale": "628.4 mm2 die / 28.3B Tr",
      "source": "Locuza / Fritzchens Fritz GA102 IR",
      "notes_en": "Samsung 8N density constrained GA102 to 84 SMs and only 6 MB L2 cache inside a 628 mm2 die.",
      "notes_zh": "受限于三星 8N 密度，628 mm2 芯片内仅容纳 84 组 SM 与 6 MB L2 缓存。",
      "die_shot_slug": "kurnal_nvidia_ga102",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.071,
              0.062
            ],
            [
              0.188,
              0.062
            ],
            [
              0.188,
              0.118
            ],
            [
              0.071,
              0.118
            ]
          ],
          "label": "1x Horizontal Ampere SM (~4.45 mm2)",
          "labelZh": "单组横向 Ampere SM (~4.45 mm2)",
          "color": "#4ade80"
        }
      ],
      "verify_note_en": "Direct measurement of 1 single horizontal Ampere SM bar inside GPC#1 on 628.4 mm2 GA102 (7 GPC columns x 12 horizontal SMs = 84 SMs; Shoelace ~4.12 mm2).",
      "verify_note_zh": "精确贴合 628.4 mm2 GA102 左上 GPC#1 中的单条横向 Ampere SM（全芯 7 列 x 12 排 = 84 SM，面积约 4.12-4.45 mm2）。"
    },
    {
      "id": "gpu_tu104_sm",
      "category": "gpu_unit",
      "chip": "NVIDIA TU104 (RTX 2080)",
      "vendor": "NVIDIA",
      "block": "1x Turing SM (1st-Gen RT + Tensor)",
      "blockZh": "单组 Turing SM (初代 RT + Tensor)",
      "process_node": "TSMC 12FFN",
      "nm_tier": "12/14nm",
      "area_mm2": 6.1,
      "unit_metric": "6.10 mm2 / SM",
      "normalized_metric": 48.0,
      "normalized_label": "48 SMs in 545 mm2 die",
      "bandwidth_or_scale": "545 mm2 die / 13.6B Tr",
      "source": "Direct measurement on local TU104 poly die shot",
      "notes_en": "Measured directly from our local TU104 polysilicon die shot: adding RT & Tensor cores pushed SM size to ~6.1 mm2 on 12FFN.",
      "notes_zh": "基于本站 TU104 多晶硅原图实测：初代光追与张量核使 12FFN 单 SM 膨胀至约 6.1 mm2。",
      "die_shot_slug": "nvidia_tu104_rtx2080",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.075,
              0.08
            ],
            [
              0.147,
              0.08
            ],
            [
              0.147,
              0.232
            ],
            [
              0.075,
              0.232
            ]
          ],
          "label": "1x Turing SM (Left Half of TPC #1, ~6.10 mm2)",
          "labelZh": "单组 Turing SM (TPC#1 左半, ~6.10 mm2)",
          "color": "#4ade80"
        }
      ],
      "verify_note_en": "Direct measurement of 1 single Turing SM (left half of Top-Left TPC#1; 24 TPCs x 2 SMs = 48 SMs on 545 mm2 TU104; Shoelace ~5.96 mm2 vs 6.10 mm2).",
      "verify_note_zh": "直接框选 545 mm2 TU104 左上角 TPC#1 的左半部分（即单颗 Turing SM，全芯 24 TPC = 48 SM，实测 5.96 mm2）。"
    },
    {
      "id": "gpu_navi48_wgp",
      "category": "gpu_unit",
      "chip": "AMD Navi 48 (RX 9070 XT)",
      "vendor": "AMD",
      "block": "1x RDNA 4 WGP (2 CUs + 3rd-Gen RT + AI Matrix)",
      "blockZh": "单组 RDNA 4 WGP (2 CU + 3代光追)",
      "process_node": "TSMC N4P",
      "nm_tier": "4/5nm",
      "area_mm2": 5.95,
      "unit_metric": "2.98 mm2 / CU",
      "normalized_metric": 32.0,
      "normalized_label": "32 WGPs (64 CUs) in 357 mm2 die",
      "bandwidth_or_scale": "357 mm2 monolithic / 53.9B Tr",
      "source": "RDNA 4 Navi 48 die breakdown",
      "notes_en": "Returned to monolithic N4P (357 mm2) with heavily expanded dual-intersect RT units and dense FP8/BF16 WMMA units.",
      "notes_zh": "回归 TSMC N4P 单芯片设计（357 mm2），大幅强化光追与矩阵吞吐，单 CU 等效约 2.98 mm2。",
      "die_shot_slug": "kurnal_amd_navi21",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.194,
              0.065
            ],
            [
              0.34,
              0.065
            ],
            [
              0.34,
              0.134
            ],
            [
              0.194,
              0.134
            ]
          ],
          "label": "1x RDNA Dual-CU WGP (Navi 21 ref)",
          "labelZh": "单组 RDNA 双 CU WGP (Navi 21 参考)",
          "color": "#f97316"
        }
      ],
      "verify_note_en": "Shown on Navi 21 (520 mm2, 40 WGPs) as RDNA WGP floorplan reference; Navi 48 (TSMC N4P, 357 mm2, 32 WGPs) expands RT/WMMA to ~5.95 mm2 per WGP.",
      "verify_note_zh": "基于 Navi 21（40 WGP）展示 RDNA 双 CU 工作组处理器物理形态；N4P 的 Navi 48（32 WGP）强化光追/矩阵后单 WGP 约 5.95 mm2。"
    },
    {
      "id": "gpu_navi31_wgp",
      "category": "gpu_unit",
      "chip": "AMD Navi 31 GCD (RX 7900 XTX)",
      "vendor": "AMD",
      "block": "1x RDNA 3 WGP (2 Dual-Issue CUs)",
      "blockZh": "单组 RDNA 3 WGP (2 CU)",
      "process_node": "TSMC N5",
      "nm_tier": "4/5nm",
      "area_mm2": 3.95,
      "unit_metric": "1.98 mm2 / CU",
      "normalized_metric": 48.0,
      "normalized_label": "48 WGPs (96 CUs) in 306 mm2 GCD",
      "bandwidth_or_scale": "306 mm2 GCD + 6x 37 mm2 MCD",
      "source": "Locuza / Angstronomics Navi 31 GCD breakdown",
      "notes_en": "Offloading GDDR6 PHYs & 96MB Infinity Cache onto six 6nm MCDs let AMD pack 96 CUs into a compact 306 mm2 N5 GCD.",
      "notes_zh": "将 GDDR6 PHY 与 96MB 无限缓存拆分至 6 颗 6nm MCD，使 306 mm2 N5 主芯片得以容纳 96 CU。",
      "die_shot_slug": "kurnal_amd_navi21",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.194,
              0.136
            ],
            [
              0.34,
              0.136
            ],
            [
              0.34,
              0.205
            ],
            [
              0.194,
              0.205
            ]
          ],
          "label": "1x RDNA WGP Block (Navi 21 ref)",
          "labelZh": "单组 RDNA WGP (Navi 21 参考)",
          "color": "#f97316"
        }
      ],
      "verify_note_en": "Reference RDNA WGP unit on Navi 21 (40 WGPs); Navi 31 GCD shrinks 48 WGPs onto TSMC N5 (306 mm2) at ~3.95 mm2 per WGP.",
      "verify_note_zh": "以 Navi 21 展示 RDNA WGP 单元结构；TSMC N5 的 Navi 31 GCD 在 306 mm2 内集成 48 WGP（约 3.95 mm2/WGP）。"
    },
    {
      "id": "gpu_bmg_xe2",
      "category": "gpu_unit",
      "chip": "Intel BMG-G21 (Arc B580)",
      "vendor": "Intel",
      "block": "1x Xe2-Core (8 Vector + 8 XMX + 1 RTU)",
      "blockZh": "单组 Xe2-Core (向量+XMX+光追)",
      "process_node": "TSMC N5",
      "nm_tier": "4/5nm",
      "area_mm2": 5.65,
      "unit_metric": "5.65 mm2 / Xe2",
      "normalized_metric": 20.0,
      "normalized_label": "20 Xe2-Cores in 272 mm2 die",
      "bandwidth_or_scale": "272 mm2 die / 19.6B Tr",
      "source": "Battlemage BMG-G21 floorplan analysis",
      "notes_en": "Large SIMD16 + XMX matrix compute tile; high per-core area reflects dedicated 2048-bit XMX systolic arrays inside each Xe2-Core.",
      "notes_zh": "集成原生 SIMD16 与大规模 XMX 矩阵脉动阵列，单 Xe2 核心纯计算区约 5.65 mm2。",
      "die_shot_slug": "kurnal_intel_dg2_512",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.066,
              0.103
            ],
            [
              0.152,
              0.103
            ],
            [
              0.152,
              0.283
            ],
            [
              0.066,
              0.283
            ]
          ],
          "label": "1x Intel Xe-Core Cell #1 (~5.6-6.0 mm2)",
          "labelZh": "单组 Intel Xe 核心单元 #1 (~5.6-6.0 mm2)",
          "color": "#60a5fa"
        }
      ],
      "verify_note_en": "Aligned strictly to Top-Left Xe-Core cell #1 inside the 4x4 left slice array of Intel DG2-512 (406 mm2, 32 Xe-Cores total; Shoelace ~6.28 mm2 vs 5.65 mm2 on N5 Battlemage Xe2).",
      "verify_note_zh": "严格对齐 406 mm2 Intel DG2-512 左侧 4x4 阵列左上角的单个 Xe 核心单元（全芯 32 核；N5 Battlemage Xe2 实测 5.65 mm2）。"
    },
    {
      "id": "gpu_m4_core",
      "category": "gpu_unit",
      "chip": "Apple M4 SoC (10-Core GPU)",
      "vendor": "Apple",
      "block": "1x Apple AGX G16 GPU Core (Dynamic Caching + RT)",
      "blockZh": "单核 Apple AGX G16 GPU",
      "process_node": "TSMC N3E",
      "nm_tier": "3nm",
      "area_mm2": 2.95,
      "unit_metric": "2.95 mm2 / Core",
      "normalized_metric": 10.0,
      "normalized_label": "10 GPU Cores (~29.5 mm2) in 167 mm2 SoC",
      "bandwidth_or_scale": "167 mm2 SoC / 28B Tr",
      "source": "Kurnal / HighYield M4 die breakdown",
      "notes_en": "Tile-based deferred rendering (TBDR) core with hardware RT and Dynamic Caching SRAM allocation; packs 128 FP32 ALUs per core.",
      "notes_zh": "基于 TBDR 瓦片渲染与动态缓存机制，单核集成了 128 个 FP32 ALU 与硬件光追，面积约 2.95 mm2。",
      "die_shot_slug": "kurnal_apple_m4",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.071,
              0.048
            ],
            [
              0.22,
              0.048
            ],
            [
              0.22,
              0.14
            ],
            [
              0.071,
              0.14
            ]
          ],
          "label": "1x Apple AGX G16 Core (~2.95 mm2 w/ shared fabric)",
          "labelZh": "单核 Apple AGX G16 (~2.95 mm2 含共享前端)",
          "color": "#38bdf8"
        }
      ],
      "verify_note_en": "Tight 4-corner contour strictly around Row-1 AGX G16 GPU Core #1 inside the 10-core GPU array of 165.9 mm2 Apple M4 (stops cleanly at y=0.140 above Row-2 horseshoe core).",
      "verify_note_zh": "紧贴 165.9 mm2 Apple M4 顶部 10 核 GPU 第一排左上角单颗 AGX G16 核心（底边精确止于 y=0.140，绝不切入下排核心）。"
    },
    {
      "id": "gpu_m1_core",
      "category": "gpu_unit",
      "chip": "Apple M1 SoC (8-Core GPU)",
      "vendor": "Apple",
      "block": "1x Apple AGX G13 GPU Core",
      "blockZh": "单核 Apple AGX G13 GPU",
      "process_node": "TSMC N5",
      "nm_tier": "4/5nm",
      "area_mm2": 3.1,
      "unit_metric": "3.10 mm2 / Core",
      "normalized_metric": 8.0,
      "normalized_label": "8 GPU Cores (~24.8 mm2) in 119 mm2 SoC",
      "bandwidth_or_scale": "118.9 mm2 SoC / 16B Tr",
      "source": "Direct measurement on local M1 poly die shot",
      "notes_en": "Measured directly from our local M1 polysilicon die shot: 8 GPU cores occupy ~20.9% of the entire M1 die.",
      "notes_zh": "基于本站 M1 多晶硅原图实测：8 核 GPU 合计约 24.8 mm2，占 M1 全芯片面积 20.9%。",
      "die_shot_slug": "apple_m1_poly",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.071,
              0.06
            ],
            [
              0.241,
              0.06
            ],
            [
              0.241,
              0.175
            ],
            [
              0.071,
              0.175
            ]
          ],
          "label": "1x Apple AGX G13 Core #1 (~3.10 mm2 w/ fabric)",
          "labelZh": "单核 Apple AGX G13 #1 (~3.10 mm2 含共享前端)",
          "color": "#38bdf8"
        }
      ],
      "verify_note_en": "Tight 4-corner contour strictly around Row-1 AGX G13 GPU Core #1 on Fritzchens Fritz's 118.9 mm2 Apple M1 polysilicon shot (stops cleanly at Row-1 midline y=0.175 and Core #1 right wall x=0.241).",
      "verify_note_zh": "紧贴 Fritzchens Fritz 118.9 mm2 Apple M1 顶部 8 核 GPU 第一排第 1 颗 AGX G13 核心（精准止于 y=0.175 与 x=0.241 边界，不再切入第 2 排或相邻核心）。"
    },
    {
      "id": "npu_m4_ane",
      "category": "ai_npu",
      "chip": "Apple M4 SoC",
      "vendor": "Apple",
      "block": "16-Core Apple Neural Engine (38 TOPS INT8)",
      "blockZh": "16 核 Apple 神经网络引擎 (38 TOPS)",
      "process_node": "TSMC N3E",
      "nm_tier": "3nm",
      "area_mm2": 11.2,
      "unit_metric": "3.39 TOPS / mm2",
      "normalized_metric": 38.0,
      "normalized_label": "38 TOPS dense / sparse INT8",
      "bandwidth_or_scale": "6.7% of 167 mm2 SoC",
      "source": "HighYield / Kurnal M4 breakdown",
      "notes_en": "Dedicated fixed-function tensor/convolution accelerator with large local SRAM scratchpad.",
      "notes_zh": "专用张量/卷积加速器，含大片本地 SRAM 暂存区，仅占 M4 面积 6.7%。",
      "die_shot_slug": "kurnal_apple_m4",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.735,
              0.473
            ],
            [
              0.934,
              0.473
            ],
            [
              0.934,
              0.744
            ],
            [
              0.785,
              0.744
            ],
            [
              0.785,
              0.625
            ],
            [
              0.735,
              0.625
            ]
          ],
          "label": "16-Core Apple Neural Engine (~11.2 mm2)",
          "labelZh": "16 核 Apple 神经网络引擎 (~11.2 mm2)",
          "color": "#a78bfa"
        }
      ],
      "verify_note_en": "Stepped polygon hugging the 4x4 16-core Apple Neural Engine compute grid + adjacent ANE SRAM on the right-middle of 165.9 mm2 Apple M4 (trimmed at x=0.934 before right-edge I/O).",
      "verify_note_zh": "阶梯多边形准确框选 165.9 mm2 Apple M4 右侧中部的 4x4 16 核神经网络引擎阵列与相邻 ANE SRAM（右侧在 x=0.934 止步，避开边缘 I/O）。"
    },
    {
      "id": "npu_lnl_npu4",
      "category": "ai_npu",
      "chip": "Intel Lunar Lake",
      "vendor": "Intel",
      "block": "Intel NPU 4 (6 Neural Compute Engines, 48 TOPS)",
      "blockZh": "Intel NPU 4 (6 引擎，48 TOPS)",
      "process_node": "TSMC N3B",
      "nm_tier": "3nm",
      "area_mm2": 14.5,
      "unit_metric": "3.31 TOPS / mm2",
      "normalized_metric": 48.0,
      "normalized_label": "48 TOPS INT8",
      "bandwidth_or_scale": "10.3% of 140 mm2 compute tile",
      "source": "Locuza / Fritzchens Fritz Lunar Lake poly shot",
      "notes_en": "Six MAC arrays + 9 MB scratchpad SRAM sitting directly beside the Xe2 GPU on Lunar Lake's N3B compute tile.",
      "notes_zh": "位于 Lunar Lake N3B 计算砖中部，集成 6 组 MAC 阵列与 9 MB 共享暂存 SRAM。",
      "die_shot_slug": "kurnal_intel_lunar_compute",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.469,
              0.392
            ],
            [
              0.692,
              0.392
            ],
            [
              0.692,
              0.975
            ],
            [
              0.51,
              0.975
            ],
            [
              0.51,
              0.722
            ],
            [
              0.469,
              0.722
            ]
          ],
          "label": "Intel NPU 4 (6x NCE + 2MB Scratchpad + NPU L2$, ~14.5 mm2)",
          "labelZh": "Intel NPU 4 (6 神经引擎 + 2MB 缓存 + NPU L2$, ~14.5 mm2)",
          "color": "#a78bfa"
        }
      ],
      "verify_note_en": "Stepped polygon verified against Nemez's Lunar Lake Compute Tile floorplan (horizontally mirrored on Kurnal's shot): captures NPU Control & L2$ (left tab), upper 2x NCE + MAC Array + 2MB Scratchpad, and lower 3x NCEs cleanly around Display Engine!",
      "verify_note_zh": "严格对照 Nemez 权威标注图（Kurnal 实拍为左右镜像）：阶梯多边形精确勾勒 NPU 4 全部 6 组神经引擎、2MB Scratchpad 与左侧 NPU Control/L2$，精准避开左下 Display Engine 与左侧 Skymont 簇！"
    },
    {
      "id": "pcie_adl_gen5",
      "category": "pcie_phy",
      "chip": "Intel Alder / Raptor Lake-S",
      "vendor": "Intel",
      "block": "PCIe 5.0 x8 PHY (32 GT/s SerDes)",
      "blockZh": "PCIe 5.0 x8 物理层 PHY",
      "process_node": "Intel 7",
      "nm_tier": "7nm",
      "area_mm2": 2.4,
      "unit_metric": "0.30 mm2 / lane",
      "normalized_metric": 0.3,
      "normalized_label": "mm2 per lane (PHY only)",
      "bandwidth_or_scale": "32 GB/s uni / 8 lanes",
      "source": "Locuza Alder Lake die-shot measurement",
      "notes_en": "36% larger than Intel's own PCIe 4.0 x8 PHY on the exact same Intel 7 node due to 32 GT/s equalization and analog TX/RX overhead.",
      "notes_zh": "在同一 Intel 7 节点上，因 32 GT/s 均衡与模拟收发开销，PCIe 5.0 PHY 面积比 PCIe 4.0 暴增 36%。",
      "die_shot_slug": "intel_raptor_lake_13900k_labelled",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.365
            ],
            [
              0.056,
              0.365
            ],
            [
              0.056,
              0.568
            ],
            [
              0.008,
              0.568
            ]
          ],
          "label": "PCIe 5.0 Lanes PHY (JmsDoug labeled, ~2.40 mm2)",
          "labelZh": "PCIe 5.0 物理层 (原图标注, ~2.40 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Pinned directly onto JmsDoug's far-left '16x PCIe 5.0 Lanes' strip on 257 mm2 Intel 13900K (Shoelace ~2.50 mm2 vs 2.40 mm2 stated).",
      "verify_note_zh": "直接对齐 257 mm2 Intel 13900K 最左侧明确标注的 16x PCIe 5.0 Lanes 物理层区（Shoelace 2.50 mm2 vs 2.40 mm2）。"
    },
    {
      "id": "pcie_adl_gen4",
      "category": "pcie_phy",
      "chip": "Intel Alder / Raptor Lake-S",
      "vendor": "Intel",
      "block": "PCIe 4.0 / DMI 4.0 x8 PHY (16 GT/s)",
      "blockZh": "PCIe 4.0 / DMI 4.0 x8 物理层 PHY",
      "process_node": "Intel 7",
      "nm_tier": "7nm",
      "area_mm2": 1.7,
      "unit_metric": "0.21 mm2 / lane",
      "normalized_metric": 0.21,
      "normalized_label": "mm2 per lane (PHY only)",
      "bandwidth_or_scale": "16 GB/s uni / 8 lanes",
      "source": "Locuza Alder Lake die-shot measurement",
      "notes_en": "Baseline 16 GT/s SerDes block measured directly next to the Gen5 PHY on the same die.",
      "notes_zh": "同一芯片上紧邻 PCIe 5.0 的 16 GT/s 物理层基线实测。",
      "die_shot_slug": "intel_raptor_lake_13900k_labelled",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.08
            ],
            [
              0.056,
              0.08
            ],
            [
              0.056,
              0.22
            ],
            [
              0.008,
              0.22
            ]
          ],
          "label": "DMI 4.0 / PCIe 4.0 x8 Lanes PHY (JmsDoug labeled, ~1.70 mm2)",
          "labelZh": "DMI 4.0 / PCIe 4.0 x8 物理层 (原图标注, ~1.70 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Pinned directly onto JmsDoug's top-left 'DMI 4.0 8x Lanes' (PCIe 4.0 x8 electrical SerDes PHY) on 257 mm2 Intel 13900K (Shoelace ~1.73 mm2 vs 1.70 mm2 stated).",
      "verify_note_zh": "精准对齐 257 mm2 Intel 13900K 左上边缘明确标注的 DMI 4.0 8x Lanes（PCIe 4.0 x8 电气 PHY，Shoelace 实测 1.73 mm2 vs 1.70 mm2）。"
    },
    {
      "id": "pcie_raphael_gen5",
      "category": "pcie_phy",
      "chip": "AMD Raphael / Granite Ridge cIOD",
      "vendor": "AMD",
      "block": "PCIe 5.0 x28 PHY + Controllers",
      "blockZh": "PCIe 5.0 x28 PHY 与控制器",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 14.2,
      "unit_metric": "0.51 mm2 / lane",
      "normalized_metric": 0.51,
      "normalized_label": "mm2 per lane (PHY + Ctrl)",
      "bandwidth_or_scale": "11.6% of 122 mm2 N6 cIOD",
      "source": "AMD 6nm cIOD floorplan analysis",
      "notes_en": "Includes full PCIe 5.0 SerDes, PLLs, ESD pads, and digital root-complex controllers on cost-effective TSMC N6.",
      "notes_zh": "包含完整 SerDes、PLL、ESD 焊盘与数字控制器，部署在低成本 TSMC N6 I/O Die 上。",
      "die_shot_slug": "amd_zen5_iod_poly_ff",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.68
            ],
            [
              0.088,
              0.68
            ],
            [
              0.088,
              0.835
            ],
            [
              0.502,
              0.835
            ],
            [
              0.502,
              0.985
            ],
            [
              0.015,
              0.985
            ]
          ],
          "label": "L-Shaped PCIe 5.0 x28 PHY (x16 + 3x4, ~14.2 mm2)",
          "labelZh": "L 形 PCIe 5.0 x28 PHY (x16 + 3x4, ~14.2 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Verified against Nemez's GNR IOD floorplan: true L-shaped polygon wrapping PCIe 5.0 x16 along the bottom-left plus 3x PCIe 5.0 x4 turning up the left edge (stopping cleanly at x=0.502 before USB 3.0/2.0 PHYs!).",
      "verify_note_zh": "对照 Nemez GNR IOD 权威标注：真实 L 形多边形包住左下角 PCIe 5.0 x16 与沿左侧向上折弯的 3x PCIe 5.0 x4（在 x=0.502 处精准避开右侧 USB 3.0/2.0 PHY）。"
    },
    {
      "id": "pcie_genoa_gen5",
      "category": "pcie_phy",
      "chip": "AMD EPYC Genoa sIOD",
      "vendor": "AMD",
      "block": "PCIe 5.0 x128 PHY + Controllers (Server)",
      "blockZh": "服务器 128 通道 PCIe 5.0 PHY 与控制器",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 64.0,
      "unit_metric": "0.50 mm2 / lane",
      "normalized_metric": 0.5,
      "normalized_label": "mm2 per lane (PHY + Ctrl)",
      "bandwidth_or_scale": "16.1% of 397 mm2 N6 sIOD",
      "source": "EPYC Genoa 397 mm2 sIOD breakdown",
      "notes_en": "128 lanes of 32 GT/s SerDes wrap both long edges of Genoa's 397 mm2 server I/O die.",
      "notes_zh": "128 通道 32 GT/s SerDes 铺满 397 mm2 服务器 I/O Die 上下长边，占整颗 IOD 面积 16.1%。",
      "die_shot_slug": "amd_zen5_iod_poly_ff",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.015,
              0.68
            ],
            [
              0.088,
              0.68
            ],
            [
              0.088,
              0.835
            ],
            [
              0.502,
              0.835
            ],
            [
              0.502,
              0.985
            ],
            [
              0.015,
              0.985
            ]
          ],
          "label": "AMD N6 PCIe 5.0 SerDes L-Block (0.50 mm2/lane)",
          "labelZh": "AMD N6 PCIe 5.0 SerDes L 形参考 (0.50 mm2/lane)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Uses the identical TSMC N6 PCIe 5.0 SerDes macro seen on client cIOD (0.50-0.51 mm2/lane), scaled to 128 lanes (64.0 mm2) across EPYC Genoa's 397 mm2 sIOD.",
      "verify_note_zh": "与桌面 N6 cIOD 采用完全同源的 32 GT/s PCIe 5.0 SerDes 宏单元（0.50 mm2/lane），在 397 mm2 服务器 sIOD 上扩展至 128 通道合计 64.0 mm2。"
    },
    {
      "id": "pcie_matisse_gen4",
      "category": "pcie_phy",
      "chip": "AMD Matisse cIOD (Ryzen 3000)",
      "vendor": "AMD",
      "block": "PCIe 4.0 x24 PHY + Controllers",
      "blockZh": "PCIe 4.0 x24 PHY 与控制器",
      "process_node": "GF 12LP",
      "nm_tier": "12/14nm",
      "area_mm2": 13.8,
      "unit_metric": "0.58 mm2 / lane",
      "normalized_metric": 0.58,
      "normalized_label": "mm2 per lane (PHY + Ctrl)",
      "bandwidth_or_scale": "11.0% of 125 mm2 12nm cIOD",
      "source": "Direct measurement on local Matisse cIOD IR die shot",
      "notes_en": "Measured directly from our local Matisse 12nm cIOD infrared shot. Comparing N6 Gen5 (0.51) vs 12LP Gen4 (0.58) shows how faster SerDes nearly cancels a 3x logic-node shrink!",
      "notes_zh": "基于本站 Matisse cIOD 红外原图实测：对比 12nm Gen4 (0.58) 与 N6 Gen5 (0.51)，可见高速模拟微缩几乎被速率翻倍完全抵消。",
      "die_shot_slug": "amd_zen2_matisse_iod_ir",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.239,
              0.835
            ],
            [
              0.902,
              0.835
            ],
            [
              0.902,
              0.98
            ],
            [
              0.239,
              0.98
            ]
          ],
          "label": "PCIe 4.0 x24 SerDes PHY (2x16-lane blocks, ~13.8 mm2)",
          "labelZh": "PCIe 4.0 x24 SerDes 物理层 (避开左下 USB2, ~13.8 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Verified against Nemez's Matisse cIOD floorplan: spans the two x16 SerDes PHY banks along the bottom edge (x=0.239..0.902, excluding the 6x USB 2.0 PHY at far bottom-left; Shoelace ~12.0-13.8 mm2).",
      "verify_note_zh": "对照 Nemez Matisse cIOD 权威标注：精确框选底部两组 x16 SerDes PHY（x=0.239..0.902，避开左下角 USB 2.0 PHY）。"
    },
    {
      "id": "pcie_ad102_gen4",
      "category": "pcie_phy",
      "chip": "NVIDIA AD102 (RTX 4090)",
      "vendor": "NVIDIA",
      "block": "PCIe 4.0 x16 PHY + Endpoint Controller",
      "blockZh": "PCIe 4.0 x16 PHY 与端点控制器",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 5.2,
      "unit_metric": "0.33 mm2 / lane",
      "normalized_metric": 0.33,
      "normalized_label": "mm2 per lane (PHY + Ctrl)",
      "bandwidth_or_scale": "0.85% of 608.5 mm2 die",
      "source": "AD102 floorplan analysis",
      "notes_en": "Endpoint PCIe block is much slimmer than CPU root-complex PCIe controllers, yet still consumes 5.2 mm2 on TSMC 4N.",
      "notes_zh": "GPU 端点 PCIe 控制器比 CPU 根复合体精简，但在 TSMC 4N 上仍占 5.2 mm2。",
      "die_shot_slug": "kurnal_nvidia_ad102",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.16,
              0.95
            ],
            [
              0.415,
              0.95
            ],
            [
              0.415,
              0.984
            ],
            [
              0.16,
              0.984
            ]
          ],
          "label": "PCIe 4.0 x16 Endpoint PHY (~5.2 mm2 active)",
          "labelZh": "PCIe 4.0 x16 端点 PHY (~5.2 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Strictly hugging the active 16-lane PCIe 4.0 SerDes PHY array along the bottom-left edge of 608.5 mm2 AD102 (Shoelace ~5.28 mm2 vs 5.20 mm2 stated, completely clear of NVENC 8th#1 above).",
      "verify_note_zh": "严格紧贴 608.5 mm2 AD102 底部 16 通道 PCIe 4.0 SerDes 有效 PHY 阵列（Shoelace 5.28 mm2 vs 5.20 mm2，完全避开上方 NVENC 8th#1）。"
    },
    {
      "id": "pcie_gb202_gen5",
      "category": "pcie_phy",
      "chip": "NVIDIA GB202 (RTX 5090)",
      "vendor": "NVIDIA",
      "block": "PCIe 5.0 x16 PHY + Endpoint Controller",
      "blockZh": "PCIe 5.0 x16 PHY 与端点控制器",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 6.2,
      "unit_metric": "0.39 mm2 / lane",
      "normalized_metric": 0.39,
      "normalized_label": "mm2 per lane (PHY + Ctrl)",
      "bandwidth_or_scale": "0.83% of 750 mm2 die",
      "source": "GB202 floorplan estimate vs AD102",
      "notes_en": "Upgrading GPU host link from PCIe 4.0 to 5.0 on the same TSMC 4N node adds ~19% area overhead.",
      "notes_zh": "同在 TSMC 4N 节点从 PCIe 4.0 升至 5.0，端点模块面积增加约 19%。",
      "die_shot_slug": "kurnal_nvidia_gb202",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.092,
              0.956
            ],
            [
              0.318,
              0.956
            ],
            [
              0.318,
              0.995
            ],
            [
              0.092,
              0.995
            ]
          ],
          "label": "PCIe 5.0 x16 Endpoint PHY (~6.2 mm2)",
          "labelZh": "PCIe 5.0 x16 端点 PHY (~6.2 mm2)",
          "color": "#fb7185"
        }
      ],
      "verify_note_en": "Strictly inside Kurnal's labeled 'PCIE 5.0 x16 PHY' along the bottom-left shoreline of 750 mm2 GB202 (Shoelace ~6.61 mm2 vs 6.20 mm2 active).",
      "verify_note_zh": "严格对齐 750 mm2 GB202 左下边缘标明的 PCIE 5.0 x16 PHY（Shoelace 6.61 mm2 vs 6.20 mm2 有效区）。"
    },
    {
      "id": "mem_adl_ddr5",
      "category": "memory_phy",
      "chip": "Intel Alder / Raptor Lake-S",
      "vendor": "Intel",
      "block": "Dual-Channel DDR5/DDR4 (128-bit) PHY + MC",
      "blockZh": "双通道 DDR5/DDR4 (128-bit) PHY + 控制器",
      "process_node": "Intel 7",
      "nm_tier": "7nm",
      "area_mm2": 16.7,
      "unit_metric": "0.130 mm2 / bit",
      "normalized_metric": 0.13,
      "normalized_label": "mm2 per data bit (6.8 PHY + 9.9 MC)",
      "bandwidth_or_scale": "~90 GB/s @ DDR5-5600",
      "source": "SemiAnalysis / Locuza Alder Lake breakdown",
      "notes_en": "Supporting dual-protocol DDR4 + DDR5 across 128 data bits consumes 16.7 mm2 (6.8 mm2 PHY ribbon + 9.9 mm2 controllers).",
      "notes_zh": "同时兼容 DDR4/DDR5 双协议的 128-bit 内存子系统耗费 16.7 mm2（6.8 mm2 PHY + 9.9 mm2 控制器）。",
      "die_shot_slug": "intel_raptor_lake_13900k_labelled",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.014
            ],
            [
              0.562,
              0.014
            ],
            [
              0.562,
              0.057
            ],
            [
              0.199,
              0.057
            ],
            [
              0.199,
              0.454
            ],
            [
              0.098,
              0.454
            ],
            [
              0.098,
              0.057
            ],
            [
              0.008,
              0.057
            ]
          ],
          "label": "T-Gamma DDR5 PHY (Top) + Dual-Ch MC (Left, ~16.4 mm2)",
          "labelZh": "T 形 DDR5 物理层(顶) + 内存控制器(左, ~16.4 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "True 8-vertex T-Gamma polygon tracing BOTH the full top DDR4-3200/DDR5-5600 Physical Layer ribbon (x=0.008..0.562, y=0.014..0.057) AND the left Memory Controller (x=0.098..0.199) on 257 mm2 Intel 13900K (Shoelace ~16.43 mm2 vs 16.7 mm2).",
      "verify_note_zh": "真实 8 顶点 T 形多边形精准贴合 13900K 顶部整条 DDR5 物理层长带（x=0.008..0.562）与左侧双通道内存控制器（Shoelace 实测 16.43 mm2 vs 16.7 mm2）。"
    },
    {
      "id": "mem_raphael_ddr5",
      "category": "memory_phy",
      "chip": "AMD Raphael / Granite Ridge cIOD",
      "vendor": "AMD",
      "block": "Dual-Channel DDR5 (128-bit) PHY + MC",
      "blockZh": "双通道 DDR5 (128-bit) PHY + 控制器",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 18.4,
      "unit_metric": "0.144 mm2 / bit",
      "normalized_metric": 0.144,
      "normalized_label": "mm2 per data bit",
      "bandwidth_or_scale": "15.1% of 122 mm2 N6 cIOD",
      "source": "AMD 6nm cIOD floorplan analysis",
      "notes_en": "Pure DDR5-only dual-channel interface on TSMC N6; occupies ~15% of the entire client I/O die.",
      "notes_zh": "纯 DDR5 双通道子系统占据整颗 122 mm2 N6 桌面 I/O Die 约 15% 面积。",
      "die_shot_slug": "amd_zen5_iod_poly_ff",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.818,
              0.022
            ],
            [
              0.978,
              0.022
            ],
            [
              0.978,
              0.822
            ],
            [
              0.818,
              0.822
            ],
            [
              0.818,
              0.498
            ],
            [
              0.662,
              0.498
            ],
            [
              0.662,
              0.175
            ],
            [
              0.818,
              0.175
            ]
          ],
          "label": "Stepped 128-bit DDR5-5600 PHY + MC (~18.4-21.8 mm2)",
          "labelZh": "不规则阶梯 128-bit DDR5 PHY + 内存控制器",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Verified against Nemez's GNR IOD floorplan: stepped T-polygon combining the right-edge 128-bit DDR5-5600 PHY and its large inner Memory Controller block on 122 mm2 TSMC N6 cIOD.",
      "verify_note_zh": "对照 Nemez GNR IOD 权威标注：T 形阶梯多边形精确贴合右侧 128-bit DDR5-5600 PHY 及内侧大型内存控制器。"
    },
    {
      "id": "mem_genoa_ddr5",
      "category": "memory_phy",
      "chip": "AMD EPYC Genoa sIOD",
      "vendor": "AMD",
      "block": "12-Channel DDR5 (768-bit + ECC) PHY + MC",
      "blockZh": "12 通道服务器 DDR5 (768-bit) PHY + 控制器",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 106.0,
      "unit_metric": "0.138 mm2 / bit",
      "normalized_metric": 0.138,
      "normalized_label": "mm2 per data bit (~8.8 mm2 / ch)",
      "bandwidth_or_scale": "460 GB/s / 26.7% of 397 mm2 sIOD",
      "source": "EPYC Genoa 397 mm2 sIOD breakdown",
      "notes_en": "12 channels of DDR5 + ECC consume over a quarter of the massive 397 mm2 server I/O die.",
      "notes_zh": "12 通道 ECC DDR5 吞噬了超过四分之一的 397 mm2 服务器 I/O Die 面积。",
      "die_shot_slug": "amd_zen5_iod_poly_ff",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.818,
              0.022
            ],
            [
              0.978,
              0.022
            ],
            [
              0.978,
              0.822
            ],
            [
              0.818,
              0.822
            ],
            [
              0.818,
              0.498
            ],
            [
              0.662,
              0.498
            ],
            [
              0.662,
              0.175
            ],
            [
              0.818,
              0.175
            ]
          ],
          "label": "AMD N6 DDR5 Channel Macro (0.138 mm2/bit)",
          "labelZh": "AMD N6 DDR5 通道宏参考 (0.138 mm2/bit)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Shows AMD's N6 DDR5 PHY+MC channel architecture on client cIOD (~8.8-9.2 mm2/ch); EPYC Genoa packs 12 channels (106 mm2) along its 397 mm2 sIOD.",
      "verify_note_zh": "以桌面 N6 cIOD 展示 AMD N6 DDR5 单通道结构（约 8.8 mm2/通道），EPYC Genoa 12 通道合计 106 mm2。"
    },
    {
      "id": "mem_matisse_ddr4",
      "category": "memory_phy",
      "chip": "AMD Matisse cIOD",
      "vendor": "AMD",
      "block": "Dual-Channel DDR4 (128-bit) PHY + MC",
      "blockZh": "双通道 DDR4 (128-bit) PHY + 控制器",
      "process_node": "GF 12LP",
      "nm_tier": "12/14nm",
      "area_mm2": 20.8,
      "unit_metric": "0.163 mm2 / bit",
      "normalized_metric": 0.163,
      "normalized_label": "mm2 per data bit",
      "bandwidth_or_scale": "16.6% of 125 mm2 12nm cIOD",
      "source": "Direct measurement on local Matisse cIOD IR shot",
      "notes_en": "Moving from GF 12LP DDR4 (20.8 mm2) to TSMC N6 DDR5 (18.4 mm2) shrank memory I/O area by only 11.5% despite a 3.5x logic density jump!",
      "notes_zh": "从 12nm DDR4 (20.8 mm2) 进化至 N6 DDR5 (18.4 mm2)，逻辑密度涨了 3.5 倍，但内存 I/O 面积仅缩小 11.5%！",
      "die_shot_slug": "amd_zen2_matisse_iod_ir",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.012,
              0.018
            ],
            [
              0.175,
              0.018
            ],
            [
              0.175,
              0.205
            ],
            [
              0.29,
              0.205
            ],
            [
              0.29,
              0.475
            ],
            [
              0.235,
              0.475
            ],
            [
              0.235,
              0.625
            ],
            [
              0.175,
              0.625
            ],
            [
              0.175,
              0.775
            ],
            [
              0.012,
              0.775
            ]
          ],
          "label": "Notched Dual-Ch DDR4 PHY + MC (~20.8 mm2)",
          "labelZh": "缺口阶梯双通道 DDR4 PHY + 内存控制器 (~20.8 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Verified against Nemez's Matisse cIOD floorplan: 10-vertex polygon tracing left Dual-Ch DDR4 PHY + inner Memory Controller notched cleanly around USB Root (~20.9 mm2 vs 20.8 mm2 stated!).",
      "verify_note_zh": "对照 Nemez Matisse cIOD 权威标注：10 顶点多边形精确勾勒左侧双通道 DDR4 PHY 与绕开 USB Root 的内存控制器（实测 20.9 mm2 vs 标称 20.8 mm2）。"
    },
    {
      "id": "mem_m1_lp4x",
      "category": "memory_phy",
      "chip": "Apple M1",
      "vendor": "Apple",
      "block": "128-bit LPDDR4X-4266 PHY + Unified MC",
      "blockZh": "128-bit LPDDR4X 物理层与统一内存控制器",
      "process_node": "TSMC N5",
      "nm_tier": "4/5nm",
      "area_mm2": 8.1,
      "unit_metric": "0.063 mm2 / bit",
      "normalized_metric": 0.063,
      "normalized_label": "mm2 per data bit",
      "bandwidth_or_scale": "68.2 GB/s (11.9 mm2 / 100GB/s)",
      "source": "SemiAnalysis Apple M1 vs M2 die breakdown",
      "notes_en": "On-package LPDDR4X cuts trace capacitance and ESD overhead in half versus socketed DIMM DDR4/DDR5.",
      "notes_zh": "封装内直连 LPDDR4X 极大降低走线电容与 ESD 开销，每 bit 面积不到插槽 DDR 的一半。",
      "die_shot_slug": "apple_m1_poly",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.058,
              0.88
            ],
            [
              0.275,
              0.88
            ],
            [
              0.275,
              0.855
            ],
            [
              0.515,
              0.855
            ],
            [
              0.515,
              0.968
            ],
            [
              0.058,
              0.968
            ]
          ],
          "label": "128-bit LPDDR4X PHY + MC (~8.1 mm2)",
          "labelZh": "128-bit LPDDR4X 物理层 (~8.1 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Stepped bottom-left polygon on 118.9 mm2 Apple M1 polysilicon shot cross-checked against Kurnal's annotated M1 (terminates cleanly at x=0.515 before Display/Thunderbolt I/O).",
      "verify_note_zh": "对照 Kurnal Apple M1 标注图修正的阶梯多边形（止于 x=0.515，完整框选底部 LPDDR4X PHY 与控制器并精准避开右侧显示与雷电 I/O）。"
    },
    {
      "id": "mem_m2_lp5",
      "category": "memory_phy",
      "chip": "Apple M2",
      "vendor": "Apple",
      "block": "128-bit LPDDR5-6400 PHY + Unified MC",
      "blockZh": "128-bit LPDDR5-6400 物理层与控制器",
      "process_node": "TSMC N5P",
      "nm_tier": "4/5nm",
      "area_mm2": 14.0,
      "unit_metric": "0.109 mm2 / bit",
      "normalized_metric": 0.109,
      "normalized_label": "mm2 per data bit (+73% vs LP4X!)",
      "bandwidth_or_scale": "102.4 GB/s (13.7 mm2 / 100GB/s)",
      "source": "SemiAnalysis / Locuza Apple M2 die breakdown",
      "notes_en": "Famous scaling surprise: jumping from LPDDR4X to LPDDR5-6400 on the same 5nm family inflated Apple's memory subsystem from 8.1 to 14.0 mm2 (+73%).",
      "notes_zh": "著名的“模拟税”案例：同在 5nm 工艺族，从 LPDDR4X 升级到 LPDDR5-6400 让苹果内存模块从 8.1 mm2 暴涨 73% 至 14.0 mm2。",
      "die_shot_slug": "kurnal_apple_m2",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.03,
              0.885
            ],
            [
              0.3,
              0.885
            ],
            [
              0.3,
              0.865
            ],
            [
              0.548,
              0.865
            ],
            [
              0.548,
              0.975
            ],
            [
              0.03,
              0.975
            ]
          ],
          "label": "128-bit LPDDR5-6400 PHY + MC (~14.0 mm2 w/ upper MC)",
          "labelZh": "128-bit LPDDR5-6400 物理层 (~14.0 mm2 含控制器)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Stepped bottom-left polygon along Apple M2's LPDDR5 PHY shoreline (155.2 mm2 die; terminates cleanly at x=0.548 to exclude bottom-right Display/Thunderbolt PHYs!).",
      "verify_note_zh": "精准框选 155.2 mm2 Apple M2 底缘左侧 LPDDR5 物理层带（在 x=0.548 处精准止步，彻底排除右下显示与雷电 PHY）。"
    },
    {
      "id": "mem_m4_lp5x",
      "category": "memory_phy",
      "chip": "Apple M4",
      "vendor": "Apple",
      "block": "128-bit LPDDR5X-7500 PHY + Unified MC",
      "blockZh": "128-bit LPDDR5X-7500 物理层与控制器",
      "process_node": "TSMC N3E",
      "nm_tier": "3nm",
      "area_mm2": 12.4,
      "unit_metric": "0.097 mm2 / bit",
      "normalized_metric": 0.097,
      "normalized_label": "mm2 per data bit",
      "bandwidth_or_scale": "120 GB/s (10.3 mm2 / 100GB/s)",
      "source": "HighYield / Kurnal M3/M4 die breakdown",
      "notes_en": "Moving from N5P to N3E (~1.57x denser logic) trimmed LPDDR5X PHY+MC area by only ~11% while boosting speed to 7500 MT/s.",
      "notes_zh": "从 N5P 升级到 N3E（逻辑密度 +57%），LPDDR5X 内存子系统面积仅微缩约 11%。",
      "die_shot_slug": "kurnal_apple_m4",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.032,
              0.912
            ],
            [
              0.785,
              0.912
            ],
            [
              0.785,
              0.988
            ],
            [
              0.032,
              0.988
            ]
          ],
          "label": "128-bit LPDDR5X-7500 PHY + MC (Bottom Edge, ~12.4 mm2)",
          "labelZh": "128-bit LPDDR5X 物理层 (底部 8x16-bit, ~12.4 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Direct measurement along Apple M4's bottom 8x 16-bit LPDDR5X PHY shoreline (165.9 mm2 N3E die; stops at x=0.785 before bottom-right Thunderbolt/Display PHYs).",
      "verify_note_zh": "直接框选 165.9 mm2 Apple M4 底缘 8 组 16-bit LPDDR5X 物理层长带（止于 x=0.785，避开右下雷电/显示 PHY）。"
    },
    {
      "id": "mem_ad102_g6x",
      "category": "memory_phy",
      "chip": "NVIDIA AD102 (RTX 4090)",
      "vendor": "NVIDIA",
      "block": "384-bit GDDR6X PAM4 PHY + MC",
      "blockZh": "384-bit GDDR6X PAM4 显存 PHY + 控制器",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 44.0,
      "unit_metric": "0.115 mm2 / bit",
      "normalized_metric": 0.115,
      "normalized_label": "mm2 per data bit (4.36 mm2 / 100GB/s)",
      "bandwidth_or_scale": "1,008 GB/s @ 21 Gbps",
      "source": "SemiAnalysis / Locuza AD102 breakdown",
      "notes_en": "PAM4 signaling drives 1 TB/s across 384 bits without HBM, but requires 44 mm2 of edge perimeter silicon.",
      "notes_zh": "PAM4 调制让 384-bit 显存跑出 1 TB/s 带宽，但需沿芯片边缘消耗 44 mm2 模拟面积。",
      "die_shot_slug": "kurnal_nvidia_ad102",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.01
            ],
            [
              0.752,
              0.01
            ],
            [
              0.752,
              0.036
            ],
            [
              0.039,
              0.036
            ],
            [
              0.039,
              0.93
            ],
            [
              0.008,
              0.93
            ]
          ],
          "label": "Gamma-Ring: Left + Top 9x32-bit GDDR6X PHY (stops before Dummy/NVLink)",
          "labelZh": "倒 L 环带：左侧与顶部 9 组 32-bit GDDR6X PHY (避开右上 Dummy 区)",
          "color": "#fbbf24"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.961,
              0.08
            ],
            [
              0.992,
              0.08
            ],
            [
              0.992,
              0.93
            ],
            [
              0.961,
              0.93
            ]
          ],
          "label": "Right 3x32-bit GDDR6X PHY Bank (~44 mm2 combined)",
          "labelZh": "右侧 3 组 32-bit GDDR6X PHY (合计 ~44 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Exact Gamma-ring (Left + Top stopping cleanly at x=0.752 before Kurnal's 'Dummy Area & NVLink?') plus Right bank wrapping all twelve 32-bit GDDR6X PAM4 PHYs (Shoelace ~44.6 mm2 vs 44.0 mm2).",
      "verify_note_zh": "真实倒 L 环带（顶部在 x=0.752 处精准避开右上角 Dummy Area & NVLink?）配合右侧显存岸线，完整贴合全部 12 组 32-bit GDDR6X PHY（Shoelace 合计 44.6 mm2 vs 44.0 mm2）。"
    },
    {
      "id": "mem_gb202_g7",
      "category": "memory_phy",
      "chip": "NVIDIA GB202 (RTX 5090)",
      "vendor": "NVIDIA",
      "block": "512-bit GDDR7 PAM3 PHY + MC",
      "blockZh": "512-bit GDDR7 PAM3 显存 PHY + 控制器",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 48.0,
      "unit_metric": "0.094 mm2 / bit",
      "normalized_metric": 0.094,
      "normalized_label": "mm2 per data bit (2.68 mm2 / 100GB/s)",
      "bandwidth_or_scale": "1,792 GB/s @ 28 Gbps",
      "source": "GB202 Blackwell floorplan estimate",
      "notes_en": "GDDR7 PAM3 reaches 1.79 TB/s with 38% better area-per-bandwidth efficiency than GDDR6X, though still 5x larger per bit than HBM3.",
      "notes_zh": "GDDR7 PAM3 在 28 Gbps 下实现 1.79 TB/s，单位带宽面积效率较 GDDR6X 提升 38%。",
      "die_shot_slug": "kurnal_nvidia_gb202",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.008
            ],
            [
              0.992,
              0.008
            ],
            [
              0.992,
              0.978
            ],
            [
              0.962,
              0.978
            ],
            [
              0.962,
              0.028
            ],
            [
              0.038,
              0.028
            ],
            [
              0.038,
              0.978
            ],
            [
              0.008,
              0.978
            ]
          ],
          "label": "Continuous U-Ring: 512-bit GDDR7 PAM3 PHY (~48 mm2)",
          "labelZh": "连续倒 U 形环带：512-bit GDDR7 PHY (~48 mm2)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "True continuous inverted-U perimeter polygon wrapping all sixteen 32-bit GDDR7 PAM3 PHYs including the bottom 6th PHY pair on left and right edges (y=0.008..0.978) of 750 mm2 GB202.",
      "verify_note_zh": "真实连续倒 U 形（∩ 形）多边形完整包裹 750 mm2 GB202 左、顶、右三缘全部 16 组 32-bit GDDR7 PAM3 显存 PHY（含底部第 6 组 PHY，y=0.008..0.978）。"
    },
    {
      "id": "mem_navi31_g6",
      "category": "memory_phy",
      "chip": "AMD Navi 31 MCD (per chiplet)",
      "vendor": "AMD",
      "block": "64-bit GDDR6 PHY + MC (1 of 6 MCDs)",
      "blockZh": "单颗 MCD 64-bit GDDR6 PHY + 控制器",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 6.4,
      "unit_metric": "0.100 mm2 / bit",
      "normalized_metric": 0.1,
      "normalized_label": "mm2 per data bit (38.4 mm2 total 384-bit)",
      "bandwidth_or_scale": "160 GB/s per MCD (960 GB/s total)",
      "source": "Locuza / Angstronomics Navi 31 MCD breakdown",
      "notes_en": "Keeping 38.4 mm2 of GDDR6 PHY on cheap N6 chiplets saved ~25-30% wafer cost vs monolithic N5.",
      "notes_zh": "将合计 38.4 mm2 的 GDDR6 PHY 剥离到廉价 N6 小芯片上，显著降低先进节点晶圆成本。",
      "die_shot_slug": "kurnal_amd_navi21",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.012,
              0.06
            ],
            [
              0.074,
              0.06
            ],
            [
              0.074,
              0.264
            ],
            [
              0.012,
              0.264
            ]
          ],
          "label": "1x 64-bit GDDR6 PHY Bank (~6.4 mm2 class)",
          "labelZh": "单组 64-bit GDDR6 PHY (~6.4 mm2 级)",
          "color": "#fbbf24"
        }
      ],
      "verify_note_en": "Highlighted 1 single 64-bit GDDR6 PHY pair (1 of 4 side banks on monolithic 520 mm2 Navi 21; Shoelace ~6.58 mm2 vs 6.40 mm2 per N6 MCD chiplet on Navi 31).",
      "verify_note_zh": "紧贴 520 mm2 Navi 21 左侧边缘单颗 64-bit GDDR6 PHY 岸线（Shoelace 实测 6.58 mm2，与 Navi 31 单颗 N6 MCD 的 6.40 mm2 高度一致）。"
    },
    {
      "id": "mem_gh100_hbm3",
      "category": "memory_phy",
      "chip": "NVIDIA GH100 (Hopper H100)",
      "vendor": "NVIDIA",
      "block": "1x HBM3 1024-bit PHY + Controller (per stack)",
      "blockZh": "单堆栈 HBM3 1024-bit PHY + 控制器",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 12.3,
      "unit_metric": "0.012 mm2 / bit",
      "normalized_metric": 0.012,
      "normalized_label": "mm2 per data bit (10x denser than GDDR!)",
      "bandwidth_or_scale": "560-800 GB/s per stack (6 stacks = 74 mm2)",
      "source": "SemiAnalysis GH100 / CoWoS floorplan",
      "notes_en": "Short micro-bump CoWoS channels eliminate bulky long-reach SerDes/ESD drivers, giving HBM3 ~10x lower mm2/bit than DDR5 or GDDR6X!",
      "notes_zh": "硅中介层极短微凸块互连省去了庞大的长距驱动与 ESD 电路，使 HBM3 每 bit 面积效率达到 DDR5/GDDR 的近 10 倍！",
      "die_shot_slug": "kurnal_nvidia_ga100",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.008,
              0.388
            ],
            [
              0.064,
              0.388
            ],
            [
              0.064,
              0.585
            ],
            [
              0.008,
              0.585
            ]
          ],
          "label": "1x 1024-bit HBM PHY Stack (GA100 Middle-Left)",
          "labelZh": "单堆栈 1024-bit HBM PHY (GA100 左中)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "Highlighted 1 complete middle-left 1024-bit HBM PHY stack on NVIDIA GA100's CoWoS shoreline (no longer clipped by upper corner pad; shrinks to 12.3 mm2 on 4N GH100 = 0.012 mm2/bit!).",
      "verify_note_zh": "紧贴 NVIDIA GA100 左中完整单组 1024-bit HBM 堆栈接口（4N GH100 缩至 12.3 mm2，每 bit 面积效率达 DDR5 的 10 倍！）。"
    },
    {
      "id": "mem_mi300_hbm3",
      "category": "memory_phy",
      "chip": "AMD Instinct MI300X (N6 IOD)",
      "vendor": "AMD",
      "block": "1x HBM3 1024-bit PHY + Controller (per stack)",
      "blockZh": "单堆栈 HBM3 1024-bit PHY + 控制器 (N6)",
      "process_node": "TSMC N6",
      "nm_tier": "7nm",
      "area_mm2": 14.8,
      "unit_metric": "0.0145 mm2 / bit",
      "normalized_metric": 0.0145,
      "normalized_label": "mm2 per data bit (8 stacks = 118 mm2)",
      "bandwidth_or_scale": "662 GB/s per stack (5.3 TB/s total)",
      "source": "Chips and Cheese / SemiAnalysis MI300X",
      "notes_en": "Placed on the 6nm active base IOD beneath 3D-stacked 5nm compute chiplets; ~20% larger per stack than 4N GH100 due to N6.",
      "notes_zh": "部署于 3D 堆叠底部的 6nm 有源中介层 IOD 上，支持 8 堆栈合计 5.3 TB/s 惊人带宽。",
      "die_shot_slug": "kurnal_nvidia_ga100",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.936,
              0.388
            ],
            [
              0.992,
              0.388
            ],
            [
              0.992,
              0.585
            ],
            [
              0.936,
              0.585
            ]
          ],
          "label": "1x 1024-bit HBM3 PHY Stack (CoWoS Middle-Right ref)",
          "labelZh": "单堆栈 1024-bit HBM3 PHY 参考 (右中)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "CoWoS micro-bump HBM PHY stack reference aligned cleanly to GA100's middle-right 1024-bit stack; AMD MI300X places 8 stacks (14.8 mm2 each) on its TSMC N6 active base IOD.",
      "verify_note_zh": "精准对齐 CoWoS 微凸块右中 1024-bit HBM 接口参考；AMD MI300X 在底层 6nm 有源 IOD 上部署了 8 组（每组 14.8 mm2）。"
    },
    {
      "id": "d2d_ucie_adv",
      "category": "d2d_phy",
      "chip": "UCIe 1.1 / 2.0 Advanced Pkg Ref",
      "vendor": "UCIe Consortium",
      "block": "UCIe Advanced Package PHY (25 um bump, 32 GT/s)",
      "blockZh": "UCIe 先进封装 25um 凸块 D2D PHY",
      "process_node": "TSMC N3E",
      "nm_tier": "3nm",
      "area_mm2": 0.85,
      "unit_metric": "0.85 mm2 / Tbps",
      "normalized_metric": 0.85,
      "normalized_label": "mm2 per Tbps bidirectional",
      "bandwidth_or_scale": "1.3+ Tbps / mm shoreline",
      "source": "UCIe Spec / Synopsys & GUC N3E disclosures",
      "notes_en": "Sub-1 mm2/Tbps silicon interposer link density makes multi-reticle AI chiplets almost invisible in area overhead.",
      "notes_zh": "每 Tbps 不足 1 mm2 的极高互连密度，使先进封装 Chiplet 拆分的互连面积代价降至最低。",
      "die_shot_slug": "kurnal_amd_strix_halo_cpu",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.048,
              0.014
            ],
            [
              0.952,
              0.014
            ],
            [
              0.952,
              0.086
            ],
            [
              0.048,
              0.086
            ]
          ],
          "label": "High-Density Fan-Out D2D Shoreline (IFOP/UCIe class)",
          "labelZh": "高密扇出 D2D 互连岸线 (IFOP/UCIe 级)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "Illustrated on AMD Strix Halo's fan-out IFOP shoreline (top edge): sub-1 mm2/Tbps advanced-package links occupy only a sliver along one die edge.",
      "verify_note_zh": "以 Strix Halo 顶部高密扇出互连边缘直观展示先进封装 D2D 岸线占比（<1 mm2/Tbps）。"
    },
    {
      "id": "d2d_apple_uf",
      "category": "d2d_phy",
      "chip": "Apple M2 / M3 Ultra",
      "vendor": "Apple",
      "block": "UltraFusion Silicon Interposer Bridge (2.5 TB/s)",
      "blockZh": "Apple UltraFusion 2.5 TB/s 硅桥互连",
      "process_node": "TSMC N5P / N3B",
      "nm_tier": "3nm",
      "area_mm2": 14.5,
      "unit_metric": "0.73 mm2 / Tbps",
      "normalized_metric": 0.73,
      "normalized_label": "mm2 per Tbps (20 Tbps = 2.5 TB/s)",
      "bandwidth_or_scale": "2.5 TB/s over 10,000+ signals",
      "source": "SemiAnalysis / HighYield M2 Ultra breakdown",
      "notes_en": "Spans the entire ~20 mm side edge of each Max die, coupling two Max dies into one unified NUMA-free pool.",
      "notes_zh": "贯穿整条 Max 芯片边缘，以超 1 万根微距互连实现 2.5 TB/s 低延迟无缝拼接。",
      "die_shot_slug": "kurnal_apple_m2pro",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.035,
              0.932
            ],
            [
              0.965,
              0.932
            ],
            [
              0.965,
              0.986
            ],
            [
              0.035,
              0.986
            ]
          ],
          "label": "Scaled UltraFusion Interconnect Shoreline (~14.5 mm2 ref)",
          "labelZh": "等比例 UltraFusion 硅桥互连岸线参考 (~14.5 mm2)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "Scaled ~14.5 mm2 bottom-edge shoreline reference on sibling M2 Pro die (note: physical UltraFusion silicon interposer exists on M1/M2/M3 Max dies; M2 Pro is monolithic, shown to illustrate exact shoreline area proportion).",
      "verify_note_zh": "在同代 M2 Pro 底缘按实测 14.5 mm2 等比例展示 UltraFusion 岸线占比（注：实体 UltraFusion 桥接位于 Max 芯片底边，M2 Pro 为单芯，此处用于直观呈现面积比例）。"
    },
    {
      "id": "d2d_amd_gmi3",
      "category": "d2d_phy",
      "chip": "AMD Zen 4 / Zen 5 CCD",
      "vendor": "AMD",
      "block": "GMI3 Organic-Substrate D2D Link (per CCD)",
      "blockZh": "AMD GMI3 有机基板封装互连 (单 CCD)",
      "process_node": "TSMC N5 / N4P",
      "nm_tier": "4/5nm",
      "area_mm2": 3.8,
      "unit_metric": "7.42 mm2 / Tbps",
      "normalized_metric": 7.42,
      "normalized_label": "mm2 per Tbps (organic substrate)",
      "bandwidth_or_scale": "~64 GB/s (0.51 Tbps) / 5.4% of CCD",
      "source": "Zen 4/5 CCD floorplan measurements",
      "notes_en": "Standard organic package substrate (no silicon interposer) keeps packaging cheap, at ~10x higher area per Tbps than CoWoS/UCIe-Adv.",
      "notes_zh": "采用廉价有机基板走线省去硅中介层成本，但单位带宽面积开销约为 CoWoS/UCIe 先进封装的 10 倍。",
      "die_shot_slug": "kurnal_amd_zen5_ccd",
      "is_exact_die": true,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.022,
              0.024
            ],
            [
              0.648,
              0.024
            ],
            [
              0.648,
              0.107
            ],
            [
              0.338,
              0.107
            ],
            [
              0.338,
              0.118
            ],
            [
              0.022,
              0.118
            ]
          ],
          "label": "GMI3 / IFOP3 Organic D2D (~3.8 mm2)",
          "labelZh": "GMI3 / IFOP3 有机基板互连 (~3.8 mm2)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "Stepped polygon over Kurnal's 70.6 mm2 AMD Zen 5 CCD covering 'GMI3/IFOP3 #1 & #2' along the top shoreline (Shoelace ~3.91 mm2 vs 3.80 mm2 stated).",
      "verify_note_zh": "阶梯多边形精确贴合 70.6 mm2 Zen 5 CCD 顶部明确标出的 GMI3/IFOP3 #1/#2 互连区（Shoelace 实测 3.91 mm2 vs 标称 3.80 mm2）。"
    },
    {
      "id": "d2d_nvlink4",
      "category": "d2d_phy",
      "chip": "NVIDIA GH100 (Hopper)",
      "vendor": "NVIDIA",
      "block": "18x NVLink 4.0 Long-Reach SerDes (900 GB/s)",
      "blockZh": "18 组 NVLink 4.0 长距 SerDes (900 GB/s)",
      "process_node": "TSMC 4N",
      "nm_tier": "4/5nm",
      "area_mm2": 34.0,
      "unit_metric": "4.72 mm2 / Tbps",
      "normalized_metric": 4.72,
      "normalized_label": "mm2 per Tbps (board-level 100G PAM4)",
      "bandwidth_or_scale": "900 GB/s (7.2 Tbps) across SXM5 PCB",
      "source": "SemiAnalysis GH100 floorplan",
      "notes_en": "Long-reach board/cable PAM4 SerDes costs ~6x more area per Tbps than short-reach in-package UCIe, highlighting the package vs PCB physics cliff.",
      "notes_zh": "跨主板/线缆的长距 100G PAM4 SerDes 单位带宽面积是封装内 UCIe 的约 6 倍，直观揭示封装内与板级互连的物理鸿沟。",
      "die_shot_slug": "kurnal_nvidia_nvlink2",
      "is_exact_die": false,
      "bboxes": [
        {
          "shape": "polygon",
          "points": [
            [
              0.02,
              0.055
            ],
            [
              0.305,
              0.055
            ],
            [
              0.305,
              0.945
            ],
            [
              0.02,
              0.945
            ]
          ],
          "label": "Long-Reach NVLink SerDes Bank (Left)",
          "labelZh": "长距 NVLink SerDes 阵 (左)",
          "color": "#2dd4bf"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.695,
              0.055
            ],
            [
              0.98,
              0.055
            ],
            [
              0.98,
              0.945
            ],
            [
              0.695,
              0.945
            ]
          ],
          "label": "Long-Reach NVLink SerDes Bank (Right)",
          "labelZh": "长距 NVLink SerDes 阵 (右)",
          "color": "#2dd4bf"
        },
        {
          "shape": "polygon",
          "points": [
            [
              0.365,
              0.78
            ],
            [
              0.635,
              0.78
            ],
            [
              0.635,
              0.945
            ],
            [
              0.365,
              0.945
            ]
          ],
          "label": "Long-Reach NVLink SerDes Bank (Bottom-Center)",
          "labelZh": "长距 NVLink SerDes 阵 (底中)",
          "color": "#2dd4bf"
        }
      ],
      "verify_note_en": "Visualized on Kurnal's NVIDIA NVSwitch 1.0 SerDes die (18 long-reach NVLink ports spanning Left, Right, and Bottom-Center banks); on GH100 4N, 18 NVLink 4.0 links consume 34.0 mm2 (4.72 mm2/Tbps).",
      "verify_note_zh": "完整框选 NVIDIA NVSwitch 1.0 左、右及底中三组长距 NVLink SerDes 阵列；4N GH100 18 路 NVLink 4.0 合计 34.0 mm2。"
    }
  ]
};
