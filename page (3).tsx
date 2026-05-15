"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ChevronRight,
  Sparkles,
  Mic,
  Plus,
  Camera,
  FileText,
  Stethoscope,
  CreditCard,
  Pill,
  TrendingUp,
  Clock,
  ArrowUp,
  ArrowLeft,
  PenSquare,
} from "lucide-react"

// ========== 健康问问 - 欢迎入口页 ==========
// 用户首次进入或从首页跳转后的引导页
// 包含问候、健康档案引导、热门问题、快捷工具和智能输入
// ============================================

// 统一蓝色调系，仅保留 HOT 红色作为强调色
const trendingQuestions = [
  {
    id: 1,
    category: "检验报告",
    title: "有哪些检验检查指标是需要重点关注的？",
    askers: 1280,
    hot: true,
  },
  {
    id: 2,
    category: "皮肤健康",
    title: "痘痘 / 闭口反复长，如何科学应对？",
    askers: 892,
    hot: true,
  },
  {
    id: 3,
    category: "用药指导",
    title: "高血压老人用药应该注意什么？",
    askers: 654,
    hot: false,
  },
  {
    id: 4,
    category: "睡眠管理",
    title: "晚上经常失眠，如何改善睡眠质量？",
    askers: 1567,
    hot: false,
  },
]

// 快捷工具采用统一蓝色 + 玻璃态，仅以图标线条区分
const quickActions = [
  {
    icon: <Stethoscope className="w-4 h-4" strokeWidth={2} />,
    label: "AI诊室",
    desc: "在线问诊",
    badge: null,
  },
  {
    icon: <CreditCard className="w-4 h-4" strokeWidth={2} />,
    label: "查医保",
    desc: "余额明细",
    badge: null,
  },
  {
    icon: <Camera className="w-4 h-4" strokeWidth={2} />,
    label: "拍皮肤",
    desc: "AI识别",
    badge: "新",
  },
  {
    icon: <FileText className="w-4 h-4" strokeWidth={2} />,
    label: "看报告",
    desc: "智能解读",
    badge: null,
  },
  {
    icon: <Pill className="w-4 h-4" strokeWidth={2} />,
    label: "查药品",
    desc: "用药说明",
    badge: null,
  },
]

const promptSuggestions = [
  "我最近总是头痛...",
  "帮我看看体检报告",
  "推荐感冒用药",
]

type ChatMessage = {
  id: number
  role: "user" | "assistant"
  content: string
}

// 关键词路由：根据用户问题分句返回 AI 答复，模拟自然分句对话
const getAIReply = (q: string): string[] => {
  const text = q.toLowerCase()
  if (text.includes("头痛") || text.includes("头疼")) {
    return [
      "头痛在临床上非常常见，多数为紧张性头痛或偏头痛。",
      "可以先告诉我：疼痛主要在哪个位置？比如太阳穴、后脑、还是整个头部？",
      "另外，每次发作大概持续多久、伴不伴随恶心或畏光？",
    ]
  }
  if (text.includes("体检") || text.includes("报告")) {
    return [
      "你可以把体检报告拍照上传，我会逐项帮你解读。",
      "重点会聚焦在肝肾功能、血脂、血糖、甲状腺等异常箭头指标。",
      "如果有家族病史，也可以一起告诉我，我会结合分析。",
    ]
  }
  if (text.includes("感冒") || text.includes("发烧") || text.includes("咳嗽")) {
    return [
      "普通感冒以休息和对症处理为主。",
      "鼻塞流涕：含伪麻黄碱的复方制剂；干咳：右美沙芬；有痰：氨溴索。",
      "体温超过 38.5°C 或持续 3 天以上，建议尽快就医排查。",
    ]
  }
  if (text.includes("失眠") || text.includes("睡不着") || text.includes("睡眠")) {
    return [
      "失眠常见诱因包括压力、咖啡因、屏幕蓝光、作息紊乱。",
      "可以先尝试：固定起床时间 + 睡前 1 小时不看手机 + 卧室保持微凉。",
      "如果连续两周以上每周 3 次以上入睡困难，建议门诊评估。",
    ]
  }
  if (text.includes("痘") || text.includes("闭口") || text.includes("皮肤")) {
    return [
      "反复长痘多与皮脂分泌、毛囊角化、痤疮丙酸杆菌相关。",
      "日常护理建议：温和清洁 + 含烟酰胺/水杨酸的护肤品 + 避免熬夜。",
      "如果是中重度痤疮（脓疱、囊肿），建议皮肤科面诊处方治疗。",
    ]
  }
  return [
    "我已经收到你的问题。",
    "为了给你更准确的建议，可以补充一下：症状出现多久了、出现的频率，以及具体感受。",
    "如果不适持续或加重，建议尽快线下就诊。",
  ]
}

