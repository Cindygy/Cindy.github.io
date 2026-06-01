import avatarImg from '../assets/avatar.png'

export const SITE_NAME = 'Ge Yang'

export const NAV_LINKS = [
  { path: '/', label: '首页' },
  { path: '/projects', label: '作品' },
  { path: '/contact', label: '联系我' },
]

export const IMAGES = {
  avatar: avatarImg,
  project1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBtf-PLAYEvbMSQqhRQCYSu-4pSbjYz19tOfb-z_h7BzPH7zpsQovbLuiCuibggN6gcY9Pm69RO7SpHpciG_iZx9xXtm7-vu9IHqjSPA6XrlBE6sC4ORkK_0zJQNCsM9GmAhjhIxr6pJxUEAl7jO33yyRNLY67bgYZC5HluMybOnPeeId6WEGhBq9hKcE9SvVpDiWnzbQpU9KHi35U8APt5sh8P_A5-rMc9nms2swrD8oN_50iLDZkaacxhu4q2omiaOg83JS2y4B8',
  project2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCpjH5m4hMDJmxvvM95B_Ut_qmaxrqKTOHs6FrMiO-__y5Qf8x_5pe5BnkoAEuo3GT7SwOop4B-gof_OhVwBgbow1Y_p_6vs1J-jecZtlw6X8ELl0f5wwHnuBU78VDAs5EdSNkN0OdZ_efytSS-tjlPJlfoBTvt2tbRfCv8-0Earm_MIf31Bd7x5fmTjcMJ18IwOVvqwSLXKTmStK8k5-mHnsqYZHCDgdrSxhFq32wAwHI5q5Qn1L_mkdscIwT07XQ7RUWa9zHwwlY',
  project3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAq4xAxqmgSZS1ATDxEAOZ9pm0jFk4z0M131Irx6l9vrwlCYeVoCxqcBuX2BYqc-NnDda30YAK05iTWVcQlN8P6MNXoAaW6vRe5Tmrwh83CMZ7JWzPgtSrujPiCgiZ6u2mlHoSmTKqirZFyM8BlxZm0B8NKxzJqSINxCYcsBhNwgrhDSIaRnMtsE6zEh0ItQVyemT-GS4HHzC2UYck5c37lYO65bfcAD9XXfsAU6Fx2U9_xt7n2ZxXWW9mQ6oOWxx5JZgNN3e2aee4',
}

export const STRENGTHS = [
  {
    icon: 'stethoscope',
    title: '12年智慧医疗深耕',
    desc: '熟悉医疗行业政策与临床痛点，擅长挖掘高净值AI应用场景。',
  },
  {
    icon: 'psychology',
    title: 'AI+医疗落地实战',
    desc: '多个 AI 医疗产品 0 到 1，覆盖文本图像多模态数据，跨 NLP、大模型、CV 技术栈。',
  },
  {
    icon: 'rocket_launch',
    title: '战略规划与商业化',
    desc: '产品长短期规划，竞争+防守双策略驱动产品迭代升级。',
  },
]

export const WORK_EXPERIENCE = [
  {
    period: '2022.07 - 2025.12',
    company: '北京纳通智能科技&纳博锐',
    role: '产品经理',
    highlight: 'pink',
    desc: '智能外科机器人平台规划，主导手术导航与 AI 辅助决策产品化。',
  },
  {
    period: '2021.07 - 2022.07',
    company: '北京安德医智 ',
    role: '产品经理',
    highlight: 'purple',
    desc: '卒中急救智能决策平台设计，缩短溶栓决策时间。',
  },
  {
    period: '2015.07 - 2021.06',
    company: '浙江和仁科技',
    role: '业务分析师',
    highlight: 'grey',
    desc: '医院信息化核心系统0-1孵化、设计、落地。',
  },
  {
    period: '2013.05 - 2015.05',
    company: '北大医信',
    role: '需求分析师',
    highlight: 'dark',
    desc: '三甲医院信息化项目，HIMSS7级建设。',
  },
]

export const HOME_PROJECTS = [
  {
    id: 'hp1',
    badge: '核心项目',
    badgeClass: 'badge-core',
    title: '智能外科辅助治疗平台',
    desc: '整合多模态医疗数据，智能化数据治理，AI手术视频识别辅助复盘。',
    image: IMAGES.project1,
    tags: ['多模态医疗数据', '数据治理Workflow', '手术辅助'],
  },
  {
    id: 'hp2',
    badge: '行业首创',
    badgeClass: 'badge-innovation',
    title: '卒中急救智能决策平台',
    desc: '多模态影像 AI 分析，优化卒中急救 DNT 时间，提升急诊决策效率。',
    image: IMAGES.project2,
    tags: ['影像 AI', '急诊数字化', '临床路径'],
  },
]

export const PROJECTS = [
  {
    id: 'p1',
    span: 'featured',
    tags: ['AI医疗', '多模态数据', 'LLM'],
    title: '智能外科辅助治疗平台',
    desc: '深度整合手术室多模态数据，通过 LLM 赋能手术全流程管理。实现手术视频自动录制、关键节点识别及 AI 术后报告。目前已落地支持 15+ 项重点手术科研项目，提升手术复盘效率 60%。',
    image: IMAGES.project1,
  },
  {
    id: 'p2',
    span: 'medium',
    tags: ['医学影像AI', '卒中急救'],
    title: '卒中急救智能决策平台 (CDSS)',
    desc: '基于 CT 影像 AI 识别技术，自动计算 ASPECTS 评分，缩短卒中溶栓决策时间平均达 15 分钟。',
    image: IMAGES.project2,
  },
  {
    id: 'p3',
    span: 'medium',
    tags: ['临床信息化', 'HIS'],
    title: '急诊信息化体系',
    desc: '重构全院急诊流程，实现预检分诊到抢救室的无缝数据对接，覆盖 500+ 张急救床位。',
    image: IMAGES.project3,
  },
  {
    id: 'p4',
    span: 'compact',
    icon: 'chat',
    iconClass: 'icon-pink',
    tags: [],
    title: '智能客服机器人',
    desc: '基于医疗领域知识库的对话系统，月均处理患者咨询量超过 20 万次，准确率达 92%。',
  },
  {
    id: 'p5',
    span: 'compact',
    icon: 'mic',
    iconClass: 'icon-purple',
    tags: [],
    title: '智能语音助手',
    desc: '专为医生设计的语音病历录入系统，针对医学术语进行深度优化，识别率业内领先。',
  },
]

export const CONTACT_METHODS = [
  { icon: 'call', label: '电话', href: 'tel:+8613800000000' },
  { icon: 'description', label: '简历', href: '#' },
  { icon: 'mail', label: '邮箱', href: 'mailto:cindygey@163.com' },
]

export const FOOTER_LINKS = [
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'Email', href: 'mailto:geyang@example.com' },
]

export const LOADING_STATUSES = [
  'Molding the surfaces...',
  'Inflating shadows...',
  'Polishing the clay...',
  'Calibrating healthcare glow...',
  'Nearly ready...',
]
