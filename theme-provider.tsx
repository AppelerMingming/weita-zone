"use client"

import { useState } from "react"
import { ChevronRight, Plus, Settings, Bell } from "lucide-react"
import Link from "next/link"

// 健康档案 Tab
const archiveTabs = [
  { key: "archive", label: "健康档案", icon: "archive" },
  { key: "insurance", label: "医疗保障", icon: "shield" },
  { key: "test", label: "健康测评", icon: "test" },
  { key: "report", label: "运动周报", icon: "report" },
]

// 我的订单
const orderItems = [
  { title: "医生咨询", icon: "doctor" },
  { title: "挂号", icon: "registration" },
  { title: "体检", icon: "checkup" },
  { title: "疫苗", icon: "vaccine" },
  { title: "购药", icon: "medicine" },
]

// 家人成员
const familyMembers = [
  { name: "本人", role: "主账号", color: "#3F8CF7" },
  { name: "妈妈", role: "已绑定", color: "#FF7AA8" },
  { name: "爸爸", role: "已绑定", color: "#5CB8A8" },
]

// 健康指标快捷
const quickMetrics = [
  {
    key: "steps",
    label: "今日步数",
    value: "--",
    unit: "步",
    cta: "去授权",
    accent: "#3F8CF7",
    bg: "#EAF2FE",
    iconType: "steps",
  },
  {
    key: "bmi",
    label: "体重指数",
    value: "--",
    unit: "BMI",
    cta: "去测算",
    accent: "#5CB8A8",
    bg: "#E7F4F0",
    iconType: "bmi",
  },
  {
    key: "indicator",
    label: "健康指标",
    value: "--",
    unit: "项",
    cta: "去分析",
    accent: "#F5994E",
    bg: "#FCEFE0",
    iconType: "indicator",
  },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [selectedTab, setSelectedTab] = useState("archive")

  const healthScore = 78

  return (
    <div className="min-h-screen tencent-health-bg max-w-md mx-auto relative antialiased pb-24">
      {/* 顶部紧凑信息栏 */}
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          {/* 头像 */}
          <div className="relative shrink-0">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #B8D4FF 0%, #C9A6FF 100%)",
              }}
            >
              <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-ink-4" fill="currentColor">
                  <circle cx="12" cy="9" r="3.5" />
                  <path d="M5 21c0-3.5 3-6 7-6s7 2.5 7 6" />
                </svg>
              </div>
            </div>
            {/* Beta 角标 */}
            <span
              className="absolute -bottom-0.5 -right-1 text-caption-xs text-white font-semibold px-1.5 py-[1px] rounded-full leading-none"
              style={{ background: "linear-gradient(90deg, #FF7AA8 0%, #C9A6FF 100%)" }}
            >
              Beta
            </span>
          </div>

          {/* 名字与问候 */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-title font-bold text-ink-1 leading-none">本人</span>
              <ChevronRight className="w-3.5 h-3.5 text-ink-3" strokeWidth={2.2} />
            </div>
            <div className="text-body-sm text-ink-3 mt-1 leading-tight">资料管理 · 健康档案</div>
          </div>

          {/* 操作按钮 */}
          <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
            <Bell className="w-[18px] h-[18px] text-ink-1" strokeWidth={2} />
          </button>
          <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
            <Settings className="w-[18px] h-[18px] text-ink-1" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* 健康分英雄卡 */}
      <div className="mx-3 mt-1">
        <div
          className="rounded-xl p-5 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #2F4FA8 0%, #3F6FD8 35%, #5C92F5 70%, #7DB3FF 100%)",
            boxShadow: "var(--shadow-brand-glow)",
          }}
        >
          {/* 装饰背景 */}
          <div
            className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-20"
            style={{ background: "radial-gradient(circle, #FFFFFF 0%, transparent 70%)" }}
          />
          <div
            className="absolute bottom-0 right-0 w-[120px] h-[120px] rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, #FFB8D9 0%, transparent 70%)" }}
          />

          <div className="relative flex items-center gap-5">
            {/* 健康分环形图 */}
            <div className="relative shrink-0">
              <svg width="118" height="118" viewBox="0 0 118 118" className="-rotate-90">
                {/* 背景圆 */}
                <circle
                  cx="59"
                  cy="59"
                  r="50"
                  fill="none"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="9"
                />
                {/* 进度圆 */}
                <circle
                  cx="59"
                  cy="59"
                  r="50"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 50}
                  strokeDashoffset={2 * Math.PI * 50 * (1 - healthScore / 100)}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFE8A3" />
                    <stop offset="50%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#B8E5FF" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-caption-xs text-white/70 leading-none mb-1">健康分</span>
                <span className="text-[34px] font-bold text-white leading-none tracking-tight">
                  {healthScore}
                </span>
                <span className="text-caption-xs text-white/60 leading-none mt-1">良好</span>
              </div>
            </div>

            {/* 右侧信息 */}
            <div className="flex-1 min-w-0">
              <div className="text-body-lg text-white/85 leading-tight">下午好，</div>
              <div className="text-display font-bold text-white leading-tight mt-0.5">关注健康从今天开始</div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                <span className="text-caption text-white bg-white/15 px-2 py-1 rounded-full leading-none backdrop-blur-sm">
                  3 项待完善
                </span>
                <span className="text-caption text-white bg-white/15 px-2 py-1 rounded-full leading-none backdrop-blur-sm">
                  2 个建议
                </span>
              </div>
            </div>
          </div>

          {/* 综合���析按钮 */}
          <button
            className="mt-4 w-full bg-white/95 backdrop-blur-sm rounded-full py-2.5 flex items-center justify-center gap-1 relative"
          >
            <span className="text-body-lg font-bold text-brand-blue-bright-700">查看综合分析报告</span>
            <ChevronRight className="w-3.5 h-3.5 text-brand-blue-bright-700" strokeWidth={2.6} />
          </button>
        </div>
      </div>

      {/* 三个快捷指标卡 */}
      <div className="mx-3 mt-3 grid grid-cols-3 gap-2">
        {quickMetrics.map((m) => (
          <div
            key={m.key}
            className="bg-white rounded-md p-3 relative overflow-hidden"
            style={{ boxShadow: "var(--shadow-xs)" }}
          >
            <div
              className="w-8 h-8 rounded-sm flex items-center justify-center mb-2.5"
              style={{ backgroundColor: m.bg }}
            >
              <MetricIcon type={m.iconType} color={m.accent} />
            </div>
            <div className="text-body-sm text-ink-3 leading-none">{m.label}</div>
            <div className="flex items-baseline gap-0.5 mt-1.5">
              <span className="text-title font-bold text-ink-1 leading-none">{m.value}</span>
              <span className="text-caption-xs text-ink-3 leading-none">{m.unit}</span>
            </div>
            <button
              className="mt-2 flex items-center gap-0.5 text-caption font-medium leading-none"
              style={{ color: m.accent }}
            >
              {m.cta}
              <ChevronRight className="w-[11px] h-[11px]" strokeWidth={2.4} />
            </button>
          </div>
        ))}
      </div>

      {/* 家人健康档案 */}
      <div
        className="mx-3 mt-3 bg-white rounded-lg p-4"
        style={{ boxShadow: "var(--shadow-xs)" }}
      >
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <div className="text-title font-bold text-ink-1 leading-tight">家人健康</div>
            <div className="text-caption text-ink-3 leading-tight mt-0.5">为家人建立健康档案</div>
          </div>
          <button className="text-body-sm text-ink-2 flex items-center">
            管理
            <ChevronRight className="w-3 h-3 ml-0.5" strokeWidth={2.2} />
          </button>
        </div>
        <div className="flex items-center gap-3 overflow-x-auto -mx-1 px-1 pb-1">
          {familyMembers.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-1.5 shrink-0">
              <div
                className="w-[52px] h-[52px] rounded-full flex items-center justify-center"
                style={{ background: `${p.color}1A` }}
              >
                <svg viewBox="0 0 24 24" className="w-7 h-7" fill={p.color}>
                  <circle cx="12" cy="9" r="3.5" />
                  <path d="M5 21c0-3.5 3-6 7-6s7 2.5 7 6" />
                </svg>
              </div>
              <span className="text-body-sm text-ink-1 font-medium leading-none">{p.name}</span>
              <span className="text-caption-xs text-ink-3 leading-none">{p.role}</span>
            </div>
          ))}
          <button className="flex flex-col items-center gap-1.5 shrink-0">
            <div className="w-[52px] h-[52px] rounded-full border border-dashed border-ink-4 flex items-center justify-center">
              <Plus className="w-5 h-5 text-brand-blue-bright-500" strokeWidth={2.2} />
            </div>
            <span className="text-body-sm text-brand-blue-bright-500 font-medium leading-none">添加</span>
            <span className="text-caption-xs text-transparent leading-none select-none">.</span>
          </button>
        </div>
      </div>

      {/* 健康档案 Tab + 详情 */}
      <div
        className="mx-3 mt-3 bg-white rounded-lg overflow-hidden"
        style={{ boxShadow: "var(--shadow-xs)" }}
      >
        {/* 标题栏 */}
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <div className="text-title font-bold text-ink-1 leading-tight">健康档案</div>
          <button className="text-body-sm text-ink-2 flex items-center">
            全部
            <ChevronRight className="w-3 h-3 ml-0.5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Icon Tab */}
        <div className="flex items-center gap-1.5 px-3 pt-1.5 pb-1 overflow-x-auto">
          {archiveTabs.map((tab) => {
            const isActive = selectedTab === tab.key
            return (
              <button
                key={tab.key}
                onClick={() => setSelectedTab(tab.key)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full transition-all shrink-0 ${
                  isActive ? "bg-brand-blue-50" : "bg-transparent"
                }`}
              >
                <TabIcon type={tab.icon} active={isActive} />
                <span
                  className={`text-body leading-none ${
                    isActive ? "text-brand-blue-bright-500 font-bold" : "text-ink-2 font-medium"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* 肠道指数主指标 + 30 天趋势 */}
        <div className="px-3 pt-2.5">
          <div
            className="rounded-md p-3.5 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #EAF2FE 0%, #F5F9FF 100%)",
            }}
          >
            <div className="flex items-center gap-3.5">
              {/* 环形分 */}
              <div className="relative shrink-0">
                <svg viewBox="0 0 56 56" className="w-[60px] h-[60px]">
                  <circle cx="28" cy="28" r="24" stroke="#DCE6F5" strokeWidth="4" fill="none" />
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    stroke="#3F8CF7"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="150.8"
                    strokeDashoffset="36.2"
                    transform="rotate(-90 28 28)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-display font-bold text-ink-1 leading-none">76</div>
                  <div className="text-caption-xs text-ink-3 leading-none mt-0.5">/100</div>
                </div>
              </div>

              {/* 主信息 + sparkline */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-body-sm text-ink-2">肠道健康指数</span>
                  <span className="text-caption-xs px-1.5 py-[1px] rounded text-[var(--color-accent-warm-500)] bg-[var(--color-accent-warm-100)] font-medium leading-none">
                    亚健康
                  </span>
                </div>
                {/* 30 天 sparkline */}
                <div className="mt-2 relative h-9">
                  <svg viewBox="0 0 180 36" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="gut-trend-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3F8CF7" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#3F8CF7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 28 L20 25 L40 27 L60 22 L80 20 L100 17 L120 15 L140 13 L160 11 L180 8 L180 36 L0 36 Z"
                      fill="url(#gut-trend-fill)"
                    />
                    <path
                      d="M0 28 L20 25 L40 27 L60 22 L80 20 L100 17 L120 15 L140 13 L160 11 L180 8"
                      stroke="#3F8CF7"
                      strokeWidth="1.6"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="180" cy="8" r="2.4" fill="#3F8CF7" />
                  </svg>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-caption-xs text-ink-3">近 30 天 · 3 次检测</span>
                  <span className="text-caption-xs font-medium text-brand-green-vivid-500">↗ 改善中</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 菌群指标 6 项 */}
        <div className="px-3 pt-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-body font-bold text-ink-1">菌群指标</div>
            <span className="text-caption text-ink-3">最近报告 · 11/08</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: "双歧杆菌", status: "偏低", color: "var(--color-accent-warm-500)", bg: "var(--color-accent-warm-100)" },
              { name: "艰难梭菌", status: "偏高", color: "var(--color-accent-warm-500)", bg: "var(--color-accent-warm-100)" },
              { name: "菌群多样性", status: "不足", color: "var(--color-accent-warm-500)", bg: "var(--color-accent-warm-100)" },
              { name: "短链脂肪酸", status: "正常", color: "#1F9D55", bg: "#E6F4EC" },
              { name: "拟杆菌门", status: "正常", color: "#1F9D55", bg: "#E6F4EC" },
              { name: "厚壁菌门", status: "偏高", color: "var(--color-accent-warm-500)", bg: "var(--color-accent-warm-100)" },
            ].map((m) => (
              <div
                key={m.name}
                className="rounded-sm px-2 py-2 bg-line-soft"
              >
                <div className="text-caption-xs text-ink-2 leading-none truncate">{m.name}</div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span
                    className="text-caption font-bold leading-none px-1.5 py-0.5 rounded"
                    style={{ color: m.color, background: m.bg }}
                  >
                    {m.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 历史报告 */}
        <div className="px-3 pt-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-body font-bold text-ink-1">历史报告</div>
            <button className="text-caption text-ink-2 flex items-center">
              全部 3 份
              <ChevronRight className="w-[11px] h-[11px] ml-0.5" strokeWidth={2.2} />
            </button>
          </div>
          <div className="rounded-md bg-line-soft divide-y divide-line-soft">
            {[
              { id: "#2024-1108", date: "2024.11.08", type: "深度版 16S", score: 76, hot: true },
              { id: "#2024-0815", date: "2024.08.15", type: "标准版 16S", score: 72, hot: false },
              { id: "#2024-0512", date: "2024.05.12", type: "标准版 16S", score: 68, hot: false },
            ].map((r) => (
              <div key={r.id} className="flex items-center gap-3 px-3 py-2.5">
                <div
                  className="w-[34px] h-[34px] rounded-sm flex items-center justify-center shrink-0"
                  style={{ background: "#EAF2FE" }}
                >
                  <svg viewBox="0 0 18 18" className="w-4 h-4" fill="none">
                    <rect x="3" y="2" width="12" height="14" rx="1.5" stroke="#3F8CF7" strokeWidth="1.4" />
                    <line x1="5.5" y1="6" x2="12.5" y2="6" stroke="#3F8CF7" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="5.5" y1="9" x2="11" y2="9" stroke="#3F8CF7" strokeWidth="1.4" strokeLinecap="round" />
                    <line x1="5.5" y1="12" x2="10" y2="12" stroke="#3F8CF7" strokeWidth="1.4" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-body-sm font-bold text-ink-1 leading-none">{r.type}</span>
                    {r.hot && (
                      <span className="text-caption-xs px-1 py-[1px] rounded bg-[var(--color-accent-warm-100)] text-[var(--color-accent-warm-500)] font-medium leading-none">
                        最新
                      </span>
                    )}
                  </div>
                  <div className="text-caption-xs text-ink-3 mt-1 leading-none">
                    {r.date} · {r.id}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-body-lg font-bold text-brand-blue-bright-500 leading-none">{r.score}</div>
                  <button className="mt-1 text-caption-xs text-brand-blue-bright-500 flex items-center gap-0.5 leading-none">
                    <svg viewBox="0 0 10 10" className="w-2 h-2" fill="none">
                      <path d="M5 1 V7 M2.5 4.5 L5 7 L7.5 4.5" stroke="#3F8CF7" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="2" y1="9" x2="8" y2="9" stroke="#3F8CF7" strokeWidth="1.3" strokeLinecap="round" />
                    </svg>
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 我的肠道订阅 */}
        <div className="px-3 pt-3 pb-3.5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-body font-bold text-ink-1">我的订阅</div>
            <button className="text-caption text-ink-2 flex items-center">
              管理订阅
              <ChevronRight className="w-[11px] h-[11px] ml-0.5" strokeWidth={2.2} />
            </button>
          </div>
          <Link
            href="/vaccine"
            className="block rounded-md p-3 relative overflow-hidden active:scale-[0.99] transition-transform"
            style={{
              background: "linear-gradient(135deg, var(--color-accent-warm-50) 0%, var(--color-accent-warm-50) 60%, var(--color-accent-warm-50) 100%)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-body font-bold text-ink-1 leading-none">肠道调理方案</span>
                  <span className="text-caption-xs px-1.5 py-[1px] rounded bg-white/80 text-[var(--color-accent-warm-500)] font-medium leading-none">
                    调理中
                  </span>
                </div>
                <div className="mt-1 flex items-baseline gap-0.5">
                  <span className="text-caption text-ink-2">第</span>
                  <span className="text-title font-bold text-[var(--color-accent-warm-500)] leading-none">14</span>
                  <span className="text-caption text-ink-2">/30 天 · 下次配送 11/12</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-white/70 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "46.7%",
                      background: "linear-gradient(90deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)",
                    }}
                  />
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-[var(--color-accent-warm-500)] ml-2 shrink-0" strokeWidth={2.4} />
            </div>
          </Link>
        </div>
      </div>

      {/* 我的订单 */}
      <div
        className="mx-3 mt-3 bg-white rounded-lg p-4 pb-4"
        style={{ boxShadow: "var(--shadow-xs)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="text-title font-bold text-ink-1 leading-tight">我的订单</div>
          <button className="text-body-sm text-ink-2 flex items-center">
            查看全部
            <ChevronRight className="w-3 h-3 ml-0.5" strokeWidth={2.2} />
          </button>
        </div>

        <div className="flex justify-between">
          {orderItems.map((item, index) => (
            <button key={index} className="flex flex-col items-center gap-1.5">
              <div
                className="w-11 h-11 rounded-md flex items-center justify-center"
                style={{ background: "#F5F8FE" }}
              >
                <OrderIcon type={item.icon} />
              </div>
              <span className="text-body-sm text-ink-1 leading-none">{item.title}</span>
            </button>
          ))}
        </div>

        {/* 分页指示器 */}
        <div className="flex justify-center mt-4 gap-1">
          <div className="w-4 h-0.5 rounded-full bg-brand-blue-bright-500" />
          <div className="w-1.5 h-0.5 rounded-full bg-line-strong" />
        </div>
      </div>

      {/* 底部导航 */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-white max-w-md mx-auto"
        style={{ boxShadow: "var(--shadow-top)" }}
      >
        <div className="flex items-end justify-around pt-1.5 pb-2.5 relative">
          <Link href="/" className="flex-1">
            <button className="flex flex-col items-center gap-1 w-full" onClick={() => setActiveTab("home")}>
              <svg viewBox="0 0 28 28" className="w-[26px] h-[26px]" fill="none">
                <path
                  d="M5 11 L5 21 Q5 23 7 23 L13 23 L13 17 L17 17 L17 23 L21 23 Q23 23 23 21 L23 11 L14 4 Z"
                  fill="var(--color-ink-3)"
                />
                <circle cx="20" cy="7.5" r="3.5" fill="var(--color-ink-3)" />
                <path
                  d="M18.5 7 L21.5 7 M20 5.5 L20 8.5"
                  stroke="white"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-caption text-ink-3">首页</span>
            </button>
          </Link>

          <Link href="/health-chat" className="flex-1">
            <button className="flex flex-col items-center gap-1 w-full -mt-5" onClick={() => setActiveTab("chat")}>
              <div
                className="relative w-[54px] h-[54px] flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #3DD3E0 0%, #4296F0 55%, #6366F1 100%)",
                  borderRadius: "18px",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                <div className="absolute inset-0.5 rounded-md border border-white/35 pointer-events-none" />
                <div
                  className="absolute top-0.5 left-1.5 right-1.5 h-4 rounded-t-md pointer-events-none"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <HealthStewardIcon />
                <div
                  className="absolute -top-0.5 -right-0.5 w-[15px] h-[15px] rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, var(--color-accent-highlight-400) 0%, #FF9558 100%)",
                    boxShadow: "0 2px 5px rgba(255, 149, 88, 0.55), 0 0 0 1.5px rgba(255, 255, 255, 0.95)",
                  }}
                >
                  <svg viewBox="0 0 10 10" className="w-1.5 h-1.5">
                    <path d="M5 0.5 L6 3.8 L9.5 5 L6 6.2 L5 9.5 L4 6.2 L0.5 5 L4 3.8 Z" fill="white" />
                  </svg>
                </div>
              </div>
              <span className="text-caption text-brand-blue-bright-500 font-medium">健康管家</span>
            </button>
          </Link>

          <button className="flex-1 flex flex-col items-center gap-1" onClick={() => setActiveTab("profile")}>
            <svg viewBox="0 0 28 28" className="w-[26px] h-[26px]" fill="none">
              <circle cx="14" cy="9" r="4.5" stroke="#3F8CF7" strokeWidth="2" />
              <path
                d="M5 24 Q5 16.5 14 16.5 Q23 16.5 23 24"
                stroke="#3F8CF7"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-caption text-brand-blue-bright-500 font-medium">我的</span>
          </button>
        </div>
      </div>
    </div>
  )
}

// 指标卡 icon
function MetricIcon({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "steps":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
          <path
            d="M9 4 Q7 4 7 6 Q7 8 7 10 Q7 12 9 12 Q11 12 11 10 Q11 8 11 6 Q11 4 9 4 Z"
            fill={color}
          />
          <path
            d="M15 9 Q13 9 13 11 Q13 13 14 15 Q15 17 16 17 Q18 17 18 15 Q18 13 17 11 Q16 9 15 9 Z"
            fill={color}
          />
          <ellipse cx="6" cy="15" rx="3" ry="2" fill={color} opacity="0.5" />
          <ellipse cx="17" cy="20" rx="3" ry="2" fill={color} opacity="0.5" />
        </svg>
      )
    case "bmi":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
          <rect x="3" y="6" width="18" height="12" rx="2" fill={color} opacity="0.18" />
          <rect x="3" y="6" width="18" height="12" rx="2" stroke={color} strokeWidth="1.6" />
          <line x1="7" y1="6" x2="7" y2="9" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="11" y1="6" x2="11" y2="10.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="15" y1="6" x2="15" y2="9" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="19" y1="6" x2="19" y2="10.5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M12 14 L13 15 L14 13 L15 16 L16 14"
            stroke={color}
            strokeWidth="1.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case "indicator":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none">
          <path
            d="M3 14 L7 10 L11 13 L16 7 L21 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="7" r="2" fill={color} />
          <circle cx="7" cy="10" r="1.5" fill={color} opacity="0.6" />
          <circle cx="11" cy="13" r="1.5" fill={color} opacity="0.6" />
        </svg>
      )
    default:
      return null
  }
}

// Tab icon
function TabIcon({ type, active }: { type: string; active: boolean }) {
  const c = active ? "#3F8CF7" : "var(--color-ink-3)"
  switch (type) {
    case "archive":
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
          <rect x="3" y="2" width="10" height="12" rx="1.5" stroke={c} strokeWidth="1.4" />
          <line x1="5.5" y1="6" x2="10.5" y2="6" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
          <line x1="5.5" y1="9" x2="9" y2="9" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case "shield":
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
          <path
            d="M8 2 L13 4 L13 9 Q13 12 8 14 Q3 12 3 9 L3 4 Z"
            stroke={c}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      )
    case "test":
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
          <rect x="3" y="2.5" width="10" height="11" rx="1.5" stroke={c} strokeWidth="1.4" />
          <path d="M5.5 7 L7 8.5 L10.5 5" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="5.5" y1="11" x2="10.5" y2="11" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case "report":
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
          <line x1="3" y1="13" x2="13" y2="13" stroke={c} strokeWidth="1.4" strokeLinecap="round" />
          <rect x="4" y="8" width="2" height="5" fill={c} />
          <rect x="7" y="5" width="2" height="8" fill={c} />
          <rect x="10" y="9.5" width="2" height="3.5" fill={c} />
        </svg>
      )
    default:
      return null
  }
}

