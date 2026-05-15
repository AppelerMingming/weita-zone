"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, Menu, ChevronDown, ChevronUp, ChevronRight, Volume2, Plus, Pencil, MapPin, ThumbsUp, ThumbsDown, FileText, Send, X } from "lucide-react"

// ========== 交互流程说明 ==========
// 本页面是健康问诊应用的补充页面，当对话内容超出简单沟通范围时触发
// 
// 用户流程：
// 1. 用户在健康问问(health-chat)页面提问
// 2. 当问题较为复杂时，系统显示"问题困难"提示
// 3. 提供两个路径：a) 常见问题/客服反馈 b) 进入AI诊室
// 4. 用户点击"AI诊室"按钮进入本页面
// 5. AI诊室欢迎语 + 引导用户描述症状
// 6. 用户输入症状后，AI进行深度思考分析
// 7. AI提供交互式部位选择 + 时间选择
// 8. 收集完整信息后，进入下一阶段问诊或给出建议
//
// 条件触发点：
// - 从health-chat页面点击"AI诊室"按钮跳转
// - 或从health-chat页面点击"进入AI诊室"引导条跳转
// 
// 跳转逻辑：
// - 返回: 回到health-chat页面继续简单问答
// - 退出诊室: 回到health-chat页面
// - 发送: 提交选择信息，进入下一轮问诊
// ================================

// 腹部部位数据 - 左侧
const leftRegions = [
  { id: "upper", name: "上腹部", y: 35 },
  { id: "upper-right", name: "右上腹", y: 55 },
  { id: "right-waist", name: "右腰部", y: 85 },
  { id: "lower-right", name: "右下腹", y: 115 },
  { id: "lower", name: "下腹部", y: 145 },
]

// 腹部部位数据 - 右侧
const rightRegions = [
  { id: "upper-left", name: "左上腹", y: 35 },
  { id: "middle", name: "中腹部", y: 75 },
  { id: "left-waist", name: "左腰部", y: 105 },
  { id: "lower-left", name: "左下腹", y: 135 },
]

// 时间选项
const durationOptions = ["几小时", "今天刚开始", "1-3天", "一周左右", "超过一周", "不确定"]

// 诊室状态枚举
type ClinicPhase = "welcome" | "symptom-input" | "location-select" | "summary"

