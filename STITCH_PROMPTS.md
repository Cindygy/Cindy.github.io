# Cindy 个人网站 — Stitch 设计提示词

基于个人网站设计框架（首页 / 关于我 / 作品页 / 联系我）与 **High-Fidelity Claymorphism** 设计系统，融合「科技感 + 荧光粉」品牌气质。

**建议使用顺序：** 先生成全局设计系统 → Loading 页 → 各页面 → 导航组件微调。

---

## 1. 全局设计系统（先生成）

```
设计一个名为「Cindy 个人网站」的完整 Web 设计系统，采用 High-Fidelity Claymorphism（高保真黏土拟态）视觉风格，同时融合「科技感 + 荧光粉」品牌气质。

【设计哲学】
- 数字黏土质感：所有元素像高端哑光硅胶/软胶玩具，有体积感、重量感、可触摸感
- 拒绝扁平极简，使用 4 层阴影堆叠模拟复杂光照
- 光源来自左上方，元素有柔和高光与深层环境遮蔽阴影
- 整体氛围：playful、optimistic、tactile、friendly、premium craft

【配色 — 融合 Clay + 荧光粉科技风】
- 画布背景：#F4F1FA（淡薰衣草白，禁止纯白）
- 主文字：#332F3A（柔炭灰）
- 次要文字：#635F69（深薰衣草灰，不可更浅）
- 主强调色：#7C3AED（鲜紫）+ 品牌荧光粉 #FF149DeepPink 或 #FF10F0（荧光粉，用于强强调、渐变终点）
- 辅助色：#DB2777（热粉）、#0EA5E9（天蓝）、#10B981（翠绿）
- 文字渐变：深色 → 荧光粉（仅用于 text-5xl 以上大标题）
- 背景装饰：3-4 个半透明彩色 blob（紫/粉/蓝，opacity 10%，blur-3xl），缓慢漂浮动画 8-12s

【字体】
- 标题：Nunito（700/800/900），圆角终端
- 正文：DM Sans（400/500/700）
- Hero 标题：text-5xl 至 text-8xl，font-black，tracking-tight
- 正文：text-base 至 text-lg，leading-relaxed

【形状规则】
- 禁止尖角，最小圆角 rounded-[20px]
- 大容器 rounded-[48px]~[60px]
- 卡片 rounded-[32px]
- 按钮/输入 rounded-[20px] 或 rounded-2xl

【阴影系统（4 层）】
- shadow-clayCard：卡片浮起
- shadow-clayButton：按钮凸起
- shadow-clayPressed：输入框/按下态凹陷
- shadow-clayDeep：大容器表面

【交互物理引擎】
- Hover：hover:-translate-y-1 至 -translate-y-2 + 阴影增强
- Active：active:scale-[0.92] + shadow-clayPressed（按钮 squish 效果）
- 页面切换：淡入淡出 fade in/out，duration 400-600ms
- 滚动：无特殊视差/滚动动画
- 加载：老式电视机开机效果（见独立 Loading 页提示词），但外壳用黏土圆角 + 荧光粉辉光，符合 Clay 美学

【导航全局规范】
- 位置：页面左上角固定（fixed top-left）
- 形态：Glass-Clay 胶囊导航栏，bg-white/70 + backdrop-blur-xl + rounded-[32px] + shadow-clayCard
- 导航项（3 个）：个人主页 | 作品 | 联系我
- 当前页高亮：荧光粉渐变 underline 或 clay pill 选中态
- 移动端：紧凑 h-16，桌面端 h-20

【响应式】
- Mobile-first，保持黏土阴影与圆角不削弱
- 按钮移动端 w-full，桌面 w-auto
- 触控目标最小 44px

请输出：色彩板、字体层级、阴影样例、按钮/卡片/输入框组件、导航栏组件、背景 blob 装饰，以及 3 个核心页面 wireframe 概览。
```

---

## 2. 加载页 — 老式电视机（Clay 风格）

