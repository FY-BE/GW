import { BilingualText } from './siteData';

export interface AboutStatCard {
  kicker: BilingualText;
  value: string;
  unit?: BilingualText;
  desc: BilingualText;
}

export interface TeamLeader {
  id: string;
  role: BilingualText;
  name: BilingualText;
  titleLine: BilingualText;
  affiliation: BilingualText;
  avatar: string | null;
  sections: {
    heading: BilingualText;
    bullets: BilingualText[];
  }[];
}

export const ABOUT_ANCHORS = [
  { id: 'about1', label: { zh: '启真介绍', en: 'Company Profile' } },
  { id: 'about2', label: { zh: '企业文化', en: 'Culture' } },
  { id: 'about3', label: { zh: '团队介绍', en: 'Leadership & Team' } },
  { id: 'about4', label: { zh: '荣誉资质', en: 'Credentials' } },
  { id: 'about5', label: { zh: '联系我们', en: 'Contact' } },
];

export const ABOUT_INTRO = {
  lead: {
    zh: '杭州启真传感科技有限公司成立于 2026 年 4 月，坐落于杭州市西湖区紫金创业园，是以浙江大学机械工程学院赵朋教授团队多年科研成果为基础进行产业转化而成立的高新技术企业。',
    en: 'Founded in April 2026 at Zijin Chuangye Park in Hangzhou, Hangzhou Qizhen Sensor Technology Co., Ltd. is a high-tech spin-off commercializing core research from Prof. Peng Zhao’s team at the School of Mechanical Engineering, Zhejiang University.',
  },
  body1: {
    zh: '公司聚焦注塑机、压铸机、挤压机及高端工业母机核心力学参数监测长期依赖进口传感器与传统应变片的行业痛点，构建从底层传感硬件、边缘高速采集解算到智能健康诊断的全栈自主研发能力。',
    en: 'Addressing long-standing reliance on imported strain-gauge systems for clamping force and structural load monitoring in molding and metal-forming machinery, Qizhen builds full-stack capabilities across ultrasonic sensing hardware, high-speed edge acquisition, and smart health diagnostics.',
  },
  body2: {
    zh: '目前，公司已推出 CM-Link、UCM 系列在线监测系统及 UWG 管材在线测厚方案，产品通过宁波市计量测试研究院第三方计量与多项工业环境电磁兼容测试，并已在海天、泰瑞、富强鑫、力劲、中财管道、奥梦得等企业现场完成验证与交付。',
    en: 'Today, our CM-Link and UCM monitoring systems as well as UWG inline pipe gauging solutions have passed third-party metrology, EMC, and electrical safety compliance tests, completing field validation and delivery with Haitian, Tederic, FCS, L.K. Group, Zhongcai Pipe, and Aomengde.',
  },
  subTitle: {
    zh: '两大核心自主平台，赋能工业母机精准感知与安全运行',
    en: 'Two Self-Developed Platforms for Precision Sensing and Machine Safety',
  },
  platforms: [
    {
      title: { zh: '工业超声感知与高速采集平台', en: 'Ultrasonic Sensing & High-Speed Acquisition Platform' },
      desc: {
        zh: '自主研发拉杆端面磁吸超声探头、CM-Link 核心采集板卡与 UCM 触控终端，非侵入式安装、免复位长期稳定运行，覆盖 1–200,000 kN 宽量程与管材壁厚在线测量场景。',
        en: 'Self-developed magnetic tie-bar probes, CM-Link acquisition cores, and UCM touchscreen terminals enabling non-invasive, zero-reset monitoring from 1 to 200,000 kN and inline pipe gauging.',
      },
    },
    {
      title: { zh: '产线健康管理与智能诊断平台', en: 'Line Health Management & Smart Diagnostics Platform' },
      desc: {
        zh: '面向设备全生命周期管理，整合四杆偏载实时均衡分析、几十万模次长周期趋势追踪与早期疲劳风险预警，帮助制造企业从被动维修升级为计划性主动运维。',
        en: 'Unifies live four-column load balancing, hundreds-of-thousands-of-cycle trend tracking, and early fatigue warnings to transform reactive repairs into planned preventive maintenance.',
      },
    },
  ],
};