// 报告解读图标
function ReportIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <rect x="10" y="6" width="24" height="32" rx="3" fill="#FFFFFF" stroke="#A8C7F2" strokeWidth="1.4" />
      <rect x="14" y="13" width="14" height="2" rx="1" fill="#7AABF0" />
      <rect x="14" y="18" width="10" height="2" rx="1" fill="#C5D9F4" />
      <rect x="14" y="23" width="12" height="2" rx="1" fill="#C5D9F4" />
      <circle cx="30" cy="32" r="6" fill="white" stroke="#3F8CF7" strokeWidth="1.6" />
      <line x1="34" y1="36" x2="38" y2="40" stroke="#3F8CF7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

// 诊疗记录图标
function RecordIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-12 h-12">
      <rect x="8" y="8" width="28" height="32" rx="3" fill="#FFFFFF" stroke="#A8D4C8" strokeWidth="1.4" />
      <rect x="17" y="5" width="10" height="4" rx="1.5" fill="#5CB8A8" />
      <circle cx="22" cy="20" r="3.5" fill="#5CB8A8" />
      <rect x="18" y="24" width="8" height="5" rx="2" fill="#5CB8A8" />
      <line x1="13" y1="33" x2="31" y2="33" stroke="#A8D4C8" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

// 订单图标
function OrderIcon({ type }: { type: string }) {
  const c = "var(--color-ink-1)"
  const a = "#3F8CF7"
  switch (type) {
    case "doctor":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <circle cx="16" cy="11" r="4" stroke={c} strokeWidth="1.6" />
          <path d="M7 26 Q7 18 16 18 Q25 18 25 26" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="22" cy="9" r="3.5" fill={a} />
          <path d="M22 7 L22 11 M20 9 L24 9" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case "registration":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <path d="M8 26 L8 12 L16 6 L24 12 L24 26 Z" stroke={c} strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="8" y1="26" x2="24" y2="26" stroke={c} strokeWidth="1.6" />
          <path d="M16 14 L16 22 M12 18 L20 18" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    case "checkup":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <rect x="8" y="5" width="16" height="22" rx="2" stroke={c} strokeWidth="1.6" />
          <circle cx="16" cy="13" r="2.5" stroke={c} strokeWidth="1.6" />
          <path d="M12 19 Q12 16 16 16 Q20 16 20 19" stroke={c} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="22" cy="8" r="3" fill={a} />
          <path d="M22 6.5 L22 9.5 M20.5 8 L23.5 8" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case "vaccine":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <g transform="rotate(-45 16 16)">
            <rect x="9" y="14" width="11" height="4.5" rx="0.8" stroke={c} strokeWidth="1.5" />
            <line x1="11.5" y1="14" x2="11.5" y2="18.5" stroke={c} strokeWidth="1.2" />
            <line x1="14" y1="14" x2="14" y2="18.5" stroke={c} strokeWidth="1.2" />
            <line x1="16.5" y1="14" x2="16.5" y2="18.5" stroke={c} strokeWidth="1.2" />
            <line x1="20" y1="16.25" x2="24" y2="16.25" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
            <line x1="9" y1="16.25" x2="6" y2="16.25" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <circle cx="22" cy="9" r="3" fill={a} />
          <path d="M22 7.5 L22 10.5 M20.5 9 L23.5 9" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      )
    case "medicine":
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7" fill="none">
          <rect x="11" y="7" width="10" height="4" rx="1" stroke={c} strokeWidth="1.6" />
          <path
            d="M9 13 Q9 11 11 11 L21 11 Q23 11 23 13 L23 25 Q23 27 21 27 L11 27 Q9 27 9 25 Z"
            stroke={c}
            strokeWidth="1.6"
          />
          <path d="M16 16 L16 22 M13 19 L19 19" stroke={a} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

// 健康管家图标 - 心形 + 心电脉冲（独特品牌设计）
function HealthStewardIcon() {
  return (
    <svg viewBox="0 0 56 56" className="w-8 h-8">
      <defs>
        <linearGradient id="hs-pulse-profile" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#3DD3E0" />
          <stop offset="0.55" stopColor="#4296F0" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient id="hs-heart-profile" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F0F8FF" />
        </linearGradient>
      </defs>
      <path
        d="M28 44 C15 34, 10 25, 10 18.5 C10 13, 14 10, 18.5 10 C22 10, 25.5 12, 28 15.5 C30.5 12, 34 10, 37.5 10 C42 10, 46 13, 46 18.5 C46 25, 41 34, 28 44 Z"
        fill="url(#hs-heart-profile)"
      />
      <path
        d="M13 26 L19 26 L21.5 21 L25 32 L29 19 L32 27 L43 27"
        stroke="url(#hs-pulse-profile)"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="26" r="1.2" fill="#3DD3E0" />
      <circle cx="43" cy="27" r="1.2" fill="#6366F1" />
    </svg>
  )
}
