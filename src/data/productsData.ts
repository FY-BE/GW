import { BilingualText } from './siteData';

export type ProductCategoryKey = 'all' | 'cmlink' | 'ucm' | 'probes' | 'expansion';

export interface ProductSpecRow {
  label: BilingualText;
  value: BilingualText;
  note?: BilingualText;
}

export interface ProductItem {
  id: string;
  category: Exclude<ProductCategoryKey, 'all'>;
  model: string;
  name: BilingualText;
  shortDesc: BilingualText;
  image: string | null;
  darkFrame?: boolean;
  imageFit?: 'cover' | 'contain';
  gallery?: { src: string; caption: BilingualText; darkFrame?: boolean }[];
  highlights: BilingualText[];
  specs: ProductSpecRow[];
}

export const PRODUCT_CATEGORIES: { key: ProductCategoryKey; label: BilingualText }[] = [
  { key: 'all', label: { zh: '全部产品', en: 'All Products' } },
  { key: 'cmlink', label: { zh: 'CM-Link 监测系统', en: 'CM-Link Systems' } },
  { key: 'ucm', label: { zh: 'UCM 智控终端', en: 'UCM Terminals' } },
  { key: 'probes', label: { zh: '探头与上位机软件', en: 'Probes & Software' } },
  { key: 'expansion', label: { zh: '管材测厚与拓展', en: 'Pipe & Vision' } },
];

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: 'cm-link',
    category: 'cmlink',
    model: 'CM-Link',
    name: {
      zh: 'CM-Link 超声锁模力与拉杆健康监测系统',
      en: 'CM-Link Clamping Force & Tie-Bar Health Monitor',
    },
    shortDesc: {
      zh: '四通道同步监测每模锁模力与单杆健康趋势，支持双口工业总线直连。',
      en: '4-channel clamping force and tie-bar health monitor with dual-port industrial fieldbus.',
    },
    image: '/assets/cmlink/cm-link-hero.jpg',
    darkFrame: true,
    imageFit: 'cover',
    gallery: [
      { src: '/assets/cmlink/cm-link-hero.jpg', caption: { zh: '主机外观', en: 'Main Unit' }, darkFrame: true },
      { src: '/assets/cmlink/cm-link-rear-io.jpg', caption: { zh: '工业 I/O 接口', en: 'Rear I/O Ports' }, darkFrame: true },
      { src: '/assets/cmlink/cm-link-exploded.jpg', caption: { zh: '整机结构', en: 'System Architecture' }, darkFrame: true },
    ],
    highlights: [
      { zh: '四通道独立测量 F1–F4 轴力，实时诊断偏载状态', en: '4 independent channels tracking axial force & imbalance per tie bar' },
      { zh: '140–1000 Hz 高速响应，标定精度目标 ±0.3% ~ ±0.5% FS', en: '140–1000 Hz frame rate with ±0.3%–0.5% FS calibrated accuracy target' },
      { zh: '双口 EtherCAT 级联与 TCP/IP 波形直看，接入 PLC 无忧', en: 'Dual EtherCAT daisy-chain and TCP/IP web diagnostics for seamless PLC link' },
      { zh: '具备自动温度补偿与长期疲劳趋势预警能力', en: 'Automatic temperature compensation and long-term fatigue trend alerts' },
    ],
    specs: [
      { label: { zh: '采样与帧率', en: 'Sampling & Rate' }, value: { zh: '50 MS/s 等效采样 ｜ 140–1000 Hz 帧率', en: '50 MS/s equivalent | 140–1000 Hz' } },
      { label: { zh: '精度目标', en: 'Calibrated Target' }, value: { zh: '±0.3% ~ ±0.5% FS（整机标定后）', en: '±0.3% ~ ±0.5% FS (calibrated)' } },
      { label: { zh: '通道数量', en: 'Channels' }, value: { zh: '4 路 CH1–CH4 同步拉杆测量', en: '4 synchronized tie-bar channels' } },
      { label: { zh: '工业通信', en: 'Interfaces' }, value: { zh: 'EtherCAT 双口 / TCP/IP / RS-485 / CAN FD', en: 'Dual EtherCAT / TCP/IP / RS-485 / CAN FD' } },
      { label: { zh: '供电输入', en: 'Power Supply' }, value: { zh: '9–28 V DC 宽压工业电源', en: '9–28 V DC wide-range input' } },
    ],
  },
  {
    id: 'cm-link-pcb',
    category: 'cmlink',
    model: 'CM-Link Core',
    name: {
      zh: 'CM-Link 核心采集板卡',
      en: 'CM-Link Core Acquisition Board',
    },
    shortDesc: {
      zh: '面向注塑与压铸装备电柜内置集成的多通道高速采集核心板卡。',
      en: 'Compact multi-channel acquisition core module built for injection and die-casting control cabinets.',
    },
    image: '/assets/cmlink/cm-link-pcb.jpg',
    darkFrame: true,
    imageFit: 'cover',
    highlights: [
      { zh: '测力与探伤双模式协同，兼顾高精度计量与局部异常捕捉', en: 'Dual force measurement and inspection modes on one compact board' },
      { zh: '集成自动信号增益调节与 PT1000 温度补偿接口', en: 'Built-in automatic gain control and PT1000 temperature compensation' },
      { zh: '小体积模块化设计，方便嵌入各类成型装备电控柜', en: 'Compact PCB footprint for direct integration inside molding machine cabinets' },
    ],
    specs: [
      { label: { zh: '等效采样率', en: 'Sampling Rate' }, value: { zh: '50 MS/s', en: '50 MS/s' } },
      { label: { zh: '温度补偿', en: 'Temp Compensation' }, value: { zh: '支持 PT1000 外接与自动零点跟踪', en: 'PT1000 support & auto zero tracking' } },
      { label: { zh: '适配对象', en: 'Target Users' }, value: { zh: '海天、泰瑞、富强鑫、力劲等装备制造与电控伙伴', en: 'Machine builders (Haitian, Tederic, FCS, L.K.) & controller partners' } },
    ],
  },
  {
    id: 'cm-link-io',
    category: 'cmlink',
    model: 'CM-Link Box',
    name: {
      zh: 'CM-Link 工业屏蔽终端盒',
      en: 'CM-Link Shielded Industrial Enclosure',
    },
    shortDesc: {
      zh: '紧凑屏蔽铝合金壳体，标配激光测距、CAN FD 与双网口级联。',
      en: 'Shielded aluminum enclosure equipped with laser ranging, CAN FD, and dual Ethernet ports.',
    },
    image: '/assets/cmlink/cm-link-rear-io.jpg',
    darkFrame: true,
    imageFit: 'cover',
    highlights: [
      { zh: '全屏蔽铝合金机壳，适应车间强电磁与油雾粉尘环境', en: 'Shielded aluminum chassis built for harsh factory floor EMI environments' },
      { zh: '面板清晰丝印接口定义：J10 激光测距、J604 CAN FD、NET1/NET2', en: 'Clear port labeling: J10 Laser, J604 CAN FD/RS-485, NET1/NET2' },
      { zh: '支持工业导轨或耳座螺孔固定，现场接线快速简洁', en: 'Supports DIN-rail or flange mounting for clean field installation' },
    ],
    specs: [
      { label: { zh: '接口配置', en: 'Ports' }, value: { zh: 'LASER (RS-485) / CAN FD / ETH IN-OUT / 9–28V DC', en: 'LASER (RS-485) / CAN FD / ETH IN-OUT / 9–28V DC' } },
      { label: { zh: '安装方式', en: 'Mounting' }, value: { zh: '导轨安装 / 机身耳座螺孔固定', en: 'DIN rail or flange screw mounting' } },
    ],
  },
  {
    id: 'ucm-standard',
    category: 'ucm',
    model: 'UCM-4 / V3.0',
    name: {
      zh: 'UCM 带屏智能监测终端',
      en: 'UCM Touch-Display Force Monitor',
    },
    shortDesc: {
      zh: '内置工业触控屏的独立在线监测仪，覆盖 1–200,000 kN，IP65 防护。',
      en: 'Standalone IP65 monitor with built-in touchscreen covering 1–200,000 kN.',
    },
    image: '/assets/products/ucm-hero-cutout.png',
    darkFrame: false,
    imageFit: 'contain',
    highlights: [
      { zh: '机身自带工业触控屏与指示灯，无需外接电脑即可看数', en: 'Integrated touchscreen and status LEDs for standalone shop-floor operation' },
      { zh: '覆盖 1–200,000 kN（0.1–20,000 吨）全吨位机型，综合误差 < 1%', en: 'Covers 1–200,000 kN tonnage with < 1% third-party verified error' },
      { zh: 'IP65 防水防尘，典型功耗 7 W，长期免复位连续运行', en: 'IP65 protection, 7 W typical power, drift-free zero-reset stability' },
    ],
    specs: [
      { label: { zh: '测量范围', en: 'Range' }, value: { zh: '1 kN ～ 200,000 kN（0.1 T ～ 20,000 T）', en: '1 kN – 200,000 kN (0.1 – 20,000 T)' } },
      { label: { zh: '综合误差', en: 'Accuracy' }, value: { zh: '≤ 1%（第三方权威计量测试）', en: '≤ 1% (Third-party metrology verified)' } },
      { label: { zh: '尺寸功耗', en: 'Size & Power' }, value: { zh: '219 × 160.8 × 70.9 mm ｜ 典型 7 W', en: '219 × 160.8 × 70.9 mm | 7 W typ.' } },
      { label: { zh: '工作环境', en: 'Environment' }, value: { zh: '-20 ℃ ～ 60 ℃ ｜ IP65 防护', en: '-20 °C to 60 °C | IP65 rated' } },
      { label: { zh: '通信接口', en: 'Interfaces' }, value: { zh: 'EtherCAT 工业网口 + USB', en: 'EtherCAT + USB' } },
    ],
  },
  {
    id: 'ucm-kit',
    category: 'ucm',
    model: 'UCM-KIT',
    name: {
      zh: 'UCM 便携式三防箱套装',
      en: 'UCM Portable Inspection Kit',
    },
    shortDesc: {
      zh: '整套含主机、4 路探头、屏蔽线缆与耦合剂，开箱即检。',
      en: 'Complete turnkey inspection case with unit, 4 probes, RF cables, and couplant.',
    },
    image: '/assets/products/ucm-case-kit.png',
    darkFrame: false,
    imageFit: 'contain',
    highlights: [
      { zh: '定制高强度三防安全箱收纳，方便售后巡检与出厂标定携带', en: 'Rugged waterproof transport case ready for commissioning and field service' },
      { zh: '标准含主机 ×1、探头 ×4、射频线 ×4、工业网线及供电配件', en: 'Includes 1 unit, 4 probes, 4 shielded RF cables, LAN cable, and power kit' },
      { zh: '15 分钟内即可完成单台设备端面部署与四杆平衡校验', en: 'Completes tie-bar installation and calibration check within 15 minutes' },
    ],
    specs: [
      { label: { zh: '标准清单', en: 'Kit Contents' }, value: { zh: '主机×1、探头×4、连接线×4、耦合剂、电源适配器', en: 'Monitor×1, Probes×4, Cables×4, Couplant, Adapter' } },
      { label: { zh: '适用场景', en: 'Applications' }, value: { zh: '装备出厂校验 / 车间设备巡检 / 模具调试', en: 'Factory QC / Plant audit / Mold commissioning' } },
    ],
  },
  {
    id: 'ucm-ht',
    category: 'ucm',
    model: 'UCM-HT',
    name: {
      zh: 'UCM-HT 高温型监测终端',
      en: 'UCM-HT High-Temperature Monitor',
    },
    shortDesc: {
      zh: '面向大型压铸机与金属挤压机高温强振工况的专用型号。',
      en: 'Built for high-temperature, heavy-vibration die-casting and extrusion presses.',
    },
    image: null,
    highlights: [
      { zh: '强化耐高温探头与隔热屏蔽设计，胜任压铸与挤压热区工况', en: 'High-temp armored sensing assembly engineered for hot press zones' },
      { zh: '满足工业严苛电磁兼容要求，适应 2000 T 以上超大型机台', en: 'Industrial EMC protection for 2,000+ ton mega die-casting units' },
    ],
    specs: [
      { label: { zh: '适配机型', en: 'Target Machines' }, value: { zh: '大型冷室压铸机、一体化压铸单元、挤压机', en: 'Die-casting machines & metal extruders' } },
      { label: { zh: '电磁兼容', en: 'EMC Compliance' }, value: { zh: '符合 EN 55032 / EN 55035 / IEC 61000 标准', en: 'EN 55032 / EN 55035 / IEC 61000 compliant' } },
    ],
  },
  {
    id: 'cm-probe',
    category: 'probes',
    model: 'CM-Probe',
    name: {
      zh: '拉杆端面磁吸超声探头',
      en: 'Tie-Bar Magnetic Ultrasonic Probe',
    },
    shortDesc: {
      zh: '非侵入贴合拉杆端面，免钻孔免粘贴，全周期稳定测量。',
      en: 'Non-invasive magnetic probe mounting directly onto tie-bar ends without drilling.',
    },
    image: '/assets/cmlink/cm-link-probe.jpg',
    darkFrame: true,
    imageFit: 'cover',
    gallery: [
      { src: '/assets/cmlink/cm-link-probe.jpg', caption: { zh: '端面贴合特写', en: 'End-Face Mounting' }, darkFrame: true },
      { src: '/assets/products/ucm-probe-side.png', caption: { zh: '探头工业外形', en: 'Probe Hardware' }, darkFrame: false },
    ],
    highlights: [
      { zh: '非侵入安装于拉杆外端面，不改变原有机械结构与强度', en: 'Non-invasive end-face mounting preserves tie-bar mechanical integrity' },
      { zh: '四通道探头可标准化互换，抗油污耐振动，支持长期在线固定', en: 'Interchangeable probe channels rated for long-term oily workshop operation' },
    ],
    specs: [
      { label: { zh: '安装方式', en: 'Mounting' }, value: { zh: '拉杆端面非侵入式贴合，免改造', en: 'Non-invasive end-face contact, no modification' } },
      { label: { zh: '扩展选配', en: 'Optional Sensor' }, value: { zh: '支持选配激光测距模块辅助模厚监测', en: 'Optional laser sensor for mold-height tracking' } },
    ],
  },
  {
    id: 'ucm-software',
    category: 'probes',
    model: 'QZ-AI-Studio',
    name: {
      zh: '启真智能监测软件平台',
      en: 'Qizhen Smart Monitoring Suite',
    },
    shortDesc: {
      zh: '支持 Web 波形查看、四杆偏载显示、T/kN 切换与历史趋势预警。',
      en: 'Web & desktop console for live load balancing, T/kN switching, and fatigue trends.',
    },
    image: '/assets/products/ucm-software.png',
    darkFrame: false,
    imageFit: 'contain',
    highlights: [
      { zh: '四杆实时受力可视化展示，一键切换 T / kN / με 显示单位', en: 'Live 4-bar load bars with one-click T / kN / με unit switching' },
      { zh: '支持浏览器 Web 直连查看波形与多模次长周期历史趋势复盘', en: 'Built-in web waveform viewer and multi-hundred-thousand-cycle trend history' },
    ],
    specs: [
      { label: { zh: '显示单位', en: 'Units' }, value: { zh: 'T（吨）/ kN（千牛）/ με（微应变）', en: 'T / kN / με' } },
      { label: { zh: '接入方式', en: 'Connectivity' }, value: { zh: 'USB 上位机 / TCP-IP Web 浏览器直连', en: 'USB Desktop / TCP-IP Web UI' } },
    ],
  },
  {
    id: 'uwg-pipe',
    category: 'expansion',
    model: 'UWG-Ring',
    name: {
      zh: 'UWG 管材壁厚在线监测系统',
      en: 'UWG Inline Pipe Wall Thickness System',
    },
    shortDesc: {
      zh: '固定环形多点在线非破坏监测塑料管材壁厚，指导口模居中调校。',
      en: 'Fixed multi-point ultrasonic ring monitoring inline pipe wall thickness within 1%.',
    },
    image: null,
    highlights: [
      { zh: '安装于挤出冷却水槽内，非破坏连续监测圆周各方向壁厚分布', en: 'Installed inside cooling tanks for continuous non-destructive circumferential gauging' },
      { zh: '壁厚测量精度不低于壁厚的 1%，实时指导口模定心降低废品率', en: 'Relative accuracy ≤ 1% of wall thickness, guiding rapid die-centering setup' },
    ],
    specs: [
      { label: { zh: '测量精度', en: 'Accuracy' }, value: { zh: '不低于壁厚的 1%（动态与静态一致）', en: '≤ 1% of wall thickness' } },
      { label: { zh: '部署形态', en: 'Setup' }, value: { zh: '冷却水槽固定环形多测点（非扫查）', en: 'Fixed circumferential ring in cooling tank' } },
    ],
  },
];
