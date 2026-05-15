"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, ThumbsUp } from "lucide-react"
import Link from "next/link"

// 医生数据
const doctors = [
  {
    name: "彭庆薪",
    title: "副主任医师",
    hospital: "首都医科大学附属",
    department: "骨科",
    rating: 4897,
    responseTime: "22分钟",
    price: 12,
  },
  {
    name: "颜剑文",
    title: "主治医师",
    hospital: "首都医科大学附属",
    department: "骨科",
    rating: 556,
    responseTime: "14分钟",
    price: 15,
  },
]

// 服务数据
const services = [
  { title: "颈椎病疾病百科", desc: "去看看", action: "一键查看" },
  { title: "颈椎病挂号咨询", desc: "", action: "一键查看" },
  { title: "在线咨询医生", desc: "3分钟快速接诊", action: "查看名医" },
  { title: "运动健身", desc: "周大600步,总分10万红包", action: "参与瓜分" },
]

// 相关测评
const assessments = [
  { title: "失眠程度测评", count: "14万", questions: 4, time: "约1分钟" },
  { title: "焦虑测评", count: "22万", questions: 20, time: "约13分" },
]

export default function HealthScorePage() {
  const [activeTab, setActiveTab] = useState("result")

  return (
    <div className="min-h-screen bg-line-soft max-w-md mx-auto relative antialiased">
      {/* 背景装饰 */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-brand-blue-50 to-transparent opacity-60 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[200px] h-[200px] bg-brand-blue-50 rounded-full blur-3xl opacity-40 pointer-events-none" />

      {/* 状态栏模拟 */}
      <div className="relative z-10 bg-transparent px-5 pt-2.5 pb-1 flex justify-between items-center">
        <span className="text-body-lg font-semibold text-ink-1 tracking-[-0.01em]">09:41</span>
        <div className="flex items-center gap-1 text-caption text-ink-1">
          <svg className="w-[18px] h-[18px] opacity-90" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
          </svg>
          <span className="font-medium text-caption ml-0.5">5A</span>
          <div className="w-[1px] h-2.5 bg-ink-4 mx-0.5" />
          <span className="font-medium text-caption">4G</span>
          <div className="flex items-center ml-1">
            <div className="w-[22px] h-[11px] border-[1.5px] border-ink-1 rounded-xs relative flex items-center p-[1.5px]">
              <div className="h-full bg-ink-1 rounded-xs" style={{ width: '65%' }} />
            </div>
            <div className="w-[1.5px] h-1 bg-ink-1 rounded-r-full ml-[0.5px]" />
          </div>
        </div>
      </div>

      {/* 顶部导航栏 */}
      <div className="relative z-10 flex items-center justify-between px-4 py-2 bg-transparent">
        <Link href="/">
          <button className="w-8 h-8 flex items-center justify-center">
            <ChevronLeft className="w-5 h-5 text-ink-1" />
          </button>
        </Link>
        <h1 className="text-title font-semibold text-ink-1">颈椎健康测评</h1>
        <div className="flex items-center gap-1.5">
          <div className="w-8 h-8 rounded-full bg-line-soft flex items-center justify-center border border-line-soft">
            <div className="flex gap-0.5">
              <div className="w-1 h-1 rounded-full bg-ink-1" />
              <div className="w-1 h-1 rounded-full bg-ink-1" />
              <div className="w-1 h-1 rounded-full bg-ink-1" />
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-ink-1 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full border-[1.5px] border-white" />
          </div>
        </div>
      </div>

      {/* Tab切换 */}
      <div className="relative z-10 flex items-center gap-2.5 px-4 py-2">
        <button 
          className={`px-3 py-1.5 rounded-full text-body transition-colors ${activeTab === "tencent" ? "bg-brand-blue-bright-400 text-white" : "bg-line-soft text-ink-2"}`}
          onClick={() => setActiveTab("tencent")}
        >
          腾讯健康
        </button>
        <button 
          className={`px-3 py-1.5 rounded-full text-body transition-colors ${activeTab === "result" ? "bg-brand-blue-bright-400 text-white" : "bg-line-soft text-ink-2"}`}
          onClick={() => setActiveTab("result")}
        >
          测评结果
        </button>
      </div>

      {/* 主内容区域 */}
      <div className="relative z-10 px-3 pb-28 overflow-y-auto">
        {/* 健康评分卡片 */}
        <div 
          className="bg-white rounded-lg p-4 mt-1 flex items-center justify-between relative overflow-hidden"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          {/* 背景装饰 */}
          <div 
            className="absolute right-0 top-0 w-40 h-40 rounded-full"
            style={{ background: 'radial-gradient(circle, rgba(74, 144, 226, 0.05) 0%, transparent 70%)' }}
          />
          <div className="flex flex-col items-start relative z-10">
            <span className="px-2 py-1 bg-brand-blue-50 text-brand-blue-bright-400 text-body-sm font-medium rounded-md mb-2">健康</span>
            <div className="flex items-baseline">
              <span className="text-[40px] font-bold text-ink-1 leading-none">0</span>
              <span className="text-body-lg text-ink-2 ml-1">分</span>
            </div>
          </div>
          <div className="w-[110px] h-[110px] relative">
            <DoctorIllustration />
          </div>
        </div>

        {/* 测评结果概述 */}
        <div 
          className="bg-white rounded-lg p-4 mt-2.5"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-brand-blue-bright-400 rounded-full"></div>
            <h2 className="text-body-lg font-semibold text-ink-1">测评结果概述</h2>
          </div>
          <p className="text-body-lg text-ink-2 leading-relaxed mb-2.5">
            你的结果区间在(0，4)，你的颈椎健康，继续保持哦！
          </p>
          <p className="text-body-lg text-ink-2 leading-relaxed mb-2.5">
            注意避免颈部长时间保持一种姿势，工作1-2小时后应放松活动颈部。动作要缓慢，使颈部转向保持正位，注意使肩关节基部固定，避免双肩和脊椎扭伤。无晃动颈部睡觉时立起枕头，从而导致损伤颈。
          </p>
          <p className="text-caption text-ink-3">不能代表医疗诊断哦...</p>
        </div>

        {/* 疾病风险提前保障 */}
        <div 
          className="bg-white rounded-lg p-4 mt-2.5"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-brand-blue-bright-400 rounded-full"></div>
            <h2 className="text-body-lg font-semibold text-ink-1">疾病风险提前保障</h2>
            <span className="text-caption text-ink-3 ml-auto">保障服务由平安提供</span>
          </div>
          
          {/* 保险卡片 */}
          <div className="space-y-0">
            <div className="flex items-center justify-between py-3 border-b border-line-soft">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-body-lg font-medium text-ink-1">百万医疗险</span>
                  <span className="text-caption text-brand-blue-bright-400">¥1.1起/天起</span>
                </div>
                <p className="text-body-sm text-ink-3">三高人群均可投保，报销社保外住院费用</p>
              </div>
              <button className="text-body text-brand-blue-bright-400 ml-3">去领取</button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-body-lg font-medium text-ink-1">家庭意外险</span>
                  <span className="text-caption text-brand-blue-bright-400">¥9元/年起</span>
                </div>
                <p className="text-body-sm text-ink-3">一张保单全家安，加入不犹豫！</p>
              </div>
              <button className="text-body text-brand-blue-bright-400 ml-3">去领取</button>
            </div>
          </div>
        </div>

        {/* 关注颈椎健康 */}
        <div 
          className="bg-white rounded-lg p-4 mt-2.5"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-brand-blue-bright-400 rounded-full"></div>
            <h2 className="text-body-lg font-semibold text-ink-1">关注颈椎健康</h2>
          </div>
          <p className="text-body-lg text-ink-2 leading-relaxed mb-3">
            一天工作下来后感觉肩颈酸痛，可以用毛巾热敷以缓解颈椎酸胀与肌肉紧张。热敷的部位不仅是颈部及手臂方面的酸痛位置，还应该伸子的方向的颈椎，连接耳朵和锁骨的地方也可热敷。
          </p>
          
          {/* 热门问题标签 */}
          <div className="space-y-2 mb-4">
            <button className="w-full text-left px-3 py-2.5 bg-line-soft rounded-xl text-body text-brand-blue-bright-400 border border-brand-blue-50 transition-colors hover:bg-brand-blue-50">
              颈椎病患者需要做什么体检项目？
            </button>
            <button className="w-full text-left px-3 py-2.5 bg-line-soft rounded-xl text-body text-brand-blue-bright-400 border border-brand-blue-50 transition-colors hover:bg-brand-blue-50">
              颈椎病可以用哪些中医调理方法缓解？
            </button>
          </div>

          {/* 文章列表 */}
          <div className="space-y-0">
            <div className="flex items-start gap-3 py-2.5 border-b border-line-soft">
              <div className="flex-1 min-w-0">
                <h3 className="text-body-lg font-medium text-ink-1 mb-1 leading-snug">一文了解：颈椎病常见问题解答</h3>
                <p className="text-body-sm text-ink-3">颈椎病康复学堂</p>
              </div>
              <div className="w-16 h-12 bg-gradient-to-br from-brand-blue-50 to-brand-blue-100 rounded-lg flex-shrink-0"></div>
            </div>
            
            <div className="flex items-start gap-3 py-2.5 border-b border-line-soft">
              <div className="flex-1 min-w-0">
                <h3 className="text-body-lg font-medium text-ink-1 mb-1 leading-snug">医生示范教学：4步训练操，远离颈椎病</h3>
                <p className="text-body-sm text-ink-3">四川大学华西医院 裴彦强</p>
              </div>
              <div className="w-16 h-12 bg-gradient-to-br from-brand-blue-50 to-brand-blue-100 rounded-lg flex-shrink-0"></div>
            </div>

            <div className="flex items-start gap-3 py-2.5">
              <div className="flex-1 min-w-0">
                <h3 className="text-body-lg font-medium text-ink-1 mb-1 leading-snug">免费领取专属体检方案</h3>
                <p className="text-body-sm text-ink-3">筛查疾病隐患预防重大疾病</p>
              </div>
              <div className="w-16 h-12 bg-gradient-to-br from-brand-blue-50 to-brand-blue-100 rounded-lg flex-shrink-0"></div>
            </div>
          </div>
        </div>

        {/* 健康小贴士 */}
        <div 
          className="bg-white rounded-lg p-4 mt-2.5"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-brand-blue-bright-400 rounded-full"></div>
            <h2 className="text-body-lg font-semibold text-ink-1">健康小贴士</h2>
          </div>
          <p className="text-body-lg text-ink-2 leading-relaxed">
            一天工作下来后感觉肩颈酸痛，可以用毛巾热敷以缓解颈椎酸胀与肌肉紧张。热敷的部位不仅是颈部及手臂方面的酸痛位置，还需将许子的方向对的颈椎，连接耳朵和锁骨的地方也可热敷。
          </p>
        </div>

        {/* 随时问医生 */}
        <div 
          className="bg-white rounded-lg p-4 mt-2.5"
          style={{ boxShadow: 'var(--shadow-xs)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-4 bg-brand-blue-bright-400 rounded-full"></div>
            <h2 className="text-body-lg font-semibold text-ink-1">随时问医生</h2>
          </div>
          
          {/* 咨询指南标签 */}
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 bg-accent-highlight-50 text-accent-highlight-600 text-caption font-medium rounded-md">咨询指南</span>
            <span className="text-body-sm text-ink-3">症状、治疗、预防、养护问题指南</span>
          </div>

          {/* 医生卡片列表 */}
          <div className="space-y-2.5">
            {doctors.map((doctor, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-line-soft rounded-xl">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-blue-50 to-brand-blue-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-title">👨‍⚕️</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-body-lg font-medium text-ink-1">{doctor.name}</span>
                    <span className="text-caption text-ink-3">{doctor.title}</span>
                  </div>
                  <p className="text-caption text-ink-3 mb-1.5">{doctor.hospital} {doctor.department}</p>
                  <div className="flex items-center gap-3 text-caption text-ink-3">
                    <span className="flex items-center gap-1">
                      <ThumbsUp className="w-3 h-3 text-brand-blue-bright-400" />
                      {doctor.rating}人
                    </span>
                    <span>平均回复 {doctor.responseTime}</span>
                  </div>
                </div>
                <button className="px-3 py-1.5 bg-brand-blue-50 text-brand-blue-bright-400 text-body-sm font-medium rounded-full flex-shrink-0">
                  咨询 ¥{doctor.price}
                </button>
              </div>
            ))}
          </div>

          <button className="w-full flex items-center justify-center text-body text-brand-blue-bright-400 mt-3 py-2">
            点击查看更多 <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* 更多服务 */}
        <div className="mt-2.5">
          <h2 className="text-body-lg font-semibold text-ink-1 mb-2.5 px-1">更多服务</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-3"
                style={{ boxShadow: 'var(--shadow-xs)' }}
              >
                <h3 className="text-body-lg font-medium text-ink-1 mb-0.5">{service.title}</h3>
                {service.desc && <p className="text-caption text-ink-3 mb-1.5">{service.desc}</p>}
                <button className="text-body-sm text-brand-blue-bright-400">{service.action}</button>
              </div>
            ))}
          </div>
        </div>

        {/* 相关测评 */}
        <div className="mt-2.5 mb-4">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <h2 className="text-body-lg font-semibold text-ink-1">相关测评</h2>
            <button className="flex items-center text-body-sm text-ink-3">
              更多 <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {assessments.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-3.5 flex items-center justify-between"
                style={{ boxShadow: 'var(--shadow-xs)' }}
              >
                <div>
                  <h3 className="text-body-lg font-medium text-ink-1 mb-1">{item.title}</h3>
                  <p className="text-caption text-ink-3">{item.count}人测过 / {item.questions}题 / {item.time}</p>
                </div>
                <button className="px-4 py-1.5 border border-brand-blue-bright-400 text-brand-blue-bright-400 text-body-sm font-medium rounded-full transition-colors hover:bg-brand-blue-50">
                  开始测评
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 底部固定栏 */}
      <div 
        className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-line-soft px-4 pt-2.5 pb-3 z-20"
        style={{ boxShadow: 'var(--shadow-top)' }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-brand-blue-bright-400 rounded flex items-center justify-center">
              <span className="text-white text-caption-xs font-bold">腾</span>
            </div>
            <span className="text-caption text-ink-3">@时刻与身体对话挖掘健康...</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-caption text-brand-blue-bright-400">有奖</span>
            <span className="text-caption text-brand-blue-bright-400">分享</span>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link href="/" className="flex-1">
            <button className="w-full py-2.5 bg-line-soft text-ink-2 text-body-lg font-medium rounded-full transition-colors hover:bg-line-soft">
              返回首页
            </button>
          </Link>
          <button className="flex-1 py-2.5 bg-brand-blue-bright-400 text-white text-body-lg font-medium rounded-full transition-colors hover:bg-brand-blue-bright-700">
            邀请朋友来一测
          </button>
        </div>
        
        {/* Home indicator */}
        <div className="flex justify-center pt-2">
          <div className="w-[134px] h-1 bg-ink-1 rounded-full" />
        </div>
      </div>
    </div>
  )
}