export const ABOUT_STATS: AboutStatCard[] = [
  {
    kicker: { zh: '核心知识产权', en: 'PATENT PORTFOLIO' },
    value: '9+',
    unit: { zh: '项', en: 'Patents' },
    desc: { zh: '中、美授权核心发明专利（中国 7 项、美国 2 项）与自主软件著作权矩阵。', en: 'Authorized Chinese & US invention patents plus proprietary industrial software.' },
  },
  {
    kicker: { zh: '第三方计量验证', en: 'METROLOGY ERROR' },
    value: '< 1%',
    desc: { zh: '经宁波市计量测试研究院测试，测量综合误差与重复性均优于 1%。', en: 'Verified by Ningbo Institute of Measurement & Testing with < 1% comprehensive error.' },
  },
  {
    kicker: { zh: '长周期现场验证', en: 'FIELD CYCLES' },
    value: '668k+',
    desc: { zh: '在海天、泰瑞、富强鑫、力劲等客户现场完成连续多月 66.8 万余模次开合模稳定监测。', en: 'Continuous field operation over 668,000+ molding cycles at Haitian, Tederic, FCS, and L.K. Group lines.' },
  },
  {
    kicker: { zh: '国家标准参与', en: 'STANDARDS' },
    value: '2',
    unit: { zh: '项', en: 'GB/T' },
    desc: { zh: '团队核心成员参与起草 GB/T 37662.2—2019 与 GB/T 24113.2—2019 国家标准。', en: 'Team members co-drafted GB/T 37662.2—2019 and GB/T 24113.2—2019 standards.' },
  },
];

export const ABOUT_CULTURE = [
  {
    label: { zh: '企业口号', en: 'SLOGAN' },
    text: { zh: '看清每一模的锁模力，跟踪每一根拉杆的变化', en: 'See Clamping Force Every Cycle, Track Every Tie Bar Over Time' },
  },
  {
    label: { zh: '企业使命', en: 'MISSION' },
    text: { zh: '以自主可控的高精度传感装备，守护中国工业母机安全高效运行', en: 'Safeguard industrial molding & forming machinery with independent precision sensing' },
  },
  {
    label: { zh: '企业愿景', en: 'VISION' },
    text: { zh: '推动高端在线力监测由昂贵选配变为工业母机全行业标准配置', en: 'Make precision inline force monitoring the universal industry standard' },
  },
  {
    label: { zh: '价值观', en: 'VALUES' },
    text: { zh: '求是 · 精密 · 务实 · 共赢', en: 'Rigorous · Precise · Pragmatic · Collaborative' },
  },
];

export const ABOUT_PARTNERS: { name: BilingualText; scope: BilingualText }[] = [
  { name: { zh: '海天集团', en: 'Haitian Group' }, scope: { zh: '注塑机锁模力与拉杆监测验证', en: 'Injection Molding Clamping Monitoring' } },
  { name: { zh: '泰瑞机器', en: 'Tederic Machinery' }, scope: { zh: '高精度两板机长周期锁模力监测', en: 'Two-Platen Molding Long-Cycle Verification' } },
  { name: { zh: '富强鑫精密工业', en: 'FCS Machinery' }, scope: { zh: '多色注塑机现场标定与比对验证', en: 'Multi-Component Press Calibration & Field Check' } },
  { name: { zh: '力劲集团', en: 'L.K. Group' }, scope: { zh: '2000T+ 大型压铸机锁模监测配套', en: '2000T+ Mega Die-Casting Clamping Monitoring' } },
  { name: { zh: '浙江中财管道', en: 'Zhejiang Zhongcai Pipe' }, scope: { zh: 'UWG 管材壁厚在线超声监测研发', en: 'UWG Inline Pipe Wall Thickness Monitoring' } },
  { name: { zh: '奥梦得（杭州）科技', en: 'Aomengde (Hangzhou)' }, scope: { zh: '高通量工业视觉阵列检测系统', en: 'High-Throughput Vision Array Inspection' } },
];