export default function HealthChatPage() {
  const router = useRouter()
  const [inputText, setInputText] = useState("")
  const [activeChip, setActiveChip] = useState<string>("智能思考")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isThinking, setIsThinking] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const isInChat = messages.length > 0 || isThinking

  // 新消息进入后自动滚动到底部
  useEffect(() => {
    if (isInChat) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
    }
  }, [messages.length, isThinking, isInChat])

  // 发送消息：跳转到深度研究页，由新版聊天界面接手处理
  // 这样欢迎页就纯粹作为入口，所有对话都在 /research-chat 里完成
  const sendMessage = (rawText: string) => {
    const text = rawText.trim()
    if (!text) return
    setInputText("")
    router.push(`/research-chat?q=${encodeURIComponent(text)}`)
  }

  const handleSendClick = () => sendMessage(inputText)

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage(inputText)
    }
  }

  // 重置回欢迎态
  const resetConversation = () => {
    setMessages([])
    setIsThinking(false)
    setInputText("")
  }

  const handleEnterClinic = () => {
    router.push("/ai-clinic")
  }

  return (
    <div className="min-h-screen chat-hero-bg max-w-md mx-auto relative antialiased flex flex-col">
      {/* 背景光晕装饰 */}
      <div
        className="absolute top-0 right-0 w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(107,181,255,0.25) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
      <div
        className="absolute top-[200px] -left-20 w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(146,84,222,0.12) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* 状态栏模拟 */}
      <div className="relative z-10 px-5 pt-2.5 pb-1 flex justify-between items-center">
        <span className="text-body-lg font-semibold text-ink-1 tracking-[-0.01em]">
          10:57
        </span>
        <div className="flex items-center gap-1 text-caption text-ink-1">
          <svg className="w-[18px] h-[18px] opacity-90" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z" />
          </svg>
          <span className="font-medium ml-0.5">5G</span>
          <div className="flex items-center ml-1">
            <div className="w-[22px] h-[11px] border-[1.5px] border-ink-1 rounded-xs flex items-center p-[1.5px]">
              <div className="h-full bg-ink-1 rounded-xs" style={{ width: "80%" }} />
            </div>
          </div>
        </div>
      </div>

      {/* 顶部导航：欢迎模式显示小程序胶囊，对话模式显示返回 + 标题 + 新对话 */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-1 pb-1">
        {/* 左侧：对话模式下的返回按钮 */}
        <div className="flex items-center">
          {isInChat ? (
            <button
              onClick={resetConversation}
              className="w-[34px] h-[34px] bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white active:scale-95 transition-transform"
              aria-label="返回欢迎页"
            >
              <ArrowLeft className="w-4 h-4 text-ink-1" strokeWidth={2.4} />
            </button>
          ) : (
            <span className="w-[34px] h-[34px]" aria-hidden />
          )}
        </div>

        {/* 中间：对话模式下显示标题 */}
        {isInChat && (
          <div className="flex items-center gap-1.5">
            <Sparkles
              className="w-3.5 h-3.5 text-brand-blue-bright-500"
              strokeWidth={2.5}
              fill="#4296F0"
            />
            <span className="text-body-lg font-semibold text-ink-1 tracking-tight">
              健康问问 AI
            </span>
          </div>
        )}

        {/* 右侧：胶囊 / 新对话 */}
        <div className="flex items-center gap-1">
          {isInChat ? (
            <button
              onClick={resetConversation}
              className="w-[34px] h-[34px] bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white active:scale-95 transition-transform"
              aria-label="新建对话"
            >
              <PenSquare className="w-[15px] h-[15px] text-ink-1" strokeWidth={2.2} />
            </button>
          ) : (
            <>
              <div className="w-18 h-[30px] bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white">
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 bg-ink-2 rounded-full" />
                  <span className="w-1 h-1 bg-ink-2 rounded-full" />
                  <span className="w-1 h-1 bg-ink-2 rounded-full" />
                  <div className="w-px h-3 bg-ink-4 mx-0.5" />
                  <span className="text-body-lg text-ink-2 leading-none">−</span>
                </div>
              </div>
              <Link href="/">
                <button className="w-[30px] h-[30px] bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white">
                  <div className="w-3.5 h-3.5 border-[1.5px] border-ink-2 rounded-full relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-ink-2 rounded-full" />
                  </div>
                </button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* 滚动内容区 */}
      <div
        ref={scrollRef}
        className="relative z-10 flex-1 overflow-y-auto pb-[210px]"
      >
        {/* 欢迎态：问候、档案、提醒、热门 */}
        {!isInChat && (
        <>
        {/* 问候语 */}
        <div className="px-5 pt-5 pb-6">
          <h1 className="flex items-baseline flex-wrap gap-x-1.5">
            <span
              className="text-[36px] font-bold italic tracking-tight leading-none"
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                background:
                  "linear-gradient(135deg, #1E5BC6 0%, #4296F0 50%, #6BB5FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Hi,
            </span>
            <span className="text-[22px] font-bold text-ink-1 tracking-tight leading-tight">
              有健康问题就来问问
            </span>
          </h1>
        </div>

        {/* 健康档案 Hero 卡片 - 抽象档案插画自然融合 */}
        <div className="px-4 mb-3">
          <button
            onClick={() => router.push("/profile")}
            className="w-full relative rounded-xl active:scale-[0.99] transition-transform text-left overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #FFFFFF 0%, #F4F8FE 100%)",
              boxShadow:
                "0 6px 20px -6px rgba(66,150,240,0.15), 0 1px 3px rgba(0,0,0,0.04), inset 0 0 0 1px rgba(255,255,255,0.9)",
            }}
          >
            {/* 卡片内部柔和光晕 */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
              <div
                className="absolute -right-10 -top-10 w-40 h-40 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(66,150,240,0.10) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute -left-6 -bottom-8 w-32 h-32 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(107,181,255,0.08) 0%, transparent 70%)",
                }}
              />
            </div>

            <div className="relative flex items-center pl-[104px] pr-3 py-4 min-h-24">
              {/* 抽象 3D 档案插画 - 不带方形背景，自然融入卡片 */}
              <div
                className="absolute left-3 top-1/2 -translate-y-1/2 w-[92px] h-[92px] pointer-events-none"
                style={{
                  filter: "drop-shadow(0 6px 14px rgba(66,150,240,0.22))",
                }}
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <linearGradient id="cardBack" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#C8DEFB" />
                      <stop offset="100%" stopColor="#9BC2F5" />
                    </linearGradient>
                    <linearGradient id="cardMid" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E5EFFD" />
                      <stop offset="100%" stopColor="#C2DCFC" />
                    </linearGradient>
                    <linearGradient id="cardFront" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="100%" stopColor="#F0F7FF" />
                    </linearGradient>
                    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4296F0" />
                      <stop offset="100%" stopColor="#6BB5FF" />
                    </linearGradient>
                  </defs>

                  {/* 后层档案卡 - 最远 */}
                  <g transform="translate(18, 14) rotate(-10 30 35)">
                    <rect
                      x="0"
                      y="0"
                      width="60"
                      height="72"
                      rx="8"
                      fill="url(#cardBack)"
                    />
                  </g>

                  {/* 中层档案卡 */}
                  <g transform="translate(22, 18) rotate(-3 30 35)">
                    <rect
                      x="0"
                      y="0"
                      width="60"
                      height="72"
                      rx="8"
                      fill="url(#cardMid)"
                    />
                  </g>

                  {/* 前层档案卡 - 主卡 */}
                  <g transform="translate(20, 16) rotate(4 30 35)">
                    <rect
                      x="0"
                      y="0"
                      width="60"
                      height="72"
                      rx="8"
                      fill="url(#cardFront)"
                      stroke="rgba(66,150,240,0.15)"
                      strokeWidth="0.8"
                    />
                    {/* 卡片头像圆 */}
                    <circle cx="14" cy="16" r="6" fill="url(#accentGrad)" opacity="0.18" />
                    <circle cx="14" cy="16" r="3.5" fill="url(#accentGrad)" />
                    {/* 卡片信息行 */}
                    <rect x="24" y="13" width="26" height="2.5" rx="1.25" fill="#4296F0" opacity="0.85" />
                    <rect x="24" y="18" width="18" height="2" rx="1" fill="#4296F0" opacity="0.35" />
                    {/* 心电脉冲线 */}
                    <path
                      d="M8 38 L18 38 L22 32 L26 44 L30 30 L34 42 L38 38 L52 38"
                      stroke="url(#accentGrad)"
                      strokeWidth="1.8"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* 脉冲端点圆 */}
                    <circle cx="52" cy="38" r="1.6" fill="#4296F0" />
                    {/* 数据条 */}
                    <rect x="8" y="50" width="44" height="2" rx="1" fill="#E5EEF8" />
                    <rect x="8" y="50" width="28" height="2" rx="1" fill="url(#accentGrad)" />
                    <rect x="8" y="56" width="44" height="2" rx="1" fill="#E5EEF8" />
                    <rect x="8" y="56" width="18" height="2" rx="1" fill="url(#accentGrad)" opacity="0.7" />
                    <rect x="8" y="62" width="32" height="2" rx="1" fill="#E5EEF8" />
                  </g>

                  {/* AI 闪光装饰 */}
                  <g transform="translate(72, 14)">
                    <path
                      d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z"
                      fill="url(#accentGrad)"
                      opacity="0.9"
                    />
                  </g>
                  <g transform="translate(86, 36)">
                    <path
                      d="M3 0 L3.75 2.25 L6 3 L3.75 3.75 L3 6 L2.25 3.75 L0 3 L2.25 2.25 Z"
                      fill="#6BB5FF"
                      opacity="0.7"
                    />
                  </g>
                  <g transform="translate(8, 78)">
                    <path
                      d="M3 0 L3.75 2.25 L6 3 L3.75 3.75 L3 6 L2.25 3.75 L0 3 L2.25 2.25 Z"
                      fill="#6BB5FF"
                      opacity="0.6"
                    />
                  </g>
                </svg>
              </div>

              {/* 文字区 */}
              <div className="flex-1 min-w-0 pr-2">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <h3 className="text-body-lg font-bold text-ink-1 tracking-tight">
                    创建我的健康档案
                  </h3>
                  <Sparkles
                    className="w-3 h-3 text-brand-blue-bright-500"
                    strokeWidth={2.5}
                    fill="#4296F0"
                  />
                </div>
                <p className="text-caption text-ink-2 leading-relaxed mb-2.5">
                  导入报告，AI 全方位分析健康风险
                </p>
                {/* 进度条 */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-0.5 rounded-full bg-line-soft overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: "30%",
                        background:
                          "linear-gradient(90deg, #4296F0 0%, #6BB5FF 100%)",
                      }}
                    />
                  </div>
                  <span className="text-caption-xs font-semibold text-brand-blue-bright-500">
                    30%
                  </span>
                </div>
              </div>

              {/* 右侧箭头 */}
              <div
                className="w-[26px] h-[26px] rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                <ChevronRight className="w-3.5 h-3.5 text-white" strokeWidth={2.8} />
              </div>
            </div>
          </button>
        </div>

        {/* 今日提醒条 - 极简内联样式 */}
        <div className="px-4 mb-5">
          <button className="w-full flex items-center gap-2 px-1 py-1 active:opacity-70">
            <Clock className="w-3 h-3 text-brand-blue-bright-500" strokeWidth={2.5} />
            <span className="text-body-sm text-ink-2 flex-1 text-left truncate">
              <span className="text-ink-1 font-medium">今日提醒</span>
              <span className="text-ink-4 mx-1.5">·</span>
              <span>降压药 08:00 服用</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-ink-4" strokeWidth={2.5} />
          </button>
        </div>

        {/* 热门问题区域 */}
        <div className="px-4 mb-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-1.5">
              <TrendingUp
                className="w-3.5 h-3.5 text-[var(--color-accent-alert-500)]"
                strokeWidth={2.5}
              />
              <h3 className="text-body-lg font-bold text-ink-1 tracking-tight">
                大家都在问
              </h3>
            </div>
            <button className="flex items-center text-caption text-ink-3 active:opacity-70">
              <span>换一批</span>
              <ChevronRight className="w-3 h-3" strokeWidth={2.5} />
            </button>
          </div>

          <div
            className="rounded-md overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 100%)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.9)",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            {trendingQuestions.slice(0, 3).map((q, idx) => (
              <button
                key={q.id}
                onClick={() => sendMessage(q.title)}
                className="w-full text-left px-3.5 py-3 active:bg-line-soft transition-colors group flex items-center gap-2.5"
                style={{
                  borderTop: idx === 0 ? "none" : "1px solid rgba(238,242,247,0.7)",
                }}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-body-lg text-ink-1 font-medium leading-snug truncate">
                    {q.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-caption-xs text-ink-2">
                      {q.category}
                    </span>
                    {q.hot && (
                      <>
                        <span className="text-ink-4 text-caption-xs">·</span>
                        <span className="text-caption-xs font-bold text-[var(--color-accent-alert-500)] flex items-center gap-0.5">
                          <span className="inline-block w-1 h-1 rounded-full bg-[var(--color-accent-alert-500)] animate-pulse" />
                          HOT
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-ink-4 flex-shrink-0 group-active:translate-x-0.5 transition-transform"
                  strokeWidth={2.5}
                />
              </button>
            ))}
          </div>
        </div>
        </>
        )}

        {/* 对话态：消息流 */}
        {isInChat && (
          <div className="px-4 pt-4 pb-2">
            {messages.map((m) =>
              m.role === "user" ? (
                <div
                  key={m.id}
                  className="flex justify-end mb-3 animate-[fadeUp_0.28s_ease-out]"
                >
                  <div
                    className="max-w-[78%] px-3.5 py-2.5 rounded-lg rounded-tr-xs"
                    style={{
                      background:
                        "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)",
                      boxShadow: "var(--shadow-brand-glow)",
                    }}
                  >
                    <p className="text-body-lg text-white leading-relaxed whitespace-pre-wrap break-words">
                      {m.content}
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  key={m.id}
                  className="flex items-start gap-2 mb-3 animate-[fadeUp_0.32s_ease-out]"
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background:
                        "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)",
                      boxShadow: "var(--shadow-brand-glow)",
                    }}
                  >
                    <Sparkles
                      className="w-3.5 h-3.5 text-white"
                      strokeWidth={2.5}
                      fill="white"
                    />
                  </div>
                  <div
                    className="max-w-[78%] px-3.5 py-2.5 rounded-lg rounded-tl-xs"
                    style={{
                      background: "rgba(255,255,255,0.95)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.95)",
                      boxShadow: "var(--shadow-sm)",
                    }}
                  >
                    <p className="text-body-lg text-ink-1 leading-relaxed whitespace-pre-wrap break-words">
                      {m.content}
                    </p>
                  </div>
                </div>
              )
            )}

            {/* 思考中指示器 */}
            {isThinking && (
              <div className="flex items-start gap-2 mb-3 animate-[fadeUp_0.28s_ease-out]">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{
                    background:
                      "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)",
                    boxShadow: "var(--shadow-brand-glow)",
                  }}
                >
                  <Sparkles
                    className="w-3.5 h-3.5 text-white animate-pulse"
                    strokeWidth={2.5}
                    fill="white"
                  />
                </div>
                <div
                  className="px-3.5 py-3 rounded-lg rounded-tl-xs flex items-center gap-1.5"
                  style={{
                    background: "rgba(255,255,255,0.95)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.95)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-blue-bright-500 animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-blue-bright-500 animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-blue-bright-500 animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} className="h-1" />
          </div>
        )}
      </div>

      {/* 底部固定输入区 - 快捷工具与输入框合并为一个连续面板 */}
      <div className="absolute bottom-0 left-0 right-0 z-20 max-w-md mx-auto">
        {/* 顶部到底部的统一玻璃态面板 */}
        <div className="px-3 pb-2">
          <div
            className="rounded-xl relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.95)",
              boxShadow:
                "var(--shadow-top)",
            }}
          >
            {/* 快捷工具横向滚动条 - 嵌入面板顶部 */}
            <div
              className="overflow-x-auto scrollbar-hide"
              style={{
                borderBottom: "1px solid rgba(66,150,240,0.08)",
              }}
            >
              <div className="flex gap-2 px-3 pt-3 pb-2.5">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={action.label === "AI诊室" ? handleEnterClinic : undefined}
                    className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full active:scale-95 transition-transform relative"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(238,245,254,0.7) 0%, rgba(245,249,255,0.5) 100%)",
                      border: "1px solid rgba(66,150,240,0.14)",
                    }}
                  >
                    <span className="text-brand-blue-bright-500">{action.icon}</span>
                    <span className="text-body-sm font-medium text-ink-1 leading-none">
                      {action.label}
                    </span>
                    {action.badge && (
                      <span
                        className="absolute -top-1 -right-0.5 text-caption-xs font-semibold text-white px-1 py-[1px] rounded-xs leading-none"
                        style={{
                          background: "var(--color-accent-alert-500)",
                          boxShadow: "var(--shadow-xs)",
                        }}
                      >
                        {action.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 输入区主体 */}
            <div className="p-3">
            {/* 智能提示词建议 */}
            {!inputText && (
              <div className="flex items-center gap-1.5 mb-2.5 overflow-x-auto scrollbar-hide">
                <Sparkles
                  className="w-3 h-3 text-brand-blue-bright-500 flex-shrink-0"
                  strokeWidth={2.5}
                  fill="#4296F0"
                />
                <span className="text-caption-xs text-ink-3 flex-shrink-0">试试问</span>
                {promptSuggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="flex-shrink-0 text-caption text-brand-blue-bright-500 bg-brand-blue-50 px-2 py-0.5 rounded-full active:scale-95 transition-transform whitespace-nowrap"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* 输入框 */}
            <div className="flex items-start gap-2 mb-3">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder={isInChat ? "继续追问..." : "请输入你的健康问题"}
                className="flex-1 text-body-lg text-ink-1 placeholder:text-ink-4 bg-transparent outline-none border-none py-1.5"
              />
            </div>

            {/* 工具栏 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                {/* 语音 */}
                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-line-soft active:scale-95 transition-transform">
                  <Mic className="w-[15px] h-[15px] text-ink-2" strokeWidth={2} />
                </button>

                {/* 智能思考 */}
                <button
                  onClick={() => setActiveChip("智能思考")}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-full active:scale-95 transition-transform"
                  style={{
                    background:
                      activeChip === "智能思考"
                        ? "linear-gradient(135deg, rgba(66,150,240,0.12) 0%, rgba(107,181,255,0.08) 100%)"
                        : "var(--color-line-soft)",
                    border:
                      activeChip === "智能思考"
                        ? "1px solid rgba(66,150,240,0.25)"
                        : "1px solid transparent",
                  }}
                >
                  <Sparkles
                    className={`w-3 h-3 ${
                      activeChip === "智能思考" ? "text-brand-blue-bright-500" : "text-ink-3"
                    }`}
                    strokeWidth={2.5}
                    fill={activeChip === "智能思考" ? "#4296F0" : "none"}
                  />
                  <span
                    className={`text-body-sm font-semibold ${
                      activeChip === "智能思考" ? "text-brand-blue-bright-500" : "text-ink-2"
                    }`}
                  >
                    智能思考
                  </span>
                  <ChevronRight
                    className={`w-3 h-3 ${
                      activeChip === "智能思考" ? "text-brand-blue-bright-500" : "text-ink-3"
                    }`}
                    strokeWidth={2.5}
                  />
                </button>

                {/* 咨询人选择 */}
                <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-line-soft active:scale-95 transition-transform">
                  <span className="text-body-sm text-ink-2">未选咨询人</span>
                  <ChevronRight className="w-3 h-3 text-ink-3" strokeWidth={2.5} />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button className="w-8 h-8 rounded-full flex items-center justify-center bg-line-soft active:scale-95 transition-transform">
                  <Plus className="w-[15px] h-[15px] text-ink-2" strokeWidth={2} />
                </button>
                <button
                  onClick={handleSendClick}
                  disabled={!inputText.trim()}
                  className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 disabled:active:scale-100"
                  style={{
                    background: inputText.trim()
                      ? "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)"
                      : "#E5EEF8",
                    boxShadow: inputText.trim()
                      ? "0 4px 8px rgba(66,150,240,0.35)"
                      : "none",
                  }}
                  aria-label="发送"
                >
                  <ArrowUp
                    className={`w-[15px] h-[15px] ${
                      inputText.trim() ? "text-white" : "text-ink-4"
                    }`}
                    strokeWidth={2.5}
                  />
                </button>
              </div>
            </div>
            </div>
          </div>

          {/* 免责声明 */}
          <p className="text-center text-caption-xs text-ink-3 mt-2 mb-1">
            内容由 AI 引擎生成，仅供参考 · 不能代替医生诊断
          </p>
        </div>

        {/* iOS Home indicator */}
        <div className="w-full pb-2 flex justify-center bg-transparent">
          <div className="w-32 h-1 bg-ink-1 rounded-full opacity-25" />
        </div>
      </div>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(6px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
