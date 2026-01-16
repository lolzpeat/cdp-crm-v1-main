"use client"

import type React from "react"

import { useState } from "react"
import { Brain, Sparkles, Workflow, ScanLine, MessageCircle, Calendar, Target, CheckCircle2 } from "lucide-react"

type RoadmapItem = {
  id: string
  title: string
  titleEn: string
  description: string
  icon: React.ElementType
  phase: "Q1 2026" | "Q2 2026" | "Q3 2026" | "Q4 2026"
  priority: "High" | "Medium" | "Low"
  status: "Planned" | "In Progress" | "Research"
  estimatedCompletion: string
  benefits: string[]
}

const roadmapItems: RoadmapItem[] = [
  {
    id: "ai-scoring",
    title: "AI Customer Scoring",
    titleEn: "AI Customer Scoring",
    description: "ระบบประเมินคะแนนลูกค้าด้วย AI เพื่อคาดการณ์โอกาสในการซื้อและมูลค่าตลอดชีพ",
    icon: Brain,
    phase: "Q2 2026",
    priority: "High",
    status: "In Progress",
    estimatedCompletion: "เม.ย. - มิ.ย. 2026",
    benefits: ["ระบุลูกค้าคุณภาพสูงอัตโนมัติ", "คาดการณ์พฤติกรรมการซื้อ", "เพิ่มประสิทธิภาพการขาย"],
  },
  {
    id: "recommendation",
    title: "Recommendation Engine",
    titleEn: "Recommendation Engine",
    description: "เครื่องมือแนะนำสินค้าและบริการที่เหมาะสมกับลูกค้าแต่ละรายตามพฤติกรรมและความสนใจ",
    icon: Sparkles,
    phase: "Q2 2026",
    priority: "High",
    status: "Research",
    estimatedCompletion: "เม.ย. - มิ.ย. 2026",
    benefits: ["เพิ่ม Cross-sell และ Up-sell", "ปรับแต่งประสบการณ์ส่วนบุคคล", "เพิ่มยอดขายต่อลูกค้า"],
  },
  {
    id: "automation-journey",
    title: "Marketing Automation Journey",
    titleEn: "Marketing Automation Journey",
    description: "สร้างเส้นทางการตลาดอัตโนมัติแบบหลายขั้นตอน พร้อมเงื่อนไขและทริกเกอร์ที่ซับซ้อน",
    icon: Workflow,
    phase: "Q3 2026",
    priority: "High",
    status: "Planned",
    estimatedCompletion: "ก.ค. - ก.ย. 2026",
    benefits: ["ลดการทำงานด้วยตนเอง", "เพิ่มการมีส่วนร่วมของลูกค้า", "ปรับปรุง Lead Nurturing"],
  },
  {
    id: "ocr-namecard",
    title: "OCR Name Card",
    titleEn: "OCR Name Card",
    description: "สแกนและแปลงนามบัตรเป็นข้อมูลดิจิทัลอัตโนมัติด้วยเทคโนโลยี OCR",
    icon: ScanLine,
    phase: "Q3 2026",
    priority: "Medium",
    status: "Planned",
    estimatedCompletion: "ก.ค. - ก.ย. 2026",
    benefits: ["ลดเวลาการบันทึกข้อมูล", "ลดข้อผิดพลาดจากการพิมพ์", "เพิ่มความรวดเร็วในการติดตาม"],
  },
  {
    id: "whatsapp",
    title: "WhatsApp Integration",
    titleEn: "WhatsApp Integration",
    description: "เชื่อมต่อกับ WhatsApp Business API เพื่อส่งข้อความและจัดการแชทจากแพลตฟอร์ม",
    icon: MessageCircle,
    phase: "Q4 2026",
    priority: "Medium",
    status: "Planned",
    estimatedCompletion: "ต.ค. - ธ.ค. 2026",
    benefits: ["ขยายช่องทางการสื่อสาร", "เข้าถึงลูกค้าในแพลตฟอร์มยอดนิยม", "บริหารแชทจากที่เดียว"],
  },
]

const phases = ["Q1 2026", "Q2 2026", "Q3 2026", "Q4 2026"]