```
设计 Cindy 个人网站的 Loading 加载页，High-Fidelity Claymorphism + 科技感荧光粉。

【核心概念】
老式 CRT 电视机开机加载效果，但整机是「数字黏土」材质：
- 电视外壳：大圆角 rounded-[48px]，哑光白/淡紫黏土质感，4 层 shadow-clayDeep
- 屏幕：内凹 shadow-clayPressed，黑色玻璃感但边缘柔和
- 开机动画：屏幕从中心出现一条亮线 → 纵向展开 → 荧光粉扫描线闪过 → 画面淡入
- 屏幕内可显示：「CINDY」字样或极简 loading 圆点，荧光粉 #FF10F0 辉光
- 电视两侧有黏土质感旋钮/按钮装饰（纯装饰，rounded-full）
- 背景：#F4F1FA + 漂浮紫/粉/蓝 blob

【动效】
- 扫描线：水平荧光粉线条，带 subtle glow
- 整体 loading 2-3 秒后 fade out 进入主页
- 支持 prefers-reduced-motion：简化为静态屏幕 + 淡入

【尺寸】
- 电视主体居中，移动端宽度 85vw，桌面 max-w-md
- 不要写实复古噪点，要「可爱科技黏土 TV」

输出：Loading 页完整 UI + 开机序列关键帧说明。
```

---

## 3. 首页 — 个人主页

```
设计 Cindy 个人网站「首页 / 个人主页」，High-Fidelity Claymorphism + 荧光粉科技感。

【页面信息架构】
- 左上角：固定 Glass-Clay 导航（个人主页 | 作品 | 联系我），当前页「个人主页」高亮
- 主视觉 Hero 区：超大标题「HI THIS IS CINDY」
  - 字体 Nunito Black，text-6xl~text-8xl
  - 文字渐变：#332F3A → #7C3AED → 荧光粉 #FF10F0
  - 标题周围可有缓慢漂浮的黏土装饰球/几何体（clay-float-slow）
- Hero 下方：主 CTA 按钮「Contact Me / 联系我」
  - 渐变按钮 from-[#A78BFA] to-[#7C3AED]，hover 上浮 + squish 按下
  - 可选第二按钮 Ghost：「View Works / 查看作品」
- 关于我摘要区（Bento Grid 或 Split Layout）：
  - 教育：北京理工大学 · 生物医学工程 · 本科 & 硕士
  - 经历：2013 年起 · 8 年医疗信息化 + 4 年 AI 医疗 · toB 临床 · 跨数据模态 · 跨 AI 技术栈产品研发
  - 用 2-3 张 clay card 展示，卡片 hover:-translate-y-2
  - 数字/stat orb：如「8+ 年」「4+ 年 AI」用 rounded-full 黏土球 + clay-breathe 动画

【背景】
- Canvas #F4F1FA
- 3-4 个 blur-3xl 彩色 blob 缓慢漂移
- 禁止 flat 纯色背景

【布局】
- Desktop：Hero 居中偏上，About 卡片 Bento 布局（一张 md:col-span-2 大卡片）
- Mobile：垂直堆叠，CTA 全宽

【交互】
- 页面进入：fade in 400ms
- 卡片/按钮：标准 clay hover lift + active squish
- 无滚动视差

【气质关键词】
科技感、荧光粉点缀、专业医疗 AI 背景、友好可接近

输出：Desktop 1440px + Mobile 390px 两版完整高保真 UI。
```

---

## 4. 关于我（独立区块 / 可滚动 Section）

