"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Bell,
  X,
} from "lucide-react"

// ===========================================================
// 健康管家 · 主页 (Hub)
// -----------------------------------------------------------
// 用户旅程：底 tab → Hub 主页 → 选择服务场景 → 进入带上下文的对话
// 三大入口：报告解读 / 肠道管家 / 症状自查（按身体部位选）
// ===========================================================

type BodyPart = {
  id: string
  name: string
  color: string
  bg: string
}

const bodyParts: BodyPart[] = [
  { id: "head", name: "头颈", color: "#3F8CF7", bg: "#EAF2FE" },
  { id: "chest", name: "胸部", color: "#FF6B8A", bg: "#FFEAEF" },
  { id: "belly", name: "腹部", color: "var(--color-accent-warm-500)", bg: "var(--color-accent-warm-100)" },
  { id: "back", name: "腰背", color: "#7C5CFF", bg: "#EFEAFE" },
  { id: "limb", name: "四肢", color: "#1F9D55", bg: "#E6F4EC" },
  { id: "skin", name: "皮肤", color: "#E8794C", bg: "#FCEBE0" },
  { id: "private", name: "私处", color: "var(--color-ink-2)", bg: "#EEF1F6" },
  { id: "whole", name: "全身", color: "#3DD3E0", bg: "#E2F8FB" },
]

