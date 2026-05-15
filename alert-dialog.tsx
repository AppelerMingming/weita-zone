"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUp,
  PenSquare,
  Sparkles,
  ChevronDown,
  Check,
  Search,
  Plus,
  Mic,
  Brain,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Quote,
  ScanSearch,
  FileText,
  Database,
} from "lucide-react"

// ============================================================
// 健康问问 · 深度研究模式（Redesign v2）
// ----------------------------------------------------------
// 设计目标：
// 1. 折叠态本身就是「研究概览卡」：4 个步骤胶囊 + 摘要数据 + 展开按钮
// 2. 展开态采用「研究协议」叙事：编号步骤 + 条款式排版 + 详细参数
// 3. 文献检索仪式感：数据库标签 + 实时查询字符串 + 大号计数读数
// 4. 流畅的展开/折叠过渡（max-height + opacity）
// ============================================================

type StepStatus = "done" | "active" | "pending"

type ReasoningStep = {
  id: string
  title: string
  detail?: string
  status: StepStatus
}

type LitSearch = {
  query: string
  databases: string[]
  keywords: string[]
  yearRange: string
  evidenceLevels: string[]
  scanned: number
  relevant: number
  status: "searching" | "done"
}

type Citation = {
  id: string
  title: string
  source: string
  year: number
  level: string
}

type Reasoning = {
  topic: string
  steps: ReasoningStep[]
  litSearch: LitSearch
  durationSec: number
  citations: Citation[]
}

type Message = {
  id: string
  role: "user" | "assistant"
  content?: string
  reasoning?: Reasoning
  status: "thinking" | "answering" | "done"
}

// ====== 演示用：预设的一段已完成对话 ======
const seedReasoning: Reasoning = {
  topic: "慢性偏头痛 · 用药方案调整",
  steps: [
    { id: "parse", title: "解析问题", status: "done", detail: "识别为「慢性偏头痛 · 急性药耐药」类临床咨询" },
    { id: "expand", title: "拆解检索关键词", status: "done", detail: "偏头痛 / 布洛芬耐药 / 曲普坦 / 预防性用药" },
    { id: "search", title: "检索专业文献", status: "done" },
    { id: "synth", title: "综合循证判断", status: "done", detail: "依据 2 项指南 + 1 项 RCT 综合给出建议" },
  ],
  litSearch: {
    query: '("migraine"[MeSH]) AND ("triptans" OR "preventive") AND 2020:2025[dp]',
    databases: ["PubMed", "UpToDate", "中华医学杂志"],
    keywords: ["偏头痛", "布洛芬耐药", "曲普坦", "预防性用药"],
    yearRange: "2020–2025",
    evidenceLevels: ["临床指南", "RCT", "系统评价"],
    scanned: 1247,
    relevant: 18,
    status: "done",
  },
  durationSec: 23,
  citations: [
    {
      id: "c1",
      title: "Pharmacologic Treatment for Episodic Migraine in Adults",
      source: "AHS / AAN Practice Guideline",
      year: 2023,
      level: "Ⅰ级证据",
    },
    {
      id: "c2",
      title: "中国偏头痛诊治指南（2022）",
      source: "中华神经科杂志",
      year: 2022,
      level: "临床指南",
    },
  ],
}

const seedMessages: Message[] = [
  {
    id: "u-1",
    role: "user",
    content: "我反复偏头痛，吃布洛芬效果越来越差，要怎么调整用药？",
    status: "done",
  },
  {
    id: "a-1",
    role: "assistant",
    content:
      "结合你描述的「布洛芬效果减弱」，提示可能进入急性药物耐药阶段。临床上一般建议两个方向同时调整：\n\n一、急性发作期换用曲普坦类（如佐米曲普坦），起效更快、对中重度偏头痛更针对；\n二、若每月发作 ≥4 次，可加预防性用药（如普萘洛尔、托吡酯），从源头降低发作频率。\n\n建议带上近一个月的发作日记（频率、诱因、伴随症状）到神经内科面诊，由医生评估是否需要影像检查并制定个体化方案。",
    reasoning: seedReasoning,
    status: "done",
  },
]

// ====== 模拟新一轮研究 ======
const buildSimulated = (topic: string): Reasoning => ({
  topic,
  steps: [
    { id: "parse", title: "解析问题", status: "pending" },
    { id: "expand", title: "拆解检索关键词", status: "pending" },
    { id: "search", title: "检索专业文献", status: "pending" },
    { id: "synth", title: "综合循证判断", status: "pending" },
  ],
  litSearch: {
    query: "",
    databases: ["PubMed", "UpToDate", "中华医学杂志"],
    keywords: ["高血压", "老年人", "联合用药", "电解质紊乱"],
    yearRange: "2021–2025",
    evidenceLevels: ["临床指南", "RCT", "队列研究"],
    scanned: 0,
    relevant: 0,
    status: "searching",
  },
  durationSec: 0,
  citations: [],
})

const simulatedAnswer =
  "老年高血压联合用药需要兼顾降压效果与电解质稳定。一般推荐 ACEI/ARB + CCB 这类组合，既能协同降压，又能减少利尿剂引起的低钾风险。\n\n如果已经在用噻嗪类利尿剂，建议每 3–6 个月复查一次血钾、肌酐和肾小球滤过率。出现乏力、心慌、夜尿增多时随时复诊。\n\n具体方案需由心内科医生根据你的肝肾功能、合并疾病和当前用药再做个体化调整。"

