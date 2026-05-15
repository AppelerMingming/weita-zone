@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.577 0.245 27.325);
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --radius: 0.625rem;
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  --font-sans: 'Geist', 'Geist Fallback';
  --font-mono: 'Geist Mono', 'Geist Mono Fallback';
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);

  /* Brand colors — Blue (主蓝) 5-step scale */
  --color-brand-blue-50: #EEF5FE;
  --color-brand-blue-100: #D5E2F4;
  --color-brand-blue-500: #1F6BD9;
  --color-brand-blue-600: #1858B8;
  --color-brand-blue-700: #124589;

  /* Brand colors — Blue Bright (亮蓝 - 鲜亮辅助色, 用于 health-score / ai-clinic / vaccine 等页面主辅) */
  --color-brand-blue-bright-200: #8BB8E8;  /* 极浅亮蓝 - 描边 / 内嵌底 */
  --color-brand-blue-bright-400: #4A90E2;  /* health-score / ai-clinic 主色 - 腾讯蓝调 */
  --color-brand-blue-bright-500: #4296F0;  /* 中度亮蓝 - 配套 #3F8CF7 收敛于此 */
  --color-brand-blue-bright-600: #2E72F6;  /* vaccine 主色 - 深亮蓝 */
  --color-brand-blue-bright-700: #3F6FD8;  /* 罕用 - 深亮蓝压低版 */

  /* Brand colors — Green (主绿) 5-step scale */
  --color-brand-green-50: #E4F6EF;
  --color-brand-green-100: #C7EBDB;
  --color-brand-green-200: #B8D9C4;  /* 极浅蓝绿底 - 卡片渐变浅端 */
  --color-brand-green-500: #2BB28A;
  --color-brand-green-600: #229072;
  --color-brand-green-700: #1B7559;

  /* Brand colors — Green Vivid (鲜绿 - 成功 / 良好 / 改善中, vaccine + profile 指示色) */
  --color-brand-green-vivid-500: #1F9D55;

  /* Neutral scale — 6-step text & line system (cool-tinted) */
  --color-ink-1: #1A1A1A;        /* 主文字 - 强调标题 / 正文 */
  --color-ink-2: #5A6678;        /* 次要文字 - 副标题 / 描述 */
  --color-ink-3: #8B95A8;        /* 弱文字 - 时间戳 / 占位 / 单位 */
  --color-ink-4: #B8C2D4;        /* 失能 - 角标 / 极弱辅助 */
  --color-line-strong: #DDE4EC;  /* 实线边框 - 卡片 / 输入框 */
  --color-line-soft: #EEF1F5;    /* 分割线 - 表格 / 列表 / 浅底面 */

  /* Accent — Warm (橙 - 暖光提示 / 进度 / 营养补剂) */
  --color-accent-warm-50: #FFF6EE;   /* 卡片渐变起点 / 极浅暖底 */
  --color-accent-warm-100: #FFF0E0;  /* 标签 / 徽章 浅底 (最常用) */
  --color-accent-warm-200: #FCE3CC;  /* active / pressed 状态底 */
  --color-accent-warm-400: #FFA970;  /* 渐变伴生色 / 浅橙 */
  --color-accent-warm-500: #FF8A3D;  /* 主橙 - 文字 / 点 / 渐变主色 */
  --color-accent-warm-600: #FF6C37;  /* 深橙 - 角标 / 强调点 */
  --color-accent-warm-700: #E15A3A;  /* 最深暖红 - 警示文字（暖底上） */

  /* Accent — Warm Text (暖底上的深棕前景文字 3 档) */
  --color-accent-warm-text-strong: #7A4500;  /* 暖底卡片上的标题/强调文字 */
  --color-accent-warm-text-medium: #9C6422;  /* 暖底卡片上的描述/副文字 */
  --color-accent-warm-text-soft:   #B07A5A;  /* 暖底卡片上的辅助/单位文字 */

  /* Accent — Alert (红 - 限时 / 低库存 / 关闭) */
  --color-accent-alert-50: #FFECEC;  /* 极浅红底 */
  --color-accent-alert-100: #FFD7D7; /* 浅红底 */
  --color-accent-alert-500: #FF4D4F; /* 主红 - 限时 / 危险 / 关闭 */
  --color-accent-alert-600: #FF3D2E; /* 深红 - 第一名 / 顶级紧急 */
  --color-accent-alert-700: #B91C1E; /* 最深红 - 罕用 */

  /* Accent — Teal (诊断青 - 仅用于「症状自查 / 部位诊断」类临床指引图标 + 标签)
     使用范围严格受限：steward 页 SymptomSvg 人形图标、症状自查徽章。
     不要扩散到其他通用强调点 — 普通强调请用 brand-blue / brand-green。 */
  --color-accent-teal-500: #0FA8B8;

  /* Accent — Highlight (金黄 - 徽章 / 成就 / VIP) */
  --color-accent-highlight-50: #FFF9E6;  /* 极浅金底 */
  --color-accent-highlight-100: #FFEFC2; /* 浅金底 */
  --color-accent-highlight-400: #FFD66B; /* 主金黄 - 徽章 / 高光 */
  --color-accent-highlight-500: #FFC069; /* 琥珀 */
  --color-accent-highlight-600: #F5A742; /* 深琥珀 - 渐变深色端 */
  --color-accent-highlight-700: #C7861E; /* 焦糖金 - 罕用 */

  /* App radius scale — 6-step token system */
  --radius-xs: 4px;   /* tiny indicators, mini chips, decorative dots */
  --radius-sm: 8px;   /* tags, badges, small pills */
  --radius-md: 12px;  /* buttons, inputs, inner small cards */
  --radius-lg: 16px;  /* standard cards (default) */
  --radius-xl: 20px;  /* hero / feature cards */
  --radius-2xl: 28px; /* ZONE container, large sheets */

  /* Typography scale — 7-step token system (consolidated from 22 ad-hoc sizes)
     Used as Tailwind utilities: text-caption-xs / text-caption / text-body-sm /
     text-body / text-body-lg / text-title / text-display.
     Sizes >= 22px (hero numbers, score displays) remain arbitrary case-by-case. */
  --text-caption-xs: 10px;   /* 角标 / 极弱辅助 / 单位 — 收�� 8 / 8.5 / 9 / 9.5 / 10 / 10.5 */
  --text-caption: 11px;      /* 标签 / 时间戳 / 列表副信息 — 收敛 11 / 11.5 */
  --text-body-sm: 12px;      /* 次要正文 / 描述 / 表格 — 收敛 12 / 12.5 */
  --text-body: 13px;         /* 主正文（默认） — 收敛 13 / 13.5 */
  --text-body-lg: 14px;      /* 强调正文 / 卡片主文案 — 收敛 14 / 14.5 / 15 */
  --text-title: 16px;        /* 卡片标题 / 区块标题 — 收敛 16 / 17 / 18 / 19 */
  --text-display: 20px;      /* 页面标题 / 显示数字 — 收敛 20 */

  /* Font weight scale — 3-tier system (consolidated from 6 ad-hoc weights)
     使用规则：
       font-medium (500)   → 正文 / Tab 未激活态 / 装饰符号 / 列表副信息
       font-semibold (600) → �����调正文 / 表单 label / 次级 CTA / 标签徽章
       font-bold (700)     → 标题 / 主 CTA / Hero 数字 / 价格 / 评分
     已废弃：font-thin / extralight / light / normal / extrabold / black
     （4 处异常已收敛：font-normal→medium ×1, font-light→medium ×1, font-black→bold ×2） */
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Shadow scale — 8-token semantic system (consolidated from 60+ ad-hoc shadows)
     用作 Tailwind 工具类：shadow-xs / shadow-sm / shadow-md / shadow-lg /
     shadow-brand-glow / shadow-success-glow / shadow-warm-glow / shadow-top.
     === 4 档中性抬起 (Y-axis elevation, neutral grey) === */
  --shadow-xs: 0 1px 3px rgba(15, 23, 42, 0.04);   /* 极弱抬起 — 小标签/小图标容器 */
  --shadow-sm: 0 2px 8px rgba(15, 23, 42, 0.06);   /* 卡片默认抬起 — 标准卡片/轻面板 */
  --shadow-md: 0 4px 16px rgba(15, 23, 42, 0.08);  /* 卡片强调 — Hero 卡片/浮层 */
  --shadow-lg: 0 8px 24px rgba(15, 23, 42, 0.10);  /* 强浮层 — modal/toast/dropdown */

  /* === 可点击发光 (actionable glow, same shape: 0 3px 8px) === */
  --shadow-brand-glow: 0 3px 8px rgba(31, 107, 217, 0.30);   /* 主 CTA 蓝色发光 */
  --shadow-success-glow: 0 3px 8px rgba(43, 178, 138, 0.35); /* 完成/成功绿色发光 */
  --shadow-warm-glow: 0 3px 8px rgba(255, 138, 61, 0.30);    /* 暖色橙色发光 */

  /* === 反向阴影 (negative Y, for sticky bottom-nav) === */
  --shadow-top: 0 -2px 8px rgba(15, 23, 42, 0.04);

  /* Spacing scale — 使用 Tailwind 默认 4px 网格 (0.5=2 / 1=4 / 1.5=6 / 2=8 / 2.5=10 / 3=12 / 3.5=14 / 4=16 / 5=20 / 6=24 / 8=32 …)
     强制规则：
       - 所有 padding/margin/gap/space 必须使用 Tailwind 刻度值，禁止任意值 [Npx]
       - 已归一映射：[2px][2.5px][3px]→0.5 | [5px]→1 | [6px][7px]→1.5 | [9px]→2 | [10px]→2.5 | [13px]→3 | [16px]→4
     允许的任意值特例 (whitelist)：
       1. [1px] / [0.5px] — 像素精对齐：徽章紧凑 padding、光标基线对齐、图标垂直微调
       2. [1.5px] — 描边宽度专用 (p-[1.5px] 表示 ring 厚度容器)
       3. ≥48px 大数值 — 特定布局值 (pb-[210px] 底部安全区、pl-[104px] 头像偏移等) */

  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* =========================================================================
   页面根背景使用契约（每页只用其中一种作为根容器 background）
   -------------------------------------------------------------------------
   1) .tencent-health-bg     — 首页/聚合卡片类（page / profile / today-plan）
                                极淡蓝紫渐变 → 灰白，承载多 ZONE 段落
   2) .vaccine-sky-bg        — Hero 类（vaccine）饱和度更高的蓝天，仅 1 页
   3) .chat-hero-bg          — 对话类（ai-clinic / health-chat / research-chat）
                                顶部柔和蓝 → 底部白，留给消息气泡足够呼吸感
   4) .bg-line-soft          — 列表 / 详情 / 表单类（steward / health-score）
                                纯中性灰白，不带蓝调
   不要再写第五种根背景，也不要把根容器的 background 写成 inline style。
   ========================================================================= */