export default function StewardHubPage() {
  const router = useRouter()
  const [partSheetOpen, setPartSheetOpen] = useState(false)

  const goReport = () => router.push("/research-chat?topic=report")
  const goSymptom = (partId: string) =>
    router.push(`/research-chat?topic=symptom&part=${partId}`)

  return (
    <div className="min-h-screen max-w-md mx-auto relative antialiased pb-10 bg-line-soft">
      {/* 顶部状态栏 */}
      <div className="px-5 pt-3 pb-2">
        <div className="flex items-center justify-between">
          <span className="text-body-lg font-semibold text-ink-1">9:41</span>
          <div className="flex items-center gap-0.5">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </div>
      </div>

      {/* 导航条 */}
      <div className="px-4 pt-1 pb-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform">
            <ArrowLeft className="w-[18px] h-[18px] text-ink-1" strokeWidth={2.2} />
          </Link>
          <div className="text-title font-bold text-ink-1">健康管家</div>
          <button className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center active:scale-95 transition-transform relative">
            <Bell className="w-4 h-4 text-ink-1" strokeWidth={2} />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[var(--color-accent-warm-600)] border-[1.5px] border-white" />
          </button>
        </div>
      </div>

      {/* AI 今日简报 */}
      <div className="px-3">
        <div
          className="rounded-xl p-4 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #4296F0 0%, #5BA8F4 45%, #6366F1 100%)",
            boxShadow: "var(--shadow-brand-glow)",
          }}
        >
          {/* 装饰光斑 */}
          <div
            className="absolute -top-8 -right-8 w-[150px] h-[150px] rounded-full opacity-30"
            style={{ background: "radial-gradient(circle, #3DD3E0 0%, transparent 70%)" }}
          />
          <div
            className="absolute -bottom-12 -left-10 w-[140px] h-[140px] rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #FFFFFF 0%, transparent 70%)" }}
          />

          <div className="relative">
            {/* 头像 + 问候 */}
            <div className="flex items-center gap-2.5">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FFFFFF 0%, #E8F4FF 100%)",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <PulseHeartMini />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-body-sm text-white/85">嗨，下午好</span>
                  <span className="text-caption-xs px-1.5 py-[1px] rounded-full bg-white/22 text-white font-medium leading-none backdrop-blur-sm">
                    <Sparkles className="w-2 h-2 inline mr-0.5 -mt-[1px]" />
                    AI 在线
                  </span>
                </div>
                <div className="text-title font-bold text-white leading-tight mt-0.5">
                  今日健康简报
                </div>
              </div>
            </div>

            {/* 洞察文案 */}
            <div className="mt-3 text-body-sm text-white/95 leading-relaxed">
              你的肠道方案进入<span className="font-bold text-white">第 14 天</span>，
              <span className="font-bold text-white">双歧杆菌</span>趋势良好。
              今日建议补充膳食纤维 20g。
            </div>

            {/* 快速继续 */}
            <button className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/22 backdrop-blur-sm text-white text-caption font-medium active:bg-white/30 transition-colors">
              继续昨日对话
              <ChevronRight className="w-3 h-3" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>

      {/* 三大服务入口 - 标题 */}
      <div className="px-4 pt-5 pb-2 flex items-center justify-between">
        <div className="text-body font-bold text-ink-1">为你提供</div>
        <span className="text-caption text-ink-3">3 项服务</span>
      </div>

      {/* 服务卡 1：报告解读 */}
      <div className="px-3">
        <button
          onClick={goReport}
          className="w-full bg-white rounded-lg p-3.5 flex items-center gap-3 active:scale-[0.99] transition-transform shadow-sm"
        >
          <div
            className="w-[52px] h-[52px] rounded-md shrink-0 flex items-center justify-center relative"
            style={{
              background: "linear-gradient(135deg, #EAF2FE 0%, #DFEEFC 100%)",
            }}
          >
            <ReportSvg />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-body-lg font-bold text-ink-1">报告解读</span>
              <span className="text-caption-xs px-1.5 py-[1px] rounded bg-[var(--color-accent-warm-100)] text-[var(--color-accent-warm-500)] font-bold leading-none">
                热门
              </span>
            </div>
            <div className="text-caption text-ink-3 mt-1 leading-tight">
              上传体检 / 16S / 血检报告，AI 拆解每个指标
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              <Chip>体检报告</Chip>
              <Chip>血常规</Chip>
              <Chip>16S 菌群</Chip>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-ink-4 shrink-0" strokeWidth={2.4} />
        </button>
      </div>

      {/* 服务卡 2：肠道管家 */}
      <div className="px-3 mt-2.5">
        <Link
          href="/vaccine"
          className="block w-full rounded-lg p-3.5 active:scale-[0.99] transition-transform relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent-warm-50) 0%, var(--color-accent-warm-50) 60%, var(--color-accent-warm-50) 100%)",
            boxShadow: "var(--shadow-xs)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-[52px] h-[52px] rounded-md shrink-0 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #FFFFFF 0%, var(--color-accent-warm-50) 100%)",
                boxShadow: "var(--shadow-warm-glow)",
              }}
            >
              <GutSvg />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-body-lg font-bold text-ink-1">肠道管家</span>
                <span className="text-caption-xs px-1.5 py-[1px] rounded bg-[var(--color-accent-warm-500)] text-white font-bold leading-none">
                  调理中
                </span>
              </div>
              <div className="text-caption text-ink-2 mt-1 leading-tight">
                查看你的菌群方案进度，AI 跟踪每日效果
              </div>
              {/* 进度条 */}
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1 rounded-full bg-white/70 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "46.7%",
                      background: "linear-gradient(90deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)",
                    }}
                  />
                </div>
                <span className="text-caption-xs text-[var(--color-accent-warm-500)] font-bold leading-none whitespace-nowrap">
                  14 / 30 天
                </span>
              </div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--color-accent-warm-500)] shrink-0" strokeWidth={2.4} />
          </div>
        </Link>
      </div>

      {/* 服务卡 3：症状自查 */}
      <div className="px-3 mt-2.5">
        <button
          onClick={() => setPartSheetOpen(true)}
          className="w-full bg-white rounded-lg p-3.5 flex items-center gap-3 active:scale-[0.99] transition-transform shadow-sm"
        >
          <div
            className="w-[52px] h-[52px] rounded-md shrink-0 flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #E2F8FB 0%, #D7F2F6 100%)",
            }}
          >
            <SymptomSvg />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-body-lg font-bold text-ink-1">症状自查</span>
              <span className="text-caption-xs px-1.5 py-[1px] rounded bg-brand-green-50 text-accent-teal-500 font-bold leading-none">
                按部位
              </span>
            </div>
            <div className="text-caption text-ink-3 mt-1 leading-tight">
              按身体部位选择，AI 引导追问后给出建议
            </div>
            <div className="mt-1.5 flex items-center gap-1">
              <Chip>头痛</Chip>
              <Chip>腹胀</Chip>
              <Chip>皮疹</Chip>
              <Chip>+5</Chip>
            </div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-ink-4 shrink-0" strokeWidth={2.4} />
        </button>
      </div>

      {/* 最近对话 */}
      <div className="px-4 pt-5 pb-2 flex items-center justify-between">
        <div className="text-body font-bold text-ink-1">最近对话</div>
        <button className="text-caption text-ink-3 flex items-center">
          全部
          <ChevronRight className="w-[11px] h-[11px] ml-0.5" strokeWidth={2.2} />
        </button>
      </div>
      <div className="px-3 space-y-2">
        {[
          {
            tag: "报告解读",
            tagColor: "#3F8CF7",
            tagBg: "#EAF2FE",
            title: "我的甲功五项里 TSH 偏高，需要复查吗？",
            time: "昨天 21:30",
            preview: "TSH 6.8 mIU/L 属轻度升高，建议 4 周后复查...",
          },
          {
            tag: "肠道管家",
            tagColor: "var(--color-accent-warm-500)",
            tagBg: "var(--color-accent-warm-100)",
            title: "吃了 BB-12 一周还是腹胀怎么办",
            time: "3 天前",
            preview: "腹胀可能与适应期有关，可减半剂量观察...",
          },
        ].map((c, i) => (
          <button
            key={i}
            onClick={goReport}
            className="w-full bg-white rounded-md px-3.5 py-2.5 text-left active:scale-[0.99] transition-transform shadow-xs"
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-caption-xs px-1.5 py-[1px] rounded font-medium leading-none"
                style={{ color: c.tagColor, background: c.tagBg }}
              >
                {c.tag}
              </span>
              <span className="text-caption-xs text-ink-3 leading-none">{c.time}</span>
            </div>
            <div className="text-body font-medium text-ink-1 leading-tight truncate">
              {c.title}
            </div>
            <div className="text-caption text-ink-3 mt-1 leading-tight truncate">
              {c.preview}
            </div>
          </button>
        ))}
      </div>

      {/* 高频问题 */}
      <div className="px-4 pt-5 pb-2 flex items-center justify-between">
        <div className="text-body font-bold text-ink-1">大家在问</div>
      </div>
      <div className="px-3 flex flex-wrap gap-2">
        {[
          "饭后犯困是低血糖吗",
          "肠胃不好怎么调理",
          "甲状腺结节 4 类要紧吗",
          "孕妇感冒能吃布洛芬吗",
          "成人疫苗哪些必打",
        ].map((q) => (
          <button
            key={q}
            onClick={goReport}
            className="px-3 py-1.5 rounded-full bg-white text-caption text-ink-2 active:bg-brand-blue-50 transition-colors shadow-xs"
          >
            {q}
          </button>
        ))}
      </div>

      {/* 症状自查 - 部位选择 bottom sheet */}
      {partSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40"
          onClick={() => setPartSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white rounded-t-2xl pb-6 animate-[slideUp_0.25s_ease-out]"
            style={{
              animation: "slideUp 0.25s ease-out",
            }}
          >
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 rounded-full bg-line-strong" />
            </div>
            <div className="px-5 pt-2 pb-3 flex items-center justify-between">
              <div>
                <div className="text-title font-bold text-ink-1">哪里不舒服？</div>
                <div className="text-caption text-ink-3 mt-0.5">
                  选择部位 · AI 将引导你逐步描述症状
                </div>
              </div>
              <button
                onClick={() => setPartSheetOpen(false)}
                className="w-7 h-7 rounded-full bg-line-soft flex items-center justify-center active:bg-line-soft"
              >
                <X className="w-3.5 h-3.5 text-ink-2" strokeWidth={2.2} />
              </button>
            </div>

            <div className="px-4">
              <div className="grid grid-cols-4 gap-2">
                {bodyParts.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setPartSheetOpen(false)
                      goSymptom(p.id)
                    }}
                    className="flex flex-col items-center gap-1.5 py-3 rounded-md active:scale-95 transition-transform"
                    style={{ background: p.bg }}
                  >
                    <BodyPartIcon part={p.id} color={p.color} />
                    <span className="text-caption font-medium text-ink-1 leading-none">
                      {p.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-start gap-2 px-1">
                <svg viewBox="0 0 14 14" className="w-3 h-3 mt-0.5 shrink-0" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="#3F8CF7" strokeWidth="1.4" />
                  <path d="M7 4 V7.5 M7 10 V10.2" stroke="#3F8CF7" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                <div className="text-caption text-ink-3 leading-relaxed">
                  仅作健康建议参考，不能替代医生诊断。紧急情况请立即拨打 120。
                </div>
              </div>
            </div>
          </div>

          <style jsx>{`
            @keyframes slideUp {
              from {
                transform: translateY(100%);
              }
              to {
                transform: translateY(0);
              }
            }
          `}</style>
        </div>
      )}
    </div>
  )
}

