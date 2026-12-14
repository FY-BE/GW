export type Lang = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface NavItem {
  id: string;
  label: BilingualText;
  path: string;
}

export const SITE_INFO = {
  brandZh: '启真传感',
  brandEn: 'QIZHEN SENSING',
  companyZh: '杭州启真传感科技有限公司',
  companyEn: 'Hangzhou Qizhen Sensor Technology Co., Ltd.',
  domain: 'zjuqz.com',
  email: 'zy@zjuqz.com',
  phoneRaw: '13777896656',
  phoneDisplay: '13777896656',
  contactPerson: {
    zh: '13777896656（赵经理）',
    en: '+86 137-7789-6656 (Manager Zhao)',
  },
  address: {
    zh: '浙江省杭州市西湖区紫金创业园A座 609',
    en: 'Room 609, Building A, Zijin Chuangye Park, Xihu District, Hangzhou, Zhejiang, China',
  },
  // 取得正式 ICP 备案号后回填此处即可在页脚自动展示
  icpPlaceholder: {
    zh: '',
    en: '',
  },
  copyright: {
    zh: 'Copyright © 2026 杭州启真传感科技有限公司 版权所有',
    en: 'Copyright © 2026 Hangzhou Qizhen Sensor Technology Co., Ltd. All Rights Reserved.',
  },
  slogan: {
    zh: '看清每一模的锁模力 · 跟踪每一根拉杆的变化',
    en: 'See Clamping Force Every Cycle · Track Every Tie Bar Over Time',
  },
  subSlogan: {
    zh: '源自浙江大学科研成果转化 · 专注工业母机超声感知与智能监控装备',
    en: 'Zhejiang University Spin-off · Precision Ultrasonic Sensing & Smart Monitoring Systems',
  },
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: { zh: '首页', en: 'Home' }, path: '/' },
  { id: 'products', label: { zh: '产品中心', en: 'Products' }, path: '/products' },
  { id: 'solutions', label: { zh: '解决方案', en: 'Solutions' }, path: '/solutions' },
  { id: 'about', label: { zh: '关于启真', en: 'About' }, path: '/about' },
  { id: 'contact', label: { zh: '联系我们', en: 'Contact' }, path: '/contact' },
];

export const HERO_METRICS: { value: BilingualText; unit?: BilingualText; label: BilingualText }[] = [
  {
    value: { zh: '1–200,000', en: '1–200,000' },
    unit: { zh: 'kN', en: 'kN' },
    label: { zh: '超宽锁模力监测覆盖', en: 'Clamping Force Range' },
  },
  {
    value: { zh: '±0.3–0.5%', en: '±0.3–0.5%' },
    unit: { zh: 'FS', en: 'FS' },
    label: { zh: 'CM-Link 标定精度目标', en: 'CM-Link Calibrated Target' },
  },
  {
    value: { zh: '140–1000', en: '140–1000' },
    unit: { zh: 'Hz', en: 'Hz' },
    label: { zh: '动态周期测量帧率', en: 'Dynamic Sampling Rate' },
  },
  {
    value: { zh: '66.8万+', en: '668k+' },
    unit: { zh: '模次', en: 'Cycles' },
    label: { zh: '现场连续运行验证', en: 'Field Proven Cycles' },
  },
];

export const HOME_HIGHLIGHTS = {
  bentoCards: [
    {
      id: 'clamp-load',
      kicker: { zh: '四杆实时均衡', en: '4-TIE-BAR BALANCE' },
      title: { zh: '四路同步锁模力监测', en: 'Synchronized Four-Column Monitoring' },
      desc: {
        zh: '逐杆测量 F1–F4 轴力，即时诊断偏载失衡，守住模具与机台精度。',
        en: 'Measures F1–F4 axial loads independently and alerts on platen imbalance in real time.',
      },
      image: '/assets/cmlink/cm-link-load.jpg',
    },
    {
      id: 'alert',
      kicker: { zh: '健康趋势跟踪', en: 'HEALTH TRACKING' },
      title: { zh: '拉杆疲劳风险提前预警', en: 'Early Tie-Bar Fatigue Warning' },
      desc: {
        zh: '持续跟踪每根拉杆长周期变化，在宏观异常发生前提前安排检修。',
        en: 'Tracks cycle-by-cycle tie-bar behavior to schedule maintenance before failure.',
      },
      image: '/assets/cmlink/cm-link-alert.jpg',
    },
    {
      id: 'exploded',
      kicker: { zh: '工业直连集成', en: 'INDUSTRIAL I/O' },
      title: { zh: '双口总线级联与免复位运行', en: 'Dual-Port Fieldbus & Zero-Reset Operation' },
      desc: {
        zh: 'EtherCAT 级联、TCP/IP 与 CAN FD 接口齐全，9–28 V 直流直接并入产线。',
        en: 'Supports EtherCAT daisy-chain, TCP/IP, RS-485 and CAN FD on 9–28 V DC power.',
      },
      image: '/assets/cmlink/cm-link-exploded.jpg',
    },
  ],
};