/* 微它健康首页渐变背景 */
.tencent-health-bg {
  background: linear-gradient(180deg, #E8EEFC 0%, #EEF1FB 12%, #F5F6FA 28%, #F5F6FA 100%);
}

/* 疫苗页 Hero 蓝天渐变背景 — 顶部更饱和，往下迅速过渡到中性灰白 */
.vaccine-sky-bg {
  background: linear-gradient(180deg, #C9DEFF 0%, #D4E4FF 8%, #DEEAFE 18%, #E6EFFC 32%, #ECF1FB 100%);
}

/* Chat 类（健康问问 / AI 问答 / 研究助手）共用 Hero 蓝渐变背景
   — 顶部柔和蓝，向下快速过渡到接近白，便于承载长滚动消息列表 */
.chat-hero-bg {
  background: linear-gradient(180deg, #E8F1FE 0%, #EEF4FE 35%, #F4F7FC 70%, #F8FAFD 100%);
}

/* ZONE 容器表面 — 三段共享的极浅中性渐变面板背景
   - 单独使用：扁平段落（ZONE 02/03） 
   - 叠加 .zone-surface-drawer：仅 ZONE 01 / 内容容器入口，带圆顶 + 顶部抓手 */
.zone-surface {
  background: linear-gradient(180deg, #FAFBFC 0%, #FCFCFD 60%, #FDFDFE 100%);
}

.zone-surface-drawer {
  border-top-left-radius: var(--radius-2xl);
  border-top-right-radius: var(--radius-2xl);
  box-shadow: 0 -1px 0 rgba(15, 23, 42, 0.04), 0 -10px 22px -14px rgba(15, 23, 42, 0.08);
}

/* 抓手装饰 — drawer 顶部的小圆条，提示「这里是内容容器起点」 */
.zone-surface-drawer::before {
  content: "";
  position: absolute;
  top: 0.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: 2.25rem;
  height: 2px;
  border-radius: 9999px;
  background: color-mix(in srgb, var(--color-ink-4) 70%, transparent);
  pointer-events: none;
}

/* 横滑容器隐藏滚动条 */
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