export default function ProductRoadmapContent() {
  const [selectedPhase, setSelectedPhase] = useState<string>("All")

  const filteredItems =
    selectedPhase === "All" ? roadmapItems : roadmapItems.filter((item) => item.phase === selectedPhase)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "bg-[#FFFF00] text-[#000000]"
      case "Research":
        return "bg-blue-100 text-blue-800"
      case "Planned":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "text-[#E74C3C]"
      case "Medium":
        return "text-[#F39C12]"
      case "Low":
        return "text-[#95A5A6]"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#000000] mb-2">Product Roadmap</h1>
        <p className="text-[#666666]">แผนพัฒนาฟีเจอร์และความสามารถใหม่ของแพลตฟอร์ม</p>
      </div>

      {/* Phase Filter */}
      <div className="mb-8 flex flex-wrap gap-3">
        <button
          onClick={() => setSelectedPhase("All")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            selectedPhase === "All" ? "bg-[#000000] text-[#FFFF00]" : "bg-white text-[#000000] border border-[#DDDDDD]"
          }`}
        >
          ทั้งหมด
        </button>
        {phases.map((phase) => (
          <button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedPhase === phase
                ? "bg-[#000000] text-[#FFFF00]"
                : "bg-white text-[#000000] border border-[#DDDDDD]"
            }`}
          >
            {phase}
          </button>
        ))}
      </div>

      {/* Timeline Overview */}
      <div className="mb-8 bg-white rounded-lg border border-[#DDDDDD] p-6">
        <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          ไทม์ไลน์โครงการ 2026
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {phases.map((phase, index) => {
            const phaseItems = roadmapItems.filter((item) => item.phase === phase)
            return (
              <div key={phase} className="relative">
                <div className="text-center mb-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#000000] text-[#FFFF00] font-bold mb-2">
                    {index + 1}
                  </div>
                  <h3 className="font-bold text-[#000000]">{phase}</h3>
                  <p className="text-sm text-[#666666]">{phaseItems.length} ฟีเจอร์</p>
                </div>
                {index < phases.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[60%] w-[80%] h-0.5 bg-[#DDDDDD]" />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Roadmap Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredItems.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-[#DDDDDD] p-6 hover:shadow-lg transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-[#000000] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-[#FFFF00]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#000000] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#666666]">{item.titleEn}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-[#666666] mb-4 leading-relaxed">{item.description}</p>

              {/* Meta Info */}
              <div className="flex items-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <Target className={`w-4 h-4 ${getPriorityColor(item.priority)}`} />
                  <span className="text-[#666666]">
                    Priority:{" "}
                    <span className={`font-semibold ${getPriorityColor(item.priority)}`}>{item.priority}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#666666]" />
                  <span className="text-[#666666]">{item.phase}</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="pt-4 border-t border-[#EEEEEE]">
                <h4 className="text-sm font-semibold text-[#000000] mb-2">ประโยชน์หลัก:</h4>
                <ul className="space-y-2">
                  {item.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-[#666666]">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Estimated Completion */}
              <div className="mt-4 pt-4 border-t border-[#EEEEEE]">
                <p className="text-xs text-[#666666]">
                  คาดว่าจะเสร็จสิ้น: <span className="font-semibold text-[#000000]">{item.estimatedCompletion}</span>
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary Stats */}
      <div className="mt-8 bg-[#000000] text-white rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">สรุปภาพรวม</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-[#999999] mb-1">ฟีเจอร์ทั้งหมด</p>
            <p className="text-3xl font-bold text-[#FFFF00]">{roadmapItems.length}</p>
          </div>
          <div>
            <p className="text-sm text-[#999999] mb-1">กำลังพัฒนา</p>
            <p className="text-3xl font-bold text-[#FFFF00]">
              {roadmapItems.filter((item) => item.status === "In Progress").length}
            </p>
          </div>
          <div>
            <p className="text-sm text-[#999999] mb-1">ความสำคัญสูง</p>
            <p className="text-3xl font-bold text-[#FFFF00]">
              {roadmapItems.filter((item) => item.priority === "High").length}
            </p>
          </div>
          <div>
            <p className="text-sm text-[#999999] mb-1">ไตรมาสหน้า</p>
            <p className="text-3xl font-bold text-[#FFFF00]">
              {roadmapItems.filter((item) => item.phase === "Q2 2026").length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
