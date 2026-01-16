"use client"

import { useState } from "react"
import {
  Building2,
  DollarSign,
  Calendar,
  User,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  Plus,
  LayoutList,
  LayoutGrid,
  Search,
  FileText,
  MessageSquare,
  Package,
  ArrowRight,
  X,
  TrendingUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type DealStage = "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost"

type Contact = {
  id: string
  name: string
  role: string
  email: string
  phone: string
  type: "decision-maker" | "influencer" | "user"
}

type Deal = {
  id: string
  accountName: string
  amount: number
  closeDate: string
  owner: string
  nextActivity: string
  stage: DealStage
  industry: string
  probability: number
  contacts: Contact[]
  products: string[]
  notes: string
}

const stages = [
  { id: "lead", label: "Lead", color: "bg-gray-100", textColor: "text-gray-800" },
  { id: "qualified", label: "Qualified", color: "bg-blue-100", textColor: "text-blue-800" },
  { id: "proposal", label: "Proposal", color: "bg-purple-100", textColor: "text-purple-800" },
  { id: "negotiation", label: "Negotiation", color: "bg-orange-100", textColor: "text-orange-800" },
  { id: "won", label: "Won", color: "bg-green-100", textColor: "text-green-800" },
  { id: "lost", label: "Lost", color: "bg-red-100", textColor: "text-red-800" },
]

const initialDeals: Deal[] = [
  {
    id: "1",
    accountName: "บริษัท เทคโนโลยี ABC จำกัด",
    amount: 850000,
    closeDate: "2025-02-15",
    owner: "สมชาย ใจดี",
    nextActivity: "นัดประชุมเสนอ Demo",
    stage: "lead",
    industry: "Technology",
    probability: 20,
    contacts: [
      {
        id: "c1",
        name: "คุณวิชัย รุ่งเรือง",
        role: "CTO",
        email: "vichai@abc.com",
        phone: "081-234-5678",
        type: "decision-maker",
      },
      {
        id: "c2",
        name: "คุณสมหญิง แก้วมณี",
        role: "IT Manager",
        email: "somying@abc.com",
        phone: "082-345-6789",
        type: "influencer",
      },
    ],
    products: ["CDP Platform - Enterprise", "CRM Module"],
    notes: "ต้องการระบบจัดการข้อมูลลูกค้าแบบ real-time",
  },
  {
    id: "2",
    accountName: "บริษัท การค้า XYZ จำกัด",
    amount: 1200000,
    closeDate: "2025-02-28",
    owner: "สมหญิง มีสุข",
    nextActivity: "ส่งใบเสนอราคา",
    stage: "qualified",
    industry: "Retail",
    probability: 40,
    contacts: [
      {
        id: "c3",
        name: "คุณประเสริฐ ดีมาก",
        role: "CEO",
        email: "prasoet@xyz.com",
        phone: "083-456-7890",
        type: "decision-maker",
      },
    ],
    products: ["CDP Platform - Professional", "Marketing Automation"],
    notes: "มี budget พร้อม ต้องการเริ่มใช้งานภายใน Q1",
  },
  {
    id: "3",
    accountName: "บริษัท การเงิน DEF จำกัด",
    amount: 2500000,
    closeDate: "2025-03-15",
    owner: "สมชาย ใจดี",
    nextActivity: "เจรจาข้อตกลง",
    stage: "proposal",
    industry: "Finance",
    probability: 60,
    contacts: [
      {
        id: "c4",
        name: "คุณสุดา เจริญ",
        role: "CFO",
        email: "suda@def.com",
        phone: "084-567-8901",
        type: "decision-maker",
      },
      {
        id: "c5",
        name: "คุณนภา สุขใจ",
        role: "Marketing Director",
        email: "napa@def.com",
        phone: "085-678-9012",
        type: "influencer",
      },
    ],
    products: ["CDP Platform - Enterprise", "Analytics Module", "Integration Services"],
    notes: "กำลังพิจารณาระหว่างเรากับคู่แข่ง 1 ราย",
  },
  {
    id: "4",
    accountName: "บริษัท อุตสาหกรรม GHI จำกัด",
    amount: 1800000,
    closeDate: "2025-03-31",
    owner: "สมปอง เก่งงาน",
    nextActivity: "ตรวจสอบสัญญา",
    stage: "negotiation",
    industry: "Manufacturing",
    probability: 80,
    contacts: [
      {
        id: "c6",
        name: "คุณอนันต์ มั่งมี",
        role: "Managing Director",
        email: "anan@ghi.com",
        phone: "086-789-0123",
        type: "decision-maker",
      },
    ],
    products: ["CDP Platform - Professional", "CRM Module", "Support Package"],
    notes: "รอการอนุมัติจากคณะกรรมการ ครบสัปดาห์หน้า",
  },
  {
    id: "5",
    accountName: "บริษัท บริการ JKL จำกัด",
    amount: 950000,
    closeDate: "2025-01-31",
    owner: "สมหญิง มีสุข",
    nextActivity: "ออกใบแจ้งหนี้",
    stage: "won",
    industry: "Services",
    probability: 100,
    contacts: [
      {
        id: "c7",
        name: "คุณชัยวัฒน์ สมบูรณ์",
        role: "CEO",
        email: "chaiwat@jkl.com",
        phone: "087-890-1234",
        type: "decision-maker",
      },
    ],
    products: ["CDP Platform - Basic", "Training Package"],
    notes: "ลงนามสัญญาเรียบร้อยแล้ว",
  },
]

export default function SalesPipelineContent() {
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban")
  const [deals, setDeals] = useState<Deal[]>(initialDeals)
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterOwner, setFilterOwner] = useState("all")
  const [filterStage, setFilterStage] = useState("all")
  const [filterIndustry, setFilterIndustry] = useState("all")

  const owners = Array.from(new Set(deals.map((d) => d.owner)))
  const industries = Array.from(new Set(deals.map((d) => d.industry)))

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = deal.accountName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesOwner = filterOwner === "all" || deal.owner === filterOwner
    const matchesStage = filterStage === "all" || deal.stage === filterStage
    const matchesIndustry = filterIndustry === "all" || deal.industry === filterIndustry
    return matchesSearch && matchesOwner && matchesStage && matchesIndustry
  })

  const getDealsByStage = (stage: DealStage) => {
    return filteredDeals.filter((deal) => deal.stage === stage)
  }

  const totalPipelineValue = filteredDeals.reduce((sum, deal) => sum + deal.amount, 0)
  const weightedValue = filteredDeals.reduce((sum, deal) => sum + deal.amount * (deal.probability / 100), 0)

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">B2B Sales Pipeline</h1>
              <p className="text-[#666666] mt-1">จัดการและติดตามโอกาสทางธุรกิจ</p>
            </div>
            <Button className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              สร้าง Deal ใหม่
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">Pipeline Value</span>
                <DollarSign className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">฿{(totalPipelineValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Weighted Value</span>
                <TrendingUp className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">฿{(weightedValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Active Deals</span>
                <Building2 className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">{filteredDeals.length}</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Win Rate</span>
                <CheckCircle className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">
                {deals.length > 0 ? ((getDealsByStage("won").length / deals.length) * 100).toFixed(0) : 0}%
              </div>
            </div>
          </div>

          {/* Filters and View Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="text"
                placeholder="ค้นหาชื่อบริษัท..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
              />
            </div>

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

            {/* Stage Filter */}
            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="px-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            >
              <option value="all">ขั้นตอน: ทั้งหมด</option>
              {stages.map((stage) => (
                <option key={stage.id} value={stage.id}>
                  {stage.label}
                </option>
              ))}
            </select>

            {/* Industry Filter */}
            <select
              value={filterIndustry}
              onChange={(e) => setFilterIndustry(e.target.value)}
              className="px-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            >
              <option value="all">อุตสาหกรรม: ทั้งหมด</option>
              {industries.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>

            {/* View Toggle */}
            <div className="flex gap-1 border border-[#E5E5E5] rounded-lg p-1 bg-white">
              <button
                onClick={() => setViewMode("kanban")}
                className={`px-3 py-2 rounded transition-colors ${
                  viewMode === "kanban" ? "bg-[#FFFF00] text-[#000000]" : "text-[#666666] hover:bg-[#F5F5F5]"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`px-3 py-2 rounded transition-colors ${
                  viewMode === "table" ? "bg-[#FFFF00] text-[#000000]" : "text-[#666666] hover:bg-[#F5F5F5]"
                }`}
              >
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {viewMode === "kanban" ? (
          // Kanban View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {stages.map((stage) => {
              const stageDeals = getDealsByStage(stage.id as DealStage)
              const stageValue = stageDeals.reduce((sum, deal) => sum + deal.amount, 0)

              return (
                <div key={stage.id} className="bg-white rounded-lg border border-[#E5E5E5] flex flex-col">
                  {/* Column Header */}
                  <div className="p-4 border-b border-[#E5E5E5]">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${stage.color} ${stage.textColor}`}
                      >
                        {stage.label}
                      </span>
                      <span className="text-xs font-semibold text-[#666666]">{stageDeals.length}</span>
                    </div>
                    <div className="text-sm font-semibold text-[#000000]">฿{(stageValue / 1000).toFixed(0)}K</div>
                  </div>

                  {/* Deal Cards */}
                  <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[calc(100vh-400px)]">
                    {stageDeals.length === 0 ? (
                      <div className="text-center py-8 text-[#999999] text-sm">ไม่มี Deal</div>
                    ) : (
                      stageDeals.map((deal) => (
                        <div
                          key={deal.id}
                          onClick={() => setSelectedDeal(deal)}
                          className="bg-[#F5F5F5] rounded-lg p-4 border border-[#E5E5E5] hover:shadow-md transition-all cursor-pointer hover:border-[#FFFF00]"
                        >
                          {/* Account Name */}
                          <h4 className="font-semibold text-[#000000] mb-2 line-clamp-2">{deal.accountName}</h4>

                          {/* Amount */}
                          <div className="flex items-center gap-2 mb-2">
                            <DollarSign className="w-4 h-4 text-[#666666]" />
                            <span className="text-sm font-bold text-[#000000]">
                              ฿{(deal.amount / 1000).toFixed(0)}K
                            </span>
                            <span className="text-xs text-[#999999]">({deal.probability}%)</span>
                          </div>

                          {/* Close Date */}
                          <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-[#666666]" />
                            <span className="text-xs text-[#666666]">{deal.closeDate}</span>
                          </div>

                          {/* Owner */}
                          <div className="flex items-center gap-2 mb-3">
                            <User className="w-4 h-4 text-[#666666]" />
                            <span className="text-xs text-[#666666]">{deal.owner}</span>
                          </div>

                          {/* Next Activity */}
                          <div className="flex items-center gap-2 p-2 bg-white rounded border border-[#E5E5E5]">
                            <Clock className="w-3 h-3 text-[#FFFF00]" />
                            <span className="text-xs text-[#000000] line-clamp-1">{deal.nextActivity}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          // Table View
          <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">บริษัท</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">มูลค่า</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">ขั้นตอน</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">วันปิดการขาย</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เจ้าของ</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">กิจกรรมถัดไป</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">การดำเนินการ</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDeals.map((deal, index) => {
                    const stage = stages.find((s) => s.id === deal.stage)
                    return (
                      <tr
                        key={deal.id}
                        className={`border-b border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors ${
                          index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="font-semibold text-[#000000]">{deal.accountName}</div>
                          <div className="text-xs text-[#666666]">{deal.industry}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#000000]">฿{(deal.amount / 1000).toFixed(0)}K</div>
                          <div className="text-xs text-[#666666]">{deal.probability}% probability</div>
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${stage?.color} ${stage?.textColor}`}
                          >
                            {stage?.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-[#666666]">{deal.closeDate}</td>
                        <td className="px-4 py-3 text-sm text-[#666666]">{deal.owner}</td>
                        <td className="px-4 py-3 text-sm text-[#000000]">{deal.nextActivity}</td>
                        <td className="px-4 py-3">
                          <Button size="sm" variant="outline" onClick={() => setSelectedDeal(deal)} className="text-xs">
                            รายละเอียด
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Right Drawer - Deal Detail */}
      {selectedDeal && (
        <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-white shadow-2xl z-50 overflow-y-auto">
          {/* Drawer Header */}
          <div className="sticky top-0 bg-[#000000] text-white p-6 border-b border-[#333333]">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">{selectedDeal.accountName}</h2>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      stages.find((s) => s.id === selectedDeal.stage)?.color
                    } ${stages.find((s) => s.id === selectedDeal.stage)?.textColor}`}
                  >
                    {stages.find((s) => s.id === selectedDeal.stage)?.label}
                  </span>
                  <span className="text-xs text-[#999999]">{selectedDeal.industry}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedDeal(null)}
                className="text-white hover:text-[#FFFF00] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="text-xs text-[#999999] mb-1">มูลค่า</div>
                <div className="text-lg font-bold text-[#FFFF00]">฿{(selectedDeal.amount / 1000).toFixed(0)}K</div>
              </div>
              <div>
                <div className="text-xs text-[#999999] mb-1">โอกาสสำเร็จ</div>
                <div className="text-lg font-bold text-white">{selectedDeal.probability}%</div>
              </div>
              <div>
                <div className="text-xs text-[#999999] mb-1">วันปิด</div>
                <div className="text-sm font-semibold text-white">{selectedDeal.closeDate}</div>
              </div>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="p-6 space-y-6">
            {/* Deal Owner */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <User className="w-4 h-4" />
                เจ้าของ Deal
              </h3>
              <div className="bg-[#F5F5F5] rounded-lg p-3 border border-[#E5E5E5]">
                <div className="font-semibold text-[#000000]">{selectedDeal.owner}</div>
              </div>
            </div>

            {/* Next Activity */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                กิจกรรมถัดไป
              </h3>
              <div className="bg-[#FFFF00] bg-opacity-20 rounded-lg p-3 border border-[#FFFF00]">
                <div className="text-[#000000]">{selectedDeal.nextActivity}</div>
              </div>
            </div>

            {/* Linked Contacts */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <User className="w-4 h-4" />
                ผู้ติดต่อที่เกี่ยวข้อง
              </h3>
              <div className="space-y-2">
                {selectedDeal.contacts.map((contact) => (
                  <div key={contact.id} className="bg-[#F5F5F5] rounded-lg p-3 border border-[#E5E5E5]">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="font-semibold text-[#000000]">{contact.name}</div>
                        <div className="text-xs text-[#666666]">{contact.role}</div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          contact.type === "decision-maker"
                            ? "bg-[#FFFF00] text-[#000000]"
                            : contact.type === "influencer"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {contact.type === "decision-maker"
                          ? "ผู้ตัดสินใจ"
                          : contact.type === "influencer"
                            ? "ผู้มีอิทธิพล"
                            : "ผู้ใช้งาน"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#666666]">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {contact.email}
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {contact.phone}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Products/Quotation */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <Package className="w-4 h-4" />
                สินค้า/บริการ
              </h3>
              <div className="space-y-2">
                {selectedDeal.products.map((product, index) => (
                  <div
                    key={index}
                    className="bg-[#F5F5F5] rounded-lg p-3 border border-[#E5E5E5] flex items-center justify-between"
                  >
                    <span className="text-[#000000]">{product}</span>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                ))}
              </div>
            </div>

            {/* Meeting Notes */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                บันทึกการประชุม
              </h3>
              <div className="bg-[#F5F5F5] rounded-lg p-4 border border-[#E5E5E5]">
                <p className="text-sm text-[#000000] leading-relaxed">{selectedDeal.notes}</p>
              </div>
            </div>

            {/* Next Steps */}
            <div>
              <h3 className="text-sm font-semibold text-[#000000] mb-3 flex items-center gap-2">
                <ArrowRight className="w-4 h-4" />
                ขั้นตอนถัดไป
              </h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 bg-white border border-[#E5E5E5] rounded-lg">
                  <div className="w-5 h-5 rounded-full bg-[#FFFF00] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-[#000000]">1</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#000000] text-sm">ติดตามผลการประชุม</div>
                    <div className="text-xs text-[#666666] mt-1">ครบกำหนด: พรุ่งนี้</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white border border-[#E5E5E5] rounded-lg">
                  <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-gray-600">2</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#000000] text-sm">ส่งใบเสนอราคาฉบับแก้ไข</div>
                    <div className="text-xs text-[#666666] mt-1">ครบกำหนด: 3 วันข้างหน้า</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white border border-[#E5E5E5] rounded-lg">
                  <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-gray-600">3</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#000000] text-sm">นัดประชุมกับคณะกรรมการ</div>
                    <div className="text-xs text-[#666666] mt-1">ครบกำหนด: สัปดาห์หน้า</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Action Bar */}
          <div className="sticky bottom-0 bg-white border-t border-[#E5E5E5] p-4 space-y-2">
            <Button className="w-full bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] font-semibold">
              <CheckCircle className="w-4 h-4 mr-2" />
              อัพเดทขั้นตอน
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="w-full bg-transparent">
                <FileText className="w-4 h-4 mr-2" />
                สร้างเอกสาร
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <MessageSquare className="w-4 h-4 mr-2" />
                บันทึกโน้ต
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
