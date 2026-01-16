"use client"

import type React from "react"

import { useState } from "react"
import {
  FileText,
  DollarSign,
  Clock,
  Search,
  Plus,
  Download,
  Send,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type QuoteStatus = "draft" | "sent" | "viewed" | "accepted" | "rejected" | "expired"

type Quote = {
  id: string
  number: string
  accountName: string
  contactName: string
  amount: number
  status: QuoteStatus
  createdDate: string
  validUntil: string
  owner: string
  items: number
  linkedDeal?: string
}

const statusConfig: Record<QuoteStatus, { label: string; color: string; textColor: string; icon: React.ElementType }> =
  {
    draft: { label: "Draft", color: "bg-gray-100", textColor: "text-gray-800", icon: Edit },
    sent: { label: "Sent", color: "bg-blue-100", textColor: "text-blue-800", icon: Send },
    viewed: { label: "Viewed", color: "bg-purple-100", textColor: "text-purple-800", icon: Eye },
    accepted: { label: "Accepted", color: "bg-green-100", textColor: "text-green-800", icon: CheckCircle },
    rejected: { label: "Rejected", color: "bg-red-100", textColor: "text-red-800", icon: XCircle },
    expired: { label: "Expired", color: "bg-orange-100", textColor: "text-orange-800", icon: AlertCircle },
  }

const initialQuotes: Quote[] = [
  {
    id: "1",
    number: "QT-2025-001",
    accountName: "บริษัท เทคโนโลยี ABC จำกัด",
    contactName: "คุณวิชัย รุ่งเรือง",
    amount: 850000,
    status: "sent",
    createdDate: "2025-01-10",
    validUntil: "2025-02-10",
    owner: "สมชาย ใจดี",
    items: 2,
    linkedDeal: "Deal #123",
  },
  {
    id: "2",
    number: "QT-2025-002",
    accountName: "บริษัท การค้า XYZ จำกัด",
    contactName: "คุณประเสริฐ ดีมาก",
    amount: 1200000,
    status: "viewed",
    createdDate: "2025-01-12",
    validUntil: "2025-02-12",
    owner: "สมหญิง มีสุข",
    items: 3,
    linkedDeal: "Deal #124",
  },
  {
    id: "3",
    number: "QT-2025-003",
    accountName: "บริษัท การเงิน DEF จำกัด",
    contactName: "คุณสุดา เจริญ",
    amount: 2500000,
    status: "accepted",
    createdDate: "2025-01-05",
    validUntil: "2025-02-05",
    owner: "สมชาย ใจดี",
    items: 4,
    linkedDeal: "Deal #125",
  },
  {
    id: "4",
    number: "QT-2025-004",
    accountName: "บริษัท อุตสาหกรรม GHI จำกัด",
    contactName: "คุณอนันต์ มั่งมี",
    amount: 1800000,
    status: "draft",
    createdDate: "2025-01-13",
    validUntil: "2025-02-13",
    owner: "สมปอง เก่งงาน",
    items: 3,
  },
  {
    id: "5",
    number: "QT-2024-089",
    accountName: "บริษัท บริการ JKL จำกัด",
    contactName: "คุณชัยวัฒน์ สมบูรณ์",
    amount: 450000,
    status: "expired",
    createdDate: "2024-12-15",
    validUntil: "2025-01-15",
    owner: "สมหญิง มีสุข",
    items: 2,
  },
  {
    id: "6",
    number: "QT-2025-005",
    accountName: "บริษัท เทรดดิ้ง MNO จำกัด",
    contactName: "คุณสมพร ดีงาม",
    amount: 680000,
    status: "rejected",
    createdDate: "2025-01-08",
    validUntil: "2025-02-08",
    owner: "สมชาย ใจดี",
    items: 2,
    linkedDeal: "Deal #126",
  },
]

export default function QuotesContent() {
  const [quotes] = useState<Quote[]>(initialQuotes)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<QuoteStatus | "all">("all")
  const [filterOwner, setFilterOwner] = useState("all")

  const owners = Array.from(new Set(quotes.map((q) => q.owner)))

  const filteredQuotes = quotes.filter((quote) => {
    const matchesSearch =
      quote.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quote.contactName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || quote.status === filterStatus
    const matchesOwner = filterOwner === "all" || quote.owner === filterOwner
    return matchesSearch && matchesStatus && matchesOwner
  })

  const totalValue = filteredQuotes.reduce((sum, quote) => sum + quote.amount, 0)
  const acceptedValue = filteredQuotes
    .filter((q) => q.status === "accepted")
    .reduce((sum, quote) => sum + quote.amount, 0)
  const acceptanceRate =
    filteredQuotes.length > 0
      ? (filteredQuotes.filter((q) => q.status === "accepted").length / filteredQuotes.length) * 100
      : 0

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Quotes & Proposals</h1>
              <p className="text-[#666666] mt-1">จัดการและติดตามใบเสนอราคา</p>
            </div>
            <Button className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              สร้างใบเสนอราคาใหม่
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">Total Quote Value</span>
                <DollarSign className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">฿{(totalValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Accepted Value</span>
                <CheckCircle className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">฿{(acceptedValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Total Quotes</span>
                <FileText className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">{filteredQuotes.length}</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Acceptance Rate</span>
                <CheckCircle className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">{acceptanceRate.toFixed(0)}%</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="text"
                placeholder="ค้นหาเลขที่, บริษัท, หรือผู้ติดต่อ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as QuoteStatus | "all")}
              className="px-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            >
              <option value="all">สถานะ: ทั้งหมด</option>
              {Object.entries(statusConfig).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>

            {/* Owner Filter */}
            <select
              value={filterOwner}
              onChange={(e) => setFilterOwner(e.target.value)}
              className="px-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            >
              <option value="all">เจ้าของ: ทั้งหมด</option>
              {owners.map((owner) => (
                <option key={owner} value={owner}>
                  {owner}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Quotes Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เลขที่</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">บริษัท / ผู้ติดต่อ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">มูลค่า</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">สถานะ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">วันที่สร้าง</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">ใช้ได้ถึง</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เจ้าของ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">การดำเนินการ</th>
                </tr>
              </thead>
              <tbody>
                {filteredQuotes.map((quote, index) => {
                  const status = statusConfig[quote.status]
                  const StatusIcon = status.icon
                  const isExpiringSoon =
                    new Date(quote.validUntil) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) &&
                    quote.status !== "accepted" &&
                    quote.status !== "rejected" &&
                    quote.status !== "expired"

                  return (
                    <tr
                      key={quote.id}
                      className={`border-b border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{quote.number}</div>
                        {quote.linkedDeal && <div className="text-xs text-[#666666]">{quote.linkedDeal}</div>}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{quote.accountName}</div>
                        <div className="text-xs text-[#666666]">{quote.contactName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#000000]">฿{(quote.amount / 1000).toFixed(0)}K</div>
                        <div className="text-xs text-[#666666]">{quote.items} รายการ</div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.color} ${status.textColor}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#666666]">{quote.createdDate}</td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666]">{quote.validUntil}</div>
                        {isExpiringSoon && (
                          <div className="text-xs text-[#E74C3C] font-semibold flex items-center gap-1 mt-1">
                            <Clock className="w-3 h-3" />
                            หมดอายุเร็วๆ นี้
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#666666]">{quote.owner}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline" className="text-xs bg-transparent">
                            <Eye className="w-3 h-3 mr-1" />
                            ดู
                          </Button>
                          <Button size="sm" variant="outline" className="text-xs bg-transparent">
                            <Download className="w-3 h-3 mr-1" />
                            PDF
                          </Button>
                          {quote.status === "draft" && (
                            <Button size="sm" className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] text-xs">
                              <Send className="w-3 h-3 mr-1" />
                              ส่ง
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {filteredQuotes.length === 0 && (
            <div className="text-center py-12 text-[#999999]">
              <FileText className="w-12 h-12 mx-auto mb-3 text-[#CCCCCC]" />
              <p>ไม่พบใบเสนอราคา</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
