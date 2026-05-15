"use client"

import { useState, useEffect } from "react"
import {
  ChevronRight,
  ScanLine,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Clock,
  Check,
  FlaskConical,
  FileText,
  Boxes,
  CalendarCheck,
  Activity,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Microscope,
  Users,
  Target,
  Info,
  BookOpen,
  Bot,
  Hourglass,
  Wind,
  Droplets,
  Flower2,
  Moon,
  Sun,
} from "lucide-react"
import Link from "next/link"

// 今日服用计划
const todayPlan = [
  {
    id: "bb12",
    time: "早 · 07:30",
    name: "动物双歧杆菌 BB-12",
    short: "BB-12",
    dose: "50 亿 CFU",
    tag: "1 袋",
    color: "var(--color-brand-blue-500)",
    taken: true,
  },
  {
    id: "fos",
    time: "中 · 12:30",
    name: "益生元 FOS",
    short: "FOS",
    dose: "5 g",
    tag: "1 条",
    color: "var(--color-accent-highlight-600)",
    taken: true,
  },
  {
    id: "lgg",
    time: "晚 · 20:00",
    name: "鼠李糖乳杆菌 LGG",
    short: "LGG",
    dose: "30 亿 CFU",
    tag: "1 袋",
    color: "var(--color-brand-green-500)",
    taken: false,
  },
]

// 明星菌株 / 单品
const strains = [
  {
    id: "bb12",
    name: "BB-12",
    fullName: "动物双歧杆菌",
    cfu: "50 亿",
    tag: "肠道屏障",
    price: 168,
    accent: "var(--color-brand-blue-500)",
    bg: "linear-gradient(180deg, #E8EFFC 0%, #F4F8FF 100%)",
    hot: true,
  },
  {
    id: "lgg",
    name: "LGG",
    fullName: "鼠李糖乳杆菌",
    cfu: "30 亿",
    tag: "免疫调节",
    price: 198,
    accent: "var(--color-brand-green-500)",
    bg: "linear-gradient(180deg, #E4F6EF 0%, #F2FBF7 100%)",
    hot: true,
  },
  {
    id: "la5",
    name: "La-5",
    fullName: "嗜酸乳杆菌",
    cfu: "100 亿",
    tag: "改善腹泻",
    price: 218,
    accent: "var(--color-brand-blue-500)",
    bg: "linear-gradient(180deg, #E8F1FC 0%, #F4F9FF 100%)",
  },
  {
    id: "fos",
    name: "FOS",
    fullName: "低聚果糖益生元",
    cfu: "5 g/条",
    tag: "菌群养料",
    price: 138,
    accent: "var(--color-accent-highlight-600)",
    bg: "linear-gradient(180deg, #FCEFD8 0%, #FFF8EC 100%)",
  },
  {
    id: "ht001",
    name: "HT-001",
    fullName: "灭活后生元",
    cfu: "200 亿",
    tag: "敏感人群",
    price: 248,
    accent: "var(--color-brand-green-500)",
    bg: "linear-gradient(180deg, #E0F2EB 0%, #F0FAF5 100%)",
    new: true,
  },
  {
    id: "bb536",
    name: "BB536",
    fullName: "长双歧杆菌",
    cfu: "80 亿",
    tag: "顺畅排便",
    price: 188,
    accent: "var(--color-brand-blue-500)",
    bg: "linear-gradient(180deg, #E8EFFC 0%, #F4F8FF 100%)",
  },
]

// 菌群科普文章（案例类内容已收敛到上方"改善故事专题"入口）
const articles = [
  {
    id: 1,
    type: "科普",
    title: "益生菌、益生元、后生元到底有什么区别？",
    source: "微它实验室 · 王博士",
    image: "compare",
  },
  {
    id: 2,
    type: "饮食",
    title: "高纤饮食 7 天，让双歧杆菌悄悄翻倍",
    source: "微它实验室 · 营养师 林",
    image: "diet",
  },
  {
    id: 3,
    type: "科普",
    title: '为什么"网红益生菌"未必适合你的肠道？',
    source: "微它实验室 · 营养师陈",
    image: "warn",
  },
  {
    id: 4,
    type: "肠脑轴",
    title: "肠道菌群如何影响情绪：肠脑轴的最新研究",
    source: "微它实验室 · 周博士",
    image: "brain",
  },
]

const hotTags = [
  "16S 测序原理",
  "菌群多样性怎么看",
  "益生菌空腹还是饭后",
  "宝宝湿疹与菌群",
  "抗生素后如何修复",
  "FOS 与菊粉区别",
]

// 首页对话演示 — 3 组真实问诊场景，打字机循环播放
const demoConversations = [
  {
    user: "我经常便秘，吃了好多益生菌都没用",
    ai: "可能没补对菌种。有人缺双歧杆菌，有人缺 LGG。千人一方通常都猜错。",
  },
  {
    user: "宝宝湿疹反复，跟肠道有关吗？",
    ai: "高度相关。建议先看 IgA、双歧杆菌占比，再决定补什么、补多少。",
  },
  {
    user: "想减肥，益生菌真的有用吗？",
    ai: "看你的菌群类型。瘦菌/胖菌比例不同，方向完全不一样。先测，再选。",
  },
]