const examplePrompts = [
  "老年高血压联合用药要注意什么？",
  "甲状腺结节 4a 类要不要穿刺？",
  "长期失眠用褪黑素安全吗？",
]

// ====== 主页面 ======
export default function ResearchChatPage() {
  const [messages, setMessages] = useState<Message[]>(seedMessages)
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [inputText, setInputText] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages])

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // 默认：未完成的消息强制展开；已完成的根据用户操作
  const isExpanded = (msg: Message, isLatest: boolean) => {
    if (msg.status !== "done") return true
    if (expandedIds.has(msg.id)) return true
    // 最新一条 done 消息也保持展开，方便用户立即查看
    if (isLatest) return true
    return false
  }

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (!text || isStreaming) return
      setInputText("")
      setIsStreaming(true)

      const userId = `u-${Date.now()}`
      const aiId = `a-${Date.now()}`

      // 把上一条 AI 消息折叠
      setExpandedIds(new Set())

      const reasoning = buildSimulated(text.slice(0, 30))

      // ─── 节奏控制 ──────────────────────────────
      // 仪式感分三幕：
      //   ① 0ms      用户气泡冒出
      //   ② 420ms    AI 头像 + 「正在分析问题…」三点呼吸
      //   ③ 1100ms   协议卡滑入 + 步骤 1 立即点亮
      // 其后所有原有 step 定时器都基于 OFFSET 偏移
      const OFFSET = 1100

      // ① 用户消息先单独入栈
      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", content: text, status: "done" },
      ])

      // ② AI 思考占位（先不带 reasoning）
      const tA = window.setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: aiId,
            role: "assistant",
            status: "thinking",
          },
        ])
      }, 420)

      // ③ 挂上 reasoning（协议卡正式入场）
      const tB = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === aiId ? { ...m, reasoning } : m))
        )
      }, OFFSET)

      // 步骤 1
      const t1 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId && m.reasoning
              ? {
                  ...m,
                  reasoning: {
                    ...m.reasoning,
                    steps: m.reasoning.steps.map((s, i) =>
                      i === 0
                        ? { ...s, status: "active", detail: "识别为「老年高血压 · 联合用药安全」类咨询" }
                        : s
                    ),
                  },
                }
              : m
          )
        )
      }, OFFSET + 200)

      // 步骤 2
      const t2 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId && m.reasoning
              ? {
                  ...m,
                  reasoning: {
                    ...m.reasoning,
                    steps: m.reasoning.steps.map((s, i) =>
                      i === 0
                        ? { ...s, status: "done" }
                        : i === 1
                          ? {
                              ...s,
                              status: "active",
                              detail: "高血压 / 老年人 / 联合用药 / 电解质紊乱",
                            }
                          : s
                    ),
                  },
                }
              : m
          )
        )
      }, OFFSET + 1100)

      // 进入文献检索 + 构建查询字符串
      const t3 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId && m.reasoning
              ? {
                  ...m,
                  reasoning: {
                    ...m.reasoning,
                    steps: m.reasoning.steps.map((s, i) =>
                      i <= 1 ? { ...s, status: "done" } : i === 2 ? { ...s, status: "active" } : s
                    ),
                    litSearch: {
                      ...m.reasoning.litSearch,
                      query: '("hypertension"[MeSH]) AND ("elderly" OR "aged") AND ("combination therapy") AND 2021:2025[dp]',
                    },
                  },
                }
              : m
          )
        )
      }, OFFSET + 1900)

      // 文献检索动态计数
      const counterStarts = OFFSET + 2000
      for (let step = 1; step <= 12; step++) {
        const t = window.setTimeout(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === aiId && m.reasoning
                ? {
                    ...m,
                    reasoning: {
                      ...m.reasoning,
                      litSearch: {
                        ...m.reasoning.litSearch,
                        scanned: Math.round((step / 12) * 1834),
                        relevant: Math.min(Math.round((step / 12) * 14), 14),
                      },
                    },
                  }
                : m
            )
          )
        }, counterStarts + step * 180)
        timersRef.current.push(t)
      }

      // 检索完成
      const t4 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId && m.reasoning
              ? {
                  ...m,
                  reasoning: {
                    ...m.reasoning,
                    litSearch: {
                      ...m.reasoning.litSearch,
                      scanned: 1834,
                      relevant: 14,
                      status: "done",
                    },
                    steps: m.reasoning.steps.map((s, i) =>
                      i <= 2 ? { ...s, status: "done" } : i === 3 ? { ...s, status: "active" } : s
                    ),
                  },
                }
              : m
          )
        )
      }, OFFSET + 4400)

      // 综合 → 完成 reasoning
      const t5 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aiId && m.reasoning
              ? {
                  ...m,
                  status: "answering",
                  reasoning: {
                    ...m.reasoning,
                    durationSec: 6,
                    steps: m.reasoning.steps.map((s, i) =>
                      i === 3
                        ? { ...s, status: "done", detail: "依据 2 项最新指南综合给出建议" }
                        : { ...s, status: "done" }
                    ),
                    citations: [
                      {
                        id: "c1",
                        title: "2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension",
                        source: "European Heart Journal",
                        year: 2024,
                        level: "Ⅰ级证据",
                      },
                      {
                        id: "c2",
                        title: "中国老年高血压管理指南（2023）",
                        source: "中华高血压杂志",
                        year: 2023,
                        level: "临床指南",
                      },
                    ],
                  },
                }
              : m
          )
        )
      }, OFFSET + 5500)

      // 答案打字流式输出（一句一句的仪式感）
      // 起点：t5 之后 ≈ 5700ms，AI 已进入 answering 状态
      // 节奏：每 ~38ms 一字，遇到「。」「！」「？」自然停顿
      const typewriterStart = OFFSET + 5700
      const baseInterval = 38
      let typeCursor = typewriterStart
      for (let i = 1; i <= simulatedAnswer.length; i++) {
        const ch = simulatedAnswer[i - 1]
        // 句末停顿
        const pause = /[。！？]/.test(ch) ? 220 : /[\n]/.test(ch) ? 160 : 0
        typeCursor += baseInterval + pause
        const sliceLen = i
        const t = window.setTimeout(() => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === aiId
                ? { ...m, content: simulatedAnswer.slice(0, sliceLen) }
                : m
            )
          )
        }, typeCursor)
        timersRef.current.push(t)
      }

      // 打字结束 → 完成
      const t6 = window.setTimeout(() => {
        setMessages((prev) =>
          prev.map((m) => (m.id === aiId ? { ...m, status: "done", content: simulatedAnswer } : m))
        )
        setIsStreaming(false)
      }, typeCursor + 200)

      timersRef.current.push(tA, tB, t1, t2, t3, t4, t5, t6)
    },
    [isStreaming]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage(inputText)
    }
  }

  // 接收 ?q=... 自动触发深度研究
  // 重要：带 q 进来时，必须先清空预置的种子对话，
  // 否则用户一进来就看到一段「已完成」的研究，仪式感全无。
  const autoTriggeredRef = useRef(false)
  useEffect(() => {
    if (autoTriggeredRef.current) return
    if (typeof window === "undefined") return
    const params = new URLSearchParams(window.location.search)
    const q = params.get("q")
    if (q && q.trim()) {
      autoTriggeredRef.current = true
      window.history.replaceState({}, "", "/research-chat")
      // 1. 立刻清空种子对话，让屏幕回到「干净起点」
      setMessages([])
      setExpandedIds(new Set())
      // 2. 下一帧再触发研究，确保用户先看到「问题气泡」逐步出现
      const t = window.setTimeout(() => sendMessage(q), 120)
      return () => window.clearTimeout(t)
    }
  }, [sendMessage])

  return (
    <div className="min-h-screen chat-hero-bg max-w-md mx-auto relative antialiased flex flex-col">
      {/* 背景光晕 */}
      <div
        className="absolute top-0 right-0 w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(107,181,255,0.22) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
      <div
        className="absolute top-[260px] -left-20 w-[260px] h-[260px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(66,150,240,0.10) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* 状态栏 */}
      <div className="relative z-10 px-5 pt-2.5 pb-1 flex justify-between items-center">
        <span className="text-body-lg font-semibold text-ink-1 tracking-[-0.01em]">10:57</span>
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

      {/* 顶部导航 */}
      <header className="relative z-10 flex items-center justify-between px-4 pt-1 pb-2">
        <Link href="/health-chat">
          <button
            className="w-[34px] h-[34px] bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white active:scale-95 transition-transform"
            aria-label="返回"
          >
            <ArrowLeft className="w-4 h-4 text-ink-1" strokeWidth={2.4} />
          </button>
        </Link>

        <div className="flex flex-col items-center">
          <div className="flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5 text-brand-blue-600" strokeWidth={2.5} />
            <span className="text-body-lg font-semibold text-ink-1 tracking-tight">深度研究</span>
            <span
              className="text-caption-xs font-bold px-1.5 py-[1px] rounded text-white tracking-wide leading-none"
              style={{ background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)" }}
            >
              PRO
            </span>
          </div>
          <span className="text-caption-xs text-ink-2 mt-0.5 font-mono tracking-wide">
            PubMed · UpToDate · 中华医学
          </span>
        </div>

        <button
          onClick={() => {
            setMessages(seedMessages)
            setExpandedIds(new Set())
          }}
          className="w-[34px] h-[34px] bg-white/85 backdrop-blur-md rounded-full flex items-center justify-center shadow-sm border border-white active:scale-95 transition-transform"
          aria-label="新对话"
        >
          <PenSquare className="w-[15px] h-[15px] text-ink-1" strokeWidth={2.2} />
        </button>
      </header>

      {/* 聊天流 */}
      <div className="relative z-10 flex-1 overflow-y-auto pb-[210px] px-4 pt-3">
        {messages.map((msg, idx) => {
          const isLatestAssistant = msg.role === "assistant" && idx === messages.length - 1
          if (msg.role === "user") {
            return <UserBubble key={msg.id} text={msg.content || ""} />
          }
          return (
            <AssistantTurn
              key={msg.id}
              message={msg}
              isExpanded={isExpanded(msg, isLatestAssistant)}
              onToggle={() => toggleExpand(msg.id)}
            />
          )
        })}

        <div ref={messagesEndRef} className="h-1" />
      </div>

      {/* 底部输入区 */}
      <div className="absolute bottom-0 left-0 right-0 z-20 max-w-md mx-auto">
        {!isStreaming && (
          <div className="px-4 pb-2 overflow-x-auto scrollbar-hide">
            <div className="flex gap-1.5">
              {examplePrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="flex-shrink-0 text-caption text-brand-blue-600 font-medium bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full active:scale-95 transition-transform whitespace-nowrap"
                  style={{
                    border: "1px solid rgba(66,150,240,0.18)",
                    boxShadow: "var(--shadow-xs)",
                  }}
                >
                  <Sparkles className="w-2.5 h-2.5 inline -mt-0.5 mr-1" strokeWidth={2.5} fill="#4296F0" />
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="px-3 pb-2">
          <div
            className="rounded-xl relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.95)",
              boxShadow: "var(--shadow-top)",
            }}
          >
            <div className="p-3">
              <div className="flex items-start gap-2 mb-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={isStreaming ? "AI 正在研究中…" : "提一个具体的临床问题"}
                  disabled={isStreaming}
                  className="flex-1 text-body-lg text-ink-1 placeholder:text-ink-4 bg-transparent outline-none border-none py-1.5 disabled:opacity-60"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center bg-line-soft active:scale-95 transition-transform">
                    <Mic className="w-[15px] h-[15px] text-ink-2" strokeWidth={2} />
                  </button>

                  <div
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(30,91,198,0.10) 0%, rgba(107,181,255,0.06) 100%)",
                      border: "1px solid rgba(30,91,198,0.22)",
                    }}
                  >
                    <Brain className="w-3 h-3 text-brand-blue-600" strokeWidth={2.5} />
                    <span className="text-body-sm font-semibold text-brand-blue-600">深度研究</span>
                    <span className="text-caption-xs text-brand-blue-600/60 font-mono ml-0.5">ON</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button className="w-8 h-8 rounded-full flex items-center justify-center bg-line-soft active:scale-95 transition-transform">
                    <Plus className="w-[15px] h-[15px] text-ink-2" strokeWidth={2} />
                  </button>
                  <button
                    onClick={() => sendMessage(inputText)}
                    disabled={!inputText.trim() || isStreaming}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-95 disabled:active:scale-100"
                    style={{
                      background:
                        inputText.trim() && !isStreaming
                          ? "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)"
                          : "#E5EEF8",
                      boxShadow:
                        inputText.trim() && !isStreaming ? "0 4px 8px rgba(30,91,198,0.35)" : "none",
                    }}
                    aria-label="发送"
                  >
                    <ArrowUp
                      className={`w-[15px] h-[15px] ${
                        inputText.trim() && !isStreaming ? "text-white" : "text-ink-4"
                      }`}
                      strokeWidth={2.5}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-caption-xs text-ink-3 mt-2 mb-1">
            内容由 AI 引擎综合循证医学文献生成 · 不能代替医生诊断
          </p>
        </div>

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
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        @keyframes scanLine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(220%);
          }
        }
        @keyframes pulseRing {
          0% {
            transform: scale(0.8);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }
        @keyframes liveDot {
          0%, 100% {
            opacity: 1;
            box-shadow: 0 0 0 0 rgba(66,150,240,0.6);
          }
          50% {
            opacity: 0.6;
            box-shadow: 0 0 0 4px rgba(66,150,240,0);
          }
        }
        @keyframes thinkingDot {
          0%, 60%, 100% { opacity: 0.25; transform: translateY(0); }
          30% { opacity: 1; transform: translateY(-2px); }
        }
        .thinking-dot {
          animation: thinkingDot 1.1s ease-in-out infinite;
        }
        @keyframes typingBlink {
          0%, 45% { opacity: 1; }
          50%, 95% { opacity: 0; }
          100% { opacity: 1; }
        }
        .typing-caret {
          animation: typingBlink 1s steps(1, end) infinite;
        }
        @keyframes panelExpand {
          from {
            opacity: 0;
            transform: translateY(-4px);
            max-height: 0;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            max-height: 1200px;
          }
        }
        .animate-fadeUp {
          animation: fadeUp 0.32s ease-out;
        }
        .animate-panelExpand {
          animation: panelExpand 0.36s ease-out;
          overflow: hidden;
        }
        .shimmer-text {
          background: linear-gradient(
            90deg,
            var(--color-ink-2) 0%,
            var(--color-ink-2) 40%,
            #4296F0 50%,
            var(--color-ink-2) 60%,
            var(--color-ink-2) 100%
          );
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmer 2s linear infinite;
        }
        .scan-line {
          animation: scanLine 2.2s ease-in-out infinite;
        }
        .pulse-ring {
          animation: pulseRing 1.4s ease-out infinite;
        }
        .live-dot {
          animation: liveDot 1.4s ease-in-out infinite;
        }
        .grid-bg {
          background-image:
            linear-gradient(rgba(66,150,240,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(66,150,240,0.05) 1px, transparent 1px);
          background-size: 14px 14px;
        }
      `}</style>
    </div>
  )
}

// ====== 用户气泡 ======
function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end mb-3 animate-fadeUp">
      <div
        className="max-w-[78%] px-3.5 py-2.5 rounded-lg rounded-tr-xs"
        style={{
          background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)",
          boxShadow: "var(--shadow-brand-glow)",
        }}
      >
        <p className="text-body-lg text-white leading-relaxed whitespace-pre-wrap break-words">{text}</p>
      </div>
    </div>
  )
}

// ====== AI 整轮 ======
function AssistantTurn({
  message,
  isExpanded,
  onToggle,
}: {
  message: Message
  isExpanded: boolean
  onToggle: () => void
}) {
  const reasoning = message.reasoning
  return (
    <div className="mb-4 animate-fadeUp">
      {/* AI 头像行 */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
          style={{
            background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)",
            boxShadow: "var(--shadow-brand-glow)",
          }}
        >
          <Sparkles className="w-3.5 h-3.5 text-white" strokeWidth={2.5} fill="white" />
        </div>
        <span className="text-body-sm font-semibold text-ink-1">健康研究 AI</span>
        <span className="text-caption-xs text-ink-4 font-mono">v 2.1</span>
      </div>

      {/* 思考占位：AI 头像出现后、协议卡入场前的呼吸态 */}
      {!reasoning && message.status === "thinking" && (
        <div
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md animate-fadeUp"
          style={{
            background: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(30,91,198,0.10)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <span className="text-body-sm text-ink-2">正在分析问题</span>
          <span className="flex items-center gap-0.5">
            <span className="w-1 h-1 rounded-full bg-brand-blue-600 thinking-dot" style={{ animationDelay: "0ms" }} />
            <span className="w-1 h-1 rounded-full bg-brand-blue-600 thinking-dot" style={{ animationDelay: "160ms" }} />
            <span className="w-1 h-1 rounded-full bg-brand-blue-600 thinking-dot" style={{ animationDelay: "320ms" }} />
          </span>
        </div>
      )}

      {reasoning && (
        <ReasoningOverview
          reasoning={reasoning}
          status={message.status}
          isExpanded={isExpanded}
          onToggle={onToggle}
        />
      )}

      {/* 答案卡 */}
      {message.content && (
        <div
          className="mt-3 px-4 py-3.5 rounded-lg"
          style={{
            background: "rgba(255,255,255,0.96)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.95)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <p className="text-body-lg text-ink-1 leading-[1.75] whitespace-pre-wrap break-words">
            {message.content}
            {message.status === "answering" && (
              <span
                className="inline-block w-0.5 h-3.5 align-middle ml-0.5 -mb-0.5 typing-caret"
                style={{
                  background: "linear-gradient(180deg, #1E5BC6 0%, #4296F0 100%)",
                  borderRadius: 1,
                }}
                aria-hidden
              />
            )}
          </p>

          {reasoning && reasoning.citations.length > 0 && message.status === "done" && (
            <CitationsBlock citations={reasoning.citations} />
          )}

          {message.status === "done" && (
            <div className="flex items-center gap-1 mt-3 pt-3 border-t border-brand-blue-50">
              <FeedbackButton icon={<Copy className="w-3.5 h-3.5" />} label="复制" />
              <FeedbackButton icon={<ThumbsUp className="w-3.5 h-3.5" />} label="有用" />
              <FeedbackButton icon={<ThumbsDown className="w-3.5 h-3.5" />} label="" />
              <div className="ml-auto flex items-center gap-1 text-caption-xs text-ink-3 font-mono">
                <span>·</span>
                <span>耗时 {reasoning?.durationSec ?? 0}s</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function FeedbackButton({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="flex items-center gap-1 px-2 py-1 rounded-full text-ink-2 hover:bg-line-soft active:scale-95 transition-all text-caption">
      {icon}
      {label && <span>{label}</span>}
    </button>
  )
}

// ============================================================
// 「研究概览」+「研究协议」组合：
// 折叠时 = 概览卡（4 步骤胶囊 + 摘要数据）
// 展开时 = 概览卡 + 协议详情（步骤详情 + 文献检索面板）
// ============================================================
function ReasoningOverview({
  reasoning,
  status,
  isExpanded,
  onToggle,
}: {
  reasoning: Reasoning
  status: Message["status"]
  isExpanded: boolean
  onToggle: () => void
}) {
  const isThinking = status === "thinking" || status === "answering"
  const completedSteps = reasoning.steps.filter((s) => s.status === "done").length
  const totalSteps = reasoning.steps.length

  return (
    <div
      className="relative rounded-lg overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,251,255,0.96) 100%)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(66,150,240,0.18)",
        boxShadow:
          "0 4px 16px -4px rgba(30,91,198,0.10), 0 1px 3px rgba(15,23,42,0.04), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      {/* 顶部高亮线 */}
      <div
        className="absolute inset-x-0 top-0 h-0.5 overflow-hidden"
        style={{
          background: isThinking
            ? "linear-gradient(90deg, transparent, #4296F0, transparent)"
            : "linear-gradient(90deg, transparent, rgba(66,150,240,0.4), transparent)",
          backgroundSize: isThinking ? "200% 100%" : "100% 100%",
          animation: isThinking ? "shimmer 2s linear infinite" : "none",
        }}
      />

      {/* === 概览头 === */}
      <div className="px-4 pt-3.5 pb-3">
        {/* 标题行 */}
        <div className="flex items-center gap-2 mb-2.5">
          {isThinking ? (
            <div className="relative w-[18px] h-[18px] flex items-center justify-center">
              <div
                className="absolute inset-0 rounded-full pulse-ring"
                style={{ background: "rgba(66,150,240,0.35)" }}
              />
              <div
                className="relative w-2.5 h-2.5 rounded-full"
                style={{ background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)" }}
              />
            </div>
          ) : (
            <div
              className="w-[18px] h-[18px] rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)" }}
            >
              <Check className="w-2.5 h-2.5 text-white" strokeWidth={3.5} />
            </div>
          )}
          <span
            className={`text-body font-semibold tracking-tight ${
              isThinking ? "shimmer-text" : "text-ink-1"
            }`}
          >
            {isThinking
              ? status === "answering"
                ? "正在生成结论"
                : "深度研究中"
              : "已完成深度研究"}
          </span>
          <div className="flex items-center gap-1.5 ml-auto text-caption-xs text-ink-2 font-mono">
            {!isThinking && <span>{reasoning.durationSec}s</span>}
            <span className="text-line-strong">·</span>
            <span>
              {completedSteps}/{totalSteps}
            </span>
          </div>
        </div>

        {/* === 步骤胶囊概览：4 个圆点 === */}
        <StepDots steps={reasoning.steps} />

        {/* === 摘要数据行 === */}
        <SummaryStats reasoning={reasoning} isThinking={isThinking} />

        {/* === 展开/折叠按钮 === */}
        <button
          onClick={onToggle}
          className="w-full mt-3 pt-2.5 flex items-center justify-center gap-1.5 text-caption text-brand-blue-600 font-medium active:opacity-60 transition-opacity"
          style={{ borderTop: "1px dashed rgba(66,150,240,0.18)" }}
        >
          <span>{isExpanded ? "收起完整研究路径" : "查看完整研究路径"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
            strokeWidth={2.5}
          />
        </button>
      </div>

      {/* === 展开后的详情 === */}
      {isExpanded && (
        <div className="animate-panelExpand border-t border-brand-blue-50">
          <ProtocolDetail reasoning={reasoning} />
        </div>
      )}
    </div>
  )
}

// ====== 步骤圆点 ======
function StepDots({ steps }: { steps: ReasoningStep[] }) {
  const stepIcons: Record<string, React.ReactNode> = {
    parse: <Brain className="w-2.5 h-2.5" strokeWidth={2.5} />,
    expand: <Search className="w-2.5 h-2.5" strokeWidth={2.5} />,
    search: <Database className="w-2.5 h-2.5" strokeWidth={2.5} />,
    synth: <Sparkles className="w-2.5 h-2.5" strokeWidth={2.5} />,
  }

  return (
    <div className="flex items-center gap-0">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1
        const isDone = step.status === "done"
        const isActive = step.status === "active"
        return (
          <div key={step.id} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="relative w-[22px] h-[22px] flex items-center justify-center">
                {isActive && (
                  <div
                    className="absolute inset-0 rounded-full pulse-ring"
                    style={{ background: "rgba(66,150,240,0.35)" }}
                  />
                )}
                <div
                  className="relative w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: isDone
                      ? "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)"
                      : isActive
                        ? "linear-gradient(135deg, #4296F0 0%, #6BB5FF 100%)"
                        : "rgba(229,238,248,0.6)",
                    border: !isDone && !isActive ? "1px dashed rgba(200,212,229,0.8)" : "none",
                    color: isDone || isActive ? "#fff" : "var(--color-ink-3)",
                    boxShadow: isDone || isActive ? "0 2px 4px rgba(66,150,240,0.3)" : "none",
                  }}
                >
                  {isDone ? (
                    <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                  ) : (
                    stepIcons[step.id]
                  )}
                </div>
              </div>
              <span
                className={`text-caption-xs font-medium tracking-tight whitespace-nowrap ${
                  isActive ? "text-brand-blue-600" : isDone ? "text-ink-2" : "text-ink-3"
                }`}
              >
                {step.title.replace("拆解检索", "拆解").replace("综合循证判断", "综合判断")}
              </span>
            </div>

            {!isLast && (
              <div
                className="flex-1 h-[1.5px] mx-1 mt-[-14px] rounded-full"
                style={{
                  background: isDone
                    ? "linear-gradient(90deg, rgba(66,150,240,0.55), rgba(66,150,240,0.25))"
                    : "rgba(200,212,229,0.5)",
                }}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}

// ====== 摘要数据 ======
function SummaryStats({
  reasoning,
  isThinking,
}: {
  reasoning: Reasoning
  isThinking: boolean
}) {
  const ls = reasoning.litSearch
  return (
    <div className="mt-3 flex items-center gap-3 text-caption">
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Database className="w-3 h-3 text-ink-2" strokeWidth={2.2} />
        <span className="text-ink-2">扫描</span>
        <span className="text-ink-1 font-mono font-semibold tabular-nums">
          {ls.scanned.toLocaleString()}
        </span>
      </div>
      <div className="w-px h-3 bg-line-strong" />
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <FileText className="w-3 h-3 text-brand-blue-600" strokeWidth={2.2} />
        <span className="text-ink-2">命中</span>
        <span className="text-brand-blue-600 font-mono font-bold tabular-nums">{ls.relevant}</span>
        <span className="text-ink-2">篇</span>
      </div>
      <div className="ml-auto flex items-center gap-1 flex-shrink-0">
        {isThinking ? (
          <>
            <div
              className="w-1.5 h-1.5 rounded-full live-dot"
              style={{ background: "#4296F0" }}
            />
            <span className="text-caption-xs font-mono font-medium text-brand-blue-bright-500 tracking-wide">
              LIVE
            </span>
          </>
        ) : (
          <span className="text-caption-xs font-mono text-ink-2 tracking-wide">已归档</span>
        )}
      </div>
    </div>
  )
}

// ====== 协议详情（展开后） ======
function ProtocolDetail({ reasoning }: { reasoning: Reasoning }) {
  return (
    <div className="px-4 py-3.5 space-y-3.5">
      {/* 协议头 */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-1.5 py-[1px] rounded text-caption-xs font-mono font-bold text-white tracking-wider"
          style={{ background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)" }}
        >
          PROTOCOL
        </div>
        <span className="text-caption text-ink-2 font-medium">研究路径明细</span>
      </div>

      {/* 主题 */}
      <div className="flex items-start gap-2">
        <span className="text-caption-xs font-mono text-ink-3 mt-[1px] flex-shrink-0">主题</span>
        <span className="text-body-sm text-ink-1 font-medium leading-snug">{reasoning.topic}</span>
      </div>

      {/* 步骤详情 */}
      <div className="space-y-2.5">
        {reasoning.steps.map((step, i) => (
          <ProtocolStep key={step.id} step={step} index={i} />
        ))}
      </div>

      {/* 文献检索详情卡 */}
      <LitSearchPanel litSearch={reasoning.litSearch} />
    </div>
  )
}

// ====== 协议步骤行（展开后的详细步骤） ======
function ProtocolStep({ step, index }: { step: ReasoningStep; index: number }) {
  const isActive = step.status === "active"
  const isDone = step.status === "done"
  const isPending = step.status === "pending"

  return (
    <div className="flex items-start gap-2.5">
      <span
        className={`text-caption-xs font-mono font-bold w-5 flex-shrink-0 mt-0.5 ${
          isPending ? "text-ink-4" : isActive ? "text-brand-blue-bright-500" : "text-brand-blue-600"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4
            className={`text-body-sm font-semibold tracking-tight ${
              isPending ? "text-ink-3" : "text-ink-1"
            }`}
          >
            {step.title}
          </h4>
          {isActive && (
            <span
              className="text-caption-xs font-mono font-bold text-brand-blue-bright-500 px-1.5 py-[1px] rounded"
              style={{
                background: "rgba(66,150,240,0.10)",
                border: "1px solid rgba(66,150,240,0.22)",
              }}
            >
              进行中
            </span>
          )}
          {isDone && (
            <Check className="w-3 h-3 text-brand-blue-bright-500" strokeWidth={3} />
          )}
        </div>
        {step.detail && !isPending && (
          <p
            className={`text-caption leading-relaxed mt-0.5 ${
              isActive ? "text-brand-blue-600" : "text-ink-2"
            }`}
            style={{
              fontFamily:
                step.id === "expand" || step.id === "parse"
                  ? "var(--font-mono, ui-monospace, monospace)"
                  : undefined,
            }}
          >
            {step.detail}
          </p>
        )}
      </div>
    </div>
  )
}

// ====== 文献检索面板（核心仪式感） ======
function LitSearchPanel({ litSearch }: { litSearch: LitSearch }) {
  const active = litSearch.status === "searching"
  const progress = Math.min((litSearch.scanned / 1834) * 100, 100)

  return (
    <div
      className="relative rounded-md overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(238,245,254,0.92) 0%, rgba(244,248,253,0.85) 100%)",
        border: "1px solid rgba(66,150,240,0.22)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 1px 3px rgba(66,150,240,0.06)",
      }}
    >
      {/* 网格背景 */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      {/* 扫描线（仅检索中） */}
      {active && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className="absolute inset-y-0 w-[35%] scan-line"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(66,150,240,0.20) 50%, transparent 100%)",
            }}
          />
        </div>
      )}

      {/* 头条：目标文献检索 */}
      <div className="relative px-3 pt-2.5 pb-2 flex items-center gap-2 border-b border-[rgba(66,150,240,0.14)]">
        <ScanSearch className="w-3.5 h-3.5 text-brand-blue-600" strokeWidth={2.4} />
        <span className="text-caption font-bold text-ink-1 tracking-tight">目标文献检索</span>
        <span className="text-caption-xs text-ink-2 font-mono tracking-wider ml-0.5">TARGETED · LITERATURE</span>
        <div className="ml-auto flex items-center gap-1">
          {active ? (
            <>
              <div
                className="w-1.5 h-1.5 rounded-full live-dot"
                style={{ background: "#4296F0" }}
              />
              <span className="text-caption-xs font-mono font-bold text-brand-blue-bright-500 tracking-widest">
                LIVE
              </span>
            </>
          ) : (
            <span
              className="text-caption-xs font-mono font-bold text-white tracking-wider px-1.5 py-[1px] rounded"
              style={{ background: "linear-gradient(135deg, #1E5BC6 0%, #4296F0 100%)" }}
            >
              DONE
            </span>
          )}
        </div>
      </div>

      {/* 数据库 + 关键词等参数 */}
      <div className="relative p-3 space-y-2.5">
        {/* 数据库行 */}
        <SpecRow label="数据源">
          <div className="flex flex-wrap gap-1">
            {litSearch.databases.map((db) => (
              <span
                key={db}
                className="text-caption-xs font-semibold text-brand-blue-600 px-1.5 py-0.5 rounded-xs font-mono tracking-tight"
                style={{
                  background: "rgba(255,255,255,0.92)",
                  border: "1px solid rgba(66,150,240,0.28)",
                }}
              >
                {db}
              </span>
            ))}
          </div>
        </SpecRow>

        {/* 查询字符串（实时构建） */}
        {litSearch.query && (
          <SpecRow label="查询式">
            <div
              className="text-caption-xs font-mono leading-relaxed text-brand-blue-600 px-2 py-1.5 rounded-xs break-all"
              style={{
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(66,150,240,0.18)",
              }}
            >
              <span className="text-ink-2 mr-1">$</span>
              {litSearch.query}
              {active && (
                <span className="inline-block w-1.5 h-2.5 bg-brand-blue-bright-500 ml-0.5 align-middle animate-pulse" />
              )}
            </div>
          </SpecRow>
        )}

        {/* 关键词 */}
        <SpecRow label="关键词">
          <div className="flex flex-wrap gap-1">
            {litSearch.keywords.map((k) => (
              <span
                key={k}
                className="text-caption-xs text-ink-2 px-1.5 py-0.5 rounded-xs"
                style={{
                  background: "rgba(255,255,255,0.7)",
                  border: "1px solid rgba(200,212,229,0.7)",
                }}
              >
                {k}
              </span>
            ))}
          </div>
        </SpecRow>

        {/* 筛选条件 */}
        <div className="flex items-center gap-3 text-caption-xs pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-ink-2">年份</span>
            <span className="text-ink-1 font-mono font-semibold">{litSearch.yearRange}</span>
          </div>
          <div className="w-px h-3 bg-line-strong" />
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <span className="text-ink-2 flex-shrink-0">证据等级</span>
            <span className="text-ink-1 font-medium truncate">
              {litSearch.evidenceLevels.join(" · ")}
            </span>
          </div>
        </div>

        {/* 大号读数：扫描 / 命中 */}
        <div
          className="mt-2 grid grid-cols-2 gap-2 pt-2.5"
          style={{ borderTop: "1px dashed rgba(66,150,240,0.18)" }}
        >
          <ReadoutBox label="已扫描" value={litSearch.scanned.toLocaleString()} suffix="篇" />
          <ReadoutBox
            label="高相关命中"
            value={String(litSearch.relevant)}
            suffix="篇"
            highlight
          />
        </div>

        {/* 进度条 */}
        <div className="pt-1">
          <div
            className="h-1 rounded-full overflow-hidden relative"
            style={{ background: "rgba(200,212,229,0.45)" }}
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${progress}%`,
                background: active
                  ? "linear-gradient(90deg, #4296F0 0%, #6BB5FF 100%)"
                  : "linear-gradient(90deg, #1E5BC6 0%, #4296F0 100%)",
                boxShadow: "0 0 6px rgba(66,150,240,0.5)",
              }}
            />
          </div>
          <div className="flex items-center justify-between mt-1.5 text-caption-xs font-mono">
            <span className="text-ink-2">
              进度{" "}
              <span className="text-ink-1 font-semibold">
                {progress.toFixed(0)}%
              </span>
            </span>
            <span className={`font-semibold ${active ? "text-brand-blue-bright-500" : "text-ink-2"}`}>
              {active ? "正在精确匹配…" : "检索协议执行完毕"}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function SpecRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <div className="text-caption-xs font-mono text-ink-2 flex-shrink-0 pt-0.5 w-[42px] tracking-wide">
        {label}
      </div>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  )
}

function ReadoutBox({
  label,
  value,
  suffix,
  highlight = false,
}: {
  label: string
  value: string
  suffix?: string
  highlight?: boolean
}) {
  return (
    <div
      className="rounded-sm px-2.5 py-2"
      style={{
        background: highlight ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.65)",
        border: highlight
          ? "1px solid rgba(66,150,240,0.32)"
          : "1px solid rgba(200,212,229,0.7)",
        boxShadow: highlight ? "0 1px 3px rgba(66,150,240,0.12)" : "none",
      }}
    >
      <div className="text-caption-xs text-ink-2 font-medium tracking-wide">{label}</div>
      <div className="flex items-baseline gap-1 mt-0.5">
        <span
          className={`text-title font-bold font-mono tabular-nums tracking-tight leading-none ${
            highlight ? "text-brand-blue-600" : "text-ink-1"
          }`}
        >
          {value}
        </span>
        {suffix && (
          <span className="text-caption-xs text-ink-2 font-medium">{suffix}</span>
        )}
      </div>
    </div>
  )
}

// ====== 引用文献块 ======
function CitationsBlock({ citations }: { citations: Citation[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-3 pt-3 border-t border-dashed border-line-soft">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-1.5 active:opacity-70"
      >
        <Quote className="w-3 h-3 text-brand-blue-600" strokeWidth={2.5} />
        <span className="text-caption font-semibold text-brand-blue-600">
          引用文献 · {citations.length}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-ink-2 ml-auto transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          strokeWidth={2.5}
        />
      </button>
      {open && (
        <div className="mt-2 space-y-2 animate-fadeUp">
          {citations.map((c, i) => (
            <div
              key={c.id}
              className="rounded-sm p-2.5 flex gap-2.5"
              style={{
                background: "rgba(238,245,254,0.5)",
                border: "1px solid rgba(66,150,240,0.12)",
              }}
            >
              <div className="text-caption-xs font-mono font-semibold text-brand-blue-bright-500 flex-shrink-0 mt-[1px]">
                [{i + 1}]
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-body-sm font-medium text-ink-1 leading-snug">{c.title}</p>
                <div className="flex items-center gap-1.5 mt-1 text-caption-xs text-ink-2 font-mono">
                  <span className="font-medium">{c.source}</span>
                  <span>·</span>
                  <span>{c.year}</span>
                  <span>·</span>
                  <span
                    className="px-1 py-[1px] rounded text-brand-blue-600"
                    style={{
                      background: "rgba(66,150,240,0.10)",
                      border: "1px solid rgba(66,150,240,0.18)",
                    }}
                  >
                    {c.level}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
