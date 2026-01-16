"use client"

import type React from "react"
import { useState } from "react"
import {
  RefreshCw,
  DollarSign,
  Calendar,
  Search,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  Phone,
  FileText,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type RenewalStatus = "at_risk" | "on_track" | "contacted" | "committed" | "renewed" | "lost"

type Renewal = {
  id: string
  contractNumber: string
  accountName: string
  accountType: string
  currentValue: number
  renewalValue: number
  mrr: number
  renewalDate: string
  daysUntilRenewal: number
  status: RenewalStatus
  probability: number
  owner: string
  lastContact: string
  nextAction: string
  notes: string
  healthScore: number
}

const statusConfig: Record<
  RenewalStatus,
  { label: string; color: string; textColor: string; icon: React.ElementType }
> = {
  at_risk: {
    label: "At Risk",
    color: "bg-red-100",
    textColor: "text-red-800",
    icon: AlertTriangle,
  },
  on_track: {
    label: "On Track",
    color: "bg-green-100",
    textColor: "text-green-800",
    icon: CheckCircle,
  },
  contacted: {
    label: "Contacted",
    color: "bg-blue-100",
    textColor: "text-blue-800",
    icon: Phone,
  },
  committed: {
    label: "Committed",
    color: "bg-[#FFFF00]",
    textColor: "text-[#000000]",
    icon: TrendingUp,
  },
  renewed: {
    label: "Renewed",
    color: "bg-green-100",
    textColor: "text-green-800",
    icon: CheckCircle,
  },
  lost: {
    label: "Lost",
    color: "bg-gray-100",
    textColor: "text-gray-800",
    icon: XCircle,
  },
}

const initialRenewals: Renewal[] = [
  {
    id: "1",
    contractNumber: "CT-2023-045",
    accountName: "บริษัท การค้า XYZ จำกัด",
    accountType: "Enterprise",
    currentValue: 2400000,
    renewalValue: 2640000,
    mrr: 220000,
    renewalDate: "2025-02-01",
    daysUntilRenewal: 19,
    status: "at_risk",
    probability: 45,
    owner: "สมหญิง มีสุข",
    lastContact: "2025-01-05",
    nextAction: "Schedule renewal call",
    notes: "Customer mentioned budget concerns",
    healthScore: 65,
  },
  {
    id: "2",
    contractNumber: "CT-2024-001",
    accountName: "บริษัท เทคโนโลยี ABC จำกัด",
    accountType: "Enterprise",
    currentValue: 1200000,
    renewalValue: 1320000,
    mrr: 110000,
    renewalDate: "2025-01-15",
    daysUntilRenewal: 2,
    status: "committed",
    probability: 95,
    owner: "สมชาย ใจดี",
    lastContact: "2025-01-12",
    nextAction: "Send renewal contract",
    notes: "Verbal commitment received",
    healthScore: 92,
  },
  {
    id: "3",
    contractNumber: "CT-2024-022",
    accountName: "บริษัท เทรดดิ้ง MNO จำกัด",
    accountType: "Professional",
    currentValue: 1800000,
    renewalValue: 1890000,
    mrr: 157500,
    renewalDate: "2025-02-15",
    daysUntilRenewal: 33,
    status: "contacted",
    probability: 70,
    owner: "สมชาย ใจดี",
    lastContact: "2025-01-10",
    nextAction: "Follow-up meeting",
    notes: "Interested in upgrade",
    healthScore: 78,
  },
  {
    id: "4",
    contractNumber: "CT-2024-015",
    accountName: "บริษัท การเงิน DEF จำกัด",
    accountType: "Enterprise",
    currentValue: 3600000,
    renewalValue: 3960000,
    mrr: 330000,
    renewalDate: "2025-06-01",
    daysUntilRenewal: 139,
    status: "on_track",
    probability: 85,
    owner: "สมชาย ใจดี",
    lastContact: "2024-12-20",
    nextAction: "Quarterly business review",
    notes: "High satisfaction, expanding team",
    healthScore: 88,
  },
  {
    id: "5",
    contractNumber: "CT-2024-008",
    accountName: "บริษัท พัฒนา PQR จำกัด",
    accountType: "Standard",
    currentValue: 480000,
    renewalValue: 480000,
    mrr: 40000,
    renewalDate: "2025-03-10",
    daysUntilRenewal: 56,
    status: "on_track",
    probability: 80,
    owner: "สมปอง เก่งงาน",
    lastContact: "2025-01-08",
    nextAction: "Send renewal reminder",
    notes: "Regular user, low risk",
    healthScore: 82,
  },
  {
    id: "6",
    contractNumber: "CT-2022-089",
    accountName: "บริษัท บริการ JKL จำกัด",
    accountType: "Basic",
    currentValue: 240000,
    renewalValue: 0,
    mrr: 0,
    renewalDate: "2024-12-01",
    daysUntilRenewal: -43,
    status: "lost",
    probability: 0,
    owner: "สมหญิง มีสุข",
    lastContact: "2024-11-15",
    nextAction: "None",
    notes: "Chose competitor solution",
    healthScore: 35,
  },
]

export default function RenewalsContent() {
  const [renewals] = useState<Renewal[]>(initialRenewals)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<RenewalStatus | "all">("all")
  const [filterOwner, setFilterOwner] = useState("all")
  const [filterRisk, setFilterRisk] = useState<"all" | "urgent" | "upcoming">("all")

  const owners = Array.from(new Set(renewals.map((r) => r.owner)))

  const filteredRenewals = renewals.filter((renewal) => {
    const matchesSearch =
      renewal.contractNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      renewal.accountName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || renewal.status === filterStatus
    const matchesOwner = filterOwner === "all" || renewal.owner === filterOwner
    const matchesRisk =
      filterRisk === "all" ||
      (filterRisk === "urgent" && renewal.daysUntilRenewal > 0 && renewal.daysUntilRenewal <= 30) ||
      (filterRisk === "upcoming" && renewal.daysUntilRenewal > 30 && renewal.daysUntilRenewal <= 90)
    return matchesSearch && matchesStatus && matchesOwner && matchesRisk
  })

  const totalRenewalValue = filteredRenewals
    .filter((r) => r.status !== "lost")
    .reduce((sum, renewal) => sum + renewal.renewalValue, 0)
  const weightedValue = filteredRenewals
    .filter((r) => r.status !== "lost")
    .reduce((sum, renewal) => sum + renewal.renewalValue * (renewal.probability / 100), 0)
  const atRiskCount = filteredRenewals.filter((r) => r.status === "at_risk").length
  const urgentCount = filteredRenewals.filter(
    (r) => r.daysUntilRenewal > 0 && r.daysUntilRenewal <= 30 && r.status !== "renewed" && r.status !== "lost",
  ).length

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Contract Renewals</h1>
              <p className="text-[#666666] mt-1">ติดตามและจัดการการต่ออายุสัญญา</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">Total Renewal Pipeline</span>
                <DollarSign className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">฿{(totalRenewalValue / 1000000).toFixed(2)}M</div>
              <div className="text-xs text-[#999999] mt-1">Weighted: ฿{(weightedValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Urgent (≤30 days)</span>
                <Clock className="w-5 h-5 text-[#E74C3C]" />
              </div>
              <div className="text-2xl font-bold text-[#E74C3C]">{urgentCount}</div>
              <div className="text-xs text-[#666666] mt-1">Requires immediate action</div>
            </div>
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">At Risk</span>
                <AlertTriangle className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">{atRiskCount}</div>
              <div className="text-xs text-[#999999] mt-1">Need intervention</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Avg Health Score</span>
                <TrendingUp className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">
                {Math.round(
                  filteredRenewals.filter((r) => r.status !== "lost").reduce((sum, r) => sum + r.healthScore, 0) /
                    filteredRenewals.filter((r) => r.status !== "lost").length,
                )}
              </div>
              <div className="text-xs text-[#666666] mt-1">Customer health</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="text"
                placeholder="ค้นหาเลขที่สัญญา หรือบริษัท..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
              />
            </div>

            {/* Risk Filter */}
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value as "all" | "urgent" | "upcoming")}
              className="px-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            >
              <option value="all">ระยะเวลา: ทั้งหมด</option>
              <option value="urgent">เร่งด่วน (≤30 วัน)</option>
              <option value="upcoming">ใกล้มาถึง (31-90 วัน)</option>
            </select>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as RenewalStatus | "all")}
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

      {/* Renewals Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">สัญญา</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">บริษัท</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">มูลค่า</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">วันต่ออายุ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">สถานะ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">โอกาส</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">Health</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เจ้าของ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">การดำเนินการ</th>
                </tr>
              </thead>
              <tbody>
                {filteredRenewals.map((renewal, index) => {
                  const status = statusConfig[renewal.status]
                  const StatusIcon = status.icon
                  const isUrgent = renewal.daysUntilRenewal > 0 && renewal.daysUntilRenewal <= 30
                  const isPast = renewal.daysUntilRenewal < 0

                  return (
                    <tr
                      key={renewal.id}
                      className={`border-b border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{renewal.contractNumber}</div>
                        <div className="text-xs text-[#666666]">{renewal.accountType}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{renewal.accountName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#000000]">฿{(renewal.renewalValue / 1000).toFixed(0)}K</div>
                        <div className="text-xs text-[#666666]">
                          Current: ฿{(renewal.currentValue / 1000).toFixed(0)}K
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666] flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {renewal.renewalDate}
                        </div>
                        <div
                          className={`text-xs font-semibold mt-1 ${
                            isPast ? "text-[#E74C3C]" : isUrgent ? "text-[#E74C3C]" : "text-[#666666]"
                          }`}
                        >
                          {isPast ? `${Math.abs(renewal.daysUntilRenewal)} วันที่แล้ว` : `${renewal.daysUntilRenewal} วัน`}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.color} ${status.textColor}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-[#E5E5E5] rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full ${
                                renewal.probability >= 80
                                  ? "bg-[#2ECC71]"
                                  : renewal.probability >= 50
                                    ? "bg-[#FFFF00]"
                                    : "bg-[#E74C3C]"
                              }`}
                              style={{ width: `${renewal.probability}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-[#000000] min-w-[35px]">
                            {renewal.probability}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-[#E5E5E5] rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full ${
                                renewal.healthScore >= 80
                                  ? "bg-[#2ECC71]"
                                  : renewal.healthScore >= 60
                                    ? "bg-[#FFFF00]"
                                    : "bg-[#E74C3C]"
                              }`}
                              style={{ width: `${renewal.healthScore}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-[#000000] min-w-[25px]">
                            {renewal.healthScore}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666]">{renewal.owner}</div>
                        <div className="text-xs text-[#999999]">Last: {renewal.lastContact}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="outline" className="text-xs bg-transparent">
                              <Eye className="w-3 h-3 mr-1" />
                              ดู
                            </Button>
                            <Button size="sm" variant="outline" className="text-xs bg-transparent">
                              <Phone className="w-3 h-3 mr-1" />
                              โทร
                            </Button>
                          </div>
                          {renewal.status !== "renewed" && renewal.status !== "lost" && (
                            <Button size="sm" className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] text-xs w-full">
                              <FileText className="w-3 h-3 mr-1" />
                              {renewal.nextAction}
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

          {filteredRenewals.length === 0 && (
            <div className="text-center py-12 text-[#999999]">
              <RefreshCw className="w-12 h-12 mx-auto mb-3 text-[#CCCCCC]" />
              <p>ไม่พบการต่ออายุ</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
