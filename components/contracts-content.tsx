"use client"

import type React from "react"
import { useState } from "react"
import {
  FileCheck,
  DollarSign,
  Calendar,
  Search,
  Plus,
  Download,
  Eye,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type ContractStatus = "active" | "pending" | "renewal_due" | "expired" | "cancelled"

type Contract = {
  id: string
  number: string
  accountName: string
  contractType: string
  value: number
  mrr: number
  status: ContractStatus
  startDate: string
  endDate: string
  renewalDate: string
  owner: string
  paymentTerms: string
  autoRenewal: boolean
}

const statusConfig: Record<
  ContractStatus,
  { label: string; color: string; textColor: string; icon: React.ElementType }
> = {
  active: { label: "Active", color: "bg-green-100", textColor: "text-green-800", icon: CheckCircle },
  pending: { label: "Pending", color: "bg-blue-100", textColor: "text-blue-800", icon: Clock },
  renewal_due: {
    label: "Renewal Due",
    color: "bg-[#FFFF00]",
    textColor: "text-[#000000]",
    icon: AlertTriangle,
  },
  expired: { label: "Expired", color: "bg-red-100", textColor: "text-red-800", icon: XCircle },
  cancelled: { label: "Cancelled", color: "bg-gray-100", textColor: "text-gray-800", icon: XCircle },
}

const initialContracts: Contract[] = [
  {
    id: "1",
    number: "CT-2024-001",
    accountName: "บริษัท เทคโนโลยี ABC จำกัด",
    contractType: "Annual Subscription",
    value: 1200000,
    mrr: 100000,
    status: "active",
    startDate: "2024-01-15",
    endDate: "2025-01-14",
    renewalDate: "2025-01-15",
    owner: "สมชาย ใจดี",
    paymentTerms: "Annual",
    autoRenewal: true,
  },
  {
    id: "2",
    number: "CT-2023-045",
    accountName: "บริษัท การค้า XYZ จำกัด",
    contractType: "Enterprise License",
    value: 2400000,
    mrr: 200000,
    status: "renewal_due",
    startDate: "2023-02-01",
    endDate: "2025-01-31",
    renewalDate: "2025-02-01",
    owner: "สมหญิง มีสุข",
    paymentTerms: "Annual",
    autoRenewal: false,
  },
  {
    id: "3",
    number: "CT-2024-015",
    accountName: "บริษัท การเงิน DEF จำกัด",
    contractType: "Professional Services",
    value: 3600000,
    mrr: 300000,
    status: "active",
    startDate: "2024-06-01",
    endDate: "2025-05-31",
    renewalDate: "2025-06-01",
    owner: "สมชาย ใจดี",
    paymentTerms: "Quarterly",
    autoRenewal: true,
  },
  {
    id: "4",
    number: "CT-2025-003",
    accountName: "บริษัท อุตสาหกรรม GHI จำกัด",
    contractType: "Standard Package",
    value: 600000,
    mrr: 50000,
    status: "pending",
    startDate: "2025-02-01",
    endDate: "2026-01-31",
    renewalDate: "2026-02-01",
    owner: "สมปอง เก่งงาน",
    paymentTerms: "Annual",
    autoRenewal: false,
  },
  {
    id: "5",
    number: "CT-2022-089",
    accountName: "บริษัท บริการ JKL จำกัด",
    contractType: "Basic Plan",
    value: 240000,
    mrr: 20000,
    status: "expired",
    startDate: "2022-12-01",
    endDate: "2024-11-30",
    renewalDate: "2024-12-01",
    owner: "สมหญิง มีสุข",
    paymentTerms: "Annual",
    autoRenewal: false,
  },
  {
    id: "6",
    number: "CT-2024-022",
    accountName: "บริษัท เทรดดิ้ง MNO จำกัด",
    contractType: "Premium License",
    value: 1800000,
    mrr: 150000,
    status: "renewal_due",
    startDate: "2024-02-15",
    endDate: "2025-02-14",
    renewalDate: "2025-02-15",
    owner: "สมชาย ใจดี",
    paymentTerms: "Annual",
    autoRenewal: true,
  },
]

export default function ContractsContent() {
  const [contracts] = useState<Contract[]>(initialContracts)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState<ContractStatus | "all">("all")
  const [filterOwner, setFilterOwner] = useState("all")

  const owners = Array.from(new Set(contracts.map((c) => c.owner)))

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contract.contractType.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === "all" || contract.status === filterStatus
    const matchesOwner = filterOwner === "all" || contract.owner === filterOwner
    return matchesSearch && matchesStatus && matchesOwner
  })

  const totalValue = filteredContracts.reduce((sum, contract) => sum + contract.value, 0)
  const totalMRR = filteredContracts
    .filter((c) => c.status === "active")
    .reduce((sum, contract) => sum + contract.mrr, 0)
  const renewalDueCount = filteredContracts.filter((c) => c.status === "renewal_due").length
  const activeCount = filteredContracts.filter((c) => c.status === "active").length

  return (
    <div className="bg-[#F5F5F5] min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E5E5]">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-[#000000]">Contracts</h1>
              <p className="text-[#666666] mt-1">จัดการและติดตามสัญญา</p>
            </div>
            <Button className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              สร้างสัญญาใหม่
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">Total Contract Value</span>
                <DollarSign className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">฿{(totalValue / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Monthly Recurring Revenue</span>
                <RefreshCw className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">฿{(totalMRR / 1000).toFixed(0)}K</div>
            </div>
            <div className="bg-white border border-[#E5E5E5] rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#666666]">Active Contracts</span>
                <CheckCircle className="w-5 h-5 text-[#666666]" />
              </div>
              <div className="text-2xl font-bold text-[#000000]">{activeCount}</div>
            </div>
            <div className="bg-[#000000] text-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#999999]">Renewal Due</span>
                <AlertTriangle className="w-5 h-5 text-[#FFFF00]" />
              </div>
              <div className="text-2xl font-bold text-[#FFFF00]">{renewalDueCount}</div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <input
                type="text"
                placeholder="ค้นหาเลขที่, บริษัท, หรือประเภทสัญญา..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as ContractStatus | "all")}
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

      {/* Contracts Table */}
      <div className="p-6">
        <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เลขที่</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">บริษัท</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">ประเภท</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">มูลค่า / MRR</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">สถานะ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">วันที่เริ่ม - สิ้นสุด</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">ต่ออายุ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">เจ้าของ</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-[#000000]">การดำเนินการ</th>
                </tr>
              </thead>
              <tbody>
                {filteredContracts.map((contract, index) => {
                  const status = statusConfig[contract.status]
                  const StatusIcon = status.icon
                  const daysUntilRenewal = Math.ceil(
                    (new Date(contract.renewalDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
                  )
                  const isRenewalSoon = daysUntilRenewal <= 30 && daysUntilRenewal > 0

                  return (
                    <tr
                      key={contract.id}
                      className={`border-b border-[#E5E5E5] hover:bg-[#F5F5F5] transition-colors ${
                        index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{contract.number}</div>
                        <div className="text-xs text-[#666666]">{contract.paymentTerms}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-[#000000]">{contract.accountName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666]">{contract.contractType}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-[#000000]">฿{(contract.value / 1000).toFixed(0)}K</div>
                        <div className="text-xs text-[#666666]">MRR: ฿{(contract.mrr / 1000).toFixed(0)}K</div>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${status.color} ${status.textColor}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                        {contract.autoRenewal && (
                          <div className="text-xs text-[#2ECC71] font-semibold mt-1 flex items-center gap-1">
                            <RefreshCw className="w-3 h-3" />
                            Auto-renewal
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666]">{contract.startDate}</div>
                        <div className="text-sm text-[#666666]">{contract.endDate}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-[#666666]">{contract.renewalDate}</div>
                        {isRenewalSoon && (
                          <div className="text-xs text-[#E74C3C] font-semibold flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" />
                            {daysUntilRenewal} วัน
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#666666]">{contract.owner}</td>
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
                          {contract.status === "renewal_due" && (
                            <Button size="sm" className="bg-[#FFFF00] hover:bg-[#EEEE00] text-[#000000] text-xs">
                              <RefreshCw className="w-3 h-3 mr-1" />
                              ต่ออายุ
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

          {filteredContracts.length === 0 && (
            <div className="text-center py-12 text-[#999999]">
              <FileCheck className="w-12 h-12 mx-auto mb-3 text-[#CCCCCC]" />
              <p>ไม่พบสัญญา</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