// 医生插画组件
function DoctorIllustration() {
  return (
    <svg viewBox="0 0 110 110" className="w-full h-full">
      {/* 身体 - 白大褂 */}
      <ellipse cx="55" cy="90" rx="30" ry="20" fill="#F0F5FA" />
      <path d="M30 75 Q30 95, 55 100 Q80 95, 80 75" fill="white" stroke="var(--color-line-soft)" strokeWidth="1" />
      
      {/* 白大褂领口 */}
      <path d="M45 60 L55 70 L65 60" fill="#E8F0F8" />
      
      {/* 内衬蓝色 */}
      <path d="M48 58 L55 65 L62 58" fill="#4A90E2" />
      
      {/* 脖子 */}
      <rect x="48" y="48" width="14" height="14" fill="#FFE4C9" />
      
      {/* 头部 */}
      <ellipse cx="55" cy="35" rx="22" ry="24" fill="#FFE4C9" />
      
      {/* 头发 */}
      <path d="M33 30 Q33 12, 55 8 Q77 12, 77 30 Q77 20, 55 18 Q33 20, 33 30" fill="#3A3A3A" />
      
      {/* 耳朵 */}
      <ellipse cx="33" cy="35" rx="4" ry="6" fill="#FFE4C9" />
      <ellipse cx="77" cy="35" rx="4" ry="6" fill="#FFE4C9" />
      
      {/* 眉毛 */}
      <path d="M42 28 Q47 26, 50 28" stroke="#5A5A5A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M60 28 Q63 26, 68 28" stroke="#5A5A5A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* 眼睛 */}
      <ellipse cx="46" cy="34" rx="2.5" ry="3" fill="var(--color-ink-1)" />
      <ellipse cx="64" cy="34" rx="2.5" ry="3" fill="var(--color-ink-1)" />
      <circle cx="46.5" cy="33" r="1" fill="white" />
      <circle cx="64.5" cy="33" r="1" fill="white" />
      
      {/* 鼻子 */}
      <path d="M55 36 L55 42" stroke="#E8C4A9" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* 嘴巴 */}
      <path d="M49 48 Q55 52, 61 48" stroke="#D4846A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* 腮红 */}
      <ellipse cx="40" cy="42" rx="4" ry="2.5" fill="#FFD5D5" opacity="0.4" />
      <ellipse cx="70" cy="42" rx="4" ry="2.5" fill="#FFD5D5" opacity="0.4" />
      
      {/* 听诊器 */}
      <circle cx="55" cy="78" r="5" fill="#4A90E2" />
      <circle cx="55" cy="78" r="3" fill="#5BA8E8" />
      <path d="M55 73 L55 65" stroke="var(--color-ink-2)" strokeWidth="1.5" fill="none" />
      <path d="M50 65 Q55 62, 60 65" stroke="var(--color-ink-2)" strokeWidth="1.5" fill="none" />
    </svg>
  )
}
