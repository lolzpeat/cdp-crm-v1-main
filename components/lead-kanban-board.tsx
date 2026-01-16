"use client"

import type React from "react"

import { useState } from "react"
import { ArrowRight, ArrowLeft, User, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

type Lead = {
  id: string
  name: string
  company: string
  source: string
  owner: string
  value: string
  status: "new" | "qualified" | "won" | "lost"
}

const initialLeads: Lead[] = [
  {
    id: "1",
    name: "คุณสมชาย ใจดี",
    company: "บริษัท ABC จำกัด",
    source: "Website",
    owner: "สมหญิง",
    value: "฿50,000",
    status: "new",
  },
  {
    id: "2",
    name: "คุณสมศรี มีสุข",
    company: "บริษัท XYZ จำกัด",
    source: "Email Campaign",
    owner: "สมชาย",
    value: "฿75,000",
    status: "new",
  },
  {
    id: "3",
    name: "คุณนภา สุขใจ",
    company: "บริษัท DEF จำกัด",
    source: "Referral",
    owner: "สมหญิง",
    value: "฿120,000",
    status: "qualified",
  },
  {
    id: "4",
    name: "คุณวิชัย รุ่งเรือง",
    company: "บริษัท GHI จำกัด",
    source: "Trade Show",
    owner: "สมชาย",
    value: "฿95,000",
    status: "qualified",
  },
  {
    id: "5",
    name: "คุณสุดา เจริญ",
    company: "บริษัท JKL จำกัด",
    source: "LinkedIn",
    owner: "สมปอง",
    value: "฿200,000",
    status: "won",
  },
  {
    id: "6",
    name: "คุณประเสริฐ ดี",
    company: "บริษัท MNO จำกัด",
    source: "Cold Call",
    owner: "สมหญิง",
    value: "฿45,000",
    status: "lost",
  },
]

const columns = [
  { id: "new", label: "ลีดใหม่", color: "bg-blue-100", textColor: "text-blue-800" },
  { id: "qualified", label: "ผ่านคุณสมบัติ", color: "bg-purple-100", textColor: "text-purple-800" },
  { id: "won", label: "ปิดการขาย", color: "bg-green-100", textColor: "text-green-800" },
  { id: "lost", label: "เสียโอกาส", color: "bg-red-100", textColor: "text-red-800" },
]

const sourceIcons: Record<string, React.ReactNode> = {
  Website: <Globe className="w-4 h-4" />,
  "Email Campaign": <span className="text-xs">📧</span>,
  Referral: <span className="text-xs">👥</span>,
  "Trade Show": <span className="text-xs">🏢</span>,
  LinkedIn: <span className="text-xs">💼</span>,
  "Cold Call": <span className="text-xs">📞</span>,
}

export default function LeadKanbanBoard() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads)

  const moveLeadForward = (leadId: string) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) => {
        if (lead.id !== leadId) return lead

        const statusOrder: Lead["status"][] = ["new", "qualified", "won", "lost"]
        const currentIndex = statusOrder.indexOf(lead.status)
        if (currentIndex < statusOrder.length - 1) {
          return { ...lead, status: statusOrder[currentIndex + 1] }
        }
        return lead
      }),
    )
  }

  const moveLeadBackward = (leadId: string) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) => {
        if (lead.id !== leadId) return lead

        const statusOrder: Lead["status"][] = ["new", "qualified", "won", "lost"]
        const currentIndex = statusOrder.indexOf(lead.status)
        if (currentIndex > 0) {
          return { ...lead, status: statusOrder[currentIndex - 1] }
        }
        return lead
      }),
    )
  }

  const getLeadsByStatus = (status: Lead["status"]) => {
    return leads.filter((lead) => lead.status === status)
  }

  return (
    <div className="p-6 bg-[#F5F5F5] min-h-full">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#000000]">จัดการลีด</h1>
        <p className="text-[#666666] mt-1">ติดตามและจัดการโอกาสทางการขาย</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {columns.map((column) => {
          const count = getLeadsByStatus(column.id as Lead["status"]).length
          const totalValue = getLeadsByStatus(column.id as Lead["status"]).reduce((sum, lead) => {
            const value = Number.parseInt(lead.value.replace(/[^\d]/g, ""))
            return sum + value
          }, 0)

          return (
            <div key={column.id} className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
              <div
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${column.color} ${column.textColor}`}
              >
                {column.label}
              </div>
              <div className="text-2xl font-bold text-[#000000]">{count}</div>
              <div className="text-sm text-[#666666]">มูลค่า: ฿{totalValue.toLocaleString()}</div>
            </div>
          )
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnLeads = getLeadsByStatus(column.id as Lead["status"])

          return (
            <div key={column.id} className="bg-white rounded-lg border border-[#E5E5E5] flex flex-col">
              {/* Column Header */}
              <div className="p-4 border-b border-[#E5E5E5]">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#000000]">{column.label}</h3>
                  <span className="bg-[#F5F5F5] text-[#666666] text-xs font-semibold px-2 py-1 rounded-full">
                    {columnLeads.length}
                  </span>
                </div>
              </div>

              {/* Cards Container */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[600px]">
                {columnLeads.length === 0 ? (
                  <div className="text-center py-8 text-[#999999] text-sm">ไม่มีลีดในขั้นตอนนี้</div>
                ) : (
                  columnLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-[#F5F5F5] rounded-lg p-4 border border-[#E5E5E5] hover:shadow-md transition-shadow"
                    >
                      {/* Lead Name & Company */}
                      <h4 className="font-semibold text-[#000000] mb-1">{lead.name}</h4>
                      <p className="text-sm text-[#666666] mb-3">{lead.company}</p>

                      {/* Source */}
                      <div className="flex items-center gap-2 mb-2">
                        <div className="text-[#666666]">{sourceIcons[lead.source]}</div>
                        <span className="text-xs text-[#666666]">แหล่งที่มา: {lead.source}</span>
                      </div>

                      {/* Owner */}
                      <div className="flex items-center gap-2 mb-3">
                        <User className="w-4 h-4 text-[#666666]" />
                        <span className="text-xs text-[#666666]">เจ้าของ: {lead.owner}</span>
                      </div>

                      {/* Value */}
                      <div className="mb-3">
                        <span className="text-sm font-bold text-[#000000]">{lead.value}</span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {lead.status !== "new" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => moveLeadBackward(lead.id)}
                            className="flex-1 text-xs"
                          >
                            <ArrowLeft className="w-3 h-3 mr-1" />
                            ย้อนกลับ
                          </Button>
                        )}
                        {lead.status !== "lost" && (
                          <Button
                            size="sm"
                            onClick={() => moveLeadForward(lead.id)}
                            className="flex-1 bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] text-xs font-semibold"
                          >
                            {lead.status === "won" ? "เสีย" : "ต่อไป"}
                            <ArrowRight className="w-3 h-3 ml-1" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