```
设计 Cindy 个人网站「关于我 About Me」详细区块/页面，延续 High-Fidelity Claymorphism 设计系统。

【内容】
- Section 标题：「About Me / 关于我」，Nunito Extrabold，渐变标题
- 教育卡片：
  - 北京理工大学
  - 生物医学工程
  - 本科 & 硕士
  - 图标：黏土风格 graduation cap orb（紫粉渐变）
- 职业经历时间线（Clay Timeline）：
  - 2013 — 开始工作
  - 8 年医疗信息化经验
  - 4 年 AI 医疗经验
  - 方向：toB 临床、跨数据模态、跨 AI 技术栈产品研发
  - 时间线节点用 rounded-full 黏土圆点 + 连接线（柔和，非尖锐）
- 可选：技能/领域标签 pills（Medical Informatics, AI Medical, Clinical toB, Cross-modal R&D）
  - pills：rounded-full，bg-white/80，shadow-clayCard，hover:-translate-y-1

【布局】
- Split Layout：左侧文字叙事，右侧 Abstract 3D Clay Composition（嵌套黏土形状、orb、卡片堆叠，非照片）
- 或 Masonry Bento：教育大卡片 + 经历卡片 + stat orbs

【视觉】
- 荧光粉用于时间线当前节点、关键数字强调
- 正文 DM Sans，leading-relaxed，max-w-2xl 行宽

【导航】
- 若独立页：保留左上 fixed 导航
- 若首页 section：可与首页合并设计

输出：About 区块高保真 UI，Desktop + Mobile。
```

---

## 5. 作品页

```
设计 Cindy 个人网站「作品页 / Works」，High-Fidelity Claymorphism，内容结构开放但视觉需统一。

【导航】
- 左上 fixed Glass-Clay 导航，「作品」当前高亮

【页面结构】
- Hero 小标题：「Selected Works / 作品展示」，荧光粉渐变 accent
- 副标题：简短一句（如「医疗信息化与 AI 临床产品探索」）
- 作品展示：Bento Grid / Masonry 非均匀网格
  - 6 个作品占位卡片（可后续替换真实项目）
  - 卡片：rounded-[32px]，bg-white/70，backdrop-blur-xl，shadow-clayCard
  - 每张卡片含：项目名、简短描述、标签 pills、可选 thumbnail 占位（rounded-[24px] 内嵌）
  - 特色项目卡片：md:col-span-2 md:row-span-2，hover:scale-[1.02]
- 卡片 hover：-translate-y-2 + 阴影增强
- 点击态：active:scale-[0.98]

【占位项目主题建议（贴合 Cindy 背景）】
1. 临床 AI 辅助诊断平台
2. 跨模态医疗数据融合系统
3. toB 医院信息化解决方案
4. AI 医学影像分析
5. 医疗知识图谱产品
6. 个人实验性 side project

【背景】
- 同全局 blob + #F4F1FA
- 可在角落加 subtle 荧光粉 grid/mesh 暗示科技感（极淡，不破坏 clay 质感）

【交互】
- 页面切换 fade in/out
- 无 scroll-trigger 动画

【气质】
专业 portfolio + playful clay + 荧光粉 tech accent

输出：作品页 Desktop 1440px + Mobile 390px 完整 UI，含 hover 状态说明。
```

---

## 6. 联系我页

```
设计 Cindy 个人网站「联系我 / Contact Me」页面，High-Fidelity Claymorphism + 荧光粉科技感。

【导航】
- 左上 fixed 导航，「联系我」高亮

【主内容 — Split 或居中卡片布局】
- 左侧/上方：Cindy 头像
  - 圆形黏土 frame：rounded-full，外圈 shadow-clayCard + 荧光粉 ring glow（ring-4 ring-[#FF10F0]/30）
  - 头像占位：友好专业形象
- 右侧/下方：联系信息卡片（Clay Card，rounded-[32px]）
  - 微信 WeChat：图标 orb + ID/二维码占位区
  - 邮箱 Email：可点击样式 link，荧光粉 hover
  - 电话 Phone：同上
  - 每项：icon container rounded-2xl，渐变 orb（紫/粉/蓝 varied）
- 可选：简短联系文案「欢迎交流合作 · 医疗 AI · 临床信息化」

【可选表单区（Recessed Input 风格）】
- 姓名、邮箱、留言输入框：shadow-clayPressed，rounded-2xl，h-16
- 发送按钮：Primary Clay Button，「Send Message」
- Focus 态：输入框变白 + ring-clay-accent/20

【背景】
- 全局 blob 漂浮
- Contact 页可在背景加一颗较大粉色 blob 强调

【交互】
- CTA squish、卡片 hover lift
- 页面 fade in

输出：Contact 页 Desktop + Mobile 高保真 UI，含头像区、三联系方式、可选表单。
```

---