function ChatDemo() {
  const [idx, setIdx] = useState(0)
  const [typed, setTyped] = useState("")
  const [reducedMotion, setReducedMotion] = useState(false)

  // 检测用户的"减少动画"系统偏好
  useEffect(() => {
    if (typeof window === "undefined") return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // 打字机效果
  useEffect(() => {
    const target = demoConversations[idx].ai
    if (reducedMotion) {
      setTyped(target)
      return
    }
    setTyped("")
    let i = 0
    const interval = setInterval(() => {
      i++
      if (i >= target.length) {
        setTyped(target)
        clearInterval(interval)
      } else {
        setTyped(target.slice(0, i))
      }
    }, 34)
    return () => clearInterval(interval)
  }, [idx, reducedMotion])

  // 每 6 秒切换下一组对话
  useEffect(() => {
    if (reducedMotion) return
    const cycle = setInterval(() => {
      setIdx((prev) => (prev + 1) % demoConversations.length)
    }, 6000)
    return () => clearInterval(cycle)
  }, [reducedMotion])

  const current = demoConversations[idx]
  const aiComplete = typed.length === current.ai.length

  return (
    <div
      className="mx-3 mt-2.5 rounded-lg p-3.5 relative"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FAFBFE 100%)",
        boxShadow:
          "0 4px 16px -2px rgba(31,107,217,0.10), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(31,107,217,0.10)",
      }}
    >
      {/* 顶部：实时演示标签 + 进度点 */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green-500 opacity-50 animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green-500" />
          </span>
          <span className="text-caption-xs text-brand-blue-500 font-bold tracking-tight">
            真实问诊场景
          </span>
        </div>
        <div className="flex items-center gap-1">
          {demoConversations.map((_, i) => (
            <span
              key={i}
              className="h-0.5 rounded-full transition-all duration-300"
              style={{
                width: i === idx ? "16px" : "6px",
                background: i === idx ? "var(--color-brand-blue-500)" : "var(--color-line-strong)",
              }}
            />
          ))}
        </div>
      </div>

      {/* 用户气泡（右） */}
      <div key={`u-${idx}`} className="flex justify-end mb-2.5">
        <div
          className="max-w-[78%] px-3 py-1.5 rounded-md rounded-br-xs"
          style={{
            background: "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
            boxShadow: "var(--shadow-brand-glow)",
          }}
        >
          <p className="text-body-sm text-white leading-[1.5] tracking-tight">
            {current.user}
          </p>
        </div>
      </div>

      {/* AI 回复（左） — 带打字机 */}
      <div className="flex items-start gap-2">
        <div
          className="w-7 h-7 rounded-sm flex items-center justify-center flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #EEF5FE 0%, #DCEAFB 100%)",
            boxShadow: "inset 0 0 0 1px rgba(31,107,217,0.18)",
          }}
        >
          <Bot
            className="w-[15px] h-[15px] text-brand-blue-500"
            strokeWidth={2.2}
          />
        </div>
        <div
          className="max-w-[80%] px-3 py-2 rounded-md rounded-tl-xs min-h-11"
          style={{
            background: "#F4F7FC",
            boxShadow: "inset 0 0 0 1px rgba(31,107,217,0.08)",
          }}
        >
          <div className="flex items-center gap-1 mb-0.5">
            <span className="text-caption-xs font-bold text-brand-blue-500 tracking-tight leading-none">
              菌菌博士
            </span>
            <span className="text-caption-xs text-ink-3 font-semibold px-1 py-[1px] rounded leading-none bg-white">
              AI
            </span>
          </div>
          <p
            className="text-body-sm text-ink-1 leading-[1.55] tracking-tight"
            aria-live="polite"
          >
            {typed || "\u00A0"}
            {!aiComplete && !reducedMotion && (
              <span
                aria-hidden
                className="inline-block w-0.5 h-[11px] bg-brand-blue-500 align-[-1px] ml-[1px] animate-pulse"
              />
            )}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function WeitaHealthPage() {
  const [activeTab, setActiveTab] = useState("home")
  const [plan, setPlan] = useState(todayPlan)
  // 用户状态：new = 未检测的新客户（首页以引导教育为主），active = 方案进行中的老客户
  const [userState, setUserState] = useState<"new" | "active">("new")

  const takenCount = plan.filter((p) => p.taken).length
  const dayProgress = 14
  const totalDays = 30
  const ringPct = dayProgress / totalDays

  const togglePlan = (id: string) => {
    setPlan((prev) =>
      prev.map((p) => (p.id === id ? { ...p, taken: !p.taken } : p)),
    )
  }

  // 紧凑首页：仅突出"下一个待服用"，其余以小药丸呈现
  const nextUp = plan.find((p) => !p.taken) ?? null
  const otherItems = nextUp ? plan.filter((p) => p.id !== nextUp.id) : plan

  return (
    <div className="min-h-screen tencent-health-bg max-w-md mx-auto relative antialiased pb-28">
      {/* 头部导航 */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center">
            <span className="text-title font-bold text-ink-1 tracking-tight">
              微它健康
            </span>
            <span className="text-ink-4 mx-2 text-title font-medium">·</span>
            <span className="text-body-lg font-medium text-ink-2 tracking-tight">
              个性化菌群方案
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-[34px] h-[34px] rounded-full bg-white/80 flex items-center justify-center shadow-sm active:opacity-70">
              <ScanLine className="w-[17px] h-[17px] text-ink-1" strokeWidth={2} />
            </button>
            <button className="w-[34px] h-[34px] rounded-full bg-white/80 flex items-center justify-center shadow-sm active:opacity-70 relative">
              <ShoppingBag className="w-4 h-4 text-ink-1" strokeWidth={2} />
              <span className="absolute -top-1 -right-1 min-w-4 h-4 rounded-full bg-[var(--color-accent-warm-600)] text-white text-caption-xs font-bold flex items-center justify-center px-1 leading-none">
                2
              </span>
            </button>
          </div>
        </div>

        {/* 用户状态预览切换（演示用） */}
        <div className="mt-2 flex items-center gap-1 p-0.5 rounded-full bg-white/70 backdrop-blur-sm shadow-sm w-fit">
          <button
            onClick={() => setUserState("new")}
            className={`px-3 py-1 rounded-full text-caption font-semibold tracking-tight transition-all ${
              userState === "new"
                ? "bg-brand-blue-500 text-white shadow-sm"
                : "text-ink-2 active:opacity-70"
            }`}
          >
            新用户视角
          </button>
          <button
            onClick={() => setUserState("active")}
            className={`px-3 py-1 rounded-full text-caption font-semibold tracking-tight transition-all ${
              userState === "active"
                ? "bg-brand-blue-500 text-white shadow-sm"
                : "text-ink-2 active:opacity-70"
            }`}
          >
            方案进行中
          </button>
        </div>
      </div>

      {/* ============================================== */}
      {/* HERO — 新用户教育引导 / 老用户方案数据             */}
      {/* Hero 卡内已含标题与状态，外层不再叠加 SectionDivider */}
      {/* ============================================== */}
      {userState === "new" && (
        <div className="px-3 pt-1">
          <div
            className="rounded-xl px-4 pt-4 pb-4 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #1B5FCC 0%, #2B7BE0 38%, #3E91EC 70%, #5DB0F5 100%)",
              boxShadow:
                "0 14px 32px -8px rgba(31, 107, 217, 0.48), 0 4px 12px -2px rgba(31, 107, 217, 0.22), inset 0 1px 0 0 rgba(255,255,255,0.28)",
            }}
          >
            {/* 顶部高光 */}
            <div
              className="absolute inset-x-0 top-0 h-[55%] pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 85% 100% at 50% 0%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 72%)",
              }}
            />
            {/* 右上光晕 */}
            <div
              className="absolute -right-16 -top-20 w-56 h-56 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.14) 0%, transparent 65%)",
              }}
            />
            {/* 左下绿色辉光（暗示菌群健康） */}
            <div
              className="absolute -left-16 -bottom-16 w-56 h-56 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(43,178,138,0.32) 0%, transparent 60%)",
              }}
            />
            {/* 装饰：右侧菌群点阵 */}
            <svg
              className="absolute right-2 top-12 pointer-events-none opacity-[0.10]"
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
            >
              <circle cx="20" cy="20" r="2" fill="white" />
              <circle cx="50" cy="14" r="1.5" fill="white" />
              <circle cx="80" cy="28" r="2.5" fill="white" />
              <circle cx="100" cy="50" r="1.8" fill="white" />
              <circle cx="36" cy="50" r="3" fill="white" />
              <circle cx="68" cy="62" r="2" fill="white" />
              <circle cx="90" cy="84" r="1.5" fill="white" />
              <circle cx="22" cy="80" r="2" fill="white" />
              <circle cx="54" cy="96" r="1.8" fill="white" />
              <path
                d="M20 20 L36 50 L22 80 M50 14 L80 28 L68 62 L54 96 M80 28 L100 50 L90 84"
                stroke="white"
                strokeWidth="0.5"
                opacity="0.5"
              />
            </svg>

            {/* 顶部标识行 */}
            <div className="relative z-10 flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="text-caption text-white/85 font-medium tracking-wide">
                  专属菌群方案
                </span>
                <span
                  className="ml-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-caption-xs font-bold leading-none"
                  style={{
                    background: "linear-gradient(135deg, #FF9750 0%, var(--color-accent-warm-400) 100%)",
                    color: "white",
                    boxShadow: "var(--shadow-warm-glow)",
                  }}
                >
                  <Sparkles className="w-2 h-2" strokeWidth={3} />
                  限时 4 折
                </span>
              </div>
              <Link
                href="/ai-clinic"
                className="flex items-center gap-0.5 text-caption text-white/85 active:opacity-70"
              >
                了解流程
                <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
              </Link>
            </div>

            {/* 主标题 */}
            <div className="relative z-10 mb-3.5">
              <h1
                className="text-white text-[26px] font-bold leading-[1.18] tracking-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                解码你的肠道
                <br />
                <span className="inline-flex items-baseline">
                  开启
                  <span
                    className="mx-1 px-1.5 rounded-md"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(43,178,138,0.95) 0%, rgba(78,209,165,0.95) 100%)",
                      boxShadow: "var(--shadow-success-glow)",
                    }}
                  >
                    个性化
                  </span>
                  健康
                </span>
              </h1>
              <p className="text-white/80 text-body-sm mt-1.5 leading-relaxed">
                基于 16S rRNA 测序，发现属于你的菌群图谱
              </p>
            </div>

            {/* 4 步旅程 — 视觉核心 */}
            <div
              className="relative z-10 rounded-md p-3 mb-3"
              style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.18)",
                boxShadow: "inset 0 1px 0 0 rgba(255,255,255,0.12)",
              }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-caption-xs font-bold tracking-[0.12em] text-white/80">
                    YOUR JOURNEY
                  </span>
                  <span className="text-caption-xs text-white/65">·</span>
                  <span className="text-caption-xs text-white/75 font-medium">
                    4 步开启
                  </span>
                </div>
                <span className="text-caption-xs text-white/65 font-medium">
                  约 7 天
                </span>
              </div>

              {/* 4 步骤 */}
              <div className="relative flex items-start justify-between">
                {/* 底层虚线连接 */}
                <div
                  className="absolute top-[18px] left-[12%] right-[12%] h-[1px] pointer-events-none"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to right, rgba(255,255,255,0.4) 0, rgba(255,255,255,0.4) 4px, transparent 4px, transparent 8px)",
                  }}
                />
                {[
                  { icon: FlaskConical, label: "检测", sub: "16S 测序" },
                  { icon: FileText, label: "解读", sub: "AI+专家" },
                  { icon: Boxes, label: "方案", sub: "千人千菌" },
                  { icon: CalendarCheck, label: "打卡", sub: "30 天" },
                ].map((step, i) => {
                  const Icon = step.icon
                  return (
                    <div
                      key={i}
                      className="relative z-10 flex flex-col items-center gap-1.5"
                      style={{ width: "22%" }}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, #FFFFFF 0%, #F0F5FE 100%)",
                          boxShadow:
                            "0 4px 10px -2px rgba(31,107,217,0.35), inset 0 -1px 0 0 rgba(31,107,217,0.08)",
                        }}
                      >
                        <Icon
                          className="w-[15px] h-[15px]"
                          style={{ color: "var(--color-brand-blue-500)" }}
                          strokeWidth={2.4}
                        />
                      </div>
                      <div className="text-white text-caption font-bold leading-none">
                        {step.label}
                      </div>
                      <div className="text-white/65 text-caption-xs leading-none">
                        {step.sub}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* 价格 + 主 CTA */}
            <div className="relative z-10 flex items-end gap-2 mb-2.5">
              <div className="flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-white/55 text-caption line-through leading-none">
                    ¥499
                  </span>
                  <span className="text-white/75 text-caption-xs leading-none">
                    立省 ¥300
                  </span>
                </div>
                <div className="flex items-baseline gap-0.5 mt-1">
                  <span className="text-white text-body-lg font-medium leading-none">
                    ¥
                  </span>
                  <span className="text-white text-[30px] font-bold leading-none tracking-tight">
                    199
                  </span>
                  <span className="text-white/70 text-caption ml-1 leading-none">
                    /含解读
                  </span>
                </div>
              </div>
              <Link
                href="/ai-clinic"
                className="flex-shrink-0 flex items-center justify-center gap-1 px-4 h-[42px] rounded-md text-body-lg font-bold text-brand-blue-500 active:opacity-90"
                style={{
                  background:
                    "linear-gradient(180deg, #FFFFFF 0%, #F0F6FF 100%)",
                  boxShadow:
                    "0 0 0 4px rgba(255,193,118,0.22), 0 10px 22px -4px rgba(255,160,80,0.42), 0 2px 6px rgba(0,0,0,0.10), inset 0 1px 0 0 rgba(255,255,255,0.92)",
                }}
              >
                立即检测
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </Link>
            </div>

            {/* 次级 CTA — 保留"查看今日方案" / "检测报告"，引导��样例 */}
            <div className="relative z-10 flex gap-2 mb-3">
              <Link
                href="/today-plan"
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-sm text-body-sm font-semibold text-white bg-white/12 border border-white/22 active:opacity-80 backdrop-blur-sm"
              >
                <Sparkles className="w-3 h-3" strokeWidth={2.4} />
                查看样例方案
              </Link>
              <Link
                href="/health-score"
                className="flex-1 flex items-center justify-center gap-1 py-2 rounded-sm text-body-sm font-semibold text-white bg-white/12 border border-white/22 active:opacity-80 backdrop-blur-sm"
              >
                <FileText className="w-3 h-3" strokeWidth={2.4} />
                样例检测报告
              </Link>
            </div>

            {/* 信任徽章 */}
            <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-white/15">
              <div className="flex items-center gap-1">
                <ShieldCheck
                  className="w-3 h-3 text-white/85"
                  strokeWidth={2.4}
                />
                <span className="text-caption-xs text-white/80 font-medium">
                  三甲实验室
                </span>
              </div>
              <span className="text-white/30 text-caption-xs">·</span>
              <div className="flex items-center gap-1">
                <Microscope
                  className="w-3 h-3 text-white/85"
                  strokeWidth={2.4}
                />
                <span className="text-caption-xs text-white/80 font-medium">
                  1000+ 菌株库
                </span>
              </div>
              <span className="text-white/30 text-caption-xs">·</span>
              <div className="flex items-center gap-1">
                <Users
                  className="w-3 h-3 text-white/85"
                  strokeWidth={2.4}
                />
                <span className="text-caption-xs text-white/80 font-medium">
                  50000+ 用户
                </span>
              </div>
            </div>
          </div>

          {/* "已检测" 找回入口 */}
          <button className="w-full mt-2 py-2 flex items-center justify-center gap-1 text-caption text-ink-2 active:opacity-60">
            <span>已检测过？</span>
            <span className="text-brand-blue-500 font-semibold">登录恢复方案</span>
            <ChevronRight
              className="w-[11px] h-[11px] text-brand-blue-500"
              strokeWidth={2.5}
            />
          </button>
        </div>
      )}

      {/* ============================================== */}
      {/* 老用户 Hero — 今日指挥中心（行动驱动设计）       */}
      {/* 核心：让用户一打开就看见"现在该做什么"            */}
      {/* ============================================== */}
      {userState === "active" && (
      <div className="px-3 pt-1">
        <div
          className="rounded-xl p-4 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(160deg, #1B5FCC 0%, #2B7BE0 55%, #3E91EC 100%)",
            boxShadow:
              "0 14px 32px -8px rgba(31, 107, 217, 0.42), 0 4px 12px -2px rgba(31, 107, 217, 0.18), inset 0 1px 0 0 rgba(255,255,255,0.24)",
          }}
        >
          {/* 顶部高光 */}
          <div
            className="absolute inset-x-0 top-0 h-[50%] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)",
            }}
          />
          {/* 右上暖色光晕（呼应倒计时的紧迫感） */}
          <div
            className="absolute -right-12 -top-16 w-44 h-44 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,214,107,0.16) 0%, transparent 65%)",
            }}
          />

          {/* 顶部行：问候 + 连续打卡 + 完整方案入口 */}
          <div className="relative z-10 flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-2">
              <span className="text-body-sm text-white font-semibold tracking-tight">
                晚上好
              </span>
              <span className="text-white/40 text-caption-xs">·</span>
              <span
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-caption-xs font-bold leading-none"
                style={{
                  background:
                    "linear-gradient(135deg, #FFDD82 0%, #FFCB80 100%)",
                  color: "#7A4500",
                  boxShadow: "var(--shadow-warm-glow)",
                }}
              >
                <Sparkles className="w-2 h-2" strokeWidth={3} fill="#7A4500" />
                连续 13 天
              </span>
            </div>
            <Link
              href="/profile"
              className="flex items-center gap-0.5 text-caption text-white/80 active:opacity-70"
            >
              完整方案
              <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
            </Link>
          </div>

          {/* 主体：倒计时 + 待服用菌株 + 一键打卡 */}
          {nextUp ? (
            <div className="relative z-10 flex items-end gap-3">
              {/* 左：倒计时大字 */}
              <div className="flex-shrink-0">
                <div className="text-caption-xs text-white/65 font-medium tracking-wide leading-none mb-2">
                  距下次服用还有
                </div>
                <div className="flex items-baseline gap-0.5 leading-none">
                  <span
                    className="text-[44px] font-bold text-white tracking-[-0.04em]"
                    style={{
                      textShadow: "0 2px 8px rgba(0,0,0,0.12)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    3
                  </span>
                  <span className="text-body-lg font-bold text-white/85 leading-none">h</span>
                  <span
                    className="text-display font-bold text-white tracking-tight ml-1.5"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    47
                  </span>
                  <span className="text-body-sm font-bold text-white/85">m</span>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <Clock className="w-[11px] h-[11px] text-white/60" strokeWidth={2.4} />
                  <span className="text-caption-xs text-white/75 font-medium leading-none">
                    {nextUp.time}
                  </span>
                </div>
              </div>

              {/* 右：菌株信息 + 一键打卡 */}
              <div className="flex-1 min-w-0 flex flex-col items-end gap-1.5">
                <div className="text-body font-bold text-white truncate max-w-full text-right leading-tight">
                  {nextUp.name}
                </div>
                <div className="text-caption-xs text-white/70 leading-tight text-right">
                  {nextUp.dose} · 晚餐后 30 分钟
                </div>
                <button
                  onClick={() => togglePlan(nextUp.id)}
                  className="mt-1 flex items-center gap-1.5 pl-3 pr-1 py-1 rounded-full bg-white active:opacity-90"
                  style={{
                    boxShadow:
                      "0 0 0 4px rgba(255,214,107,0.22), 0 8px 18px -4px rgba(255,160,80,0.40), 0 2px 5px rgba(0,0,0,0.08)",
                  }}
                >
                  <span className="text-body-sm font-bold text-brand-blue-500 leading-none">
                    一键打卡
                  </span>
                  <div
                    className="w-[22px] h-[22px] rounded-full flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                      boxShadow: "var(--shadow-success-glow)",
                    }}
                  >
                    <Check className="w-3 h-3 text-white" strokeWidth={3.2} />
                  </div>
                </button>
              </div>
            </div>
          ) : (
            // 今日全部完成态
            <div className="relative z-10 flex items-center gap-3 py-1">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-accent-highlight-400) 0%, var(--color-accent-highlight-500) 100%)",
                  boxShadow: "var(--shadow-warm-glow)",
                }}
              >
                <Check className="w-6 h-6 text-accent-warm-text-strong" strokeWidth={3} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-title font-bold text-white tracking-tight leading-tight">
                  今日已全部打卡
                </div>
                <div className="text-caption text-white/75 mt-1 leading-tight">
                  坚持 13 天，肠道生态分预计 +2
                </div>
              </div>
            </div>
          )}

          {/* 底部：今日 3 个时间点状态条 */}
          <div className="relative z-10 mt-4 pt-3 border-t border-white/15 flex items-center gap-1">
            {plan.map((item) => {
              const isNext = nextUp?.id === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => togglePlan(item.id)}
                  className="flex-1 flex items-center gap-1.5 active:opacity-70"
                >
                  <div
                    className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: item.taken
                        ? "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)"
                        : isNext
                          ? "linear-gradient(135deg, var(--color-accent-highlight-400) 0%, var(--color-accent-highlight-500) 100%)"
                          : "transparent",
                      border: !item.taken && !isNext ? "1.5px solid rgba(255,255,255,0.3)" : "none",
                      boxShadow: item.taken
                        ? "0 1px 3px rgba(43,178,138,0.35)"
                        : isNext
                          ? "0 1px 3px rgba(255,192,105,0.4)"
                          : "none",
                    }}
                  >
                    {item.taken && (
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3.2} />
                    )}
                    {!item.taken && isNext && (
                      <span className="w-1 h-1 rounded-full bg-accent-warm-text-strong" />
                    )}
                  </div>
                  <div className="flex flex-col items-start leading-none gap-1 min-w-0">
                    <span
                      className={`text-caption-xs leading-none ${item.taken ? "text-white/50" : "text-white/70"}`}
                    >
                      {item.time.split(" · ")[0]}
                    </span>
                    <span
                      className="text-caption font-bold leading-none tracking-tight truncate"
                      style={{
                        color: item.taken ? "rgba(255,255,255,0.55)" : "white",
                        textDecoration: item.taken ? "line-through" : "none",
                        textDecorationColor: "rgba(255,255,255,0.4)",
                      }}
                    >
                      {item.short}
                    </span>
                  </div>
                </button>
              )
            })}
            <Link
              href="/today-plan"
              className="ml-1 flex items-center gap-0.5 text-caption-xs text-white/75 font-medium active:opacity-70 flex-shrink-0 pl-1"
            >
              <CalendarDays className="w-[11px] h-[11px]" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
      )}

      {/* ============================================== */}
      {/* ZONE 01：ASK（新客）/ MY PROGRESS（老客）         */}
      {/* ============================================== */}
      <section className="relative mt-4 pb-5 zone-surface zone-surface-drawer">
        {userState === "new" ? (
          <ZoneHeader
            number="01"
            code="ASK"
            title="先聊聊，看看怎么帮你"
            description="说说你的困扰 · AI 1 分钟给你判断方向"
            accent="var(--color-brand-blue-500)"
          />
        ) : (
          <ZoneHeader
            number="01"
            code="MY PROGRESS"
            title="我的肠道趋势"
            description="14 天追踪 · 看见菌群每日变化"
            accent="var(--color-brand-blue-500)"
          />
        )}

      {/* 肠道趋势卡 — 让用户每天看见努力的回报（14 天折线 + 关键指标） */}
      {userState === "active" && (
      <div
        className="mx-3 rounded-xl p-4 relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #FFFFFF 0%, #FBFCFD 100%)",
          boxShadow:
            "0 4px 16px -2px rgba(45,127,232,0.08), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(66,150,240,0.04)",
        }}
      >
        {/* 顶部：标题 + 详细报告入口 */}
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="relative w-5 h-5 flex items-center justify-center flex-shrink-0">
              <div
                className="absolute inset-0 rounded-md"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              />
              <Activity
                className="w-[11px] h-[11px] text-white relative z-10"
                strokeWidth={2.6}
              />
            </div>
            <span className="text-body-lg font-bold text-ink-1 tracking-tight">
              肠道生态分
            </span>
            <span className="text-caption-xs text-ink-3 leading-none">
              · 14 天追踪
            </span>
          </div>
          <Link
            href="/health-score"
            className="flex items-center gap-0.5 text-caption text-brand-blue-500 font-medium px-2 py-0.5 rounded-full bg-brand-blue-50 active:opacity-70 flex-shrink-0"
          >
            详细报告
            <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.5} />
          </Link>
        </div>

        {/* 主数据：分数 + 迷你折线图 */}
        <div className="flex items-end gap-3">
          {/* 左：78 分大字 */}
          <div className="flex-shrink-0">
            <div className="flex items-baseline gap-1 leading-none">
              <span
                className="text-[44px] font-bold text-ink-1 tracking-[-0.04em]"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                78
              </span>
              <span className="text-caption text-ink-3 font-medium leading-none">
                /100
              </span>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <span
                className="inline-flex items-center text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                  color: "white",
                  boxShadow: "var(--shadow-success-glow)",
                }}
              >
                <TrendingUp className="w-2.5 h-2.5 mr-0.5" strokeWidth={2.6} />
                +6
              </span>
              <span className="text-caption-xs text-ink-3 leading-none">
                vs 14 天前
              </span>
            </div>
          </div>

          {/* 右：14 天迷你折线图 */}
          <div className="flex-1 h-16 relative min-w-0">
            <svg
              viewBox="0 0 200 60"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <defs>
                <linearGradient
                  id="trendLineFill"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--color-brand-blue-500)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--color-brand-blue-500)" stopOpacity="0" />
                </linearGradient>
                <linearGradient
                  id="trendLineStroke"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#4A9CFF" />
                  <stop offset="100%" stopColor="var(--color-brand-blue-500)" />
                </linearGradient>
              </defs>
              {/* 区域填充 */}
              <path
                d="M0 46 L15 44 L30 41 L45 43 L60 38 L75 34 L90 32 L105 28 L120 26 L135 22 L150 20 L165 17 L180 14 L200 10 L200 60 L0 60 Z"
                fill="url(#trendLineFill)"
              />
              {/* 折线 */}
              <path
                d="M0 46 L15 44 L30 41 L45 43 L60 38 L75 34 L90 32 L105 28 L120 26 L135 22 L150 20 L165 17 L180 14 L200 10"
                stroke="url(#trendLineStroke)"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 终点强调 */}
              <circle cx="200" cy="10" r="5" fill="var(--color-brand-blue-500)" opacity="0.18" />
              <circle cx="200" cy="10" r="3" fill="var(--color-brand-blue-500)" />
              <circle cx="200" cy="10" r="1.2" fill="white" />
            </svg>
            {/* 起点终点标签 */}
            <span className="absolute bottom-0 left-0 text-caption-xs text-ink-3 leading-none">
              72 分
            </span>
            <span className="absolute top-0 right-0 text-caption-xs font-bold text-brand-blue-500 leading-none">
              78 分
            </span>
          </div>
        </div>

        {/* 三项关键指标 */}
        <div className="mt-3 pt-3 border-t border-line-soft grid grid-cols-3 gap-2">
          {[
            { label: "双歧杆菌", value: "+38%", color: "var(--color-brand-green-500)", up: true },
            { label: "菌群多样性", value: "良好", color: "var(--color-brand-blue-500)", up: false },
            { label: "有害菌占比", value: "-22%", color: "var(--color-accent-highlight-600)", up: true },
          ].map((item, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <span className="text-caption-xs text-ink-3 leading-none">
                {item.label}
              </span>
              <span
                className="text-body-lg font-bold leading-none tracking-tight"
                style={{ color: item.color, fontVariantNumeric: "tabular-nums" }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

      </div>
      )}

      {/* 我的菌株库存 — 购买力用户专属：库存提醒 + 自动续订（核心商业价值） */}
      {userState === "active" && (
      <div className="mx-3 mt-4">
        {/* 章节标题 */}
        <div className="flex items-end justify-between mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <span
              className="w-0.5 h-3.5 rounded-full"
              style={{
                background:
                  "linear-gradient(180deg, var(--color-accent-highlight-600) 0%, var(--color-brand-green-500) 100%)",
              }}
            />
            <span className="text-body-lg font-bold text-ink-1 tracking-tight leading-none">
              我的菌株库存
            </span>
            <span className="text-caption-xs text-ink-3 leading-none">
              · 自动续订 8 折
            </span>
          </div>
          <Link
            href="/steward"
            className="flex items-center gap-0.5 text-caption text-brand-blue-500 font-medium active:opacity-70"
          >
            全部菌株
            <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.5} />
          </Link>
        </div>

        {/* 库存卡片 */}
        <div
          className="rounded-lg p-3.5"
          style={{
            background: "#FFFFFF",
            boxShadow:
              "0 4px 16px -2px rgba(31,107,217,0.08), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(31,107,217,0.06)",
          }}
        >
          {[
            {
              short: "LGG",
              name: "鼠李糖乳杆菌",
              dose: "30 亿 CFU",
              remain: 8,
              total: 30,
              color: "var(--color-brand-green-500)",
              warning: true,
            },
            {
              short: "BB-12",
              name: "动物双���杆菌",
              dose: "50 亿 CFU",
              remain: 16,
              total: 30,
              color: "var(--color-brand-blue-500)",
              warning: false,
            },
            {
              short: "FOS",
              name: "益生元",
              dose: "5 g",
              remain: 22,
              total: 30,
              color: "var(--color-accent-highlight-600)",
              warning: false,
            },
          ].map((item, i, arr) => {
            const pct = (item.remain / item.total) * 100
            const isLast = i === arr.length - 1
            return (
              <div
                key={i}
                className={`flex items-center gap-3 ${
                  !isLast ? "pb-3 mb-3 border-b border-line-soft" : ""
                }`}
              >
                {/* 菌株标签 */}
                <div
                  className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${item.color}14`,
                    border: `1px solid ${item.color}28`,
                  }}
                >
                  <span
                    className="text-caption-xs font-bold tracking-tight leading-none"
                    style={{ color: item.color }}
                  >
                    {item.short}
                  </span>
                </div>

                {/* 信息 + 进度条 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-body font-bold text-ink-1 truncate tracking-tight leading-none">
                      {item.name}
                    </span>
                    <span className="text-caption-xs text-ink-3 leading-none flex-shrink-0">
                      {item.dose}
                    </span>
                    {item.warning && (
                      <span
                        className="text-caption-xs font-bold px-1.5 py-[1.5px] rounded text-white leading-none flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)",
                          boxShadow: "var(--shadow-warm-glow)",
                        }}
                      >
                        缺货预警
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1 rounded-full bg-line-soft overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${pct}%`,
                          background: item.warning
                            ? "linear-gradient(90deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)"
                            : `linear-gradient(90deg, ${item.color} 0%, ${item.color}cc 100%)`,
                        }}
                      />
                    </div>
                    <span className="text-caption-xs font-medium leading-none flex-shrink-0">
                      <span className="text-ink-3">剩 </span>
                      <span
                        className="font-bold"
                        style={{
                          color: item.warning ? "var(--color-accent-warm-600)" : "var(--color-ink-1)",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {item.remain}
                      </span>
                      <span className="text-ink-3"> 天</span>
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <button
                  className="flex-shrink-0 px-2.5 py-1.5 rounded-full text-caption font-bold active:opacity-80 leading-none"
                  style={{
                    background: item.warning
                      ? "linear-gradient(135deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)"
                      : "var(--color-line-soft)",
                    color: item.warning ? "white" : "var(--color-brand-blue-500)",
                    boxShadow: item.warning
                      ? "0 2px 6px rgba(255,138,61,0.35)"
                      : "none",
                  }}
                >
                  {item.warning ? "立即补单" : "续订"}
                </button>
              </div>
            )
          })}

          {/* 底部：自动续订 banner */}
          <div
            className="mt-3 pt-3 border-t border-line-soft flex items-center gap-2"
            style={{ borderTopStyle: "dashed" }}
          >
            <ShieldCheck
              className="w-3.5 h-3.5 text-brand-green-500"
              strokeWidth={2.4}
            />
            <span className="text-caption text-ink-2 leading-none flex-1">
              开通自动续订
              <span className="text-[var(--color-accent-warm-600)] font-bold"> 享 8 折</span>
              ，缺货前自动配送
            </span>
            <ArrowRight
              className="w-3 h-3 text-brand-blue-500"
              strokeWidth={2.5}
            />
          </div>
        </div>
      </div>
      )}

      {/* AI 菌群顾问 — 主动洞察卡（仅老用户：基于个人数据） */}
      {userState === "active" && (
      <div
        className="mx-3 mt-3 rounded-lg relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%)",
          boxShadow:
            "0 4px 16px -2px rgba(31,107,217,0.08), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(31,107,217,0.06)",
        }}
      >
        {/* 顶部装饰光晕 */}
        <div
          aria-hidden
          className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-50 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(31,107,217,0.12) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 px-4 pt-3.5 pb-3">
          {/* 头部：AI 身份 + 时效 + 入口按钮 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center relative flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                <Sparkles
                  className="w-3 h-3 text-white"
                  strokeWidth={2.4}
                  fill="white"
                />
                {/* 在线小绿点 */}
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border-[1.5px] border-white"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                  }}
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-body font-bold text-ink-1 tracking-tight">
                  菌群 AI 管家
                </span>
                <div className="flex items-center gap-1 mt-1">
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="absolute inset-0 rounded-full bg-brand-green-500 animate-ping opacity-60" />
                    <span className="relative rounded-full w-1.5 h-1.5 bg-brand-green-500" />
                  </span>
                  <span className="text-caption-xs text-ink-3 font-medium">
                    刚刚 · 基于今日数据
                  </span>
                </div>
              </div>
            </div>
            <Link
              href="/health-chat"
              className="flex items-center gap-0.5 text-caption text-brand-blue-500 font-semibold px-2.5 py-1 rounded-full bg-brand-blue-50 active:opacity-70 flex-shrink-0"
            >
              开始对话
              <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.6} />
            </Link>
          </div>

          {/* AI 输出 — 个性化分��卡（核心价值展示） */}
          <div
            className="mt-3 rounded-md px-3.5 py-3 relative"
            style={{
              background:
                "linear-gradient(135deg, rgba(31,107,217,0.05) 0%, rgba(74,156,255,0.02) 100%)",
              border: "1px solid rgba(31,107,217,0.12)",
            }}
          >
            {/* 引号装饰 */}
            <div
              aria-hidden
              className="absolute top-1.5 left-2.5 text-[26px] leading-none font-serif text-brand-blue-500 opacity-25 select-none"
            >
              {'"'}
            </div>
            <div className="pl-5">
              <p className="text-body leading-[1.55] text-ink-1 tracking-tight">
                这两周你的{" "}
                <span className="font-bold text-brand-blue-500">双歧杆菌 +38%</span>
                ，肠道屏障明显改善。但
                <span className="font-bold text-[var(--color-accent-highlight-600)]">晚间 LGG 还未服用</span>
                ，建议晚餐后 30 分钟服用，配合昨日助眠菌效果更佳。
              </p>
              {/* 数据小条 — 让 AI 输出更可信 */}
              <div className="flex items-center gap-3 mt-2.5 pt-2.5 border-t border-dashed border-brand-blue-100">
                <div className="flex items-center gap-1">
                  <span className="text-caption-xs text-ink-3 leading-none">
                    依据
                  </span>
                  <span className="text-caption-xs font-bold text-brand-blue-500 px-1.5 py-0.5 rounded bg-brand-blue-500/10 leading-none">
                    16S 检测
                  </span>
                  <span className="text-caption-xs font-bold text-brand-green-500 px-1.5 py-0.5 rounded bg-brand-green-500/10 leading-none">
                    14 天打卡
                  </span>
                  <span className="text-caption-xs font-bold text-[var(--color-accent-highlight-600)] px-1.5 py-0.5 rounded bg-[var(--color-accent-highlight-600)]/10 leading-none">
                    饮食记录
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 快速追问 — 横滑芯片（紧凑 + 主动引导） */}
          <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto scrollbar-hide">
            <span className="text-caption-xs text-ink-3 font-medium flex-shrink-0 pr-0.5">
              追问 ›
            </span>
            {[
              "为什么 +38%？",
              "今晚怎么吃？",
              "LGG 能换吗",
              "全部解读",
            ].map((q, i) => (
              <Link
                key={i}
                href="/health-chat"
                className="text-caption text-brand-blue-500 bg-white border border-brand-blue-100 px-2.5 py-1 rounded-full flex-shrink-0 active:opacity-70 font-medium"
              >
                {q}
              </Link>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* ============================================== */}
      {/* 新用户 ZONE 01 ASK：对话演示 + 症状自查 + 信任带  */}
      {/* ============================================== */}
      {userState === "new" && (
        <>
          {/* 信任前置带 — 让用户在看演示前已建立信任 */}
          <div className="mx-3 mt-3 flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="flex items-center -space-x-1.5">
                {["#FFB991", "#9EC9F5", "#A6E0C6"].map((c, i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full border-[1.5px] border-white"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <span className="text-caption-xs text-ink-2 tracking-tight">
                <span className="text-brand-blue-500 font-bold tabular-nums">12,438</span>
                {" "}人本周已问
              </span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <ShieldCheck
                className="w-2.5 h-2.5 text-ink-3"
                strokeWidth={2.4}
              />
              <span className="text-caption-xs text-ink-3 font-medium tracking-tight">
                端到端加密
              </span>
            </div>
          </div>

          {/* 对话演示卡（打字机） */}
          <ChatDemo />

          {/* 分隔小标题：或者，直接告诉我你的症状 */}
          <div className="mx-3 mt-3.5 mb-2 flex items-center gap-2 px-1">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-line-strong" />
            <span className="text-caption-xs text-ink-3 font-medium tracking-tight whitespace-nowrap">
              或，直接告诉我你的症状
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-line-strong" />
          </div>

          {/* 2×3 症状大格子 */}
          <div className="mx-3 grid grid-cols-2 gap-2">
            {[
              { icon: Hourglass, label: "便秘", sub: "每天蹲很久", topic: "constipation" },
              { icon: Wind, label: "胀气", sub: "饭后总鼓鼓", topic: "bloating" },
              { icon: Droplets, label: "腹泻", sub: "一吃就拉", topic: "diarrhea" },
              { icon: Flower2, label: "过敏湿疹", sub: "宝宝总反复", topic: "eczema" },
              { icon: Moon, label: "睡眠差", sub: "夜里易醒", topic: "sleep" },
              { icon: Sun, label: "皮肤暗沉", sub: "怎么护都黄", topic: "skin" },
            ].map((s, i) => {
              const Icon = s.icon
              return (
                <Link
                  key={i}
                  href={`/ai-clinic?topic=${s.topic}`}
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-md bg-white active:scale-[0.98] transition-transform"
                  style={{
                    boxShadow:
                      "0 2px 8px -2px rgba(31,107,217,0.06), inset 0 0 0 1px rgba(31,107,217,0.08)",
                  }}
                >
                  <div
                    className="w-[30px] h-[30px] rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(31,107,217,0.10) 0%, rgba(43,178,138,0.10) 100%)",
                    }}
                  >
                    <Icon
                      className="w-[15px] h-[15px] text-brand-blue-500"
                      strokeWidth={2.2}
                    />
                  </div>
                  <div className="flex flex-col leading-tight min-w-0 flex-1">
                    <span className="text-body font-bold text-ink-1 tracking-tight truncate">
                      {s.label}
                    </span>
                    <span className="text-caption-xs text-ink-3 mt-0.5 truncate">
                      {s.sub}
                    </span>
                  </div>
                  <ChevronRight
                    className="w-3 h-3 text-ink-4 flex-shrink-0"
                    strokeWidth={2.4}
                  />
                </Link>
              )
            })}
          </div>

          {/* 主 CTA — 进入完整问诊 */}
          <Link
            href="/health-chat"
            className="mx-3 mt-3 flex items-center justify-center gap-1.5 px-4 py-3 rounded-md active:scale-[0.98] transition-transform"
            style={{
              background: "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
          >
            <Bot className="w-[15px] h-[15px] text-white" strokeWidth={2.4} />
            <span className="text-body-lg font-bold text-white tracking-tight">
              和菌菌博士聊聊
            </span>
            <ArrowRight className="w-3 h-3 text-white" strokeWidth={2.6} />
          </Link>
        </>
      )}
      </section>
      {/* === ZONE 01 END ============================== */}

      {/* ============================================== */}
      {/* ZONE 02：LEARN — 凭什么微它能做个性化（仅新用户） */}
      {/* ============================================== */}
      {userState === "new" && (
      <section className="relative mt-3 pb-5 zone-surface">
        <ZoneHeader
          number="02"
          code="LEARN"
          title="凭什么能帮你找到专属菌株"
          description="菌种 AI 帮你选 · 菌株你���试 · 一人一株 ≠ 千人一方"
          accent="var(--color-brand-green-500)"
        />

        <>
          {/* 价值对比 — 为什么"个性化"优于"通用益生菌"（每行可点，下方含 CTA） */}
          <div className="mx-3 mt-3">
            <div className="flex items-end justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <span
                  className="w-0.5 h-3.5 rounded-full"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--color-brand-blue-500) 0%, var(--color-brand-green-500) 100%)",
                  }}
                />
                <span className="text-body-lg font-bold text-ink-1 tracking-tight leading-none">
                  和通用益生菌的关键区别
                </span>
              </div>
              <span className="text-caption-xs text-ink-3">点击行看依据</span>
            </div>

            {/* 对比卡片 — 每一行可点击���转到对应模块 */}
            <div
              className="rounded-lg overflow-hidden"
              style={{
                background: "#FFFFFF",
                boxShadow:
                  "0 4px 16px -2px rgba(31,107,217,0.08), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(31,107,217,0.06)",
              }}
            >
              {/* 表头 */}
              <div className="grid grid-cols-[1fr_72px_96px_14px] gap-1.5 px-3 py-2 border-b border-line-soft items-center">
                <span className="text-caption-xs text-ink-3 font-medium">
                  对比维度
                </span>
                <span className="text-caption-xs text-ink-3 font-medium text-center">
                  通用益生菌
                </span>
                <span
                  className="text-caption-xs font-bold text-center rounded-md py-0.5"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(31,107,217,0.1) 0%, rgba(43,178,138,0.1) 100%)",
                    color: "var(--color-brand-blue-500)",
                  }}
                >
                  微它方案
                </span>
                <span />
              </div>

              {[
                {
                  icon: FlaskConical,
                  dim: "怎么选菌种",
                  generic: "凭经验",
                  genericSub: "千人一方",
                  personal: "读你的报告",
                  personalSub: "精准筛同类",
                  href: "/ai-clinic",
                  cta: "看检测原理",
                },
                {
                  icon: Users,
                  dim: "同症状不同人",
                  generic: "发同一款",
                  genericSub: "撞运气",
                  personal: "多株候选",
                  personalSub: "看你的免疫和定植",
                  href: "/health-score",
                  cta: "为什么人和人不同",
                },
                {
                  icon: Target,
                  dim: "找你的专属菌",
                  generic: "自己盲试",
                  genericSub: "靠运气",
                  personal: "试→反馈→修正",
                  personalSub: "锁定专属 1-2 株",
                  href: "/today-plan",
                  cta: "看试用机制",
                  highlight: true,
                },
                {
                  icon: Bot,
                  dim: "AI 凭什么靠谱",
                  generic: "没有 AI",
                  genericSub: "营销文案",
                  personal: "自训模型",
                  personalSub: "只懂肠道这一件事",
                  href: "/ai-clinic",
                  cta: "看模型怎么训的",
                },
              ].map((row, i, arr) => {
                const Icon = row.icon
                return (
                  <Link
                    key={i}
                    href={row.href}
                    className={`grid grid-cols-[1fr_72px_96px_14px] gap-1.5 px-3 py-2.5 items-center active:bg-brand-blue-50 transition-colors ${
                      i < arr.length - 1 ? "border-b border-line-soft" : ""
                    }`}
                  >
                    {/* 维度（含图标 + 副标） */}
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className="w-[26px] h-[26px] rounded-sm flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(31,107,217,0.08) 0%, rgba(43,178,138,0.08) 100%)",
                        }}
                      >
                        <Icon
                          className="w-3 h-3"
                          style={{ color: "var(--color-brand-blue-500)" }}
                          strokeWidth={2.2}
                        />
                      </div>
                      <div className="flex flex-col leading-tight min-w-0">
                        <span className="text-body-sm text-ink-1 font-semibold truncate">
                          {row.dim}
                        </span>
                        <span className="text-caption-xs text-ink-3 mt-0.5 truncate">
                          {row.cta} ›
                        </span>
                      </div>
                    </div>
                    {/* 通用 */}
                    <div className="flex flex-col items-center leading-tight">
                      <span className="text-caption text-ink-3 line-through decoration-line-strong decoration-1 whitespace-nowrap">
                        {row.generic}
                      </span>
                      <span className="text-caption-xs text-ink-4 mt-0.5 whitespace-nowrap">
                        {row.genericSub}
                      </span>
                    </div>
                    {/* 微它 */}
                    <div className="flex flex-col items-center leading-tight">
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-body-sm font-bold text-brand-blue-500 whitespace-nowrap">
                          {row.personal}
                        </span>
                        {row.highlight && (
                          <span
                            className="text-caption-xs font-bold px-1 py-[1px] rounded-xs leading-none"
                            style={{
                              background:
                                "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                              color: "white",
                            }}
                          >
                            核心
                          </span>
                        )}
                      </div>
                      <span className="text-caption-xs text-brand-green-500 font-medium mt-0.5 text-center whitespace-nowrap">
                        {row.personalSub}
                      </span>
                    </div>
                    <ChevronRight
                      className="w-3 h-3 text-ink-4 flex-shrink-0"
                      strokeWidth={2.4}
                    />
                  </Link>
                )
              })}

              {/* 证据脚注条 — 自训 AI · 海量样本 · 持续修正（不喊具体数字，强调质感与机制） */}
              <div
                className="border-t border-line-soft px-3 py-2 flex items-center justify-between"
                style={{
                  background:
                    "linear-gradient(180deg, #FAFBFD 0%, #F6F8FC 100%)",
                }}
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <BookOpen
                    className="w-2.5 h-2.5 text-ink-3 flex-shrink-0"
                    strokeWidth={2.4}
                  />
                  <span className="text-caption-xs text-ink-2 font-medium tracking-tight whitespace-nowrap">
                    <span className="font-bold text-ink-2">自训</span>
                    {" "}AI 模型
                  </span>
                </div>
                <span className="text-line-strong text-caption-xs flex-shrink-0">
                  ·
                </span>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Users
                    className="w-2.5 h-2.5 text-ink-3 flex-shrink-0"
                    strokeWidth={2.4}
                  />
                  <span className="text-caption-xs text-ink-2 font-medium tracking-tight whitespace-nowrap">
                    <span className="font-bold text-ink-2">海量</span>
                    {" "}真实样本
                  </span>
                </div>
                <span className="text-line-strong text-caption-xs flex-shrink-0">
                  ·
                </span>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Activity
                    className="w-2.5 h-2.5 text-ink-3 flex-shrink-0"
                    strokeWidth={2.4}
                  />
                  <span className="text-caption-xs text-ink-2 font-medium tracking-tight whitespace-nowrap">
                    <span className="font-bold text-ink-2">持续</span>
                    {" "}动态修正
                  </span>
                </div>
              </div>
            </div>

            {/* 底部一句话总结 + Info 提示 */}
            <div className="flex items-start gap-1.5 mt-2.5 px-1">
              <Info
                className="w-[11px] h-[11px] text-ink-3 flex-shrink-0 mt-0.5"
                strokeWidth={2.4}
              />
              <p className="text-caption text-ink-3 leading-relaxed">
                菌种 AI 帮你筛、菌株你来试 ——{" "}
                <span className="text-brand-blue-500 font-semibold">
                  一人一株
                </span>
                {" "}才是真正的专属。
              </p>
            </div>

            {/* 4 步流程图 — 把"你怎么找到专属菌株"可视化（窄条横向，不抢戏） */}
            <div
              className="mt-3 rounded-lg px-3 py-3 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%)",
                boxShadow:
                  "0 4px 14px -3px rgba(31,107,217,0.10), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(31,107,217,0.08)",
              }}
            >
              {/* 章节微标 */}
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-3.5 h-0.5 rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, var(--color-brand-blue-500) 0%, var(--color-brand-green-500) 100%)",
                    }}
                  />
                  <span className="text-caption-xs font-bold text-ink-1 tracking-tight leading-none">
                    你的专属菌株 · 4 步定位
                  </span>
                </div>
                <span className="text-caption-xs text-ink-3 font-medium tracking-tight">
                  可重复迭代
                </span>
              </div>

              {/* 4 步骤 */}
              <div className="relative flex items-start justify-between">
                {/* 底层虚线连接 */}
                <div
                  className="absolute top-[15px] left-[12%] right-[12%] h-[1px] pointer-events-none"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(to right, rgba(31,107,217,0.25) 0, rgba(31,107,217,0.25) 4px, transparent 4px, transparent 8px)",
                  }}
                />
                {[
                  {
                    icon: FileText,
                    label: "上传报告",
                    sub: "或填问卷",
                    bg: "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
                  },
                  {
                    icon: Bot,
                    label: "AI 筛同类",
                    sub: "多株候选",
                    bg: "linear-gradient(135deg, var(--color-brand-blue-500) 0%, var(--color-brand-green-500) 100%)",
                  },
                  {
                    icon: FlaskConical,
                    label: "试用反馈",
                    sub: "体感打卡",
                    bg: "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                  },
                  {
                    icon: Target,
                    label: "锁定专属",
                    sub: "你的 1-2 株",
                    bg: "linear-gradient(135deg, var(--color-brand-green-500) 0%, var(--color-brand-blue-500) 100%)",
                    final: true,
                  },
                ].map((step, i) => {
                  const Icon = step.icon
                  return (
                    <div
                      key={i}
                      className="relative z-10 flex flex-col items-center gap-1"
                      style={{ width: "23%" }}
                    >
                      <div
                        className="w-[30px] h-[30px] rounded-full flex items-center justify-center relative"
                        style={{
                          background: step.bg,
                          boxShadow:
                            "0 4px 10px -2px rgba(31,107,217,0.30), inset 0 -1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.25)",
                        }}
                      >
                        <Icon
                          className="w-3 h-3 text-white"
                          strokeWidth={2.4}
                        />
                        {step.final && (
                          <span
                            className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full flex items-center justify-center"
                            style={{
                              background: "var(--color-accent-warm-500)",
                              boxShadow: "var(--shadow-warm-glow)",
                            }}
                          >
                            <Check
                              className="w-1.5 h-1.5 text-white"
                              strokeWidth={4}
                            />
                          </span>
                        )}
                      </div>
                      <div className="text-ink-1 text-caption-xs font-bold leading-none mt-0.5 tracking-tight">
                        {step.label}
                      </div>
                      <div className="text-ink-3 text-caption-xs leading-none">
                        {step.sub}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* 底脚一行关键 reassurance */}
              <div
                className="mt-3 pt-2.5 flex items-center justify-center gap-1.5 border-t border-line-soft"
              >
                <Sparkles
                  className="w-2.5 h-2.5 text-[var(--color-accent-highlight-600)] flex-shrink-0"
                  strokeWidth={2.4}
                />
                <span className="text-caption-xs text-ink-2 font-medium tracking-tight">
                  全程有数据沉淀 ·{" "}
                  <span className="text-brand-blue-500 font-bold">真正属于你</span>
                  {" "}的菌株档案
                </span>
              </div>
            </div>
          </div>

        </>
      </section>
      )}
      {/* === ZONE 02 LEARN END ============================== */}

      {/* ============================================== */}
      {/* ZONE 03：SHOP — 菌株商城（新用户）/ ZONE 02（老用户） */}
      {/* ============================================== */}
      <section id="mall" className="relative mt-3 scroll-mt-4 pb-5 zone-surface">
        <ZoneHeader
          number={userState === "new" ? "03" : "02"}
          code="SHOP"
          title="菌株商城"
          description="科研级菌株 · 满 199 包邮 · 次日达"
          accent="var(--color-brand-blue-500)"
        />

      {/* 明星菌株 — 横滑商城（小栏标 + 横向 tab） */}
      <div className="mt-1">
        <div className="flex items-center gap-1 px-4 mb-2 overflow-x-auto scrollbar-hide">
          {[
            { label: "热销", active: true },
            { label: "新品", active: false },
            { label: "9.9 试用", active: false },
          ].map((t) => (
            <button
              key={t.label}
              className={`text-body-sm px-2.5 py-1 rounded-full font-semibold tracking-tight flex-shrink-0 ${
                t.active
                  ? "text-white"
                  : "text-ink-2 bg-white/70 border border-brand-green-50"
              }`}
              style={
                t.active
                  ? {
                      background:
                        "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
                      boxShadow: "var(--shadow-brand-glow)",
                    }
                  : undefined
              }
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto scrollbar-hide -mx-1 px-4">
          <div className="flex gap-3 pb-2 w-max">
            {strains.map((s) => (
              <div
                key={s.id}
                className="w-[150px] rounded-lg p-3 relative cursor-pointer active:scale-[0.98] transition-transform"
                style={{
                  background: s.bg,
                  border: `1px solid ${s.accent}18`,
                  boxShadow: "var(--shadow-md)",
                }}
              >
                {/* 顶部徽章 */}
                {s.hot && (
                  <span
                    className="absolute top-2.5 right-2.5 text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-accent-warm-600) 0%, #FF9558 100%)",
                      color: "white",
                      boxShadow: "var(--shadow-warm-glow)",
                    }}
                  >
                    热销
                  </span>
                )}
                {s.new && (
                  <span
                    className="absolute top-2.5 right-2.5 text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                      color: "white",
                      boxShadow: "var(--shadow-success-glow)",
                    }}
                  >
                    新品
                  </span>
                )}

                {/* 菌株图形 */}
                <div className="flex items-center justify-center h-[68px]">
                  <StrainCapsule accent={s.accent} />
                </div>

                {/* 菌株名 + 拉丁 */}
                <div className="flex items-baseline gap-1 mt-1">
                  <span
                    className="text-title font-bold tracking-tight leading-none"
                    style={{ color: s.accent }}
                  >
                    {s.name}
                  </span>
                  <span className="text-caption-xs text-ink-3 truncate">
                    {s.fullName}
                  </span>
                </div>

                {/* 功效标签 + 剂量 */}
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span
                    className="text-caption-xs font-semibold px-1.5 py-0.5 rounded leading-none"
                    style={{
                      background: `${s.accent}15`,
                      color: s.accent,
                    }}
                  >
                    {s.tag}
                  </span>
                  <span className="text-caption-xs text-ink-2 font-medium">
                    {s.cfu}
                  </span>
                </div>

                {/* 价格 + CTA */}
                <div className="flex items-center justify-between mt-2.5">
                  <div className="flex items-baseline">
                    <span className="text-caption text-ink-1 font-semibold">
                      ¥
                    </span>
                    <span className="text-title font-bold text-ink-1 tracking-tight leading-none">
                      {s.price}
                    </span>
                  </div>
                  <button
                    className="w-[26px] h-[26px] rounded-full flex items-center justify-center active:scale-90 transition-transform"
                    style={{
                      background: s.accent,
                      boxShadow: `0 2px 6px ${s.accent}55`,
                    }}
                    aria-label="加入购物车"
                  >
                    <ShoppingBag
                      className="w-3 h-3 text-white"
                      strokeWidth={2.4}
                    />
                  </button>
                </div>
              </div>
            ))}
            {/* 末尾"全部"卡片 */}
            <div className="w-20 rounded-lg flex flex-col items-center justify-center bg-white/60 border border-dashed border-line-strong cursor-pointer active:opacity-70">
              <ChevronRight className="w-5 h-5 text-brand-blue-500" strokeWidth={2.5} />
              <span className="text-caption text-brand-blue-500 font-semibold mt-1 leading-tight text-center px-2">
                查看
                <br />
                全部
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 商城促销 横幅 — Section B 收尾（蓝绿品牌色，"限时"保留小橙提示） */}
      <div className="mx-3 mt-3">
        <div
          className="rounded-lg px-4 py-3 flex items-center gap-3 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #F7FAFE 55%, #EFF5FD 100%)",
            border: "1px solid rgba(31,107,217,0.14)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div
            className="absolute -right-4 -top-4 w-20 h-20 rounded-full pointer-events-none opacity-50"
            style={{
              background:
                "radial-gradient(circle, rgba(31,107,217,0.16) 0%, transparent 65%)",
            }}
          />
          <div
            className="w-[42px] h-[42px] rounded-md flex items-center justify-center flex-shrink-0 relative z-10"
            style={{
              background:
                "linear-gradient(135deg, var(--color-brand-blue-500) 0%, var(--color-brand-green-500) 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
          >
            <span className="text-white text-body-lg font-bold leading-none tracking-tight">
              拼
            </span>
          </div>
          <div className="flex-1 min-w-0 relative z-10">
            <div className="flex items-center gap-1.5">
              <span className="text-body-lg font-bold text-ink-1 tracking-tight">
                3 人拼 · BB-12 第二件半价
              </span>
              <span
                className="text-caption-xs font-bold px-1 py-[1px] rounded leading-none text-white"
                style={{ background: "var(--color-accent-warm-600)" }}
              >
                限时
              </span>
            </div>
            <div className="text-caption text-ink-3 mt-0.5">
              到手 ¥168 + ¥84 · 已 312 人拼成 · 06:24:18 后结束
            </div>
          </div>
          <button
            className="px-3 py-1.5 rounded-full text-body-sm font-bold text-white flex-shrink-0 relative z-10 active:opacity-90"
            style={{
              background:
                "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4A9CFF 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
          >
            去拼团
          </button>
        </div>
      </div>
      </section>
      {/* === ZONE 03 / 02 SHOP END ===================== */}

      {/* ============================================== */}
      {/* 区域 C：「健康内容」 — 改善故事 / 科普 / 热搜      */}
      {/* ============================================== */}
      <div className="mt-5 pt-1">
        <SectionDivider
          eyebrow="STORIES"
          title="改善故事 · 菌群科普"
          accent="var(--color-brand-green-500)"
          linkLabel="更多��容"
        />
      </div>

      {/* 改善故事 横滑卡片 — 真人��善 + 30 天迷你曲线（社交证明 + 紧凑） */}
      <div className="mt-1">
        {/* 状态条：累计改善人数 — 一行点���"���题"价值 */}
        <div className="mx-3 mb-2 flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="flex items-center -space-x-1.5">
              {["#FFB991", "#9EC9F5", "#A6E0C6"].map((c, i) => (
                <div
                  key={i}
                  className="w-[18px] h-[18px] rounded-full border-[1.5px] border-white"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span className="text-caption text-ink-2">
              已有 <span className="text-brand-green-500 font-bold">1,287</span> 位用户真实改善
            </span>
          </div>
          <Link
            href="/health-score"
            className="text-caption text-brand-green-500 font-semibold flex items-center gap-0.5 active:opacity-70 flex-shrink-0"
          >
            查看专题
            <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.6} />
          </Link>
        </div>

        {/* 横滑故事卡 */}
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide pl-3 pr-3 pb-1">
          {[
            {
              name: "小美",
              age: 26,
              gender: "女",
              avatarBg: "#FFB991",
              condition: "IBS · 腹泻",
              conditionColor: "var(--color-accent-highlight-600)",
              days: 30,
              metric: "+28",
              metricLabel: "肠道分",
              quote: "便便成形了，肚子不再咕咕叫",
              curve: [22, 28, 34, 41, 48, 55, 62, 68, 72, 78],
              accent: "var(--color-brand-green-500)",
            },
            {
              name: "Leo",
              age: 32,
              gender: "男",
              avatarBg: "#9EC9F5",
              condition: "便秘 · 5 年",
              conditionColor: "var(--color-brand-blue-500)",
              days: 45,
              metric: "+35",
              metricLabel: "肠道分",
              quote: "每天清晨���然排便，状态明显好转",
              curve: [18, 22, 26, 30, 38, 45, 52, 58, 63, 70],
              accent: "var(--color-brand-blue-500)",
            },
            {
              name: "丽姐",
              age: 41,
              gender: "女",
              avatarBg: "#A6E0C6",
              condition: "失眠 · 焦虑",
              conditionColor: "#7B5BD9",
              days: 28,
              metric: "+22",
              metricLabel: "肠道分",
              quote: "入睡更快，半夜不再醒来",
              curve: [30, 32, 35, 38, 42, 46, 49, 52, 55, 58],
              accent: "#7B5BD9",
            },
            {
              name: "阿K",
              age: 24,
              gender: "男",
              avatarBg: "#FFD89E",
              condition: "过敏体质",
              conditionColor: "#E07B5A",
              days: 60,
              metric: "+31",
              metricLabel: "肠道分",
              quote: "皮肤瘙痒减少，过敏季顺利度过",
              curve: [25, 27, 30, 34, 39, 45, 52, 58, 62, 66],
              accent: "#E07B5A",
            },
          ].map((story, i) => (
            <Link
              key={i}
              href="/health-score"
              className="flex-shrink-0 w-[164px] rounded-lg p-3 relative overflow-hidden active:opacity-90"
              style={{
                background: `linear-gradient(160deg, ${story.accent}10 0%, #FFFFFF 55%, ${story.accent}06 100%)`,
                border: `1px solid ${story.accent}22`,
                boxShadow: "var(--shadow-sm)",
              }}
            >
              {/* 顶部：头像 + 用户 + 主诉 */}
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-caption font-bold text-white flex-shrink-0"
                  style={{ background: story.avatarBg }}
                >
                  {story.name.slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1 leading-none">
                  <div className="text-caption font-bold text-ink-1 truncate">
                    {story.name} · {story.age}{story.gender}
                  </div>
                  <div
                    className="text-caption-xs font-semibold mt-1 truncate"
                    style={{ color: story.conditionColor }}
                  >
                    {story.condition}
                  </div>
                </div>
              </div>

              {/* 中部：改善数据 */}
              <div className="mt-2.5 flex items-end justify-between">
                <div className="leading-none">
                  <div className="flex items-baseline gap-0.5">
                    <span
                      className="text-[24px] font-bold tracking-tight"
                      style={{ color: story.accent }}
                    >
                      {story.metric}
                    </span>
                  </div>
                  <div className="text-caption-xs text-ink-3 mt-1 font-medium">
                    {story.metricLabel} · {story.days} 天
                  </div>
                </div>
                {/* 迷你曲线 */}
                <MiniCurve points={story.curve} color={story.accent} />
              </div>

              {/* 底部：真实引言 */}
              <div
                className="mt-2.5 pt-2 text-caption-xs text-ink-2 leading-snug border-t border-dashed line-clamp-2"
                style={{ borderColor: `${story.accent}22` }}
              >
                {'"'}{story.quote}{'"'}
              </div>
            </Link>
          ))}

          {/* 末尾：查看全部 */}
          <Link
            href="/health-score"
            className="flex-shrink-0 w-[100px] rounded-lg flex flex-col items-center justify-center gap-2 active:opacity-70"
            style={{
              background:
                "linear-gradient(160deg, #F5F7FA 0%, #FFFFFF 100%)",
              border: "1px dashed #CFD7E0",
            }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                boxShadow: "var(--shadow-success-glow)",
              }}
            >
              <ArrowRight
                className="w-4 h-4 text-white"
                strokeWidth={2.6}
              />
            </div>
            <div className="text-center leading-tight">
              <div className="text-body-sm font-bold text-ink-1">
                查看全部
              </div>
              <div className="text-caption-xs text-ink-3 mt-0.5">
                1,287 个故��
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* 菌群科普 + 改善故事列表（标题已由 SectionDivider 提供，只留筛选条） */}
      <div
        className="bg-white mx-3 rounded-lg p-4 mt-3"
        style={{ boxShadow: "var(--shadow-sm)" }}
      >
        <div className="flex items-center gap-1.5 mb-3.5 overflow-x-auto scrollbar-hide">
          {[
            { label: "推荐", active: true },
            { label: "科研", active: false },
            { label: "饮食", active: false },
            { label: "肠脑轴", active: false },
            { label: "菌株百科", active: false },
          ].map((t) => (
            <button
              key={t.label}
              className={`text-body-sm px-2.5 py-1 rounded-full font-semibold tracking-tight flex-shrink-0 ${
                t.active
                  ? "bg-brand-green-50 text-brand-green-500 border border-brand-green-500/20"
                  : "text-ink-2 bg-line-soft border border-transparent"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {articles.map((article, idx) => (
            <div key={article.id}>
              <div className="flex gap-3 cursor-pointer active:opacity-70 items-start">
                <div className="flex-1 min-w-0 py-1">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span
                      className="text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none"
                      style={{
                        background:
                          article.type === "饮食"
                            ? "#FCEFD8"
                            : article.type === "肠脑轴"
                              ? "#E4F6EF"
                              : "#EEF5FE",
                        color:
                          article.type === "饮食"
                            ? "#B47A1A"
                            : article.type === "肠脑轴"
                              ? "var(--color-brand-green-500)"
                              : "var(--color-brand-blue-500)",
                      }}
                    >
                      {article.type}
                    </span>
                  </div>
                  <div className="text-title text-ink-1 font-bold leading-snug line-clamp-2">
                    {article.title}
                  </div>
                  <div className="flex items-center text-body-sm text-ink-3 mt-2.5">
                    <span className="truncate">{article.source}</span>
                  </div>
                </div>
                <div className="w-[100px] h-20 rounded-sm flex-shrink-0 overflow-hidden">
                  <ArticleArt type={article.image} />
                </div>
              </div>
              {idx < articles.length - 1 && (
                <div className="border-b border-line-soft mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 菌群热搜榜 */}
      <div
        className="mx-3 rounded-lg p-4 mt-3 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(160deg, #FFFFFF 0%, #FBFCFE 100%)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div
          className="absolute -right-6 -top-6 w-24 h-24 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,108,55,0.10) 0%, transparent 65%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-1.5">
            <div
              className="w-[18px] h-[18px] rounded-md flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent-warm-600) 0%, #FF9558 100%)",
              }}
            >
              <TrendingUp
                className="w-[11px] h-[11px] text-white"
                strokeWidth={2.8}
              />
            </div>
            <span className="font-bold text-title text-ink-1 tracking-tight">
              菌群热搜
            </span>
            <span className="text-caption text-ink-3 ml-0.5">每小时更新</span>
          </div>
          <div className="flex items-center text-ink-3 text-body-sm cursor-pointer active:opacity-70">
            <Sparkles className="w-3 h-3 mr-1" strokeWidth={2} />
            <span>菌群百科</span>
          </div>
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-x-3 gap-y-2.5">
          {hotTags.map((tag, index) => {
            const rank = index + 1
            const rankColor =
              rank === 1 ? "var(--color-accent-alert-600)" : rank === 2 ? "var(--color-accent-warm-600)" : rank === 3 ? "var(--color-accent-highlight-600)" : "var(--color-ink-4)"
            return (
              <div
                key={index}
                className="flex items-center gap-2 cursor-pointer active:opacity-70 min-w-0"
              >
                <span
                  className="text-body-lg font-bold leading-none w-3.5 flex-shrink-0"
                  style={{
                    color: rankColor,
                    fontFamily:
                      "'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif",
                  }}
                >
                  {rank}
                </span>
                <span className="text-body text-ink-1 truncate flex-1 font-medium">
                  {tag}
                </span>
                {rank === 1 && (
                  <span
                    className="text-caption-xs font-bold px-1 py-[1px] rounded leading-none flex-shrink-0"
                    style={{
                      background: "var(--color-accent-alert-600)15",
                      color: "var(--color-accent-alert-600)",
                    }}
                  >
                    HOT
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 页脚 */}
      <div className="text-center pb-6 pt-4">
        <div className="text-body-sm text-ink-3 flex items-center justify-center gap-3">
          <span>用户协议</span>
          <span className="text-ink-4">|</span>
          <span>检测须知</span>
          <span className="text-ink-4">|</span>
          <span>隐私政策</span>
          <span className="text-ink-4">|</span>
          <span>客服</span>
        </div>
        <div className="text-caption text-ink-4 mt-2">
          v 3.2.0 · 沪 ICP 备 2024xxxxxx 号
        </div>
      </div>

      {/* 底部导航 */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white max-w-md mx-auto"
        style={{ boxShadow: "var(--shadow-top)" }}
      >
        <div className="flex items-end justify-around pt-2 pb-1 relative">
          {/* 首页 */}
          <button
            className="flex flex-col items-center py-1 w-16"
            onClick={() => setActiveTab("home")}
          >
            <HomeTabIcon active={activeTab === "home"} />
            <span
              className={`text-caption mt-1 ${activeTab === "home" ? "text-brand-blue-500 font-semibold" : "text-ink-3"}`}
            >
              首页
            </span>
          </button>

          {/* 健康管家 - 浮动方形按钮 */}
          <Link href="/health-chat" className="relative">
            <button
              className="flex flex-col items-center -mt-7 w-16"
              onClick={() => setActiveTab("chat")}
            >
              <div
                className="relative w-[58px] h-[58px] flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-brand-green-500) 0%, var(--color-brand-blue-500) 60%, #4296F0 100%)",
                  borderRadius: "20px",
                  boxShadow:
                    "0 8px 22px rgba(31, 107, 217, 0.45), 0 2px 8px rgba(43, 178, 138, 0.35)",
                }}
              >
                <div className="absolute inset-0.5 rounded-lg border border-white/35 pointer-events-none" />
                <div
                  className="absolute top-0.5 left-2 right-2 h-[18px] rounded-t-md pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <GutStewardIcon />
                <div
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-accent-highlight-400) 0%, #FF9558 100%)",
                    boxShadow:
                      "0 2px 6px rgba(255, 149, 88, 0.55), 0 0 0 2px rgba(255, 255, 255, 0.95)",
                  }}
                >
                  <svg viewBox="0 0 10 10" className="w-2 h-2">
                    <path
                      d="M5 0.5 L6 3.8 L9.5 5 L6 6.2 L5 9.5 L4 6.2 L0.5 5 L4 3.8 Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>
              <span className="text-caption text-brand-blue-500 font-semibold mt-1.5">
                菌群管家
              </span>
            </button>
          </Link>

          {/* 我的 */}
          <Link href="/profile">
            <button
              className="flex flex-col items-center py-1 w-16"
              onClick={() => setActiveTab("profile")}
            >
              <ProfileTabIcon active={activeTab === "profile"} />
              <span
                className={`text-caption mt-1 ${activeTab === "profile" ? "text-brand-blue-500 font-semibold" : "text-ink-3"}`}
              >
                我的
              </span>
            </button>
          </Link>
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center pb-1.5 pt-1">
          <div className="w-[134px] h-1 bg-ink-1 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// ============== 子组件 ==============

// ZoneHeader — 区域级强分隔头，承担 "进入新内容板块" 的视觉责任
// 不同 zone 用 number + code + 强色条 + 大标题 + 描述行 + 装饰背景，让用户清晰感知 "我进入了新区域"
function ZoneHeader({
  number,
  code,
  title,
  description,
  accent,
}: {
  number: string
  code: string
  title: string
  description: string
  accent: string
}) {
  return (
    <div className="relative px-4 pt-5 pb-3 overflow-hidden">
      {/* 装饰：大号 zone number 水印（虚化在右侧） */}
      <div
        aria-hidden
        className="absolute -right-2 -top-1 font-bold leading-none pointer-events-none select-none"
        style={{
          fontSize: 84,
          color: accent,
          opacity: 0.06,
          letterSpacing: "-0.04em",
        }}
      >
        {number}
      </div>

      {/* 装饰：左上小光晕 */}
      <div
        aria-hidden
        className="absolute -left-10 -top-10 w-32 h-32 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${accent}1a 0%, transparent 70%)`,
        }}
      />

      {/* 顶部：编号 + 横线 + 代码标签 */}
      <div className="relative flex items-center gap-2 mb-2">
        <span
          className="text-caption-xs font-bold tracking-[0.18em] leading-none"
          style={{ color: accent }}
        >
          ZONE&nbsp;{number}
        </span>
        <span
          className="h-[1.5px] flex-1 max-w-9 rounded-full"
          style={{ background: `${accent}66` }}
        />
        <span
          className="text-caption-xs font-bold tracking-[0.14em] px-1.5 py-0.5 rounded leading-none"
          style={{
            background: accent,
            color: "white",
          }}
        >
          {code}
        </span>
      </div>

      {/* 主标题 */}
      <div className="relative flex items-baseline gap-2">
        <h2
          className="text-[22px] font-bold text-ink-1 leading-none tracking-tight"
          style={{ letterSpacing: "-0.02em" }}
        >
          {title}
        </h2>
      </div>

      {/* 描述 */}
      <p className="relative text-caption text-ink-2 mt-1.5 leading-relaxed">
        {description}
      </p>
    </div>
  )
}

// 区块分隔条 — 用于「我的方案 / 菌株商城 / 健康内容」三大区块的视觉切分
function SectionDivider({
  eyebrow,
  title,
  subtitle,
  accent,
  linkLabel,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  accent: string
  linkLabel?: string
}) {
  return (
    <div className="px-4 pt-1 pb-1.5 flex items-center justify-between">
      <div className="flex items-center gap-2.5 min-w-0">
        {/* 左侧色条 */}
        <div className="flex flex-col gap-0.5 flex-shrink-0">
          <div
            className="w-0.5 h-2.5 rounded-full"
            style={{ background: accent }}
          />
          <div
            className="w-0.5 h-1 rounded-full"
            style={{ background: `${accent}55` }}
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span
              className="text-title font-bold text-ink-1 tracking-tight leading-none"
              style={{ letterSpacing: "-0.01em" }}
            >
              {title}
            </span>
            <span
              className="text-caption-xs font-bold tracking-[0.08em] px-1 py-[1px] rounded leading-none"
              style={{
                background: `${accent}15`,
                color: accent,
              }}
            >
              {eyebrow}
            </span>
          </div>
          {subtitle && (
            <div className="text-caption text-ink-3 mt-1 truncate">
              {subtitle}
            </div>
          )}
        </div>
      </div>
      {linkLabel && (
        <button
          className="flex items-center gap-0.5 text-body-sm font-medium px-2 py-1 rounded-full active:opacity-70 flex-shrink-0"
          style={{
            color: accent,
            background: `${accent}10`,
          }}
        >
          <span>{linkLabel}</span>
          <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}

// 4 入口大瓦片（路径化设计：每个 tile = 用户旅程中的一步）
function ServiceTile({
  title,
  subtitle,
  icon,
  color,
  href,
  step,
  status = "default",
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  color: string
  href?: string
  step?: string
  status?: "done" | "active" | "upcoming" | "default"
}) {
  const isDone = status === "done"
  const isActive = status === "active"

  const content = (
    <div
      className="rounded-lg p-2.5 relative overflow-hidden cursor-pointer active:scale-[0.97] transition-transform"
      style={{
        background: isActive
          ? `linear-gradient(180deg, #FFFFFF 0%, ${color}0A 100%)`
          : "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 100%)",
        boxShadow: isActive
          ? `0 6px 16px -3px ${color}30`
          : `0 4px 12px -2px ${color}14`,
        border: isActive
          ? `1.5px solid ${color}50`
          : `1px solid ${color}12`,
      }}
    >
      {/* 右下角点缀色块（暗示可点击��� */}
      <div
        className="absolute -right-4 -bottom-4 w-12 h-12 rounded-full pointer-events-none"
        style={{
          background: color,
          opacity: isActive ? 0.14 : 0.08,
        }}
      />

      {/* 右上角状态标签 */}
      {status !== "default" && (
        <span
          className="absolute top-1.5 right-1.5 text-caption-xs font-bold px-1.5 py-0.5 rounded-xs leading-none z-10 flex items-center gap-0.5"
          style={
            isDone
              ? {
                  background: "rgba(43,178,138,0.10)",
                  color: "var(--color-brand-green-500)",
                  border: "1px solid rgba(43,178,138,0.25)",
                }
              : isActive
              ? {
                  background:
                    "linear-gradient(135deg, var(--color-accent-highlight-600) 0%, var(--color-accent-highlight-500) 100%)",
                  color: "white",
                  boxShadow: "var(--shadow-warm-glow)",
                }
              : {
                  background: "#F4F6F9",
                  color: "var(--color-ink-3)",
                  border: "1px solid #E8ECF2",
                }
          }
        >
          {isDone && <Check className="w-2 h-2" strokeWidth={3.5} />}
          {isActive && (
            <span className="relative flex w-1 h-1">
              <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
              <span className="relative rounded-full w-1 h-1 bg-white" />
            </span>
          )}
          {isDone ? "已完成" : isActive ? "今日" : "待开始"}
        </span>
      )}

      {/* icon 块 - 双层高光设计 + 步骤号水印 */}
      <div
        className="w-10 h-10 rounded-md flex items-center justify-center mb-2 relative overflow-hidden"
        style={{
          background: isDone
            ? `linear-gradient(135deg, ${color}80 0%, ${color}66 100%)`
            : `linear-gradient(135deg, ${color} 0%, ${color}DD 100%)`,
          boxShadow: `0 4px 10px -2px ${color}55, inset 0 1px 0 0 rgba(255,255,255,0.25)`,
          opacity: isDone ? 0.85 : 1,
        }}
      >
        {/* 顶部高光 */}
        <div
          className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
        <div className="relative z-10">{icon}</div>
        {/* 步骤号水印 - 右下角 */}
        {step && (
          <span
            className="absolute bottom-[1px] right-0.5 text-caption-xs font-bold leading-none pointer-events-none tracking-tight"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            {step}
          </span>
        )}
      </div>

      <div
        className="text-body font-bold tracking-tight leading-tight"
        style={{ color: isActive ? color : "var(--color-ink-1)" }}
      >
        {title}
      </div>
      <div className="text-caption-xs text-ink-3 mt-0.5 truncate leading-tight">
        {subtitle}
      </div>
    </div>
  )
  return href ? <Link href={href}>{content}</Link> : content
}

// 改善故事卡里的 30 天迷你曲线（带渐变面积）
function MiniCurve({ points, color }: { points: number[]; color: string }) {
  const W = 64
  const H = 28
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const step = points.length > 1 ? W / (points.length - 1) : 0
  const path = points
    .map((p, i) => {
      const x = i * step
      const y = H - ((p - min) / range) * (H - 4) - 2
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")
  const areaPath = `${path} L${W},${H} L0,${H} Z`
  const gradId = `mc-${color.replace("#", "")}`
  const lastX = (points.length - 1) * step
  const lastY = H - ((points[points.length - 1] - min) / range) * (H - 4) - 2
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      className="flex-shrink-0"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastX} cy={lastY} r={2.2} fill={color} />
      <circle cx={lastX} cy={lastY} r={4} fill={color} opacity={0.18} />
    </svg>
  )
}

// 服用计划里的菌株小图形
function StrainGlyph({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]">
      <rect
        x="4"
        y="7"
        width="16"
        height="10"
        rx="5"
        fill={color}
        opacity="0.95"
      />
      <rect x="4" y="7" width="8" height="10" rx="5" fill={color} />
      <circle cx="8" cy="11" r="0.9" fill="white" opacity="0.9" />
      <circle cx="10" cy="13.5" r="0.7" fill="white" opacity="0.7" />
      <circle cx="15" cy="11" r="0.7" fill="white" opacity="0.7" />
      <circle cx="17" cy="13.5" r="0.6" fill="white" opacity="0.6" />
    </svg>
  )
}

// 菌株单品胶囊图
function StrainCapsule({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 80 60" className="w-20 h-[60px]">
      <defs>
        <linearGradient id={`cap-${accent}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.65" />
        </linearGradient>
      </defs>
      {/* 阴影 */}
      <ellipse cx="40" cy="52" rx="22" ry="3" fill="#000" opacity="0.06" />
      {/* 胶囊主体 */}
      <g transform="rotate(-18 40 30)">
        <rect
          x="14"
          y="22"
          width="52"
          height="16"
          rx="8"
          fill="#FFFFFF"
          stroke={accent}
          strokeOpacity="0.25"
          strokeWidth="0.8"
        />
        <rect
          x="14"
          y="22"
          width="26"
          height="16"
          rx="8"
          fill={`url(#cap-${accent})`}
        />
        {/* 内部菌点 */}
        <circle cx="20" cy="28" r="1.2" fill="white" opacity="0.9" />
        <circle cx="24" cy="33" r="1" fill="white" opacity="0.7" />
        <circle cx="30" cy="29" r="1.1" fill="white" opacity="0.85" />
        <circle cx="34" cy="34" r="0.9" fill="white" opacity="0.7" />
        <circle cx="48" cy="28" r="1" fill={accent} opacity="0.45" />
        <circle cx="54" cy="32" r="0.8" fill={accent} opacity="0.35" />
        <circle cx="60" cy="29" r="1.1" fill={accent} opacity="0.4" />
        {/* 高光 */}
        <rect
          x="16"
          y="24"
          width="48"
          height="3"
          rx="1.5"
          fill="white"
          opacity="0.35"
        />
      </g>
      {/* 光斑 */}
      <circle cx="62" cy="14" r="2.5" fill={accent} opacity="0.18" />
      <circle cx="16" cy="46" r="1.5" fill={accent} opacity="0.22" />
    </svg>
  )
}

// 文章配图
function ArticleArt({ type }: { type: string }) {
  if (type === "compare") {
    return (
      <svg viewBox="0 0 100 80" className="w-full h-full">
        <rect width="100" height="80" fill="#EEF5FE" />
        <circle cx="28" cy="40" r="18" fill="var(--color-brand-blue-500)" opacity="0.18" />
        <circle cx="50" cy="40" r="18" fill="var(--color-brand-green-500)" opacity="0.2" />
        <circle cx="72" cy="40" r="18" fill="var(--color-accent-highlight-600)" opacity="0.18" />
        <text x="28" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-brand-blue-500)">
          益生菌
        </text>
        <text x="50" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-brand-green-500)">
          益生元
        </text>
        <text x="72" y="44" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-accent-highlight-600)">
          后生元
        </text>
      </svg>
    )
  }
  if (type === "diet") {
    // 高纤饮食 — 蔬果 + 纤维
    return (
      <svg viewBox="0 0 100 80" className="w-full h-full">
        <rect width="100" height="80" fill="#FFF4E0" />
        <circle cx="32" cy="44" r="14" fill="var(--color-brand-green-500)" opacity="0.85" />
        <path
          d="M32 30 C 30 27, 33 25, 34 27 C 34 25, 36 26, 35 29"
          stroke="var(--color-brand-green-500)"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="58" cy="46" r="10" fill="var(--color-accent-highlight-600)" opacity="0.85" />
        <ellipse cx="75" cy="42" rx="9" ry="13" fill="#FF8B5C" opacity="0.85" />
        <path
          d="M75 30 C 73 27, 76 26, 77 27"
          stroke="var(--color-brand-green-500)"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M14 65 L86 65"
          stroke="#B47A1A"
          strokeWidth="1.6"
          strokeDasharray="3 2"
          opacity="0.5"
        />
      </svg>
    )
  }
  if (type === "brain") {
    // 肠脑轴 — 大脑 + 肠道连接
    return (
      <svg viewBox="0 0 100 80" className="w-full h-full">
        <rect width="100" height="80" fill="#E4F6EF" />
        {/* 大脑 */}
        <path
          d="M22 30 C 22 22, 30 18, 36 22 C 38 18, 46 18, 48 24 C 52 24, 54 30, 50 34 C 52 38, 48 42, 42 41 C 38 44, 30 43, 28 38 C 22 38, 20 34, 22 30 Z"
          fill="var(--color-brand-green-500)"
          opacity="0.85"
        />
        <path
          d="M30 26 C 32 28, 32 31, 30 33 M38 22 C 38 26, 40 30, 40 34 M44 26 C 44 30, 46 32, 46 36"
          stroke="white"
          strokeWidth="1"
          fill="none"
          opacity="0.75"
        />
        {/* 连线 */}
        <path
          d="M50 40 C 60 44, 65 50, 68 56"
          stroke="var(--color-brand-blue-500)"
          strokeWidth="1.6"
          strokeDasharray="2 2"
          fill="none"
        />
        {/* 肠道 */}
        <path
          d="M68 52 C 72 50, 76 52, 76 56 C 76 60, 72 60, 70 60 C 68 60, 66 62, 68 64 C 70 66, 76 65, 78 62"
          stroke="var(--color-brand-blue-500)"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="72" cy="58" r="1" fill="var(--color-brand-blue-500)" />
        <circle cx="76" cy="62" r="1" fill="var(--color-brand-blue-500)" />
      </svg>
    )
  }
  // warn — 警示
  return (
    <svg viewBox="0 0 100 80" className="w-full h-full">
      <rect width="100" height="80" fill="#FFF4E6" />
      <circle cx="50" cy="40" r="22" fill="var(--color-accent-highlight-600)" opacity="0.18" />
      <path
        d="M50 25 L50 45 M50 52 L50 54"
        stroke="var(--color-accent-highlight-600)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

// ��页 Tab 图标
function HomeTabIcon({ active }: { active: boolean }) {
  const color = active ? "var(--color-brand-blue-500)" : "#A0A0A0"
  return (
    <svg viewBox="0 0 28 28" className="w-6 h-6">
      <path
        d="M14 4 L24 12 L24 23 Q24 24 23 24 L17 24 L17 17 L11 17 L11 24 L5 24 Q4 24 4 23 L4 12 Z"
        fill={color}
      />
    </svg>
  )
}

// 方案 Tab 图标
// 我的 Tab 图标
function ProfileTabIcon({ active }: { active: boolean }) {
  const color = active ? "var(--color-brand-blue-500)" : "#A0A0A0"
  return (
    <svg
      viewBox="0 0 28 28"
      className="w-6 h-6"
      fill="none"
      stroke={color}
      strokeWidth={1.9}
    >
      <circle cx="14" cy="9" r="4" />
      <path d="M5 24 C5 18, 9 16, 14 16 C19 16, 23 18, 23 24" strokeLinecap="round" />
    </svg>
  )
}

// 菌群管家中心图标 — 肠道剪影 + 菌群点
function GutStewardIcon() {
  return (
    <svg viewBox="0 0 56 56" className="w-[34px] h-[34px]">
      <defs>
        <linearGradient id="gut-steward-bg" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F0F8FF" />
        </linearGradient>
      </defs>
      {/* 肠道蜿蜒形 */}
      <path
        d="M16 14 C16 10, 20 8, 24 8 L32 8 C36 8, 40 10, 40 14 C40 18, 36 19, 33 19 C30 19, 29 21, 29 23 C29 25, 31 26, 34 26 C38 26, 41 28, 41 32 C41 36, 38 38, 34 38 L24 38 C20 38, 16 36, 16 32 C16 28, 19 27, 22 27 C25 27, 26 25, 26 23 C26 21, 24 20, 21 20 C18 20, 16 18, 16 14 Z"
        fill="url(#gut-steward-bg)"
      />
      {/* 内部菌群点 */}
      <circle cx="23" cy="13" r="1.4" fill="var(--color-brand-green-500)" />
      <circle cx="29" cy="14" r="1.1" fill="var(--color-brand-blue-500)" />
      <circle cx="34" cy="13" r="1.3" fill="var(--color-accent-highlight-400)" />
      <circle cx="23" cy="33" r="1.5" fill="var(--color-brand-blue-500)" />
      <circle cx="29" cy="34" r="1.6" fill="var(--color-brand-green-500)" />
      <circle cx="34" cy="32" r="1.1" fill="var(--color-accent-highlight-400)" />
      <circle cx="26" cy="23" r="0.9" fill="var(--color-brand-blue-500)" opacity="0.7" />
    </svg>
  )
}