// ============== 子组件 ==============

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-caption-xs px-1.5 py-0.5 rounded bg-line-soft text-ink-3 leading-none">
      {children}
    </span>
  )
}

function PulseHeartMini() {
  return (
    <svg viewBox="0 0 28 28" className="w-[22px] h-[22px]" fill="none">
      <path
        d="M14 22 C7 16, 4 12, 4 9 C4 6.5, 6 5, 8.5 5 C10.5 5, 12.5 6, 14 8 C15.5 6, 17.5 5, 19.5 5 C22 5, 24 6.5, 24 9 C24 12, 21 16, 14 22 Z"
        fill="#4296F0"
        opacity="0.18"
      />
      <path
        d="M5 14 L9 14 L10.5 11 L13 17 L15.5 10 L17 14 L23 14"
        stroke="#4296F0"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ReportSvg() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
      <rect
        x="7"
        y="4"
        width="18"
        height="24"
        rx="2.5"
        fill="white"
        stroke="#3F8CF7"
        strokeWidth="1.6"
      />
      <line x1="10.5" y1="10" x2="21.5" y2="10" stroke="#3F8CF7" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="10.5" y1="14" x2="18" y2="14" stroke="#3F8CF7" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <line x1="10.5" y1="18" x2="19" y2="18" stroke="#3F8CF7" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      {/* 放大镜 */}
      <circle cx="22" cy="22" r="4.5" fill="white" stroke="var(--color-accent-warm-500)" strokeWidth="1.6" />
      <line x1="25.5" y1="25.5" x2="28" y2="28" stroke="var(--color-accent-warm-500)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 22 L21.5 22 L22 21 L22.5 23 L23 22 L24 22" stroke="var(--color-accent-warm-500)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function GutSvg() {
  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
      <defs>
        <linearGradient id="gut-hub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--color-accent-warm-500)" />
          <stop offset="1" stopColor="var(--color-accent-warm-400)" />
        </linearGradient>
      </defs>
      <path
        d="M11 5 Q14 4, 16 6 Q18 8, 16.5 11 Q15 14, 17 16 Q19 18, 17 21 Q15 24, 17 26 Q19 28, 22 27"
        stroke="url(#gut-hub)"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="11" cy="5" r="2" fill="var(--color-accent-warm-500)" />
      <circle cx="22" cy="27" r="2" fill="var(--color-accent-warm-400)" />
      <circle cx="20" cy="11" r="1.4" fill="var(--color-accent-warm-500)" opacity="0.7" />
      <circle cx="11" cy="19" r="1.4" fill="var(--color-accent-warm-400)" opacity="0.7" />
    </svg>
  )
}

