"use client"

import { useState } from "react"
import { FileText, Mail, MessageSquare, Smartphone, Edit, Eye, Copy, Trash2, Plus, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

type Template = {
  id: string
  name: string
  description: string
  status: "active" | "draft" | "archived"
  lastModified: string
  versions: number
  versionHistory: TemplateVersion[]
}

type TemplateVersion = {
  version: number
  author: string
  date: string
  changes: string
  status: "current" | "previous"
}

const lineTemplates: Template[] = [
  {
    id: "line-1",
    name: "ยินดีต้อนรับสมาชิกใหม่",
    description: "ข้อความต้อนรับเมื่อลูกค้าสมัครสมาชิกผ่าน LINE OA",
    status: "active",
    lastModified: "2024-01-15 14:30",
    versions: 5,
    versionHistory: [
      { version: 5, author: "สมชาย ใจดี", date: "2024-01-15 14:30", changes: "อัพเดทข้อความและรูปภาพ", status: "current" },
      { version: 4, author: "สมหญิง รักดี", date: "2024-01-10 09:15", changes: "แก้ไขลิงก์โปรโมชั่น", status: "previous" },
      { version: 3, author: "สมชาย ใจดี", date: "2024-01-05 16:45", changes: "เพิ่ม Rich Menu", status: "previous" },
    ],
  },
  {
    id: "line-2",
    name: "แจ้งยอดสั่งซื้อสำเร็จ",
    description: "ยืนยันการสั่งซื้อและรายละเอียดออเดอร์",
    status: "active",
    lastModified: "2024-01-14 11:20",
    versions: 3,
    versionHistory: [
      { version: 3, author: "สมหญิง รักดี", date: "2024-01-14 11:20", changes: "เพิ่มข้อมูลการจัดส่ง", status: "current" },
      { version: 2, author: "สมชาย ใจดี", date: "2024-01-08 13:30", changes: "แก้ไขฟอร์แมตราคา", status: "previous" },
    ],
  },
  {
    id: "line-3",
    name: "โปรโมชั่นพิเศษประจำเดือน",
    description: "ข้อความส่งโปรโมชั่นประจำเดือนให้ลูกค้า",
    status: "draft",
    lastModified: "2024-01-16 10:00",
    versions: 2,
    versionHistory: [
      { version: 2, author: "สมชาย ใจดี", date: "2024-01-16 10:00", changes: "กำลังปรับปรุงเนื้อหา", status: "current" },
      { version: 1, author: "สมหญิง รักดี", date: "2024-01-12 15:00", changes: "สร้างเทมเพลตใหม่", status: "previous" },
    ],
  },
]

const messengerTemplates: Template[] = [
  {
    id: "msg-1",
    name: "ตอบกลับอัตโนมัติ",
    description: "ข้อความตอบกลับอัตโนมัติเมื่อลูกค้าติดต่อนอกเวลา",
    status: "active",
    lastModified: "2024-01-13 16:45",
    versions: 4,
    versionHistory: [
      { version: 4, author: "สมชาย ใจดี", date: "2024-01-13 16:45", changes: "เพิ่มเวลาติดต่อกลับ", status: "current" },
      { version: 3, author: "สมหญิง รักดี", date: "2024-01-09 10:20", changes: "แก้ไขข้อความ", status: "previous" },
    ],
  },
  {
    id: "msg-2",
    name: "แจ้งเตือนการจัดส่ง",
    description: "อัพเดทสถานะการจัดส่งสินค้า",
    status: "active",
    lastModified: "2024-01-14 09:30",
    versions: 2,
    versionHistory: [
      { version: 2, author: "สมหญิง รักดี", date: "2024-01-14 09:30", changes: "เพิ่มลิงก์ติดตามพัสดุ", status: "current" },
    ],
  },
]

const emailTemplates: Template[] = [
  {
    id: "email-1",
    name: "Welcome Email - New Customer",
    description: "อีเมลยินดีต้อนรับลูกค้าใหม่พร้อมข้อมูลเริ่มต้น",
    status: "active",
    lastModified: "2024-01-15 08:15",
    versions: 6,
    versionHistory: [
      { version: 6, author: "สมชาย ใจดี", date: "2024-01-15 08:15", changes: "อัพเดทดีไซน์และเนื้อหา", status: "current" },
      { version: 5, author: "สมหญิง รักดี", date: "2024-01-11 14:00", changes: "แก้ไขลิงก์ในอีเมล", status: "previous" },
      { version: 4, author: "สมชาย ใจดี", date: "2024-01-07 11:30", changes: "เพิ่มส่วน CTA", status: "previous" },
    ],
  },
  {
    id: "email-2",
    name: "Order Confirmation",
    description: "ยืนยันการสั่งซื้อและรายละเอียดสินค้า",
    status: "active",
    lastModified: "2024-01-14 13:45",
    versions: 4,
    versionHistory: [
      { version: 4, author: "สมหญิง รักดี", date: "2024-01-14 13:45", changes: "ปรับปรุงตารางสินค้า", status: "current" },
      { version: 3, author: "สมชาย ใจดี", date: "2024-01-10 16:20", changes: "เพิ่มข้อมูลการจัดส่ง", status: "previous" },
    ],
  },
  {
    id: "email-3",
    name: "Cart Abandonment Reminder",
    description: "เตือนลูกค้าที่มีสินค้าค้างในตะกร้า",
    status: "draft",
    lastModified: "2024-01-16 11:30",
    versions: 1,
    versionHistory: [
      { version: 1, author: "สมชาย ใจดี", date: "2024-01-16 11:30", changes: "สร้างเทมเพลตใหม่", status: "current" },
    ],
  },
]

const smsTemplates: Template[] = [
  {
    id: "sms-1",
    name: "OTP Verification",
    description: "รหัส OTP สำหรับยืนยันตัวตน",
    status: "active",
    lastModified: "2024-01-12 15:00",
    versions: 3,
    versionHistory: [
      { version: 3, author: "สมชาย ใจดี", date: "2024-01-12 15:00", changes: "ปรับข้อความให้สั้นลง", status: "current" },
      { version: 2, author: "สมหญิง รักดี", date: "2024-01-08 09:45", changes: "เพิ่มเวลาหมดอายุ OTP", status: "previous" },
    ],
  },
  {
    id: "sms-2",
    name: "Delivery Notification",
    description: "แจ้งเตือนสถานะการจัดส่ง",
    status: "active",
    lastModified: "2024-01-13 10:30",
    versions: 2,
    versionHistory: [
      { version: 2, author: "สมหญิง รักดี", date: "2024-01-13 10:30", changes: "เพิ่มลิงก์ติดตามพัสดุ", status: "current" },
    ],
  },
  {
    id: "sms-3",
    name: "Flash Sale Alert",
    description: "แจ้งเตือนโปรโมชั่นด่วน",
    status: "active",
    lastModified: "2024-01-15 16:00",
    versions: 1,
    versionHistory: [
      { version: 1, author: "สมชาย ใจดี", date: "2024-01-15 16:00", changes: "สร้างเทมเพลตใหม่", status: "current" },
    ],
  },
]

export default function ContentManagementContent() {
  const [activeTab, setActiveTab] = useState<"line" | "messenger" | "email" | "sms">("line")
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

  const getCurrentTemplates = () => {
    switch (activeTab) {
      case "line":
        return lineTemplates
      case "messenger":
        return messengerTemplates
      case "email":
        return emailTemplates
      case "sms":
        return smsTemplates
      default:
        return []
    }
  }

  const tabs = [
    { id: "line" as const, label: "LINE Content", icon: MessageSquare },
    { id: "messenger" as const, label: "Messenger Content", icon: MessageSquare },
    { id: "email" as const, label: "Email Template", icon: Mail },
    { id: "sms" as const, label: "SMS Template", icon: Smartphone },
  ]

  const templates = getCurrentTemplates()

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#000000] mb-2">การจัดการเนื้อหา</h1>
        <p className="text-[#666666]">จัดการเทมเพลตข้อความและเนื้อหาสำหรับแต่ละช่องทาง</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-[#E0E0E0] mb-6">
        <div className="border-b border-[#E0E0E0]">
          <div className="flex gap-1 p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    setSelectedTemplate(null)
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#FFFF00] text-[#000000] font-semibold"
                      : "text-[#666666] hover:bg-[#F5F5F5]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Template List */}
            <div className="col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-[#000000]">รายการเทมเพลต</h2>
                <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  สร้างเทมเพลตใหม่
                </Button>
              </div>

              <div className="space-y-3">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`bg-white border rounded-lg p-4 hover:border-[#FFFF00] transition-all cursor-pointer ${
                      selectedTemplate?.id === template.id ? "border-[#FFFF00] shadow-md" : "border-[#E0E0E0]"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-[#000000]">{template.name}</h3>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              template.status === "active"
                                ? "bg-[#27AE60] text-white"
                                : template.status === "draft"
                                  ? "bg-[#F39C12] text-white"
                                  : "bg-[#95A5A6] text-white"
                            }`}
                          >
                            {template.status === "active"
                              ? "ใช้งาน"
                              : template.status === "draft"
                                ? "แบบร่าง"
                                : "เก็บถาวร"}
                          </span>
                        </div>
                        <p className="text-sm text-[#666666] mb-2">{template.description}</p>
                        <div className="flex items-center gap-4 text-xs text-[#999999]">
                          <span>แก้ไขล่าสุด: {template.lastModified}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {template.versions} เวอร์ชั่น
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 mt-3 pt-3 border-t border-[#F5F5F5]">
                      <Button
                        size="sm"
                        className="bg-[#000000] text-white hover:bg-[#333333] text-xs"
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                      >
                        <Edit className="w-3 h-3 mr-1" />
                        แก้ไข
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs border-[#E0E0E0] bg-transparent"
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        ดูตัวอย่าง
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs border-[#E0E0E0] bg-transparent"
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        ทำสำเนา
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs border-[#E0E0E0] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white ml-auto bg-transparent"
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                      >
                        <Trash2 className="w-3 h-3 mr-1" />
                        ลบ
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Version History Panel */}
            <div className="col-span-1">
              <div className="bg-[#F5F5F5] rounded-lg p-4 sticky top-6">
                <h3 className="font-semibold text-[#000000] mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  ประวัติเวอร์ชั่น
                </h3>

                {selectedTemplate ? (
                  <div className="space-y-3">
                    {selectedTemplate.versionHistory.map((version) => (
                      <div
                        key={version.version}
                        className={`bg-white rounded-lg p-3 border ${
                          version.status === "current" ? "border-[#FFFF00]" : "border-[#E0E0E0]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-sm text-[#000000]">Version {version.version}</span>
                          {version.status === "current" && (
                            <span className="text-xs px-2 py-1 rounded-full bg-[#FFFF00] text-[#000000] font-semibold">
                              ปัจจุบัน
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#666666] mb-1">{version.changes}</p>
                        <div className="text-xs text-[#999999] mt-2">
                          <p>{version.author}</p>
                          <p>{version.date}</p>
                        </div>
                        {version.status !== "current" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="w-full mt-2 text-xs border-[#E0E0E0] bg-transparent"
                          >
                            กู้คืนเวอร์ชั่นนี้
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center text-[#999999] py-8">
                    <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
                    <p className="text-sm">เลือกเทมเพลตเพื่อดูประวัติเวอร์ชั่น</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
