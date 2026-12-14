import { BilingualText } from './siteData';

export interface SolutionItem {
  id: string;
  tag: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  image: string | null;
  darkFrame?: boolean;
  scenarios: BilingualText[];
  features: BilingualText[];
  parameters: { label: BilingualText; value: BilingualText }[];
}

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: 'injection-clamping',
    tag: { zh: '方案 01', en: 'SOLUTION 01' },
    title: {
      zh: '注塑机锁模力在线监测与拉杆健康预警',
      en: 'Injection Molding Clamping Force & Tie-Bar Health Monitoring',
    },
    subtitle: {
      zh: '实时掌握每一模总锁模力与四杆均衡度，提前发现拉杆疲劳隐患',
      en: 'Real-time total clamping force, 4-bar balance control, and early fatigue alerts',
    },
    image: '/assets/cmlink/cm-link-load.jpg',
    darkFrame: true,
    scenarios: [
      { zh: '大型两板机 / 三板机及多色机出厂检验与前装集成（已获海天、泰瑞、富强鑫现场验证）', en: 'Pre-installation & factory check on presses (field-verified with Haitian, Tederic, and FCS)' },
      { zh: '精密汽车零部件、光学件、医疗耗材多穴精密注塑产线', en: 'High-precision automotive, optical, and medical multi-cavity molding lines' },
      { zh: '存量注塑机长期免停机校准与预防性维护升级', en: 'Long-term drift-free retrofit & preventive maintenance for existing fleets' },
    ],
    features: [
      { zh: '逐模采集四根拉杆实际受力，实时计算总锁模力与偏载比例', en: 'Captures axial force per tie bar each cycle and calculates imbalance ratio' },
      { zh: '自动跟踪零点与环境温漂，正常连续生产无需人工停机复位', en: 'Automatic zero & temperature compensation with zero manual reset required' },
      { zh: '支持与主流注塑机控制器直连联动，异常偏载自动报警停机保护', en: 'Direct PLC/controller link to trigger alarms or protection on overload' },
      { zh: '持续记录数十万模次历史曲线，提前识别单杆异常老化并安排检修', en: 'Logs hundreds of thousands of cycles to spot abnormal tie-bar wear early' },
    ],
    parameters: [
      { label: { zh: '覆盖吨位', en: 'Force Coverage' }, value: { zh: '1 – 200,000 kN（0.1 – 20,000 吨）', en: '1 – 200,000 kN (0.1 – 20,000 T)' } },
      { label: { zh: '采样帧率', en: 'Frame Rate' }, value: { zh: '140 – 1000 Hz', en: '140 – 1000 Hz' } },
      { label: { zh: '精度指标', en: 'Accuracy' }, value: { zh: 'CM-Link 标定目标 ±0.3%–0.5% FS / UCM < 1%', en: '±0.3%–0.5% FS (CM-Link) / < 1% (UCM)' } },
      { label: { zh: '工业接口', en: 'Fieldbus' }, value: { zh: 'EtherCAT 双口级联 / TCP/IP / CAN FD', en: 'Dual EtherCAT / TCP/IP / CAN FD' } },
    ],
  },
  {
    id: 'diecasting-clamping',
    tag: { zh: '方案 02', en: 'SOLUTION 02' },
    title: {
      zh: '压铸机 / 挤压机高温重载锁模监测',
      en: 'High-Temp Die-Casting & Extrusion Clamping Monitoring',
    },
    subtitle: {
      zh: '应对金属成形高温、强冲击与复杂电磁环境，保障超大吨位装备稳定生产',
      en: 'Engineered for extreme heat, shock, and EMI on mega die-casting & extrusion units',
    },
    image: '/assets/cmlink/cm-link-alert.jpg',
    darkFrame: true,
    scenarios: [
      { zh: '新能源汽车一体化压铸单元与 2000 吨级以上大型冷室压铸机（已获力劲现场验证与配套推进）', en: 'EV mega die-casting cells & 2,000+ ton presses (verified & advancing with L.K. Group)' },
      { zh: '有色金属卧式/立式挤压机拉杆与机架受力状态长期监测', en: 'Tie-bar and frame load monitoring on horizontal/vertical metal extruders' },
      { zh: '强辐射、高粉尘、宽温差压铸车间的非侵入改造与健康诊断', en: 'Non-invasive retrofit in harsh, high-temperature foundry workshops' },
    ],
    features: [
      { zh: '耐高温端面探头搭配屏蔽机箱，无需在拉杆上钻孔破坏原有结构', en: 'High-temp end-face sensors in shielded enclosures without drilling tie bars' },
      { zh: '实时捕捉压射瞬间拉杆冲击负荷与四柱受力分配，避免飞边与模具损伤', en: 'Captures shot-end shock loads and 4-bar balance to prevent flash and die wear' },
      { zh: '提供 9–28 V 直流工业接入与数字报警输出，轻松并入压铸岛中控系统', en: '9–28 V DC power and industrial outputs fit seamlessly into cell controllers' },
      { zh: '单杆异常变化趋势自动记录并触发分层预警，减少非计划停线损失', en: 'Automated trend alarms prevent catastrophic tie-bar fractures and downtime' },
    ],
    parameters: [
      { label: { zh: '适用量程', en: 'Load Range' }, value: { zh: '覆盖 2,000 T – 20,000 T 超大型装备', en: 'Up to 20,000 T mega presses' } },
      { label: { zh: '防护与温区', en: 'Protection' }, value: { zh: 'IP65 防护 ｜ -20 ℃ ～ 60 ℃ 机身工作环境', en: 'IP65 rated | -20 °C to 60 °C unit ambient' } },
      { label: { zh: '电磁兼容', en: 'EMC Standard' }, value: { zh: '满足 EN 55032 / EN 55035 / IEC 61000', en: 'EN 55032 / EN 55035 / IEC 61000' } },
      { label: { zh: '供电方式', en: 'Power' }, value: { zh: '9 – 28 V DC / 220 V AC 工业适配器', en: '9 – 28 V DC / 220 V AC adapter' } },
    ],
  },
  {
    id: 'pipe-wall-thickness',
    tag: { zh: '方案 03', en: 'SOLUTION 03' },
    title: {
      zh: '塑料管材挤出壁厚在线监测方案',
      en: 'Inline Plastic Pipe Wall Thickness Monitoring',
    },
    subtitle: {
      zh: '冷却水槽固定多点在线测厚，替代传统停机截段人工卡尺抽检',
      en: 'Continuous non-destructive multi-point thickness gauging inside cooling tanks',
    },
    image: null,
    scenarios: [
      { zh: 'PE / PVC / PPR 等塑料给排水管与燃气管道高速连续挤出产线（与浙江中财管道联合研发应用）', en: 'Continuous PE / PVC / PPR pipe extrusion lines (co-developed with Zhejiang Zhongcai Pipe)' },
      { zh: '产线开机调模阶段快速完成口模同心度调校，缩短调试废料周期', en: 'Rapid die-centering setup during line startup to cut scrap waste' },
      { zh: '大口径厚壁工程管材圆周均匀性全检与偏心超差自动告警', en: 'Full-round wall uniformity control and eccentricity alarms for heavy pipes' },
    ],
    features: [
      { zh: '在水冷定型箱内安装固定环形多点探头，无需机械旋转扫查结构', en: 'Fixed circumferential probes inside cooling tank with zero rotary wear' },
      { zh: '连续产出全周多点壁厚曲线与最小/最大偏差分布，一目了然', en: 'Live multi-point thickness chart displaying min/max eccentricity clearly' },
      { zh: '发现偏心即时指导口模调节方向，显著降低原材料冗余耗用', en: 'Directs fast die adjustments to save material and maintain tolerance' },
      { zh: '支持自动生成单卷管材质量报表，可对接车间 MES 系统留档追溯', en: 'Exports per-batch quality logs for factory MES traceability' },
    ],
    parameters: [
      { label: { zh: '测量精度', en: 'Accuracy' }, value: { zh: '不低于管材壁厚的 1%（动态与静态统一）', en: '≤ 1% of wall thickness (static & inline)' } },
      { label: { zh: '检测方式', en: 'Method' }, value: { zh: '非破坏在线连续监测，固定环形布置', en: 'Non-destructive fixed circumferential ring' } },
      { label: { zh: '部署位置', en: 'Location' }, value: { zh: '真空定型冷却水槽内', en: 'Inside vacuum/spray cooling tank' } },
      { label: { zh: '核心收益', en: 'Key Value' }, value: { zh: '缩短调机时间，降低原材料与废管损耗', en: 'Faster setup and lower raw material waste' } },
    ],
  },
  {
    id: 'industrial-vision',
    tag: { zh: '方案 04', en: 'SOLUTION 04' },
    title: {
      zh: '高通量工业视觉阵列与自动化品控方案',
      en: 'High-Throughput Industrial Vision Array & Automated QC',
    },
    subtitle: {
      zh: '面向精密自动化产线与微定量检测工位，提供高稳定自动判定与设备联动能力',
      en: 'Automated multi-well optical inspection and line-control integration for precision workflows',
    },
    image: null,
    scenarios: [
      { zh: '自动化移液、微阵列板件、精密模内件等高通量合规判定工位（已与奥梦得（杭州）科技签约交付）', en: 'High-throughput automated liquid handling & array inspection (contracted with Aomengde Hangzhou)' },
      { zh: '需严格管控漏装、微液滴有无与一致性偏差的高节拍生产单元', en: 'High-throughput cells requiring zero-miss presence & uniformity verification' },
      { zh: '替代人工目检疲劳误差，形成带图片留档的可追溯质检工站', en: 'Replaces manual visual fatigue with image-archived traceability' },
    ],
    features: [
      { zh: '支持标准阵列及连续多行、单列等多种柔性工位模式配置', en: 'Configurable for full arrays, single rows, single columns, or multi-row lanes' },
      { zh: '紧致型工站硬件接入，适配设备有限安装高度与空间边界', en: 'Compact optical module fits tight machine enclosures and short working heights' },
      { zh: '毫秒级判定并输出合格/异常状态信号，直接驱动设备复补或分拣', en: 'Fast pass/fail signaling integrates directly with upstream sorting or re-dosing' },
      { zh: '保留全量检测历史图像与批次统计记录，满足严格质量审计', en: 'Archives full inspection images and batch statistics for quality audits' },
    ],
    parameters: [
      { label: { zh: '适配形态', en: 'Array Support' }, value: { zh: '整板阵列 / 单行 / 单列及连续区域柔性切换', en: 'Full matrix, row, column & custom sub-arrays' } },
      { label: { zh: '交付能力', en: 'Delivery' }, value: { zh: '含光学模组、判定软件与通讯接口协议定制', en: 'Optical kit, inspection software & protocol integration' } },
      { label: { zh: '记录方式', en: 'Traceability' }, value: { zh: '全检图片自动归档与统计报表导出', en: 'Automatic image archive & batch reports' } },
      { label: { zh: '环境部署', en: 'Deployment' }, value: { zh: '紧凑机台内嵌，支持现有自动化设备快速升级', en: 'Compact retrofit into existing automated machines' } },
    ],
  },
];
