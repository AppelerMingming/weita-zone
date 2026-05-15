"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Clock,
  Sparkles,
  CalendarDays,
  Bell,
  Info,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

// 今日服用计划 — 详情页本地状态
const initialPlan = [
  {
    id: "bb12",
    time: "早 · 07:30",
    period: "早",
    name: "动物双歧杆菌 BB-12",
    short: "BB-12",
    dose: "50 亿 CFU",
    tag: "1 袋",
    color: "var(--color-brand-blue-500)",
    taken: true,
    note: "随早餐温水送服，避免与抗生素同服",
    benefit: "肠道屏障",
  },
  {
    id: "fos",
    time: "中 · 12:30",
    period: "中",
    name: "益生元 FOS",
    short: "FOS",
    dose: "5 g",
    tag: "1 条",
    color: "var(--color-accent-highlight-600)",
    taken: true,
    note: "与午餐同时冲服，可加入酸奶或牛奶",
    benefit: "菌群养料",
  },
  {
    id: "lgg",
    time: "晚 · 20:00",
    period: "晚",
    name: "鼠李糖乳杆菌 LGG",
    short: "LGG",
    dose: "30 亿 CFU",
    tag: "1 袋",
    color: "var(--color-brand-green-500)",
    taken: false,
    note: "晚餐后 30 分钟服用效果最佳",
    benefit: "免疫调节",
  },
]

// 最近 7 日打卡（mock）
const weekHistory = [
  { day: "周一", date: 7, ratio: 1 },
  { day: "周二", date: 8, ratio: 1 },
  { day: "周三", date: 9, ratio: 1 },
  { day: "周四", date: 10, ratio: 2 / 3 },
  { day: "周五", date: 11, ratio: 1 },
  { day: "周六", date: 12, ratio: 1 },
  { day: "今日", date: 14, ratio: 2 / 3, today: true },
]

const tips = [
  {
    icon: "time",
    title: "服用时机",
    desc: "益生菌建议餐后 30 分钟服用，避开过烫液体",
  },
  {
    icon: "store",
    title: "保存要求",
    desc: "未拆封 2~8℃ 冷藏，拆封后请尽快服用",
  },
  {
    icon: "warn",
    title: "用药提示",
    desc: "如正在服用抗生素，请间隔至少 2 小时",
  },
]