export default function AIClinicPage() {
  const router = useRouter()
  const [isThinkingExpanded, setIsThinkingExpanded] = useState(true)
  const [selectedRegions, setSelectedRegions] = useState<string[]>([])
  const [selectedDuration, setSelectedDuration] = useState<string>("")
  const [inputText, setInputText] = useState("")
  const [phase, setPhase] = useState<ClinicPhase>("welcome")
  const [showExitConfirm, setShowExitConfirm] = useState(false)
  const [isThinking, setIsThinking] = useState(false)

  // 模拟AI思考过程
  const simulateThinking = () => {
    setIsThinking(true)
    setTimeout(() => {
      setIsThinking(false)
      setPhase("location-select")
    }, 1500)
  }

  const toggleRegion = (regionId: string) => {
    if (selectedRegions.includes(regionId)) {
      setSelectedRegions(selectedRegions.filter(r => r !== regionId))
    } else {
      setSelectedRegions([...selectedRegions, regionId])
    }
  }

  const allRegions = [...leftRegions, ...rightRegions]
  const getSelectedRegionNames = () => {
    return selectedRegions.map(id => 
      allRegions.find(r => r.id === id)?.name
    ).filter(Boolean).join("，")
  }

  // 处理发送
  const handleSend = () => {
    if (selectedRegions.length > 0 && selectedDuration) {
      setPhase("summary")
    }
  }

  // 退出诊室确认
  const handleExit = () => {
    router.push("/health-chat")
  }

  // 判断发送按钮是否可用
  const canSend = selectedRegions.length > 0 || selectedDuration !== ""

  return (
    <div className="min-h-screen chat-hero-bg max-w-md mx-auto relative antialiased flex flex-col">
      {/* 背景装饰 - 与首页和健康问问保持一致 */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-brand-blue-50 to-transparent opacity-50 pointer-events-none" />
      <div className="absolute top-20 right-0 w-[180px] h-[180px] bg-brand-blue-100 rounded-full blur-[60px] opacity-30 pointer-events-none" />
      <div className="absolute top-48 left-0 w-[120px] h-[120px] bg-brand-blue-100 rounded-full blur-[50px] opacity-25 pointer-events-none" />

      {/* 状态栏模拟 - 与首页完全一致 */}
      <div className="relative z-10 bg-transparent px-5 pt-2.5 pb-1 flex justify-between items-center">
        <span className="text-body-lg font-semibold text-ink-1 tracking-[-0.01em]">02:40</span>
        <div className="flex items-center gap-1 text-caption text-ink-1">
          <svg className="w-[18px] h-[18px] opacity-90" viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
          </svg>
          <span className="font-medium text-caption ml-0.5">5A</span>
          <div className="w-[1px] h-2.5 bg-ink-4 mx-0.5" />
          <span className="font-medium text-caption">4G</span>
          <div className="flex items-center ml-1">
            <div className="w-[22px] h-[11px] border-[1.5px] border-ink-1 rounded-xs relative flex items-center p-[1.5px]">
              <div className="h-full bg-ink-1 rounded-xs" style={{ width: '16%' }} />
            </div>
            <div className="w-[1.5px] h-1 bg-ink-1 rounded-r-full ml-[0.5px]" />
          </div>
          <span className="text-caption-xs font-semibold ml-0.5">16</span>
        </div>
      </div>

      {/* 顶部导航栏 */}
      <header className="relative z-10 flex items-center justify-between px-4 py-2.5">
        <div className="flex items-center gap-1">
          <Link href="/research-chat">
            <button className="w-8 h-8 flex items-center justify-center active:opacity-70 transition-opacity">
              <ChevronLeft className="w-[22px] h-[22px] text-ink-1" strokeWidth={2} />
            </button>
          </Link>
          <button className="w-8 h-8 flex items-center justify-center active:opacity-70 transition-opacity">
            <Menu className="w-[18px] h-[18px] text-ink-1" strokeWidth={2} />
          </button>
        </div>
        
        <h1 className="text-title font-semibold text-ink-1 tracking-[-0.01em]">AI健康问问</h1>
        
        <div className="flex items-center gap-1.5">
          <div className="w-[68px] h-[30px] bg-white rounded-full flex items-center justify-center shadow-sm border border-line-soft">
            <div className="flex items-center gap-0.5">
              <span className="w-1 h-1 bg-ink-1 rounded-full"></span>
              <span className="w-1 h-1 bg-ink-1 rounded-full"></span>
            </div>
          </div>
          <div className="w-[30px] h-[30px] bg-white rounded-full flex items-center justify-center shadow-sm border border-line-soft">
            <div className="w-3.5 h-3.5 border-[2px] border-ink-1 rounded-full relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-ink-1 rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      {/* 聊天内容区域 - 可滚动 */}
      <div className="relative z-10 flex-1 px-4 pb-4 overflow-y-auto">
        
        {/* 辅助按钮 - 右对齐 */}
        <div className="flex justify-end mb-3">
          <button className="bg-brand-blue-bright-400 text-white px-4 py-1.5 rounded-lg text-body font-medium shadow-sm active:opacity-80 transition-opacity">
            辅助
          </button>
        </div>

        {/* 系统消息 - 问题困难提示 */}
        <div className="mb-4">
          <p className="text-body-lg text-ink-1 leading-[1.65]">
            这个问题有点困难，我还没有学会如何回答。但是我找到了常见问题和客服供你查询和反馈：
          </p>
        </div>

        {/* 相关医疗服务卡片 */}
        <div className="bg-white rounded-lg p-4 mb-4" style={{ boxShadow: 'var(--shadow-xs)' }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-body-lg font-semibold text-ink-1">相关医疗服务</span>
            <div className="flex items-center text-body text-ink-2">
              <MapPin className="w-3.5 h-3.5 mr-1 text-ink-3" strokeWidth={2} />
              <span>北京</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-3.5 border-t border-line-soft">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-line-soft rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] text-ink-2" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="text-body-lg font-medium text-ink-1">常见问题 | 客服反馈</div>
                <div className="text-body-sm text-ink-3 mt-0.5">常见使用问答疑/可联系客服</div>
              </div>
            </div>
            <button className="px-3.5 py-1.5 border border-brand-blue-bright-400 text-brand-blue-bright-400 rounded-full text-body font-medium active:bg-brand-blue-50 transition-colors">
              去反馈
            </button>
          </div>
          
          {/* 点赞点踩 */}
          <div className="flex items-center gap-5 pt-2">
            <button className="text-ink-4 hover:text-brand-blue-bright-400 active:scale-95 transition-all">
              <ThumbsUp className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>
            <button className="text-ink-4 hover:text-[var(--color-accent-alert-500)] active:scale-95 transition-all">
              <ThumbsDown className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* AI诊室入口按钮 */}
        <div className="flex justify-end mb-4">
          <button className="bg-brand-blue-bright-400 text-white px-4 py-2 rounded-xl text-body-lg font-medium active:opacity-80 transition-opacity" style={{ boxShadow: 'var(--shadow-brand-glow)' }}>
            AI诊室
          </button>
        </div>

        {/* AI诊室欢迎区域 */}
        <div className="bg-white rounded-lg p-4 mb-4" style={{ boxShadow: 'var(--shadow-xs)' }}>
          <div className="mb-4">
            <h2 className="text-title font-bold text-ink-1 tracking-[-0.02em]">欢迎来到AI诊室</h2>
            <p className="text-body text-ink-3 mt-1">通过5-6轮问诊，给出专业诊疗建议</p>
          </div>
          
          <p className="text-body-lg font-medium text-ink-1 mb-4 leading-relaxed">
            请��细描述哪里不舒服，持续多久了？
          </p>
          
          <div className="flex items-center justify-between py-3 border-t border-line-soft">
            <div className="flex items-center gap-2 text-body-lg text-ink-2">
              <FileText className="w-4 h-4 text-ink-3" strokeWidth={1.5} />
              <span>如有检查报告可点击上传</span>
            </div>
            <button className="flex items-center text-ink-3 text-body active:opacity-70 transition-opacity">
              <span>去上传</span>
              <ChevronRight className="w-4 h-4 ml-[-2px]" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* 用户消息气泡 - 肚子疼 */}
        <div className="flex justify-end mb-4">
          <div 
            className="bg-brand-blue-bright-400 text-white px-4 py-2.5 rounded-lg rounded-tr-xs max-w-[75%]"
            style={{ boxShadow: 'var(--shadow-brand-glow)' }}
          >
            <span className="text-body-lg">肚子疼</span>
          </div>
        </div>

        {/* 深度思考展开区 */}
        <div className="bg-white rounded-lg mb-4 overflow-hidden" style={{ boxShadow: 'var(--shadow-xs)' }}>
          <button 
            className="w-full flex items-center justify-between px-4 py-3 active:bg-brand-blue-50 transition-colors"
            onClick={() => setIsThinkingExpanded(!isThinkingExpanded)}
          >
            <span className="text-body-lg text-ink-2 font-medium">已深度思考</span>
            {isThinkingExpanded ? (
              <ChevronUp className="w-[18px] h-[18px] text-ink-3" strokeWidth={2} />
            ) : (
              <ChevronDown className="w-[18px] h-[18px] text-ink-3" strokeWidth={2} />
            )}
          </button>
          
          <div 
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              isThinkingExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-4 pb-4 text-body text-ink-2 border-t border-line-soft">
              <div className="pt-4 space-y-4">
                <div className="flex items-start gap-2">
                  <span className="text-ink-1 font-bold mt-0.5">•</span>
                  <div>
                    <span className="font-semibold text-ink-1">分析您的症状</span>
                    <p className="text-ink-2 mt-1.5 leading-[1.7]">
                      用户主诉为"肚子疼"，这是一个非常宽泛的症状，可能涉及消化系统、泌尿系统、生殖系统等多个器官的病变。
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-ink-1 font-bold mt-0.5">•</span>
                  <div>
                    <span className="font-semibold text-ink-1">排除可能的方向</span>
                    <p className="text-ink-2 mt-1.5 leading-[1.7]">
                      目前信息量极少，无法排除任何方向，需要进一步明确疼痛的具体特征和伴随症状。
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-ink-1 font-bold mt-0.5">•</span>
                  <div>
                    <span className="font-semibold text-ink-1">规划下一步问诊重点</span>
                    <p className="text-ink-2 mt-1.5 leading-[1.7]">
                      为了初步缩小鉴别诊断范围，需要优先了解疼痛的具体部位、性质、持续时间以及是否有其他伴随症状。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI回复内容 */}
        <div className="mb-6">
          <p className="text-body-lg text-ink-1 leading-[1.75] mb-5">
            肚子疼是一个很常见的症状，原因也比较多，从消化不良到一些需要关注的情况都有可能。为了帮你判断具体是什么原因，我需要先了解一下疼痛的具体位置和大致持续了多久。
          </p>
          
          <p className="text-body-lg text-ink-1 leading-[1.75] font-semibold mb-5">
            您说的肚子疼，具体是哪个部位疼呢？肚子疼大概多久了？
          </p>

          {/* 腹��部位选择图 - 精确还原截图 */}
          <div 
            className="rounded-lg p-4 mb-4 relative overflow-hidden"
            style={{ 
              background: 'linear-gradient(180deg, #E3F0FA 0%, #EDF5FB 50%, #F5F9FC 100%)'
            }}
          >
            <div className="flex items-stretch">
              {/* 左侧标签列 */}
              <div className="w-[65px] flex flex-col justify-between py-1">
                {leftRegions.map((region) => (
                  <button
                    key={region.id}
                    onClick={() => toggleRegion(region.id)}
                    className={`flex items-center text-body-sm py-1.5 transition-all active:scale-95 ${
                      selectedRegions.includes(region.id)
                        ? "text-brand-blue-bright-400 font-semibold"
                        : "text-ink-2"
                    }`}
                  >
                    <span>{region.name}</span>
                    <span className="ml-1 text-brand-blue-bright-200">—</span>
                  </button>
                ))}
              </div>
              
              {/* 中间腹部图像 */}
              <div className="flex-1 flex items-center justify-center px-2">
                <div className="relative w-[150px] h-[180px]">
                  {/* 腹部SVG */}
                  <svg viewBox="0 0 150 180" className="w-full h-full">
                    {/* 腹部轮廓 - 更逼真的肤色 */}
                    <defs>
                      <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#E8D5C4" />
                        <stop offset="50%" stopColor="#DFC9B8" />
                        <stop offset="100%" stopColor="#D4BBA8" />
                      </linearGradient>
                      <linearGradient id="shadowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(0,0,0,0.05)" />
                        <stop offset="50%" stopColor="rgba(0,0,0,0)" />
                        <stop offset="100%" stopColor="rgba(0,0,0,0.05)" />
                      </linearGradient>
                    </defs>
                    
                    {/* 身体轮廓 */}
                    <ellipse cx="75" cy="90" rx="58" ry="80" fill="url(#skinGradient)" />
                    <ellipse cx="75" cy="90" rx="58" ry="80" fill="url(#shadowGradient)" />
                    
                    {/* 肚脐 */}
                    <ellipse cx="75" cy="85" rx="4" ry="6" fill="#C9B5A3" />
                    
                    {/* 定位点 - 3x3 网格 - 添加点击交互 */}
                    {/* 上排 */}
                    <circle 
                      cx="35" cy="35" r="6" 
                      fill={selectedRegions.includes("upper") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer transition-all hover:r-7"
                      style={{ filter: selectedRegions.includes("upper") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="75" cy="28" r="6" 
                      fill={selectedRegions.includes("upper-left") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("upper-left") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="115" cy="35" r="6" 
                      fill={selectedRegions.includes("upper-right") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("upper-right") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    
                    {/* 中排 */}
                    <circle 
                      cx="30" cy="75" r="6" 
                      fill={selectedRegions.includes("right-waist") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("right-waist") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="75" cy="68" r="6" 
                      fill={selectedRegions.includes("middle") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("middle") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="120" cy="75" r="6" 
                      fill={selectedRegions.includes("left-waist") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("left-waist") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    
                    {/* 下排 */}
                    <circle 
                      cx="35" cy="115" r="6" 
                      fill={selectedRegions.includes("lower-right") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("lower-right") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="75" cy="125" r="6" 
                      fill={selectedRegions.includes("lower") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("lower") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    <circle 
                      cx="115" cy="115" r="6" 
                      fill={selectedRegions.includes("lower-left") ? "#4A90E2" : "#8BB8E8"} 
                      className="cursor-pointer"
                      style={{ filter: selectedRegions.includes("lower-left") ? 'drop-shadow(0 2px 4px rgba(74,144,226,0.4))' : 'none' }}
                    />
                    
                    {/* 连接线 - 左侧 */}
                    <line x1="0" y1="35" x2="29" y2="35" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="0" y1="55" x2="40" y2="42" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="0" y1="85" x2="24" y2="75" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="0" y1="115" x2="29" y2="115" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="0" y1="145" x2="69" y2="125" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    
                    {/* 连接线 - 右侧 */}
                    <line x1="150" y1="35" x2="81" y2="28" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="150" y1="75" x2="81" y2="68" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="150" y1="105" x2="126" y2="75" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                    <line x1="150" y1="135" x2="121" y2="115" stroke="#8BB8E8" strokeWidth="1" strokeDasharray="2,2" />
                  </svg>
                  
                  {/* 可点击的热区覆盖层 */}
                  <div className="absolute inset-0">
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '19px', top: '19px' }}
                      onClick={() => toggleRegion("upper")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '59px', top: '12px' }}
                      onClick={() => toggleRegion("upper-left")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '99px', top: '19px' }}
                      onClick={() => toggleRegion("upper-right")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '14px', top: '59px' }}
                      onClick={() => toggleRegion("right-waist")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '59px', top: '52px' }}
                      onClick={() => toggleRegion("middle")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '104px', top: '59px' }}
                      onClick={() => toggleRegion("left-waist")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '19px', top: '99px' }}
                      onClick={() => toggleRegion("lower-right")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '59px', top: '109px' }}
                      onClick={() => toggleRegion("lower")}
                    />
                    <button 
                      className="absolute w-8 h-8 rounded-full"
                      style={{ left: '99px', top: '99px' }}
                      onClick={() => toggleRegion("lower-left")}
                    />
                  </div>
                </div>
              </div>
              
              {/* 右侧标签列 */}
              <div className="w-[65px] flex flex-col justify-between py-1 items-end">
                {rightRegions.map((region) => (
                  <button
                    key={region.id}
                    onClick={() => toggleRegion(region.id)}
                    className={`flex items-center text-body-sm py-1.5 transition-all active:scale-95 ${
                      selectedRegions.includes(region.id)
                        ? "text-brand-blue-bright-400 font-semibold"
                        : "text-ink-2"
                    }`}
                  >
                    <span className="mr-1 text-brand-blue-bright-200">—</span>
                    <span>{region.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 持续时间选择标签 */}
          <div className="flex flex-wrap gap-2 mb-4">
            {durationOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedDuration(option === selectedDuration ? "" : option)}
                className={`px-3.5 py-2 rounded-full text-body border transition-all active:scale-95 ${
                  selectedDuration === option
                    ? "bg-brand-blue-50 border-brand-blue-bright-400 text-brand-blue-bright-400 font-medium"
                    : "bg-white border-line-soft text-ink-2 hover:border-ink-4"
                }`}
                style={{ boxShadow: selectedDuration === option ? 'none' : 'var(--shadow-xs)' }}
              >
                {option}
              </button>
            ))}
            {/* 补充输入按钮 */}
            <button 
              className="px-3.5 py-2 rounded-full text-body border border-line-soft bg-white text-ink-2 flex items-center gap-1.5 hover:border-ink-4 active:scale-95 transition-all"
              style={{ boxShadow: 'var(--shadow-xs)' }}
            >
              <Pencil className="w-3 h-3" strokeWidth={2} />
              <span>补充输入</span>
            </button>
          </div>

          {/* 直接给建议分割线 */}
          <div className="flex items-center gap-2 mt-6">
            <span className="text-body-sm text-ink-3">三</span>
            <span className="text-body-sm text-ink-3">直接给建议</span>
            <div className="flex-1 border-t border-dashed border-line-strong"></div>
          </div>
        </div>
      </div>

      {/* 底部AI诊室输入区域 */}
      <div className="relative z-10 px-4 pb-5">
        <div 
          className="bg-white rounded-lg p-4"
          style={{ 
            boxShadow: 'var(--shadow-top)',
            border: '1px solid var(--color-line-soft)'
          }}
        >
          {/* 标题栏 */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-body-lg font-semibold text-ink-1">AI诊室</span>
              <span className="px-1.5 py-0.5 bg-line-soft rounded text-caption-xs text-ink-3 font-medium">beta</span>
            </div>
            <button 
              className="text-body text-brand-blue-bright-400 active:opacity-70 transition-opacity"
              onClick={() => setShowExitConfirm(true)}
            >
              退出诊室
            </button>
          </div>

          {/* 输入提示或已选内容 */}
          <div className="mb-3 min-h-6">
            <span className="text-body-lg text-ink-1">
              {canSend 
                ? `${getSelectedRegionNames()}${selectedDuration ? (getSelectedRegionNames() ? '，' : '') + selectedDuration : ''}`
                : "请描述你的实际情况"
              }
            </span>
          </div>

          {/* 底部操作栏 */}
          <div className="flex items-center justify-between pt-2 border-t border-line-soft">
            <div className="flex items-center gap-2.5">
              {/* 语音按钮 */}
              <button className="w-8 h-8 flex items-center justify-center active:opacity-70 transition-opacity">
                <Volume2 className="w-[18px] h-[18px] text-ink-2" strokeWidth={1.5} />
              </button>
              
              {/* 咨询人选择 */}
              <button className="flex items-center gap-1 px-2.5 py-1.5 bg-line-soft rounded-full active:bg-line-soft transition-colors">
                <span className="text-body-sm text-ink-2">未选择咨询人</span>
                <ChevronRight className="w-3 h-3 text-ink-3" strokeWidth={2} />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              {/* 添加按钮 */}
              <button className="w-8 h-8 flex items-center justify-center active:opacity-70 transition-opacity">
                <Plus className="w-[18px] h-[18px] text-ink-2" strokeWidth={1.5} />
              </button>
              
              {/* 发送按钮 */}
              <button 
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-body-lg font-medium transition-all ${
                  canSend 
                    ? "bg-brand-blue-bright-400 text-white active:opacity-80" 
                    : "bg-line-soft text-ink-3"
                }`}
                onClick={handleSend}
                disabled={!canSend}
              >
                <span>发送</span>
              </button>
            </div>
          </div>
        </div>

        {/* 底部免责声明 */}
        <p className="text-center text-caption text-ink-3 mt-2.5">
          内容由AI引擎生成，仅供参考
        </p>
      </div>

      {/* 底部安全区域指示器 */}
      <div className="w-full pb-2 flex justify-center">
        <div className="w-[134px] h-1 bg-ink-1 rounded-full opacity-20"></div>
      </div>

      {/* 退出确认弹窗 */}
      {showExitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 max-w-md mx-auto">
          <div 
            className="bg-white rounded-xl w-[280px] overflow-hidden"
            style={{ boxShadow: 'var(--shadow-lg)' }}
          >
            <div className="p-5 text-center">
              <h3 className="text-title font-semibold text-ink-1 mb-2">确认退出？</h3>
              <p className="text-body-lg text-ink-2">退出后本次问诊记录将不会保存</p>
            </div>
            <div className="flex border-t border-line-soft">
              <button 
                className="flex-1 py-3.5 text-title text-ink-2 active:bg-line-soft transition-colors"
                onClick={() => setShowExitConfirm(false)}
              >
                取消
              </button>
              <div className="w-[1px] bg-line-soft" />
              <button 
                className="flex-1 py-3.5 text-title text-[var(--color-accent-alert-500)] font-medium active:bg-line-soft transition-colors"
                onClick={handleExit}
              >
                确认退出
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