function SymptomSvg() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="w-7 h-7"
      fill="none"
      // 通过父级 color 把诊断青色注入 SVG，子元素统一 currentColor，避免硬编码 hex
      style={{ color: "var(--color-accent-teal-500)" }}
    >
      {/* 人形 */}
      <circle cx="16" cy="8" r="3.2" fill="currentColor" />
      <path
        d="M11 14 Q11 12, 16 12 Q21 12, 21 14 L21 22 Q21 23, 20 23 L18 23 L18 27 Q18 28, 17 28 L15 28 Q14 28, 14 27 L14 23 L12 23 Q11 23, 11 22 Z"
        fill="currentColor"
        opacity="0.4"
      />
      <path
        d="M11 14 Q11 12, 16 12 Q21 12, 21 14 L21 22 Q21 23, 20 23 L18 23 L18 27 Q18 28, 17 28 L15 28 Q14 28, 14 27 L14 23 L12 23 Q11 23, 11 22 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
      {/* 红点 - 不适部位 */}
      <circle cx="20.5" cy="17" r="2.2" fill="#FF6B8A" />
      <circle cx="20.5" cy="17" r="3.5" stroke="#FF6B8A" strokeWidth="1" fill="none" opacity="0.5" />
    </svg>
  )
}

function BodyPartIcon({ part, color }: { part: string; color: string }) {
  const common = { stroke: color, strokeWidth: 1.6, fill: "none" as const, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  switch (part) {
    case "head":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <circle cx="14" cy="11" r="6" {...common} />
          <path d="M11 20 L11 23 L17 23 L17 20" {...common} />
        </svg>
      )
    case "chest":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <path d="M14 22 C7 16, 5 12, 5 9 C5 7, 7 5.5, 9 5.5 C11 5.5, 13 7, 14 9 C15 7, 17 5.5, 19 5.5 C21 5.5, 23 7, 23 9 C23 12, 21 16, 14 22 Z" {...common} />
        </svg>
      )
    case "belly":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <ellipse cx="14" cy="15" rx="8" ry="9" {...common} />
          <circle cx="14" cy="15" r="1.4" fill={color} />
        </svg>
      )
    case "back":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <rect x="11" y="4" width="6" height="20" rx="1.5" {...common} />
          {[7, 10, 13, 16, 19].map((y) => (
            <line key={y} x1="11" y1={y} x2="17" y2={y} {...common} />
          ))}
        </svg>
      )
    case "limb":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <path d="M9 4 L9 13 L6 24 M19 4 L19 13 L22 24" {...common} />
          <circle cx="9" cy="4" r="1.5" fill={color} />
          <circle cx="19" cy="4" r="1.5" fill={color} />
        </svg>
      )
    case "skin":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <rect x="5" y="5" width="18" height="18" rx="3" {...common} />
          <circle cx="10" cy="11" r="1.4" fill={color} />
          <circle cx="17" cy="14" r="1.4" fill={color} />
          <circle cx="12" cy="18" r="1.4" fill={color} />
          <circle cx="19" cy="19" r="1.4" fill={color} />
        </svg>
      )
    case "private":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <path d="M14 5 L14 18 M9 11 Q14 18, 19 11" {...common} />
          <circle cx="14" cy="22" r="1.6" fill={color} />
        </svg>
      )
    case "whole":
      return (
        <svg viewBox="0 0 28 28" className="w-7 h-7" fill="none">
          <circle cx="14" cy="6" r="2.5" {...common} />
          <path d="M9 12 L19 12 L18 18 L17 24 L15 24 L15 18 L13 18 L13 24 L11 24 L10 18 Z" {...common} />
        </svg>
      )
    default:
      return null
  }
}