export const ABOUT_LEADERS: TeamLeader[] = [
  {
    id: 'zhao-peng',
    role: { zh: '首席科学家', en: 'Chief Scientist' },
    name: { zh: '赵朋', en: 'Prof. Peng Zhao' },
    titleLine: {
      zh: '博士，浙江大学机械工程学院副院长、求是特聘教授、教育部长江学者特聘教授',
      en: 'Ph.D., Vice Dean of School of Mechanical Engineering & Qiushi Chair Professor, Zhejiang University',
    },
    affiliation: {
      zh: '国家科技进步奖第一完成人 · 第十八届中国青年科技奖获得者',
      en: 'First Awardee of State Scientific and Technological Progress Award',
    },
    avatar: null,
    sections: [
      {
        heading: { zh: '主要研究方向', en: 'Research Focus' },
        bullets: [
          { zh: '长期从事高性能成形制造与智能装备研究，围绕聚合物成形过程在线测量、超声检测与装备智能控制持续攻关。', en: 'Dedicated to high-performance forming manufacturing, inline process sensing, ultrasonic metrology, and smart machine control.' },
        ],
      },
      {
        heading: { zh: '代表性科研成果与荣誉', en: 'Selected Honors & Achievements' },
        bullets: [
          { zh: '以第一完成人获 2025 年国家科技进步二等奖，此前获 2019 年国家科技进步二等奖、浙江省科技进步一等奖及第十八届中国青年科技奖。', en: 'Recipient of the 2025 State Scientific & Technological Progress Award (2nd Class, 1st Contributor) and 18th China Youth Science & Technology Award.' },
          { zh: '发表高水平 SCI 论文 110 余篇，获授权国家发明专利 40 余项，参与制定国家标准 4 项。', en: 'Published 110+ SCI papers, holds 40+ authorized invention patents, and co-drafted 4 national standards.' },
        ],
      },
    ],
  },
  {
    id: 'zhao-yao',
    role: { zh: '创始人 & 总经理', en: 'Founder & General Manager' },
    name: { zh: '赵耀', en: 'Yao Zhao' },
    titleLine: {
      zh: '杭州启真传感科技有限公司法定代表人，浙江大学机械工程硕士',
      en: 'Legal Representative of Qizhen Sensing, M.Eng. in Mechanical Engineering, Zhejiang University',
    },
    affiliation: {
      zh: '兼具浙江大学科研积淀与大厂政企生态产业化实战经验',
      en: 'Combines academic R&D background with enterprise commercialization leadership',
    },
    avatar: '/assets/team/zhao-yao.jpg',
    sections: [
      {
        heading: { zh: '教育与产业化经历', en: 'Background & Experience' },
        bullets: [
          { zh: '燕山大学学士、浙江大学机械工程硕士，自 2016 年起专注于工业母机锁模力与模腔压力在线测量研究。', en: 'B.Eng. Yanshan Univ. & M.Eng. Zhejiang Univ.; researching ultrasonic clamping force & cavity pressure sensing since 2016.' },
          { zh: '曾任华为云江苏政企行业经理、阿里云津冀区域渠道总经理，2024 年起全职主导公司商业化运营与市场交付。', en: 'Former Enterprise Manager at Huawei Cloud and Regional Channel GM at Alibaba Cloud; leads full-time operations & commercialization.' },
        ],
      },
      {
        heading: { zh: '代表成果', en: 'Key Achievements' },
        bullets: [
          { zh: '发表第一作者 SCI 论文 3 篇（含 ESI 高被引论文）、EI 论文 1 篇，获授权发明专利 4 项。', en: 'First author of 3 SCI papers (1 ESI Highly Cited) & 1 EI paper; holds 4 authorized invention patents.' },
          { zh: '参与国家标准 GB/T 37662.2—2019 起草，曾获浙江省专业学位研究生优秀实践成果奖。', en: 'Co-drafter of GB/T 37662.2—2019; Zhejiang Outstanding Graduate Practical Achievement Award.' },
        ],
      },
    ],
  },
];

export const ABOUT_CREDENTIALS = {
  patentsAndStandards: [
    { zh: '国家发明专利：注塑机拉杆健康状态的超声波检测方法和装置（已授权）', en: 'CN Invention Patent: Ultrasonic tie-bar health detection method & apparatus' },
    { zh: '国家发明专利：非等温高剪切聚合物注射成形的超声波原位表征装置（已授权）', en: 'CN Invention Patent: In-situ ultrasonic characterization under high-shear injection' },
    { zh: '国家发明专利：通过超声波间接测量注塑机型腔压力的方法及装置（已授权）', en: 'CN Invention Patent: Indirect ultrasonic cavity pressure sensing for molding machines' },
    { zh: '美国发明专利：US 11573146 B2 / US 11752677 B2（已授权）', en: 'US Patents: US 11573146 B2 & US 11752677 B2 (Granted)' },
    { zh: '参与国家标准：GB/T 37662.2—2019《工业机械电气设备及系统 第2部分：塑料机械》', en: 'National Standard Co-drafter: GB/T 37662.2—2019 Plastics Machinery Electrical Systems' },
    { zh: '参与国家标准：GB/T 24113.2—2019 机械电气安全相关国家标准', en: 'National Standard Co-drafter: GB/T 24113.2—2019 Industrial Machine Safety' },
  ],
  testingAndCompliance: [
    { zh: '第三方计量检测：宁波市计量测试研究院检定，1–200,000 kN 范围内测量综合误差 < 1%、分辨率 1 kN', en: 'Third-Party Metrology: Ningbo Institute of Measurement & Testing verified < 1% error & 1 kN resolution' },
    { zh: '电磁兼容测试：符合 EN 55032:2015/A11:2020 与 EN 55035:2017/A11:2020 工业 EMC 标准', en: 'EMC Testing: Compliant with EN 55032:2015/A11:2020 & EN 55035:2017/A11:2020' },
    { zh: '抗扰度专项测试：通过 IEC 61000-4-2 / 4-3 / 4-4 / 4-5 / 4-6 / 4-29 静电、浪涌、脉冲群严苛考验', en: 'Immunity Suite: Passed IEC 61000-4-2 / 4-3 / 4-4 / 4-5 / 4-6 / 4-29 industrial surge & ESD checks' },
    { zh: '电气安规与防护：绝缘电阻 ≥ 10 MΩ（500 VDC）、泄漏电流 < 0.25 mA、IP65 防水防尘认证', en: 'Electrical Safety & Ingress: Insulation ≥ 10 MΩ (500 VDC), leakage < 0.25 mA, IP65 rated' },
  ],
};
