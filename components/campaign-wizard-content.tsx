"use client"

import { useState } from "react"
import { Check, Calendar, Send, MessageSquare, Mail, Phone, Facebook, Instagram, Users, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Step = 1 | 2 | 3 | 4 | 5

interface CampaignData {
  channel: string
  audience: string
  content: string
  schedule: "now" | "later"
  scheduleDate?: string
  scheduleTime?: string
}

const steps = [
  { number: 1, label: "เลือกช่องทาง" },
  { number: 2, label: "เลือกกลุ่มเป้าหมาย" },
  { number: 3, label: "เลือกเนื้อหา" },
  { number: 4, label: "กำหนดเวลา" },
  { number: 5, label: "ตรวจสอบและเริ่มต้น" },
]

const channels = [
  { id: "line", name: "LINE Official Account", icon: MessageSquare, color: "#06C755" },
  { id: "facebook", name: "Facebook Messenger", icon: Facebook, color: "#0084FF" },
  { id: "instagram", name: "Instagram DM", icon: Instagram, color: "#E1306C" },
  { id: "email", name: "Email", icon: Mail, color: "#EA4335" },
  { id: "sms", name: "SMS", icon: Phone, color: "#9333EA" },
]

const audiences = [
  {
    id: "vip",
    name: "VIP Customers",
    description: "ลูกค้าที่ใช้จ่ายมากกว่า 50,000 บาท",
    count: 1250,
  },
  {
    id: "active",
    name: "Active Customers",
    description: "ลูกค้าที่ซื้อสินค้าภายใน 30 วันที่ผ่านมา",
    count: 3450,
  },
  {
    id: "inactive",
    name: "Inactive Customers",
    description: "ลูกค้าที่ไม่ได้ซื้อสินค้ามากกว่า 90 วัน",
    count: 2100,
  },
  {
    id: "new",
    name: "New Customers",
    description: "ลูกค้าใหม่ที่สมัครภายใน 7 วันที่ผ่านมา",
    count: 580,
  },
]

const contents = [
  {
    id: "promo1",
    name: "โปรโมชั่นส่วนลด 20%",
    type: "Promotion",
    channel: "line",
    preview: "🎉 พิเศษสำหรับคุณ! รับส่วนลด 20% สำหรับการสั่งซื้อครั้งถัดไป",
  },
  {
    id: "welcome1",
    name: "ข้อความต้อนรับสมาชิกใหม่",
    type: "Welcome",
    channel: "email",
    preview: "ยินดีต้อนรับสู่ครอบครัวของเรา! เราดีใจที่คุณเป็นส่วนหนึ่งของเรา",
  },
  {
    id: "survey1",
    name: "แบบสอบถามความพึงพอใจ",
    type: "Survey",
    channel: "sms",
    preview: "เราอยากทราบความคิดเห็นของคุณ กรุณาใช้เวลา 2 นาทีตอบแบบสอบถาม",
  },
  {
    id: "reactivate1",
    name: "แคมเปญกระตุ้นลูกค้า",
    type: "Re-engagement",
    channel: "facebook",
    preview: "คิดถึงคุณนะ! มาดูสินค้าใหม่ๆ ที่เราเตรียมไว้สำหรับคุณ",
  },
]

export default function CampaignWizardContent() {
  const [currentStep, setCurrentStep] = useState<Step>(1)
  const [campaignData, setCampaignData] = useState<CampaignData>({
    channel: "",
    audience: "",
    content: "",
    schedule: "now",
  })

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep((currentStep + 1) as Step)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((currentStep - 1) as Step)
    }
  }

  const handleLaunch = () => {
    alert("แคมเปญถูกเปิดตัวเรียบร้อยแล้ว!")
    console.log("[v0] Campaign launched with data:", campaignData)
  }

  const getSelectedChannel = () => channels.find((c) => c.id === campaignData.channel)
  const getSelectedAudience = () => audiences.find((a) => a.id === campaignData.audience)
  const getSelectedContent = () => contents.find((c) => c.id === campaignData.content)

  return (
    <div className="min-h-screen bg-[#F5F5F5] p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#000000] mb-2">สร้างแคมเปญใหม่</h1>
          <p className="text-[#666666]">ทำตามขั้นตอนเพื่อสร้างและเปิดตัวแคมเปญของคุณ</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = currentStep === step.number
              const isCompleted = currentStep > step.number

              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold mb-2 transition-all ${
                        isCompleted
                          ? "bg-[#000000] text-[#FFFF00]"
                          : isActive
                            ? "bg-[#FFFF00] text-[#000000] ring-4 ring-[#FFFF00]/30"
                            : "bg-white text-[#999999] border-2 border-[#CCCCCC]"
                      }`}
                    >
                      {isCompleted ? <Check className="w-6 h-6" /> : step.number}
                    </div>
                    <p className={`text-xs text-center font-medium ${isActive ? "text-[#000000]" : "text-[#666666]"}`}>
                      {step.label}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${currentStep > step.number ? "bg-[#000000]" : "bg-[#CCCCCC]"}`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <Card className="bg-white p-8 mb-6">
          {/* Step 1: Select Channel */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">เลือกช่องทางการสื่อสาร</h2>
              <p className="text-[#666666] mb-6">เลือกช่องทางที่คุณต้องการใช้ส่งแคมเปญนี้</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {channels.map((channel) => {
                  const Icon = channel.icon
                  const isSelected = campaignData.channel === channel.id

                  return (
                    <button
                      key={channel.id}
                      onClick={() => setCampaignData({ ...campaignData, channel: channel.id })}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? "border-[#FFFF00] bg-[#FFFF00]/10 ring-4 ring-[#FFFF00]/20"
                          : "border-[#CCCCCC] hover:border-[#999999]"
                      }`}
                    >
                      <Icon className="w-10 h-10 mb-3" style={{ color: channel.color }} />
                      <h3 className="font-semibold text-[#000000] mb-1">{channel.name}</h3>
                      {isSelected && (
                        <div className="mt-2 flex items-center gap-2 text-[#000000]">
                          <Check className="w-4 h-4 bg-[#FFFF00] rounded-full p-0.5" />
                          <span className="text-sm font-medium">เลือกแล้ว</span>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 2: Select Audience */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">เลือกกลุ่มเป้าหมาย</h2>
              <p className="text-[#666666] mb-6">เลือกกลุ่มลูกค้าที่คุณต้องการส่งแคมเปญนี้ไป</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {audiences.map((audience) => {
                  const isSelected = campaignData.audience === audience.id

                  return (
                    <button
                      key={audience.id}
                      onClick={() => setCampaignData({ ...campaignData, audience: audience.id })}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? "border-[#FFFF00] bg-[#FFFF00]/10 ring-4 ring-[#FFFF00]/20"
                          : "border-[#CCCCCC] hover:border-[#999999]"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-[#000000] mb-1">{audience.name}</h3>
                          <p className="text-sm text-[#666666] mb-2">{audience.description}</p>
                        </div>
                        {isSelected && <Check className="w-5 h-5 bg-[#FFFF00] rounded-full p-0.5" />}
                      </div>
                      <div className="flex items-center gap-2 text-[#000000]">
                        <Users className="w-4 h-4" />
                        <span className="font-semibold">{audience.count.toLocaleString()} คน</span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 3: Select Content */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">เลือกเนื้อหา</h2>
              <p className="text-[#666666] mb-6">เลือกเทมเพลตเนื้อหาที่คุณต้องการใช้ในแคมเปญนี้</p>

              <div className="grid grid-cols-1 gap-4">
                {contents.map((content) => {
                  const isSelected = campaignData.content === content.id

                  return (
                    <button
                      key={content.id}
                      onClick={() => setCampaignData({ ...campaignData, content: content.id })}
                      className={`p-6 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? "border-[#FFFF00] bg-[#FFFF00]/10 ring-4 ring-[#FFFF00]/20"
                          : "border-[#CCCCCC] hover:border-[#999999]"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <FileText className="w-5 h-5 text-[#666666]" />
                            <h3 className="font-semibold text-[#000000]">{content.name}</h3>
                            <span className="text-xs px-2 py-1 bg-[#F5F5F5] text-[#666666] rounded">
                              {content.type}
                            </span>
                          </div>
                          <p className="text-sm text-[#666666] mb-3 pl-8">{content.preview}</p>
                        </div>
                        {isSelected && <Check className="w-5 h-5 bg-[#FFFF00] rounded-full p-0.5 ml-4" />}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Step 4: Schedule */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">กำหนดเวลาส่ง</h2>
              <p className="text-[#666666] mb-6">เลือกว่าคุณต้องการส่งแคมเปญทันทีหรือกำหนดเวลาส่ง</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <button
                  onClick={() => setCampaignData({ ...campaignData, schedule: "now" })}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    campaignData.schedule === "now"
                      ? "border-[#FFFF00] bg-[#FFFF00]/10 ring-4 ring-[#FFFF00]/20"
                      : "border-[#CCCCCC] hover:border-[#999999]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Send className="w-8 h-8 text-[#000000]" />
                    <h3 className="font-semibold text-[#000000]">ส่งทันที</h3>
                  </div>
                  <p className="text-sm text-[#666666]">ส่งแคมเปญทันทีหลังจากยืนยัน</p>
                  {campaignData.schedule === "now" && (
                    <div className="mt-3 flex items-center gap-2 text-[#000000]">
                      <Check className="w-4 h-4 bg-[#FFFF00] rounded-full p-0.5" />
                      <span className="text-sm font-medium">เลือกแล้ว</span>
                    </div>
                  )}
                </button>

                <button
                  onClick={() => setCampaignData({ ...campaignData, schedule: "later" })}
                  className={`p-6 rounded-lg border-2 transition-all text-left ${
                    campaignData.schedule === "later"
                      ? "border-[#FFFF00] bg-[#FFFF00]/10 ring-4 ring-[#FFFF00]/20"
                      : "border-[#CCCCCC] hover:border-[#999999]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-8 h-8 text-[#000000]" />
                    <h3 className="font-semibold text-[#000000]">กำหนดเวลา</h3>
                  </div>
                  <p className="text-sm text-[#666666]">เลือกวันและเวลาที่ต้องการส่ง</p>
                  {campaignData.schedule === "later" && (
                    <div className="mt-3 flex items-center gap-2 text-[#000000]">
                      <Check className="w-4 h-4 bg-[#FFFF00] rounded-full p-0.5" />
                      <span className="text-sm font-medium">เลือกแล้ว</span>
                    </div>
                  )}
                </button>
              </div>

              {campaignData.schedule === "later" && (
                <div className="bg-[#F5F5F5] p-6 rounded-lg">
                  <h4 className="font-semibold text-[#000000] mb-4">เลือกวันและเวลา</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#000000] mb-2">วันที่</label>
                      <input
                        type="date"
                        value={campaignData.scheduleDate || ""}
                        onChange={(e) => setCampaignData({ ...campaignData, scheduleDate: e.target.value })}
                        className="w-full px-4 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#000000] mb-2">เวลา</label>
                      <input
                        type="time"
                        value={campaignData.scheduleTime || ""}
                        onChange={(e) => setCampaignData({ ...campaignData, scheduleTime: e.target.value })}
                        className="w-full px-4 py-2 border border-[#CCCCCC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Review & Launch */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-2xl font-bold text-[#000000] mb-2">ตรวจสอบและเริ่มต้น</h2>
              <p className="text-[#666666] mb-6">ตรวจสอบข้อมูลแคมเปญของคุณก่อนเปิดตัว</p>

              <div className="space-y-4">
                {/* Channel Summary */}
                <div className="bg-[#F5F5F5] p-6 rounded-lg">
                  <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    ช่องทางการสื่อสาร
                  </h3>
                  <div className="flex items-center gap-3">
                    {getSelectedChannel() && (
                      <>
                        {(() => {
                          const Icon = getSelectedChannel()!.icon
                          return <Icon className="w-6 h-6" style={{ color: getSelectedChannel()!.color }} />
                        })()}
                        <span className="text-[#000000] font-medium">{getSelectedChannel()!.name}</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Audience Summary */}
                <div className="bg-[#F5F5F5] p-6 rounded-lg">
                  <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    กลุ่มเป้าหมาย
                  </h3>
                  {getSelectedAudience() && (
                    <div>
                      <p className="text-[#000000] font-medium mb-1">{getSelectedAudience()!.name}</p>
                      <p className="text-sm text-[#666666] mb-2">{getSelectedAudience()!.description}</p>
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#000000] text-[#FFFF00] rounded-full text-sm font-semibold">
                        <Users className="w-4 h-4" />
                        {getSelectedAudience()!.count.toLocaleString()} คน
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Summary */}
                <div className="bg-[#F5F5F5] p-6 rounded-lg">
                  <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    เนื้อหา
                  </h3>
                  {getSelectedContent() && (
                    <div>
                      <p className="text-[#000000] font-medium mb-1">{getSelectedContent()!.name}</p>
                      <p className="text-sm text-[#666666] mb-2">{getSelectedContent()!.preview}</p>
                      <span className="inline-block text-xs px-3 py-1 bg-white text-[#666666] rounded">
                        {getSelectedContent()!.type}
                      </span>
                    </div>
                  )}
                </div>

                {/* Schedule Summary */}
                <div className="bg-[#F5F5F5] p-6 rounded-lg">
                  <h3 className="font-semibold text-[#000000] mb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    เวลาส่ง
                  </h3>
                  {campaignData.schedule === "now" ? (
                    <p className="text-[#000000] font-medium">ส่งทันทีหลังจากยืนยัน</p>
                  ) : (
                    <div className="flex items-center gap-4">
                      <span className="text-[#000000] font-medium">วันที่: {campaignData.scheduleDate || "ไม่ได้ระบุ"}</span>
                      <span className="text-[#000000] font-medium">เวลา: {campaignData.scheduleTime || "ไม่ได้ระบุ"}</span>
                    </div>
                  )}
                </div>

                {/* Launch Warning */}
                <div className="bg-[#000000] text-white p-6 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Send className="w-6 h-6 text-[#FFFF00] mt-0.5" />
                    <div>
                      <h4 className="font-semibold mb-2">พร้อมเปิดตัวแคมเปญ</h4>
                      <p className="text-sm text-[#CCCCCC]">
                        กรุณาตรวจสอบข้อมูลให้แน่ใจก่อนกดปุ่มเปิดตัว แคมเปญจะถูกส่งไปยังกลุ่มเป้าหมายตามที่คุณกำหนด
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <Button
            onClick={handleBack}
            disabled={currentStep === 1}
            variant="outline"
            className="px-6 py-2 disabled:opacity-50 bg-transparent"
          >
            ย้อนกลับ
          </Button>

          <div className="flex items-center gap-3">
            {currentStep < 5 ? (
              <Button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !campaignData.channel) ||
                  (currentStep === 2 && !campaignData.audience) ||
                  (currentStep === 3 && !campaignData.content) ||
                  (currentStep === 4 &&
                    campaignData.schedule === "later" &&
                    (!campaignData.scheduleDate || !campaignData.scheduleTime))
                }
                className="px-6 py-2 bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 disabled:opacity-50"
              >
                ถัดไป
              </Button>
            ) : (
              <Button onClick={handleLaunch} className="px-8 py-2 bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90">
                <Send className="w-5 h-5 mr-2" />
                เปิดตัวแคมเปญ
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