// 顶部状态栏 icons
function SignalIcon() {
  return (
    <svg viewBox="0 0 17 12" className="w-[17px] h-3" fill="none">
      <rect x="0" y="8" width="3" height="4" rx="0.5" fill="var(--color-ink-1)" />
      <rect x="4.5" y="6" width="3" height="6" rx="0.5" fill="var(--color-ink-1)" />
      <rect x="9" y="3" width="3" height="9" rx="0.5" fill="var(--color-ink-1)" />
      <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill="var(--color-ink-1)" />
    </svg>
  )
}
function WifiIcon() {
  return (
    <svg viewBox="0 0 16 12" className="w-[15px] h-[11px] ml-1" fill="none">
      <path d="M8 2 C4.5 2, 1.5 3.5, 0 5 L1 6 C2 5, 5 3.5, 8 3.5 C11 3.5, 14 5, 15 6 L16 5 C14.5 3.5, 11.5 2, 8 2 Z" fill="var(--color-ink-1)" />
      <path d="M8 5 C5.5 5, 3.5 6, 2.5 7 L3.5 8 C4.5 7, 6 6.5, 8 6.5 C10 6.5, 11.5 7, 12.5 8 L13.5 7 C12.5 6, 10.5 5, 8 5 Z" fill="var(--color-ink-1)" />
      <path d="M8 8 C6.5 8, 5.5 8.5, 5 9 L8 12 L11 9 C10.5 8.5, 9.5 8, 8 8 Z" fill="var(--color-ink-1)" />
    </svg>
  )
}
function BatteryIcon() {
  return (
    <svg viewBox="0 0 27 12" className="w-[26px] h-[11px] ml-1" fill="none">
      <rect x="0.5" y="0.5" width="22" height="11" rx="2.5" stroke="var(--color-ink-1)" strokeWidth="1" />
      <rect x="2" y="2" width="19" height="8" rx="1.5" fill="var(--color-ink-1)" />
      <rect x="24" y="4" width="2" height="4" rx="1" fill="var(--color-ink-1)" />
    </svg>
  )
}