## 7. 导航组件（可单独生成）

```
设计 Cindy 个人网站左上角固定导航组件，High-Fidelity Claymorphism。

【规格】
- 位置：fixed，top-4 left-4（mobile）/ top-6 left-6（desktop）
- 容器：Glass-Clay 胶囊
  - bg-white/70 backdrop-blur-xl
  - rounded-[32px] sm:rounded-[40px]
  - px-4 sm:px-8，h-16 sm:h-20
  - shadow-clayCard
- Logo/名：「CINDY」小字，Nunito Bold，或极简 monogram 黏土 orb

【导航项】
1. 个人主页（Home）
2. 作品（Works）
3. 联系我（Contact）

【状态】
- Default：text-clay-muted，font-medium
- Hover：text-clay-accent，轻微上浮
- Active/Current：荧光粉渐变 pill 背景或 bottom border glow
- 点击：active:scale-[0.98]

【Mobile】
- 可收缩为 hamburger → 展开为 vertical clay menu panel
- 或保持横向 compact 三链接

【禁止】
- 顶部全宽传统 navbar
- 尖角、flat 无阴影

输出：导航组件 default / hover / active 三态 + mobile 展开态。
```

---

## 8. 一键完整站点（Stitch 综合 Prompt）

```
为 Cindy 设计一套完整个人网站（4 屏 + Loading + 全局 Nav），High-Fidelity Claymorphism 设计系统，融合科技感与荧光粉品牌色。

站点地图：
1. Loading：黏土老式 TV 开机动画 → fade to Home
2. Home：Hero「HI THIS IS CINDY」+ Contact Me 按钮 + About 摘要 Bento
3. Works：Bento 作品网格，6 张 clay card，医疗 AI/信息化主题占位
4. Contact：头像 + 微信/邮箱/电话 + 可选联系表单

全局：
- 背景 #F4F1FA + animated blobs
- 字体 Nunito + DM Sans
- 4 层 clay shadows，super-rounded，button squish
- 左上 fixed Glass-Clay 三栏导航
- 页面切换 fade in/out，无 scroll 特效
- 荧光粉 #FF10F0 作为科技强调，与 violet #7C3AED 渐变搭配
- 文字大标题渐变：charcoal → violet → hot pink

Cindy 背景信息写入 About：
- 北理工 生物医学工程 本硕
- 2013 工作至今，8 年医疗信息化 + 4 年 AI 医疗，toB 临床，跨模态跨 AI 栈研发

请输出：Design System 摘要 + 5 个屏幕 Desktop 1440px 高保真 mockup，风格统一、可开发落地。
```

---

## 使用建议

| 顺序 | 提示词 | 用途 |
|------|--------|------|
| 1 | 全局设计系统 | 建立色彩、字体、阴影、组件规范 |
| 2 | Loading 页 | 独立动效屏 |
| 3 | 首页 | 主视觉 + About 摘要 |
| 4 | 作品页 | Portfolio 展示 |
| 5 | 联系我 | 联系方式 |
| 6 | 导航组件 | 微调 nav 细节 |
| 可选 | 一键完整站点 | 快速出全套 mockup |

---

## 配色融合说明

思维导图要求「荧光粉 + 科技感」，与 Clay 系统的「糖果店紫粉」可以并存：

- **主色**：`#7C3AED`（鲜紫）
- **强调色**：`#FF10F0`（荧光粉）
- 既保留 Clay 的 tactile 质感，又满足 Cindy 的品牌方向

---

## 网站信息架构摘要

| 模块 | 内容 |
|------|------|
| 首页 | Hero「HI THIS IS CINDY」+ Contact Me 按钮 |
| 关于我 | 北理工 · 生物医学工程 · 本硕；2013 年起；8 年医疗信息化 + 4 年 AI 医疗 |
| 作品页 | 自由发挥，建议 Bento Grid 展示 |
| 联系我 | 头像 + 微信 / 邮箱 / 电话 |
| 导航 | 左上角固定：个人主页 · 作品 · 联系我 |
| 交互 | 页面淡入淡出；无滚动特效；老式 TV 加载效果 |
