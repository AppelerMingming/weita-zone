"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Bell, ChevronDown, ChevronRight } from "lucide-react"

type UserState = "untested" | "diagnosed" | "active" | "cycleEnd"

const stateLabels: Record<UserState, string> = {
  untested: "未检测",
  diagnosed: "已诊断·待定制",
  active: "调理中",
  cycleEnd: "周期末",
}

export default function GutPlanPage() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [userState, setUserState] = useState<UserState>("diagnosed")
  const touchStartX = useRef<number | null>(null)

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (delta < -40) setActiveSlide((p) => (p === 0 ? 1 : 0))
    else if (delta > 40) setActiveSlide((p) => (p === 1 ? 0 : 1))
    touchStartX.current = null
  }

  return (
    <div className="min-h-screen vaccine-sky-bg max-w-md mx-auto relative antialiased pb-10 overflow-hidden">
      {/* 顶部导航 */}
      <div className="px-4 pt-3.5 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            aria-label="返回首页"
            className="w-[34px] h-[34px] bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shrink-0 active:scale-95 transition-transform"
            style={{
              boxShadow:
                "0 2px 8px rgba(31,107,217,0.10), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <ArrowLeft className="w-4 h-4 text-ink-1" strokeWidth={2.4} />
          </Link>
          <div
            className="w-8 h-8 rounded-sm flex items-center justify-center relative ml-0.5"
            style={{
              background: "linear-gradient(135deg, #4A90F8 0%, #2E72F6 100%)",
              boxShadow:
                "0 3px 10px rgba(46,114,246,0.38), inset 0 1px 0 rgba(255,255,255,0.35)",
            }}
          >
            <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]">
              <rect x="10" y="5" width="4" height="14" rx="1.2" fill="white" />
              <rect x="5" y="10" width="14" height="4" rx="1.2" fill="white" />
            </svg>
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-white border-[1.5px] border-brand-blue-bright-600" />
          </div>
          <div className="flex items-center">
            <span className="text-title font-bold text-ink-1">腾讯健康</span>
            <span className="text-ink-4 mx-1 text-body-lg">·</span>
            <span className="text-title font-bold text-ink-1">佳木斯</span>
            <ChevronDown
              className="w-3 h-3 text-ink-2 ml-0.5"
              strokeWidth={2.5}
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="更多"
            className="w-[34px] h-[34px] rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center active:scale-95 transition-transform"
            style={{
              boxShadow:
                "0 2px 8px rgba(31,107,217,0.10), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <div className="flex items-center gap-0.5">
              <div className="w-[3.5px] h-[3.5px] rounded-full bg-ink-1" />
              <div className="w-[3.5px] h-[3.5px] rounded-full bg-ink-1" />
              <div className="w-[3.5px] h-[3.5px] rounded-full bg-ink-1" />
            </div>
          </button>
          <button
            aria-label="小程序"
            className="w-[34px] h-[34px] rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center active:scale-95 transition-transform"
            style={{
              boxShadow:
                "0 2px 8px rgba(31,107,217,0.10), inset 0 1px 0 rgba(255,255,255,0.6)",
            }}
          >
            <div className="w-3.5 h-3.5 rounded-full border-[1.8px] border-ink-1 relative">
              <div className="absolute inset-0.5 rounded-full bg-ink-1" />
            </div>
          </button>
        </div>
      </div>

      {/* 我的方案进度 chip */}
      <Link
        href="/"
        className="mx-4 mb-2 flex items-center justify-between px-3 py-2 rounded-md bg-white/85 backdrop-blur-md active:bg-white transition-colors"
        style={{
          boxShadow:
            "0 2px 8px rgba(31,107,217,0.08), inset 0 1px 0 rgba(255,255,255,0.6)",
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="w-5 h-5 rounded-full bg-line-soft flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-[11px] h-[11px]" fill="none">
                <path
                  d="M6 7h12l-1 12H7L6 7Z"
                  stroke="#2E72F6"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 7V5a3 3 0 0 1 6 0v2"
                  stroke="#2E72F6"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[var(--color-accent-warm-500)] border-[1.5px] border-white" />
          </div>
          <span className="text-body-sm text-ink-2">
            我的方案 ·{" "}
            <span className="text-[var(--color-accent-warm-500)] font-medium">第 14/30 天 · 3 袋待配送</span>
          </span>
        </div>
        <ChevronRight className="w-3.5 h-3.5 text-ink-4" strokeWidth={2.5} />
      </Link>

      {/* HERO 轮播区 */}
      <div className="mt-2 relative">
        <div
          className="overflow-hidden px-3"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex gap-3 transition-transform duration-500 ease-out"
            style={{
              transform:
                activeSlide === 0
                  ? "translateX(0)"
                  : "translateX(calc(-84% - 12px))",
            }}
          >
            <div className="w-[92%] shrink-0" aria-hidden={activeSlide !== 0}>
              <TestKitCard />
            </div>
            <div className="w-[92%] shrink-0" aria-hidden={activeSlide !== 1}>
              <PersonalPlanCard />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-3">
          <button
            onClick={() => setActiveSlide(0)}
            className={`h-1.5 rounded-full transition-all ${
              activeSlide === 0
                ? "w-4 bg-ink-2"
                : "w-1.5 bg-ink-4"
            }`}
            aria-label="第一张"
          />
          <button
            onClick={() => setActiveSlide(1)}
            className={`h-1.5 rounded-full transition-all ${
              activeSlide === 1
                ? "w-4 bg-ink-2"
                : "w-1.5 bg-ink-4"
            }`}
            aria-label="第二张"
          />
        </div>
      </div>

      {/* 全部菌株与服务 */}
      <div className="mx-3 mt-4 bg-white rounded-xl px-4 pt-4 pb-5 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-0.5 h-4 rounded-full bg-brand-blue-bright-600" />
            <div className="text-title font-bold text-ink-1">
              全部菌株与服务
            </div>
          </div>
          <button
            aria-label="搜索菌株"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-line-soft active:bg-line-soft transition-colors"
          >
            <svg viewBox="0 0 16 16" className="w-3 h-3" fill="none">
              <circle cx="7" cy="7" r="5" stroke="var(--color-ink-3)" strokeWidth="1.5" />
              <path d="m11 11 3 3" stroke="var(--color-ink-3)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-caption text-ink-3">搜索菌株</span>
          </button>
        </div>

        {/* 信任数据条 */}
        <div className="flex items-center gap-3 text-caption text-ink-2 mb-4 pb-3 border-b border-dashed border-line-soft">
          <div className="flex items-center gap-1">
            <LabIcon />
            <span>CFDA 合作实验室</span>
          </div>
          <span className="w-px h-2.5 bg-brand-blue-100" />
          <div className="flex items-center gap-1">
            <CalendarIcon />
            <span>居家采样、5-7 日出报告</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-y-4">
          <GridItem
            icon={<UnifiedIcon type="probiotic" />}
            title="益生菌"
            dotColor="var(--color-accent-warm-500)"
            badge="热门"
          />
          <GridItem icon={<UnifiedIcon type="prebiotic" />} title="益生元" />
          <GridItem icon={<UnifiedIcon type="postbiotic" />} title="后生元" />
          <GridItem icon={<UnifiedIcon type="formula" />} title="复合配方" />
          <GridItem
            icon={<UnifiedIcon type="test" />}
            title="16S 检测"
            dotColor="#2E72F6"
          />
          <GridItem icon={<UnifiedIcon type="strain" />} title="明星菌株" />
          <GridItem
            icon={<UnifiedIcon type="subscription" />}
            title="订阅装"
            dotColor="var(--color-accent-warm-500)"
          />
          <GridItem icon={<UnifiedIcon type="more" />} title="更多" />
        </div>
      </div>

      {/* 我的调理方案 - 选购决策助手（按用户状态智能切换） */}
      <div className="mx-3 mt-3 bg-white rounded-xl px-4 pt-4 pb-4 shadow-md">
        {/* 头部：标题 + 状态标识 */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-0.5 h-4 rounded-full bg-brand-blue-bright-600" />
            <div className="text-title font-bold text-ink-1">
              {userState === "untested"
                ? "我的肠道方案"
                : userState === "diagnosed"
                ? "我的调理方案"
                : userState === "active"
                ? "我的调理方案"
                : "周期总结"}
            </div>
          </div>
          {userState === "untested" ? (
            <div className="px-2.5 py-0.5 rounded-full bg-line-soft text-ink-3 text-caption-xs font-medium">
              未开始
            </div>
          ) : userState === "diagnosed" ? (
            <div className="px-2.5 py-0.5 rounded-full bg-brand-blue-50 text-brand-blue-bright-600 text-caption-xs font-medium">
              报告 #2024-1108
            </div>
          ) : userState === "active" ? (
            <div className="px-2.5 py-0.5 rounded-full bg-[var(--color-accent-warm-100)] text-[var(--color-accent-warm-500)] text-caption-xs font-medium">
              第 14/30 天
            </div>
          ) : (
            <div className="px-2.5 py-0.5 rounded-full bg-brand-green-50 text-brand-green-vivid-500 text-caption-xs font-medium">
              30/30 天 已完成
            </div>
          )}
        </div>

        {/* 演示状态切换（产品/Demo 工具栏） */}
        <div className="flex items-center gap-1 mb-3 -mx-0.5 px-0.5 overflow-x-auto scrollbar-hide">
          <span className="shrink-0 text-caption-xs text-ink-4 mr-1">演示状态</span>
          {(Object.keys(stateLabels) as UserState[]).map((s) => (
            <button
              key={s}
              onClick={() => setUserState(s)}
              aria-pressed={userState === s}
              className={`shrink-0 px-2.5 py-1 rounded-full text-caption-xs font-medium transition-colors ${
                userState === s
                  ? "bg-ink-1 text-white"
                  : "bg-line-soft text-ink-3 active:bg-line-soft"
              }`}
            >
              {stateLabels[s]}
            </button>
          ))}
        </div>

        {userState === "untested" && (
          <div>
            {/* 引导区：未检测主视觉 */}
            <div
              className="rounded-md p-4 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, #EAF1FE 0%, #F0F5FE 60%, #F5F8FE 100%)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <svg viewBox="0 0 56 56" className="w-[58px] h-[58px]">
                    <circle
                      cx="28"
                      cy="28"
                      r="24"
                      stroke="#DCE6F5"
                      strokeWidth="4"
                      fill="none"
                    />
                    <circle
                      cx="28"
                      cy="28"
                      r="24"
                      stroke="var(--color-ink-4)"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                      strokeDasharray="4 6"
                      transform="rotate(-90 28 28)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-title font-bold text-ink-4 leading-none">—</div>
                    <div className="text-caption-xs text-ink-4 leading-none mt-0.5">未检测</div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-body-lg font-bold text-ink-1 leading-tight">
                    还未进行 16S 肠道菌群检测
                  </div>
                  <div className="text-caption text-ink-2 mt-1 leading-relaxed">
                    精准识别 6 大菌群指标，AI 为你生成专属调理方案
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-line-strong my-3" />

              <div className="grid grid-cols-3 gap-2">
                {[
                  { step: "01", label: "居家采样", desc: "无痛 · 5 分钟" },
                  { step: "02", label: "顺丰冷链", desc: "免费寄送" },
                  { step: "03", label: "5-7 日报告", desc: "营养师解读" },
                ].map((s) => (
                  <div key={s.step} className="text-center">
                    <div className="text-caption font-bold text-brand-blue-bright-600 leading-none">
                      {s.step}
                    </div>
                    <div className="text-body-sm font-bold text-ink-1 mt-1.5 leading-none">
                      {s.label}
                    </div>
                    <div className="text-caption-xs text-ink-3 mt-1 leading-none">
                      {s.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-3 grid grid-cols-[1fr_1.4fr] gap-2">
              <button className="rounded-sm py-2.5 text-brand-blue-bright-600 text-body-sm font-bold bg-brand-blue-50 active:bg-brand-blue-100 transition-colors">
                了解检测项目
              </button>
              <button
                className="rounded-sm py-2.5 text-white text-body-sm font-bold active:scale-[0.98] transition-transform"
                style={{
                  background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                立即预约 16S 检测 · ¥899
              </button>
            </div>
          </div>
        )}

        {userState === "diagnosed" && (
          <div>
            {/* 诊断概览：肠道指数 + 周期 + 关键指标 */}
            <div
              className="rounded-md p-3.5"
              style={{
                background:
                  "linear-gradient(135deg, #EAF1FE 0%, #F0F5FE 60%, #F5F8FE 100%)",
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <svg viewBox="0 0 56 56" className="w-[58px] h-[58px]">
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        stroke="#DCE6F5"
                        strokeWidth="4"
                        fill="none"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        stroke="#2E72F6"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray="150.8"
                        strokeDashoffset="36.2"
                        transform="rotate(-90 28 28)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-title font-bold text-ink-1 leading-none">
                        76
                      </div>
                      <div className="text-caption-xs text-ink-3 leading-none mt-0.5">
                        /100
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-caption text-ink-2">
                      肠道健康指数
                    </div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-body-sm font-bold text-ink-1">
                        亚健康
                      </span>
                      <span className="text-caption-xs px-1.5 py-[1px] rounded text-[var(--color-accent-warm-500)] bg-[var(--color-accent-warm-100)] font-medium">
                        待调理
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right pt-1">
                  <div className="text-caption text-ink-2">建议调理周期</div>
                  <div className="flex items-baseline gap-0.5 mt-1 justify-end">
                    <span className="text-[22px] font-bold text-ink-1 leading-none">
                      30
                    </span>
                    <span className="text-caption text-ink-3">天</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-line-strong my-3" />

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "双歧杆菌", status: "偏低", trend: "down", color: "var(--color-accent-warm-500)" },
                  { label: "艰难梭菌", status: "偏高", trend: "up", color: "var(--color-accent-warm-500)" },
                  { label: "菌群多样性", status: "不足", trend: "down", color: "var(--color-accent-warm-500)" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-caption text-ink-2">{s.label}</div>
                    <div className="flex items-center gap-0.5 mt-1">
                      <span
                        className="text-body font-bold"
                        style={{ color: s.color }}
                      >
                        {s.status}
                      </span>
                      <StatusArrow dir={s.trend} color={s.color} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 推荐方案预览 */}
            <div className="mt-3 flex items-center justify-between">
              <div className="text-body-sm font-bold text-ink-1">
                AI 推荐方案 · 6 种独立菌株
              </div>
              <span className="text-caption-xs text-ink-3">逐袋分装</span>
            </div>
            <div className="mt-2 -mx-4 px-4">
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
                {[
                  { cat: "益生菌", name: "双歧杆菌 BB-12", dose: "100 亿 CFU", color: "#2E72F6", catBg: "#EAF1FE" },
                  { cat: "益生菌", name: "鼠李糖乳杆菌 LGG", dose: "80 亿 CFU", color: "#2E72F6", catBg: "#EAF1FE" },
                  { cat: "益生元", name: "低聚果糖 FOS", dose: "3.0 g", color: "#4A90F8", catBg: "#E8F0FE" },
                  { cat: "后生元", name: "灭活鼠李糖", dose: "200 mg", color: "var(--color-accent-warm-500)", catBg: "var(--color-accent-warm-100)" },
                ].map((p, i) => (
                  <PreviewSachet key={i} {...p} />
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="rounded-sm py-2.5 text-brand-blue-bright-600 text-body-sm font-bold bg-brand-blue-50 active:bg-brand-blue-100 transition-colors">
                查看完整报告
              </button>
              <button
                className="rounded-sm py-2.5 text-white text-body-sm font-bold active:scale-[0.98] transition-transform"
                style={{
                  background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                立即定制方案
              </button>
            </div>
          </div>
        )}

        {userState === "active" && (
          <div>
            {/* 周期进度横条 */}
            <div
              className="rounded-md px-3.5 py-3 mb-3"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-accent-warm-50) 0%, var(--color-accent-warm-50) 60%, var(--color-accent-warm-50) 100%)",
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-body font-bold text-ink-1">
                    本期方案
                  </span>
                  <span className="text-caption text-ink-2">第</span>
                  <span className="text-title font-bold text-[var(--color-accent-warm-500)] leading-none">
                    14
                  </span>
                  <span className="text-caption text-ink-2">/30 天</span>
                </div>
                <div className="flex items-center gap-1 text-caption-xs text-ink-2">
                  <svg viewBox="0 0 12 12" className="w-2.5 h-2.5" fill="none">
                    <path
                      d="M2 4 L10 4 L9 10 L3 10 Z"
                      stroke="var(--color-accent-warm-500)"
                      strokeWidth="1.4"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 4 V3 a2 2 0 0 1 4 0 V4"
                      stroke="var(--color-accent-warm-500)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>下次配送 <span className="text-[var(--color-accent-warm-500)] font-bold">11/12</span></span>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-white/70 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: "46.7%",
                    background:
                      "linear-gradient(90deg, var(--color-accent-warm-500) 0%, var(--color-accent-warm-400) 100%)",
                  }}
                />
              </div>
            </div>

            {/* 本期方案配比 */}
            <div className="flex items-center justify-between mb-2.5">
              <div className="text-body-sm font-bold text-ink-1">
                本期方案配比 · 6 种独立分装
              </div>
              <span className="text-caption-xs text-ink-3">每日组合服用</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { cat: "益生菌", name: "鼠李糖乳杆菌 LGG", dose: "每袋 100 亿 CFU", used: 21, total: 30, color: "#2E72F6", catBg: "#EAF1FE" },
                { cat: "益生菌", name: "动物双歧杆菌 BB-12", dose: "每袋 80 亿 CFU", used: 21, total: 30, color: "#2E72F6", catBg: "#EAF1FE" },
                { cat: "益生元", name: "低聚果糖 FOS", dose: "每袋 3.5 g", used: 21, total: 30, color: "#4A90F8", catBg: "#E8F0FE" },
                { cat: "益生元", name: "菊粉 Inulin", dose: "每袋 2.0 g", used: 14, total: 30, color: "#4A90F8", catBg: "#E8F0FE" },
                { cat: "后生元", name: "灭活短双歧杆菌", dose: "每袋 200 mg", used: 14, total: 30, color: "var(--color-accent-warm-500)", catBg: "var(--color-accent-warm-100)" },
                { cat: "后生元", name: "酪酸梭菌代谢物", dose: "每袋 150 mg", used: 14, total: 30, color: "var(--color-accent-warm-500)", catBg: "var(--color-accent-warm-100)" },
              ].map((p, i) => (
                <SachetTrackCard key={i} {...p} />
              ))}
            </div>

            {/* CTA：3 个并排 */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              <button className="rounded-sm py-2 text-brand-blue-bright-600 text-caption font-bold bg-brand-blue-50 active:bg-brand-blue-100 transition-colors">
                调整配方
              </button>
              <button className="rounded-sm py-2 text-[var(--color-accent-warm-500)] text-caption font-bold bg-[var(--color-accent-warm-100)] active:bg-[var(--color-accent-warm-200)] transition-colors">
                为家人定制
              </button>
              <button
                className="rounded-sm py-2 text-white text-caption font-bold active:scale-[0.98] transition-transform"
                style={{
                  background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
                  boxShadow: "var(--shadow-brand-glow)",
                }}
              >
                续订下月
              </button>
            </div>
          </div>
        )}

        {userState === "cycleEnd" && (
          <div>
            {/* 趋势对比卡 76→82 */}
            <div
              className="rounded-md p-3.5"
              style={{
                background:
                  "linear-gradient(135deg, #E6F4EC 0%, #EFF8F2 60%, #F4FAF6 100%)",
              }}
            >
              <div className="flex items-center justify-between">
                {/* 开始分 */}
                <div className="text-center flex-1">
                  <div className="text-caption-xs text-ink-2">开始</div>
                  <div className="text-[26px] font-bold text-ink-3 leading-none mt-1.5">
                    76
                  </div>
                  <div className="text-caption-xs text-ink-3 mt-1">亚健康</div>
                </div>

                {/* 中间趋势 */}
                <div className="flex flex-col items-center px-2">
                  <svg viewBox="0 0 60 30" className="w-[60px] h-6">
                    <path
                      d="M3 22 Q15 18 25 14 T57 5"
                      stroke="#1F9D55"
                      strokeWidth="2.2"
                      fill="none"
                      strokeLinecap="round"
                    />
                    <circle cx="57" cy="5" r="2.5" fill="#1F9D55" />
                    <path d="M3 22 L57 22" stroke="#C7E5D2" strokeWidth="1" strokeDasharray="2 2" />
                  </svg>
                  <div className="mt-1 inline-flex items-center gap-0.5 px-1.5 py-[1px] rounded text-caption-xs font-bold text-white bg-brand-green-vivid-500">
                    +6
                  </div>
                </div>

                {/* 当前分 */}
                <div className="text-center flex-1">
                  <div className="text-caption-xs text-brand-green-vivid-500 font-medium">当前</div>
                  <div className="text-[28px] font-bold text-brand-green-vivid-500 leading-none mt-1.5">
                    82
                  </div>
                  <div className="text-caption-xs text-brand-green-vivid-500 mt-1">良好</div>
                </div>
              </div>

              <div className="border-t border-dashed border-brand-green-200 my-3" />

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "双歧杆菌", from: "偏低", to: "正常", improved: true },
                  { label: "艰难梭菌", from: "偏高", to: "改善", improved: true },
                  { label: "菌群多样性", from: "不足", to: "改善中", improved: true },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-caption text-ink-2">{s.label}</div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-caption-xs text-ink-3 line-through">
                        {s.from}
                      </span>
                      <svg viewBox="0 0 8 8" className="w-1.5 h-1.5" fill="none">
                        <path
                          d="M1 4 L7 4 M5 2 L7 4 L5 6"
                          stroke="#1F9D55"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-caption font-bold text-brand-green-vivid-500">
                        {s.to}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 引导：复测 / 续订 */}
            <div className="mt-3 flex items-start gap-2 px-1">
              <svg viewBox="0 0 14 14" className="w-3 h-3 mt-0.5 shrink-0" fill="none">
                <circle cx="7" cy="7" r="6" stroke="#2E72F6" strokeWidth="1.4" />
                <path d="M7 4 V7.5 M7 10 V10.2" stroke="#2E72F6" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <div className="text-caption text-ink-2 leading-relaxed">
                建议复测 16S 确认调理效果，或续订 1 个月巩固方案。
              </div>
            </div>

            {/* CTA */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="rounded-sm py-2.5 text-brand-blue-bright-600 text-body-sm font-bold bg-brand-blue-50 active:bg-brand-blue-100 transition-colors">
                复测 16S · ¥449
              </button>
              <button
                className="rounded-sm py-2.5 text-white text-body-sm font-bold active:scale-[0.98] transition-transform"
                style={{
                  background: "linear-gradient(135deg, #1F9D55 0%, #34B86A 100%)",
                  boxShadow: "var(--shadow-success-glow)",
                }}
              >
                续订下一周期
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 近期热点 + 右列（菌株百科 / 采样指导） */}
      <div className="mx-3 mt-3 grid grid-cols-2 gap-3 items-start">
        <div className="bg-white rounded-xl px-4 pt-4 pb-4 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1.5">
              <span className="w-0.5 h-3.5 rounded-full bg-brand-blue-bright-600" />
              <div className="text-title font-bold text-ink-1">
                肠道热点
              </div>
            </div>
            <ChevronRight
              className="w-3.5 h-3.5 text-ink-4"
              strokeWidth={2.5}
            />
          </div>

          <button
            className="w-full flex items-start gap-2 p-2.5 rounded-md mb-2 text-left active:bg-[var(--color-accent-warm-50)] transition-colors"
            style={{
              background:
                "linear-gradient(135deg, var(--color-accent-warm-50) 0%, var(--color-accent-warm-50) 100%)",
            }}
          >
            <div className="shrink-0 mt-0.5">
              <FlameIcon />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-body-sm font-bold text-[var(--color-accent-warm-700)] leading-tight truncate">
                菌群多样性与免疫力
              </div>
              <div className="text-caption-xs text-accent-warm-text-soft mt-1 flex items-center gap-1">
                <span>2.1 万讨论</span>
                <span className="w-0.5 h-0.5 rounded-full bg-accent-warm-text-soft/50" />
                <span>本周 +47%</span>
              </div>
            </div>
          </button>

          <div className="flex flex-col gap-1.5">
            {[
              { text: "#秋冬肠道调理方案#" },
              { text: "#长期便秘菌群特征#" },
            ].map((item) => (
              <button
                key={item.text}
                className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-caption transition-colors bg-line-soft text-ink-2 active:bg-line-soft"
              >
                <span className="truncate">{item.text}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="text-left bg-white rounded-xl px-4 pt-3.5 pb-3.5 shadow-md relative overflow-hidden active:bg-brand-blue-50 transition-colors">
            <div className="flex items-center gap-1.5">
              <span className="w-0.5 h-3.5 rounded-full bg-brand-blue-bright-600" />
              <div className="text-title font-bold text-ink-1">
                菌株百科
              </div>
            </div>
            <div className="text-caption text-brand-blue-bright-600 font-medium ml-2.5 mt-1">
              已收录 218 种 →
            </div>
            <div className="absolute right-3 bottom-2.5">
              <EncyclopediaIcon />
            </div>
          </button>

          <button className="text-left bg-white rounded-xl px-4 pt-3.5 pb-3.5 shadow-md relative overflow-hidden active:bg-brand-blue-50 transition-colors">
            <div className="flex items-center gap-1.5">
              <span className="w-0.5 h-3.5 rounded-full bg-brand-blue-bright-600" />
              <div className="text-title font-bold text-ink-1">
                采样指导
              </div>
            </div>
            <div className="text-caption text-brand-blue-bright-600 font-medium ml-2.5 mt-1">
              4 步图文教程 →
            </div>
            <div className="absolute right-3 bottom-2.5">
              <SampleIcon />
            </div>
          </button>
        </div>
      </div>

      {/* 附近检测/取样 */}
      <div className="mx-3 mt-3 bg-white rounded-xl px-4 pt-4 pb-5 shadow-md relative overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-0.5 h-4 rounded-full bg-brand-blue-bright-600" />
            <div className="text-title font-bold text-ink-1">
              16S 检测预约
            </div>
          </div>
          <div className="flex items-center gap-1 text-caption text-ink-2 bg-line-soft px-2 py-0.5 rounded-full">
            <LocationIcon />
            <span>佳木斯</span>
          </div>
        </div>

        {/* 信任徽章行 */}
        <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
          {["CFDA 实验室", "营养师解读", "顺丰冷链", "7 天可改约"].map((label) => (
            <span
              key={label}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-blue-50 border border-brand-blue-100 text-caption-xs text-brand-blue-bright-600 font-medium"
            >
              <svg viewBox="0 0 10 10" className="w-2 h-2">
                <path
                  d="M2 5 L4 7 L8 3"
                  stroke="#2E72F6"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
              {label}
            </span>
          ))}
        </div>

        {/* tabs */}
        <div className="flex items-center gap-2 mt-3.5 overflow-x-auto -mx-1 px-1 scrollbar-hide">
          <button
            className="shrink-0 px-4 py-1.5 rounded-full text-body font-medium text-white"
            style={{
              background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
            aria-pressed="true"
          >
            标准版 16S
          </button>
          <button className="shrink-0 px-4 py-1.5 rounded-full text-body text-ink-2 bg-line-soft active:bg-line-soft transition-colors">
            深度版 + 解读
          </button>
          <button className="shrink-0 px-4 py-1.5 rounded-full text-body text-ink-2 bg-line-soft active:bg-line-soft transition-colors">
            全家套餐
          </button>
        </div>

        {/* 即将开始活动卡 */}
        <div
          className="mt-4 rounded-md p-4 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #F4F8FF 0%, #EAF1FE 60%, #E3ECFD 100%)",
          }}
        >
          <div className="flex items-start justify-between gap-3 relative">
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/85 text-caption-xs text-brand-blue-bright-600 font-medium">
                <span className="w-1 h-1 rounded-full bg-brand-blue-bright-600 animate-pulse" />
                <span>双 11 限时 5 折 · 11 月 11 日 0 点</span>
              </div>

              <div className="mt-2 text-title font-bold text-ink-1 leading-tight">
                深度版 16S 检测 ¥899 → ¥449
              </div>

              <div className="flex items-center gap-3 mt-2.5 flex-wrap">
                <div className="flex items-center gap-1 text-caption text-ink-2">
                  <CheckCircleIcon />
                  <span>含营养师 1V1 解读</span>
                </div>
                <div className="flex items-center gap-1 text-caption text-ink-2">
                  <CheckCircleIcon />
                  <span>赠定制方案 1 个月</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-col items-center pt-0.5">
              <div className="text-caption-xs text-ink-2 mb-1">距活动开始</div>
              <div className="flex items-end gap-0.5">
                <div
                  className="rounded-xs bg-white px-1.5 py-0.5 min-w-6 text-center text-title font-bold text-brand-blue-bright-600 leading-none"
                  style={{ boxShadow: "var(--shadow-brand-glow)" }}
                >
                  18
                </div>
                <span className="text-caption-xs text-ink-2 mb-0.5">天</span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-dashed border-ink-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1.5">
                {["#FFCDA4", "#B5D1F3", "#C8E6D0"].map((c) => (
                  <div
                    key={c}
                    className="w-4 h-4 rounded-full border-[1.5px] border-white"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <span className="text-caption-xs text-ink-2">
                <span className="font-bold text-ink-1">1,247</span> 人已订阅提醒
              </span>
            </div>
            <span className="text-caption-xs text-[var(--color-accent-warm-500)] font-medium">
              开抢前 1 小时通知
            </span>
          </div>
        </div>

        <button
          className="mt-3 w-full flex items-center justify-center gap-2 py-3 rounded-md text-white text-title font-bold relative overflow-hidden active:scale-[0.98] transition-transform"
          style={{
            background:
              "linear-gradient(135deg, #2E72F6 0%, #3B82F6 50%, #4A90F8 100%)",
            boxShadow:
              "0 8px 18px rgba(46,114,246,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
          }}
        >
          <span
            className="absolute inset-x-0 top-0 h-1/2 opacity-50 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 100%)",
            }}
          />
          <Bell className="w-[18px] h-[18px] relative" strokeWidth={2.5} fill="white" />
          <span className="relative">活动提醒</span>
        </button>
        <div className="mt-2 text-center text-caption-xs text-ink-3">
          开抢前 1 小时通知 · 不发送任何骚扰短信
        </div>
      </div>

      {/* 数据条 */}
      <div className="mx-3 mt-4">
        <div
          className="rounded-md px-4 py-3 flex items-center justify-between"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(232,239,251,0.7) 100%)",
            backdropFilter: "blur(8px)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #E8EFFB 0%, #DCE6F5 100%)",
              }}
            >
              <svg viewBox="0 0 20 20" className="w-3.5 h-3.5" fill="none">
                <path
                  d="M3 17 L3 12 L7 12 L7 17 M9 17 L9 7 L13 7 L13 17 M15 17 L15 10 L19 10 L19 17"
                  stroke="#2E72F6"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-caption-xs text-ink-2">本月调理用户</div>
              <div className="text-body font-bold text-ink-1">
                <span className="text-brand-blue-bright-600">12,348</span> 人
              </div>
            </div>
          </div>
          <div className="h-6 w-px bg-line-strong" />
          <div className="leading-tight text-right">
            <div className="text-caption-xs text-ink-2">数据更新</div>
            <div className="text-body-sm font-medium text-ink-1">今日 09:00</div>
          </div>
        </div>
      </div>

      {/* 页脚 */}
      <div className="mt-5 px-6 pb-7">
        <div className="h-px bg-line-strong/70 mb-4" />
        <div className="flex items-center justify-center gap-3 text-body-sm text-ink-2">
          <Link href="/" className="hover:text-brand-blue-bright-600 transition-colors">
            腾讯健康相关协议
          </Link>
          <span className="w-px h-2.5 bg-ink-4" />
          <Link href="/" className="hover:text-brand-blue-bright-600 transition-colors">
            意见反馈
          </Link>
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5 opacity-60">
          <div
            className="w-[18px] h-[18px] rounded-xs flex items-center justify-center"
            style={{ background: "var(--color-ink-4)" }}
          >
            <svg viewBox="0 0 24 24" className="w-[11px] h-[11px]">
              <rect x="10" y="5" width="4" height="14" rx="1.2" fill="white" />
              <rect x="5" y="10" width="14" height="4" rx="1.2" fill="white" />
            </svg>
          </div>
          <span className="text-body-sm font-bold text-ink-3">腾讯健康</span>
          <span className="text-caption text-ink-4 ml-1">
            您的随身肠道健康助手
          </span>
        </div>
      </div>
    </div>
  )
}

/* ============ 状态箭头（偏低/偏高） ============ */
function StatusArrow({ dir, color }: { dir: string; color: string }) {
  return (
    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 shrink-0">
      {dir === "down" ? (
        <path
          d="M6 2 L6 9 M3 6 L6 9 L9 6"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      ) : (
        <path
          d="M6 10 L6 3 M3 6 L6 3 L9 6"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
    </svg>
  )
}

/* ============ 诊断概览：方案预览小卡 ============ */
function PreviewSachet({
  cat,
  name,
  dose,
  color,
  catBg,
}: {
  cat: string
  name: string
  dose: string
  color: string
  catBg: string
}) {
  const gradId = `prev-${cat}-${name.length}-${color.slice(1)}`
  return (
    <div
      className="shrink-0 w-[118px] rounded-md p-2.5 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%)",
        border: "1px solid var(--color-line-soft)",
        boxShadow:
          "0 2px 6px rgba(31,107,217,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="px-1.5 py-[1px] rounded-xs text-caption-xs font-bold"
          style={{ color, background: catBg }}
        >
          {cat}
        </span>
      </div>
      <div className="mt-1.5 mx-auto w-10 h-8 relative">
        <svg viewBox="0 0 44 36" className="w-full h-full">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={color} stopOpacity="0.20" />
              <stop offset="100%" stopColor={color} stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M4 6 L40 6 L40 32 Q40 34 38 34 L6 34 Q4 34 4 32 Z"
            fill={`url(#${gradId})`}
            stroke={color}
            strokeWidth="1"
          />
          <path
            d="M4 6 L40 6"
            stroke={color}
            strokeWidth="1"
            strokeDasharray="2 1.5"
          />
          <rect
            x="10"
            y="2"
            width="24"
            height="4"
            rx="0.6"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        </svg>
      </div>
      <div className="text-caption-xs font-bold text-ink-1 mt-1 leading-tight line-clamp-2 h-7">
        {name}
      </div>
      <div className="text-caption-xs text-ink-2 mt-0.5">{dose}</div>
    </div>
  )
}

/* ============ 跟踪卡片：含进度 ============ */
function SachetTrackCard({
  cat,
  name,
  dose,
  used,
  total,
  color,
  catBg,
}: {
  cat: string
  name: string
  dose: string
  used: number
  total: number
  color: string
  catBg: string
}) {
  const percent = Math.min(100, Math.round((used / total) * 100))
  const left = total - used
  return (
    <div
      className="rounded-md p-2.5"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 100%)",
        border: "1px solid var(--color-line-soft)",
        boxShadow:
          "0 2px 6px rgba(31,107,217,0.06), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span
          className="px-1.5 py-0.5 rounded text-caption-xs font-medium"
          style={{ color, background: catBg }}
        >
          {cat}
        </span>
        <span className="text-caption-xs text-ink-3">{total} 袋</span>
      </div>
      <div className="text-body-sm font-bold text-ink-1 leading-tight">
        {name}
      </div>
      <div className="text-caption-xs text-ink-2 mt-1.5">{dose}</div>
      <div className="h-0.5 rounded-full bg-line-soft mt-2 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{ width: `${percent}%`, background: color }}
        />
      </div>
      <div className="flex items-center justify-between mt-1">
        <span className="text-caption-xs text-ink-3">
          已用 {used}/{total}
        </span>
        <span className="text-caption-xs font-bold" style={{ color }}>
          剩 {left} 天
        </span>
      </div>
    </div>
  )
}

/* ============ 小火苗 ============ */
function FlameIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3 h-3 shrink-0">
      <defs>
        <linearGradient id="flameGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--color-accent-warm-500)" />
          <stop offset="100%" stopColor="var(--color-accent-warm-700)" />
        </linearGradient>
      </defs>
      <path
        d="M8 1.5 C9 3 11 4.5 11 7 C11 8 10.5 8.6 10 9 C10.4 7.8 9.6 6.6 8.5 6 C8.8 7.5 8 8 7 9 C5.6 10.4 5 11.5 5 12.5 C5 14.4 6.4 15 8 15 C10 15 12 13.6 12 11 C12 8 9 6.5 8 1.5 Z"
        fill="url(#flameGrad)"
      />
    </svg>
  )
}

/* ============ 百科图标 ============ */
function EncyclopediaIcon() {
  return (
    <svg viewBox="0 0 28 28" className="w-7 h-7">
      <defs>
        <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCE6F5" />
          <stop offset="100%" stopColor="#ECF1FB" />
        </linearGradient>
      </defs>
      <rect x="4" y="5" width="20" height="18" rx="2.5" fill="url(#bookGrad)" />
      <path d="M14 5v18" stroke="var(--color-ink-4)" strokeWidth="1" strokeLinecap="round" />
      <path
        d="M7.5 10h4M7.5 13h3M16.5 10h4M16.5 13h4M16.5 16h3"
        stroke="var(--color-ink-4)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/* ============ 采样指导图标 ============ */
function SampleIcon() {
  return (
    <svg viewBox="0 0 28 28" className="w-7 h-7">
      <defs>
        <radialGradient id="sampleBg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#DCE6F5" />
          <stop offset="70%" stopColor="#ECF1FB" />
          <stop offset="100%" stopColor="#ECF1FB" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="14" cy="14" r="13" fill="url(#sampleBg)" />
      <path
        d="M11 6 L17 6 L17 18 Q17 21 14 21 Q11 21 11 18 Z"
        fill="none"
        stroke="var(--color-ink-4)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M11 14 Q14 13 17 14 L17 18 Q17 20.5 14 20.5 Q11 20.5 11 18 Z"
        fill="var(--color-ink-4)"
        opacity="0.55"
      />
      <path d="M10 6 L18 6" stroke="var(--color-ink-4)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/* ============ 实验室小图标 ============ */
function LabIcon() {
  return (
    <svg viewBox="0 0 14 14" className="w-3 h-3" fill="none">
      <path
        d="M5.5 2 L5.5 6 L3 11 Q3 12.5 4.5 12.5 L9.5 12.5 Q11 12.5 11 11 L8.5 6 L8.5 2"
        stroke="var(--color-ink-3)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M4.5 2 L9.5 2" stroke="var(--color-ink-3)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="6" cy="9.5" r="0.8" fill="var(--color-ink-3)" />
      <circle cx="8.5" cy="10.5" r="0.6" fill="var(--color-ink-3)" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
      <rect
        x="3"
        y="5"
        width="18"
        height="16"
        rx="2"
        stroke="var(--color-ink-3)"
        strokeWidth="1.5"
      />
      <path
        d="M3 10h18M8 3v4M16 3v4"
        stroke="var(--color-ink-3)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 14v4M10 16h4"
        stroke="var(--color-ink-3)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 14 14" className="w-[11px] h-[11px]">
      <path
        d="M7 1.5 C4.8 1.5 3 3.3 3 5.5 C3 8.5 7 12.5 7 12.5 C7 12.5 11 8.5 11 5.5 C11 3.3 9.2 1.5 7 1.5 Z"
        fill="none"
        stroke="var(--color-ink-3)"
        strokeWidth="1.2"
      />
      <circle cx="7" cy="5.5" r="1.5" fill="var(--color-ink-3)" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 16 16" className="w-3.5 h-3.5">
      <circle cx="8" cy="8" r="7" fill="#E8EFFB" />
      <path
        d="M5 8.2 L7 10 L11 6"
        stroke="#3B82F6"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

/* ============ HERO 卡片 1 - 16S 检测套盒 ============ */
function TestKitCard() {
  return (
    <div
      className="rounded-xl p-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #FAFBFD 60%, #F5F7FA 100%)",
        boxShadow:
          "0 10px 24px rgba(31,107,217,0.10), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div className="absolute left-0 top-4 w-0.5 h-[26px] bg-brand-blue-bright-600 rounded-r-full" />

      <div className="flex items-start justify-between">
        <div className="pt-1">
          <div className="text-[22px] font-bold text-ink-1 leading-tight">
            16S 肠道菌群检测
          </div>
          <div className="text-body text-ink-2 mt-1.5">
            居家采样、CFDA 合作实验室
          </div>
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            <div className="inline-flex items-baseline gap-0.5 px-2 py-0.5 rounded-md bg-[var(--color-accent-warm-100)] text-[var(--color-accent-warm-500)]">
              <span className="text-caption-xs font-medium">¥</span>
              <span className="text-body font-bold leading-none">499</span>
              <span className="text-caption-xs">起</span>
            </div>
            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-line-soft">
              <span className="w-1 h-1 rounded-full bg-brand-blue-bright-600 animate-pulse" />
              <span className="text-caption-xs font-medium text-brand-blue-bright-600">
                现货 38 盒
              </span>
            </div>
          </div>
        </div>
        <div className="relative w-[110px] h-[90px] shrink-0 -mt-1">
          <ScientistIllustration />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-3">
        <div
          className="rounded-md p-3 pt-3 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #EAF1FE 0%, #F0F5FE 60%, #F5F8FE 100%)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-0.5 h-2.5 rounded-full bg-brand-blue-bright-600" />
            <div className="text-body-lg font-bold text-ink-1">标准版</div>
          </div>
          <div className="text-caption text-ink-2 mt-1">含图文报告</div>
          <button
            className="mt-2.5 px-3.5 py-1.5 rounded-full text-white text-body-sm font-medium"
            style={{
              background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
              boxShadow: "var(--shadow-brand-glow)",
            }}
          >
            ¥499 预约
          </button>
          <div className="absolute right-1 bottom-1 opacity-25 pointer-events-none">
            <KitBgIcon color="#A8C3F0" />
          </div>
        </div>

        <div
          className="rounded-md p-3 pt-3 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, var(--color-accent-warm-50) 0%, #FFF9F2 60%, #FFFCF6 100%)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <span className="w-0.5 h-2.5 rounded-full bg-[var(--color-accent-warm-500)]" />
            <div className="text-body-lg font-bold text-ink-1">深度版</div>
          </div>
          <div className="text-caption text-ink-2 mt-1">+ 1V1 解读</div>
          <button
            className="mt-2.5 px-3.5 py-1.5 rounded-full text-white text-body-sm font-medium"
            style={{
              background: "linear-gradient(135deg, var(--color-accent-warm-500) 0%, #FFA866 100%)",
              boxShadow: "var(--shadow-warm-glow)",
            }}
          >
            ¥899 预约
          </button>
          <div className="absolute right-1 bottom-1 opacity-25 pointer-events-none">
            <KitBgIcon color="#FFCDA4" />
          </div>
        </div>
      </div>

      <div
        className="mt-2.5 rounded-md p-3 pb-2.5"
        style={{ background: "var(--color-line-soft)" }}
      >
        <div className="flex items-center gap-1.5">
          <div
            className="px-1.5 py-0.5 rounded-xs text-white text-caption-xs font-bold tracking-wider"
            style={{
              background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
            }}
          >
            QA
          </div>
          <span className="text-body-lg font-bold text-ink-1">
            为什么要做肠道菌群检测？
          </span>
        </div>
        <div className="text-body-sm text-ink-2 mt-1.5 leading-relaxed">
          肠道菌群影响免疫、代谢、情绪与睡眠。16S rRNA
          测序可识别上千种菌种丰度，找出有益菌、有害菌的失衡点，是个性化益生菌方案的科学起点
          <span className="text-brand-blue-bright-600 font-medium ml-0.5">详情</span>
          <ChevronRight
            className="w-[11px] h-[11px] text-brand-blue-bright-600 inline-block ml-0.5 -mt-0.5"
            strokeWidth={2.5}
          />
        </div>
      </div>
    </div>
  )
}

/* ============ HERO 卡片 2 - 专属调理方案 ============ */
function PersonalPlanCard() {
  return (
    <div
      className="rounded-lg p-4 pr-3 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #EAF4FB 0%, #F2F8FC 45%, #F5F7FA 100%)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      <div className="absolute left-0 top-4 w-0.5 h-[26px] bg-brand-blue-bright-600 rounded-r-full" />

      <div className="flex items-start justify-between">
        <div className="pt-1">
          <div className="text-[22px] font-bold text-ink-1 leading-tight">
            一人一方·独立分装
          </div>
          <div className="text-body text-ink-2 mt-1.5">
            按报告精准配比、逐袋拆分
          </div>
          <div className="inline-flex items-center gap-1.5 mt-2 px-2 py-0.5 rounded-md bg-[var(--color-accent-warm-100)]">
            <svg viewBox="0 0 14 14" className="w-2.5 h-2.5" fill="none">
              <path
                d="M1 10 L4 6 L7 8 L10 3 L13 5"
                stroke="var(--color-accent-warm-500)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-caption-xs font-medium text-[var(--color-accent-warm-500)]">
              用户 30 天肠道指数 <span className="font-bold">+18%</span>
            </span>
          </div>
        </div>
        <div className="relative w-[100px] h-[95px] shrink-0 -mt-2">
          <PlanIllustration />
        </div>
      </div>

      {/* 调理时间线 */}
      <div
        className="mt-3 rounded-md p-3 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #EAF1FE 0%, #F0F5FE 60%, #F5F8FE 100%)",
        }}
      >
        <div className="flex items-center justify-between mb-2.5">
          <div className="text-body-sm font-bold text-ink-1">
            个性化调理时间线
          </div>
          <span className="text-caption-xs text-ink-2">30 天 · 6 种菌株</span>
        </div>
        <div className="flex items-center gap-1">
          {[
            { label: "采样", desc: "第 1 天", active: true },
            { label: "起效", desc: "第 7 天", active: true },
            { label: "重建", desc: "第 14 天", active: true },
            { label: "稳态", desc: "第 30 天", active: false },
          ].map((step, idx, arr) => (
            <div key={step.label} className="flex-1 flex items-center">
              <div className="flex flex-col items-center gap-1 shrink-0">
                <div
                  className={`w-2.5 h-2.5 rounded-full flex items-center justify-center ${
                    step.active ? "bg-brand-blue-bright-600" : "bg-ink-4"
                  }`}
                >
                  {step.active && (
                    <div className="w-0.5 h-0.5 rounded-full bg-white" />
                  )}
                </div>
                <div className="text-caption-xs text-ink-1 font-medium leading-none">
                  {step.label}
                </div>
                <div className="text-caption-xs text-ink-2 leading-none">
                  {step.desc}
                </div>
              </div>
              {idx < arr.length - 1 && (
                <div
                  className={`flex-1 h-[1.5px] mx-1 -mt-4 ${
                    arr[idx + 1].active ? "bg-brand-blue-bright-600" : "bg-ink-4"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2.5">
        <button
          className="rounded-sm py-2 px-2.5 flex items-center justify-between active:scale-[0.98] transition-transform"
          style={{
            background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
            boxShadow: "var(--shadow-brand-glow)",
          }}
        >
          <div className="text-left">
            <div className="text-body-sm font-bold text-white leading-tight">
              30 天定制方案
            </div>
            <div className="text-caption-xs text-white/85 mt-[1px]">
              ¥698 起·6 袋
            </div>
          </div>
          <ChevronRight className="w-3 h-3 text-white" strokeWidth={2.5} />
        </button>
        <button className="rounded-sm py-2 px-2.5 flex items-center justify-between bg-white border border-brand-blue-100 active:bg-line-soft transition-colors">
          <div className="text-left">
            <div className="text-body-sm font-bold text-ink-1 leading-tight">
              订阅装·月省 20%
            </div>
            <div className="text-caption-xs text-ink-2 mt-[1px]">
              免运·随时可停
            </div>
          </div>
          <ChevronRight
            className="w-3 h-3 text-brand-blue-bright-600"
            strokeWidth={2.5}
          />
        </button>
      </div>

      <div
        className="mt-2.5 rounded-md p-3 pb-2.5"
        style={{ background: "var(--color-line-soft)" }}
      >
        <div className="flex items-center gap-1.5">
          <div
            className="px-1.5 py-0.5 rounded-xs text-white text-caption-xs font-bold tracking-wider"
            style={{
              background: "linear-gradient(135deg, #2E72F6 0%, #4A90F8 100%)",
            }}
          >
            QA
          </div>
          <span className="text-body-lg font-bold text-ink-1">
            和市面上的益生菌有何不同？
          </span>
        </div>
        <div className="text-body-sm text-ink-2 mt-1.5 leading-relaxed">
          市售产品多为预配组合，不针对个人菌群差异；我们依据你的 16S
          报告，从益生菌、益生元、后生元中精选 5-8
          种菌株，按单一计量独立分装，针对性补充缺失菌、抑制异常菌
          <span className="text-brand-blue-bright-600 font-medium ml-0.5">详情</span>
          <ChevronRight
            className="w-[11px] h-[11px] text-brand-blue-bright-600 inline-block ml-0.5 -mt-0.5"
            strokeWidth={2.5}
          />
        </div>
      </div>
    </div>
  )
}

/* ============ 网格项 ============ */
function GridItem({
  icon,
  title,
  badge,
  dotColor,
}: {
  icon: React.ReactNode
  title: string
  badge?: string
  dotColor?: string
}) {
  return (
    <div className="flex flex-col items-center relative cursor-pointer group">
      <div className="relative">
        <div
          className="w-12 h-12 rounded-md flex items-center justify-center transition-transform group-active:scale-90"
          style={{
            background: "linear-gradient(135deg, #EEF3FC 0%, #E4ECF8 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.7), 0 2px 6px rgba(46,114,246,0.06)",
          }}
        >
          {icon}
        </div>
        {dotColor && (
          <span
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-[2px] border-white"
            style={{ background: dotColor }}
          />
        )}
        {badge && (
          <div
            className="absolute -top-1.5 left-1/2 -translate-x-1/2 px-1.5 py-[1px] rounded-full text-caption-xs font-bold whitespace-nowrap z-10 leading-tight bg-white"
            style={{
              color: "var(--color-accent-warm-500)",
              border: "1px solid #FFD3B5",
              boxShadow: "var(--shadow-warm-glow)",
            }}
          >
            {badge}
          </div>
        )}
      </div>
      <span className="text-body-sm text-ink-1 font-medium mt-1.5">
        {title}
      </span>
    </div>
  )
}

/* ============ 统一图标系统 ============ */
function UnifiedIcon({ type }: { type: string }) {
  const stroke = "#2E72F6"
  const common = {
    viewBox: "0 0 24 24",
    className: "w-6 h-6",
    fill: "none" as const,
  }
  switch (type) {
    case "probiotic":
      return (
        <svg {...common}>
          <rect
            x="3.5"
            y="9"
            width="10"
            height="6"
            rx="3"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <rect
            x="11.5"
            y="13.5"
            width="9"
            height="5"
            rx="2.5"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <circle cx="6.5" cy="12" r="0.8" fill={stroke} />
          <circle cx="10" cy="12" r="0.8" fill={stroke} />
          <circle cx="14.5" cy="16" r="0.8" fill={stroke} />
          <circle cx="18" cy="16" r="0.8" fill={stroke} />
          <path
            d="M16 6 L17 4 M19 7 L21 6 M16 9 L18 10"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )
    case "prebiotic":
      return (
        <svg {...common}>
          <path
            d="M12 4 Q7 6 6 11 Q5 16 8 19 Q11 21 13 19 Q16 17 16 14 Q16 11 14 9 Q12 7 12 4 Z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 6 L12 18 M9 11 L13 11 M9.5 14 L13 14"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="18" cy="7" r="1.5" stroke={stroke} strokeWidth="1.4" />
          <circle cx="19.5" cy="11" r="1" stroke={stroke} strokeWidth="1.4" />
        </svg>
      )
    case "postbiotic":
      return (
        <svg {...common}>
          <path
            d="M8 5 L16 5 L16 8 L17 9 L17 19 Q17 20 16 20 L8 20 Q7 20 7 19 L7 9 L8 8 Z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7 13 Q12 11 17 13"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="10" cy="16" r="1" fill={stroke} />
          <circle cx="13.5" cy="17" r="0.8" fill={stroke} />
          <path
            d="M10 4 L10 2.5 M14 4 L14 2.5"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )
    case "formula":
      return (
        <svg {...common}>
          <rect
            x="3"
            y="6"
            width="6"
            height="14"
            rx="1"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="10"
            y="4"
            width="6"
            height="16"
            rx="1"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <rect
            x="17"
            y="8"
            width="4.5"
            height="12"
            rx="1"
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M3 9 L9 9 M10 7 L16 7 M17 11 L21.5 11"
            stroke={stroke}
            strokeWidth="1.3"
            strokeDasharray="1.5 1"
          />
        </svg>
      )
    case "test":
      return (
        <svg {...common}>
          <path
            d="M9 3 L15 3 L15 14 Q15 17 12 17 Q9 17 9 14 Z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9 11 Q12 9.5 15 11 L15 14 Q15 16.5 12 16.5 Q9 16.5 9 14 Z"
            fill={stroke}
            opacity="0.18"
          />
          <path
            d="M8 3 L16 3"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="11" cy="13" r="0.9" fill={stroke} />
          <circle cx="13.5" cy="15" r="0.7" fill={stroke} />
          <path
            d="M5 19 L7.5 19 M16.5 19 L19 19 M5 21 L8 21 M16 21 L19 21"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      )
    case "strain":
      return (
        <svg {...common}>
          <rect
            x="3.5"
            y="11"
            width="11"
            height="6"
            rx="3"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <circle cx="6.5" cy="14" r="0.8" fill={stroke} />
          <circle cx="10" cy="14" r="0.8" fill={stroke} />
          <circle cx="13" cy="14" r="0.8" fill={stroke} />
          <path
            d="M18 3 L19.6 6.4 L23.3 7 L20.6 9.6 L21.2 13.3 L18 11.5 L14.8 13.3 L15.4 9.6 L12.7 7 L16.4 6.4 Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      )
    case "subscription":
      return (
        <svg {...common}>
          <rect
            x="6"
            y="7"
            width="12"
            height="13"
            rx="1.5"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <path
            d="M6 11 L18 11"
            stroke={stroke}
            strokeWidth="1.3"
            strokeDasharray="1.5 1"
          />
          <path
            d="M9 7 L9 5 Q9 4 10 4 L14 4 Q15 4 15 5 L15 7"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 16 Q10.5 14.5 12 14.5 Q14 14.5 15 16 M15 16 L15 14.7 M15 16 L13.5 16"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 18 Q13.5 19.5 12 19.5 Q10 19.5 9 18 M9 18 L9 19.3 M9 18 L10.5 18"
            stroke={stroke}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case "more":
      return (
        <svg {...common}>
          <rect
            x="4"
            y="4"
            width="6.5"
            height="6.5"
            rx="1.6"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <rect
            x="13.5"
            y="4"
            width="6.5"
            height="6.5"
            rx="1.6"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <rect
            x="4"
            y="13.5"
            width="6.5"
            height="6.5"
            rx="1.6"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <path
            d="M16.75 14.5 L16.75 19.5 M14.25 17 L19.25 17"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return null
  }
}

/* 检测套盒装饰 */
function KitBgIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 60 60" className="w-[60px] h-[60px]">
      <g transform="translate(8 12)">
        <rect x="0" y="0" width="40" height="32" rx="3" fill={color} />
        <rect x="4" y="4" width="32" height="6" rx="1" fill="white" opacity="0.55" />
        <rect x="6" y="14" width="8" height="14" rx="1" fill="white" opacity="0.55" />
        <rect x="16" y="14" width="8" height="14" rx="1" fill="white" opacity="0.55" />
        <rect x="26" y="14" width="8" height="14" rx="1" fill="white" opacity="0.55" />
      </g>
      <text
        x="30"
        y="52"
        textAnchor="middle"
        fontSize="9"
        fontWeight="bold"
        fill={color}
      >
        16S
      </text>
    </svg>
  )
}

/* ============ 16S 实验员插画 ============ */
function ScientistIllustration() {
  return (
    <svg viewBox="0 0 110 90" className="w-full h-full">
      <defs>
        <linearGradient id="sciBgCircle" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#DCE9FF" />
          <stop offset="100%" stopColor="#EAF1FE" />
        </linearGradient>
        <linearGradient id="sciHair" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3A2F2A" />
          <stop offset="100%" stopColor="#5A4A42" />
        </linearGradient>
        <linearGradient id="sciSkin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE0CB" />
          <stop offset="100%" stopColor="#F9CDAE" />
        </linearGradient>
        <linearGradient id="sciCoat" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F0F2F7" />
        </linearGradient>
        <linearGradient id="sciTube" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A8C3F0" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#2E72F6" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <circle cx="58" cy="42" r="40" fill="url(#sciBgCircle)" opacity="0.85" />
      <path
        d="M14 18 L19 15 L24 18 L24 24 L19 27 L14 24 Z"
        fill="#C8D9F5"
        opacity="0.55"
      />
      <path
        d="M88 60 L92 58 L96 60 L96 64 L92 66 L88 64 Z"
        fill="#C8D9F5"
        opacity="0.4"
      />
      <path
        d="M38 32 Q38 18 56 16 Q74 18 76 34 L76 44 Q76 48 72 48 L42 48 Q38 48 38 44 Z"
        fill="url(#sciHair)"
      />
      <ellipse cx="57" cy="38" rx="14" ry="16" fill="url(#sciSkin)" />
      <path
        d="M42 28 Q44 20 58 20 Q72 22 73 32 Q70 26 64 26 Q56 28 50 30 Q46 31 42 32 Z"
        fill="url(#sciHair)"
      />
      <path
        d="M71 34 Q76 40 74 50 L70 50 Q72 42 70 36 Z"
        fill="url(#sciHair)"
      />
      <ellipse cx="52" cy="40" rx="1.4" ry="2" fill="#2A1F1A" />
      <ellipse cx="62" cy="40" rx="1.4" ry="2" fill="#2A1F1A" />
      <path
        d="M49 36 Q52 35 55 36"
        stroke="#3A2F2A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M59 36 Q62 35 65 36"
        stroke="#3A2F2A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="48" cy="44" rx="2.5" ry="1.5" fill="#FFB8A8" opacity="0.5" />
      <ellipse cx="66" cy="44" rx="2.5" ry="1.5" fill="#FFB8A8" opacity="0.5" />
      <path
        d="M54 47 Q57 50 60 47"
        stroke="#C97766"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 60 Q36 54 44 53 L48 51 L57 56 L66 51 L70 53 Q78 54 78 60 L78 90 L36 90 Z"
        fill="url(#sciCoat)"
      />
      <path
        d="M48 51 L57 60 L66 51 L60 56 L57 60 L54 56 Z"
        fill="#E5E9F0"
      />
      <circle cx="57" cy="68" r="1" fill="var(--color-ink-4)" />
      <circle cx="57" cy="74" r="1" fill="var(--color-ink-4)" />
      {/* 手举试管 */}
      <g transform="rotate(15 76 58)">
        <ellipse cx="76" cy="58" rx="3.5" ry="5" fill="url(#sciSkin)" />
        <rect
          x="74"
          y="44"
          width="4"
          height="14"
          rx="1.6"
          fill="url(#sciTube)"
          stroke="#2E72F6"
          strokeWidth="0.8"
        />
        <rect x="73" y="42" width="6" height="2.4" rx="0.6" fill="#2E72F6" />
        <circle cx="76" cy="55" r="0.8" fill="#2E72F6" />
        <circle cx="75" cy="52" r="0.6" fill="#2E72F6" />
      </g>
    </svg>
  )
}

/* ============ 调理方案插画 ============ */
function PlanIllustration() {
  return (
    <svg viewBox="0 0 100 95" className="w-full h-full">
      <defs>
        <linearGradient id="planBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D9ECF6" />
          <stop offset="100%" stopColor="#E8F2F8" />
        </linearGradient>
        <linearGradient id="planHair" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3A2F2A" />
          <stop offset="100%" stopColor="#5A4A42" />
        </linearGradient>
        <linearGradient id="planSkin" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE0CB" />
          <stop offset="100%" stopColor="#F9CDAE" />
        </linearGradient>
        <linearGradient id="planTop" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7AA4E8" />
          <stop offset="100%" stopColor="#5A87D6" />
        </linearGradient>
      </defs>

      <circle cx="53" cy="45" r="42" fill="url(#planBg)" opacity="0.85" />
      <path
        d="M10 20 L14 17 L18 20 L18 26 L14 29 L10 26 Z"
        fill="#B8D4E5"
        opacity="0.5"
      />
      <path
        d="M82 65 L85 63 L88 65 L88 69 L85 71 L82 69 Z"
        fill="#B8D4E5"
        opacity="0.4"
      />

      <path
        d="M33 32 Q33 16 52 14 Q72 16 75 34 L75 50 Q75 54 71 54 L37 54 Q33 54 33 50 Z"
        fill="url(#planHair)"
      />
      <ellipse cx="53" cy="38" rx="14" ry="16" fill="url(#planSkin)" />
      <path
        d="M37 30 Q40 18 54 18 Q70 20 72 32 Q68 26 62 27 Q54 30 47 32 Q42 33 37 32 Z"
        fill="url(#planHair)"
      />
      <path
        d="M67 32 Q73 40 71 52 L67 52 Q70 44 67 36 Z"
        fill="url(#planHair)"
      />

      <path
        d="M46 40 Q48.5 42 51 40"
        stroke="#2A1F1A"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M56 40 Q58.5 42 61 40"
        stroke="#2A1F1A"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M44 35 Q47 34 50 35"
        stroke="#3A2F2A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M55 35 Q58 34 61 35"
        stroke="#3A2F2A"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="44" cy="44" rx="2.6" ry="1.5" fill="#FFB8A8" opacity="0.5" />
      <ellipse cx="63" cy="44" rx="2.6" ry="1.5" fill="#FFB8A8" opacity="0.5" />
      <path
        d="M50 48 Q53 51 56 48"
        stroke="#C97766"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M30 70 Q30 60 40 58 L46 56 L53 60 L60 56 L66 58 Q76 60 76 70 L76 95 L30 95 Z"
        fill="url(#planTop)"
      />
      <path
        d="M46 56 Q49 62 53 62 Q57 62 60 56 L60 60 Q57 64 53 64 Q49 64 46 60 Z"
        fill="#4A77C8"
      />

      {/* 双手轻捧腹部 */}
      <path
        d="M32 70 Q34 78 42 80 Q48 81 50 78 L50 73 Q44 73 40 70 Z"
        fill="url(#planTop)"
      />
      <path
        d="M74 70 Q72 78 64 80 Q58 81 56 78 L56 73 Q62 73 66 70 Z"
        fill="url(#planTop)"
      />
      <ellipse cx="49" cy="79" rx="3.6" ry="3" fill="url(#planSkin)" />
      <ellipse cx="57" cy="79" rx="3.6" ry="3" fill="url(#planSkin)" />

      {/* 腹部"善待肠道"心形 */}
      <path
        d="M53 70 C51.5 68 49 68.5 49 70.5 C49 72.5 53 75 53 75 C53 75 57 72.5 57 70.5 C57 68.5 54.5 68 53 70 Z"
        fill="#FFB8A8"
        opacity="0.85"
      />
    </svg>
  )
}