export default function TodayPlanPage() {
  const [plan, setPlan] = useState(initialPlan)
  const takenCount = plan.filter((p) => p.taken).length
  const totalCount = plan.length
  const progress = takenCount / totalCount

  const togglePlan = (id: string) => {
    setPlan((prev) =>
      prev.map((p) => (p.id === id ? { ...p, taken: !p.taken } : p)),
    )
  }

  return (
    <div className="min-h-screen tencent-health-bg max-w-md mx-auto relative antialiased pb-10">
      {/* 顶部导航 */}
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <Link
          href="/"
          className="w-[34px] h-[34px] rounded-full bg-white/80 flex items-center justify-center shadow-sm active:opacity-70"
          aria-label="返回首页"
        >
          <ArrowLeft className="w-[17px] h-[17px] text-ink-1" strokeWidth={2} />
        </Link>
        <div className="flex flex-col items-center">
          <span className="text-title font-bold text-ink-1 tracking-tight leading-none">
            今日服用计划
          </span>
          <span className="text-caption-xs text-ink-3 mt-1 leading-none">
            5 月 14 日 · 周三 · 第 14/30 天
          </span>
        </div>
        <button
          className="w-[34px] h-[34px] rounded-full bg-white/80 flex items-center justify-center shadow-sm active:opacity-70"
          aria-label="提醒设置"
        >
          <Bell className="w-4 h-4 text-ink-1" strokeWidth={2} />
        </button>
      </div>

      {/* 进度 Hero */}
      <div className="px-3 mt-2">
        <div
          className="rounded-xl px-4 py-4 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #1B5FCC 0%, #2B7BE0 50%, #3E91EC 100%)",
            boxShadow:
              "0 12px 28px -8px rgba(31, 107, 217, 0.42), inset 0 1px 0 0 rgba(255,255,255,0.25)",
          }}
        >
          {/* 装饰光晕 */}
          <div
            className="absolute -right-12 -top-12 w-44 h-44 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 65%)",
            }}
          />
          <div
            className="absolute -left-8 -bottom-10 w-36 h-36 rounded-full pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(43,178,138,0.28) 0%, transparent 60%)",
            }}
          />

          <div className="relative z-10 flex items-center gap-4">
            {/* 圆环 */}
            <div className="relative flex-shrink-0">
              <svg viewBox="0 0 80 80" className="w-[88px] h-[88px] -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="6"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="url(#planRingDetail)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 34 * progress} ${2 * Math.PI * 34}`}
                />
                <defs>
                  <linearGradient
                    id="planRingDetail"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="var(--color-accent-highlight-400)" />
                    <stop offset="100%" stopColor="var(--color-brand-green-500)" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className="text-[26px] font-bold text-white leading-none tracking-tight"
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {takenCount}
                </span>
                <span className="text-caption-xs text-white/70 leading-none mt-1">
                  / {totalCount} 项
                </span>
              </div>
            </div>

            {/* 文案 + 状态 */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className="text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none text-white"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                    boxShadow: "var(--shadow-success-glow)",
                  }}
                >
                  进行中
                </span>
                <span className="text-caption-xs text-white/80">连续打卡 13 天</span>
              </div>
              <div className="mt-1.5 text-title font-bold text-white leading-tight tracking-tight">
                {takenCount === totalCount
                  ? "今日已全部完成"
                  : `还有 ${totalCount - takenCount} 项待服用`}
              </div>
              <div className="text-caption text-white/75 mt-1 leading-snug">
                {takenCount === totalCount
                  ? "肠道生态分预计 +2 · 明日继续保持"
                  : "晚餐后 30 分钟服用 LGG 效果最佳"}
              </div>
            </div>
          </div>

          {/* 7 日打卡条 */}
          <div className="relative z-10 mt-3.5 flex items-end justify-between gap-1">
            {weekHistory.map((d) => (
              <div
                key={d.date}
                className="flex flex-col items-center gap-1 flex-1 min-w-0"
              >
                <div
                  className="w-full h-7 rounded-md relative overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.14)",
                    border: d.today
                      ? "1px solid rgba(255,214,107,0.7)"
                      : "1px solid rgba(255,255,255,0.10)",
                  }}
                >
                  <div
                    className="absolute bottom-0 left-0 right-0 rounded-md"
                    style={{
                      height: `${d.ratio * 100}%`,
                      background: d.today
                        ? "linear-gradient(180deg, var(--color-accent-highlight-400) 0%, var(--color-brand-green-500) 100%)"
                        : d.ratio === 1
                          ? "linear-gradient(180deg, #4ED1A5 0%, var(--color-brand-green-500) 100%)"
                          : "linear-gradient(180deg, var(--color-accent-highlight-500) 0%, var(--color-accent-highlight-600) 100%)",
                    }}
                  />
                </div>
                <span
                  className={`text-caption-xs leading-none ${
                    d.today ? "text-[var(--color-accent-highlight-400)] font-bold" : "text-white/70"
                  }`}
                >
                  {d.day}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 章节标题 — 服用列表 */}
      <div className="px-4 mt-5 mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="w-0.5 h-3.5 rounded-full"
            style={{
              background: "linear-gradient(180deg, var(--color-brand-blue-500) 0%, var(--color-brand-green-500) 100%)",
            }}
          />
          <span className="text-body-lg font-bold text-ink-1 tracking-tight leading-none">
            今日 3 项
          </span>
          <span className="text-caption text-ink-3 leading-none">按时间顺序</span>
        </div>
        <Link
          href="/profile"
          className="flex items-center gap-0.5 text-caption text-brand-blue-500 font-medium active:opacity-70"
        >
          调整方案
          <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.5} />
        </Link>
      </div>

      {/* 完整服用项目 */}
      <div className="px-3 space-y-2">
        {plan.map((item, idx) => {
          const firstPending = plan.findIndex((p) => !p.taken)
          const isCurrent = !item.taken && idx === firstPending
          return (
            <div
              key={item.id}
              className="rounded-lg p-3.5 relative overflow-hidden"
              style={{
                background: item.taken
                  ? "linear-gradient(180deg, #FFFFFF 0%, #FAFCFB 100%)"
                  : isCurrent
                    ? `linear-gradient(180deg, #FFFFFF 0%, ${item.color}06 100%)`
                    : "#FFFFFF",
                border: item.taken
                  ? "1px solid rgba(43,178,138,0.18)"
                  : isCurrent
                    ? `1.5px solid ${item.color}55`
                    : "1px solid var(--color-line-soft)",
                boxShadow: isCurrent
                  ? `0 6px 18px -6px ${item.color}40`
                  : "var(--shadow-sm)",
              }}
            >
              <div className="flex items-center gap-3">
                {/* 时间块 */}
                <div
                  className="flex flex-col items-center justify-center w-12 py-2 rounded-md flex-shrink-0"
                  style={{
                    background: item.taken
                      ? "rgba(43,178,138,0.08)"
                      : `${item.color}10`,
                    border: item.taken
                      ? "1px solid rgba(43,178,138,0.16)"
                      : `1px solid ${item.color}22`,
                  }}
                >
                  <span
                    className="text-body-lg font-bold leading-none"
                    style={{ color: item.taken ? "var(--color-brand-green-500)" : item.color }}
                  >
                    {item.period}
                  </span>
                  <span
                    className="text-caption-xs mt-1 leading-none font-medium"
                    style={{ color: item.taken ? "#7AA98F" : "var(--color-ink-3)" }}
                  >
                    {item.time.split(" · ")[1]}
                  </span>
                </div>

                {/* 内容 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-caption-xs font-bold px-1.5 py-0.5 rounded leading-none"
                      style={{
                        background: `${item.color}15`,
                        color: item.color,
                      }}
                    >
                      {item.benefit}
                    </span>
                    <span className="text-caption-xs text-ink-3 font-medium">
                      {item.tag} · {item.dose}
                    </span>
                    {isCurrent && (
                      <span
                        className="text-caption-xs font-bold px-1.5 py-[1px] rounded leading-none text-white flex items-center gap-0.5"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--color-accent-highlight-600) 0%, var(--color-accent-highlight-500) 100%)",
                          boxShadow: "var(--shadow-warm-glow)",
                        }}
                      >
                        <span className="relative flex w-1 h-1">
                          <span className="absolute inset-0 rounded-full bg-white animate-ping opacity-75" />
                          <span className="relative rounded-full w-1 h-1 bg-white" />
                        </span>
                        待服用
                      </span>
                    )}
                  </div>
                  <div
                    className="text-body-lg font-bold tracking-tight mt-1 truncate"
                    style={{
                      color: item.taken ? "var(--color-ink-3)" : "var(--color-ink-1)",
                      textDecoration: item.taken ? "line-through" : "none",
                      textDecorationColor: "#CFD4DB",
                    }}
                  >
                    {item.name}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-caption text-ink-3 leading-snug">
                    <Info className="w-2.5 h-2.5 flex-shrink-0" strokeWidth={2.2} />
                    <span className="truncate">{item.note}</span>
                  </div>
                </div>

                {/* 打卡按钮 */}
                <button
                  onClick={() => togglePlan(item.id)}
                  className="flex-shrink-0 transition-transform active:scale-90"
                  aria-label={item.taken ? "撤销已服用" : "标记已服用"}
                >
                  {item.taken ? (
                    <div
                      className="w-[34px] h-[34px] rounded-full flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)",
                        boxShadow: "var(--shadow-success-glow)",
                      }}
                    >
                      <Check className="w-[18px] h-[18px] text-white" strokeWidth={3} />
                    </div>
                  ) : isCurrent ? (
                    <div
                      className="w-[34px] h-[34px] rounded-full border-[2px] bg-white relative flex items-center justify-center"
                      style={{
                        borderColor: item.color,
                        boxShadow: `0 0 0 4px ${item.color}18`,
                      }}
                    >
                      <span
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{
                          background: item.color,
                          opacity: 0.18,
                        }}
                      />
                      <Check
                        className="w-4 h-4 relative z-10"
                        strokeWidth={3}
                        style={{ color: item.color }}
                      />
                    </div>
                  ) : (
                    <div className="w-[34px] h-[34px] rounded-full border-[1.5px] border-line-strong bg-white" />
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* 智能提醒 */}
      {takenCount < totalCount && (
        <div
          className="mx-3 mt-3 flex items-center gap-2.5 px-3.5 py-3 rounded-md"
          style={{
            background:
              "linear-gradient(90deg, rgba(245,167,66,0.10) 0%, rgba(245,167,66,0.02) 100%)",
            border: "1px solid rgba(245,167,66,0.22)",
          }}
        >
          <div
            className="w-[26px] h-[26px] rounded-full flex items-center justify-center flex-shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent-highlight-600) 0%, var(--color-accent-highlight-500) 100%)",
              boxShadow: "var(--shadow-warm-glow)",
            }}
          >
            <Sparkles
              className="w-3 h-3 text-white"
              strokeWidth={2.4}
              fill="white"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-body-sm font-bold text-accent-warm-text-strong leading-tight">
              智能提醒
            </div>
            <div className="text-caption text-accent-warm-text-medium mt-0.5 leading-snug">
              晚餐后 30 分钟服用 LGG 效果最佳 · 距离最佳时间还有 4 小时
            </div>
          </div>
          <button className="px-2.5 py-1.5 rounded-full text-caption font-bold text-white flex-shrink-0 active:opacity-90 flex items-center gap-0.5"
            style={{
              background: "linear-gradient(135deg, var(--color-accent-highlight-600) 0%, var(--color-accent-highlight-500) 100%)",
              boxShadow: "var(--shadow-warm-glow)",
            }}
          >
            设提醒
          </button>
        </div>
      )}

      {/* 章节标题 — 服用须知 */}
      <div className="px-4 mt-5 mb-2 flex items-center gap-2">
        <span
          className="w-0.5 h-3.5 rounded-full"
          style={{
            background: "linear-gradient(180deg, var(--color-brand-green-500) 0%, var(--color-accent-highlight-600) 100%)",
          }}
        />
        <span className="text-body-lg font-bold text-ink-1 tracking-tight leading-none">
          服用须知
        </span>
      </div>

      {/* 提示卡片 */}
      <div className="px-3 grid grid-cols-3 gap-2">
        {tips.map((t) => (
          <div
            key={t.title}
            className="rounded-md p-3 bg-white"
            style={{
              boxShadow: "var(--shadow-sm)",
              border: "1px solid var(--color-line-soft)",
            }}
          >
            <div
              className="w-7 h-7 rounded-sm flex items-center justify-center mb-2"
              style={{
                background:
                  t.icon === "time"
                    ? "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4296F0 100%)"
                    : t.icon === "store"
                      ? "linear-gradient(135deg, var(--color-brand-green-500) 0%, #4ED1A5 100%)"
                      : "linear-gradient(135deg, var(--color-accent-highlight-600) 0%, var(--color-accent-highlight-500) 100%)",
                boxShadow:
                  t.icon === "time"
                    ? "var(--shadow-brand-glow)"
                    : t.icon === "store"
                      ? "0 3px 8px -2px rgba(43,178,138,0.4)"
                      : "var(--shadow-warm-glow)",
              }}
            >
              {t.icon === "time" && (
                <Clock className="w-[15px] h-[15px] text-white" strokeWidth={2.4} />
              )}
              {t.icon === "store" && (
                <TrendingUp className="w-[15px] h-[15px] text-white" strokeWidth={2.4} />
              )}
              {t.icon === "warn" && (
                <Info className="w-[15px] h-[15px] text-white" strokeWidth={2.4} />
              )}
            </div>
            <div className="text-body-sm font-bold text-ink-1 tracking-tight leading-tight">
              {t.title}
            </div>
            <div className="text-caption-xs text-ink-3 leading-snug mt-1">
              {t.desc}
            </div>
          </div>
        ))}
      </div>

      {/* 历史打卡入口 */}
      <Link href="/profile">
        <div
          className="mx-3 mt-4 mb-2 rounded-lg p-3.5 flex items-center gap-3 cursor-pointer active:opacity-95"
          style={{
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #F4F8FF 100%)",
            border: "1px solid rgba(31,107,217,0.14)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <div
            className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--color-brand-blue-500) 0%, #4296F0 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
          >
            <CalendarDays className="w-[18px] h-[18px] text-white" strokeWidth={2.2} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-body-lg font-bold text-ink-1 tracking-tight leading-tight">
              查看完整打卡日历
            </div>
            <div className="text-caption text-ink-3 mt-0.5 leading-snug">
              30 天方案 · 已坚持 14 天 · 完成率 93%
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-brand-blue-500" strokeWidth={2.4} />
        </div>
      </Link>
    </div>
  )
}
