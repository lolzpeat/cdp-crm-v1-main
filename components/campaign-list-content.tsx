"use client"

import { useState } from "react"
import { Plus, Search, Filter, Eye, Edit, Copy, Play, Pause, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

type Campaign = {
  id: string
  name: string
  channel: "LINE" | "Facebook" | "Email" | "SMS"
  status: "Active" | "Scheduled" | "Completed" | "Paused" | "Draft"
  openRate: number
  clickRate: number
  sent: number
  created: string
}

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "โปรโมชั่นสิ้นเดือน - ลดสูงสุด 50%",
    channel: "LINE",
    status: "Active",
    openRate: 78.5,
    clickRate: 34.2,
    sent: 15420,
    created: "2024-01-15",
  },
  {
    id: "2",
    name: "ยินดีต้อนรับสมาชิกใหม่",
    channel: "Email",
    status: "Completed",
    openRate: 65.3,
    clickRate: 28.7,
    sent: 8950,
    created: "2024-01-14",
  },
  {
    id: "3",
    name: "แจ้งเตือนสินค้าใกล้หมด",
    channel: "SMS",
    status: "Active",
    openRate: 92.1,
    clickRate: 41.8,
    sent: 3240,
    created: "2024-01-13",
  },
  {
    id: "4",
    name: "Flash Sale สุดสัปดาห์",
    channel: "Facebook",
    status: "Scheduled",
    openRate: 0,
    clickRate: 0,
    sent: 0,
    created: "2024-01-12",
  },
  {
    id: "5",
    name: "Newsletter ประจำเดือน",
    channel: "Email",
    status: "Active",
    openRate: 71.2,
    clickRate: 31.5,
    sent: 12300,
    created: "2024-01-11",
  },
  {
    id: "6",
    name: "ส่วนลดวันเกิด VIP",
    channel: "LINE",
    status: "Paused",
    openRate: 85.4,
    clickRate: 45.3,
    sent: 1850,
    created: "2024-01-10",
  },
  {
    id: "7",
    name: "แนะนำผลิตภัณฑ์ใหม่",
    channel: "SMS",
    status: "Draft",
    openRate: 0,
    clickRate: 0,
    sent: 0,
    created: "2024-01-09",
  },
  {
    id: "8",
    name: "รีวิวสินค้าหลังซื้อ",
    channel: "Email",
    status: "Completed",
    openRate: 68.9,
    clickRate: 22.4,
    sent: 5670,
    created: "2024-01-08",
  },
  {
    id: "9",
    name: "โค้ดส่วนลดพิเศษ",
    channel: "LINE",
    status: "Active",
    openRate: 81.7,
    clickRate: 38.6,
    sent: 9840,
    created: "2024-01-07",
  },
  {
    id: "10",
    name: "แจ้งเตือนสถานะคำสั่งซื้อ",
    channel: "SMS",
    status: "Active",
    openRate: 95.3,
    clickRate: 48.2,
    sent: 22100,
    created: "2024-01-06",
  },
]

export default function CampaignListContent() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [channelFilter, setChannelFilter] = useState<string>("all")

  const filteredCampaigns = mockCampaigns.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || campaign.status === statusFilter
    const matchesChannel = channelFilter === "all" || campaign.channel === channelFilter
    return matchesSearch && matchesStatus && matchesChannel
  })

  const getStatusBadge = (status: Campaign["status"]) => {
    const statusConfig = {
      Active: { label: "กำลังทำงาน", bg: "bg-green-100", text: "text-green-800", border: "border-green-300" },
      Scheduled: { label: "กำหนดเวลาแล้ว", bg: "bg-blue-100", text: "text-blue-800", border: "border-blue-300" },
      Completed: { label: "เสร็จสิ้น", bg: "bg-gray-100", text: "text-gray-800", border: "border-gray-300" },
      Paused: { label: "หยุดชั่วคราว", bg: "bg-orange-100", text: "text-orange-800", border: "border-orange-300" },
      Draft: { label: "แบบร่าง", bg: "bg-purple-100", text: "text-purple-800", border: "border-purple-300" },
    }

    const config = statusConfig[status]
    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}
      >
        {config.label}
      </span>
    )
  }

  const getChannelBadge = (channel: Campaign["channel"]) => {
    const channelConfig = {
      LINE: { label: "LINE OA", bg: "bg-[#00B900]", text: "text-white" },
      Facebook: { label: "Facebook", bg: "bg-[#1877F2]", text: "text-white" },
      Email: { label: "Email", bg: "bg-[#EA4335]", text: "text-white" },
      SMS: { label: "SMS", bg: "bg-[#FF9500]", text: "text-white" },
    }

    const config = channelConfig[channel]
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#000000]">จัดการแคมเปญ</h1>
            <p className="text-sm text-[#666666] mt-1">สร้างและจัดการแคมเปญการตลาดของคุณ</p>
          </div>
          <Link href="/campaign/create">
            <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
              <Plus className="w-4 h-4 mr-2" />
              สร้างแคมเปญใหม่
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666]" />
            <Input
              type="text"
              placeholder="ค้นหาแคมเปญ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={channelFilter} onValueChange={setChannelFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="ช่องทาง" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">ช่องทางทั้งหมด</SelectItem>
              <SelectItem value="LINE">LINE OA</SelectItem>
              <SelectItem value="Facebook">Facebook</SelectItem>
              <SelectItem value="Email">Email</SelectItem>
              <SelectItem value="SMS">SMS</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="สถานะ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">สถานะทั้งหมด</SelectItem>
              <SelectItem value="Active">กำลังทำงาน</SelectItem>
              <SelectItem value="Scheduled">กำหนดเวลาแล้ว</SelectItem>
              <SelectItem value="Completed">เสร็จสิ้น</SelectItem>
              <SelectItem value="Paused">หยุดชั่วคราว</SelectItem>
              <SelectItem value="Draft">แบบร่าง</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Campaign Table */}
      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">ชื่อแคมเปญ</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">ช่องทาง</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">สถานะ</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">ส่งแล้ว</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">อัตราเปิด</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">อัตราคลิก</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-[#000000]">วันที่สร้าง</th>
                <th className="text-center px-6 py-4 text-sm font-semibold text-[#000000]">การจัดการ</th>
              </tr>
            </thead>
            <tbody>
              {filteredCampaigns.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-[#666666]">
                    ไม่พบแคมเปญที่ค้นหา
                  </td>
                </tr>
              ) : (
                filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b border-[#E5E5E5] hover:bg-[#F9F9F9] transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-[#000000]">{campaign.name}</div>
                    </td>
                    <td className="px-6 py-4">{getChannelBadge(campaign.channel)}</td>
                    <td className="px-6 py-4">{getStatusBadge(campaign.status)}</td>
                    <td className="px-6 py-4">
                      <div className="text-[#000000] font-medium">
                        {campaign.sent > 0 ? campaign.sent.toLocaleString() : "-"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {campaign.openRate > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 max-w-[100px]">
                            <div className="h-2 bg-[#E5E5E5] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#FFFF00] transition-all"
                                style={{ width: `${campaign.openRate}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-sm font-medium text-[#000000] min-w-[45px]">
                            {campaign.openRate.toFixed(1)}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#666666]">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {campaign.clickRate > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="flex-1 max-w-[100px]">
                            <div className="h-2 bg-[#E5E5E5] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#000000] transition-all"
                                style={{ width: `${campaign.clickRate}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-sm font-medium text-[#000000] min-w-[45px]">
                            {campaign.clickRate.toFixed(1)}%
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#666666]">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-[#666666]">{campaign.created}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5]">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {campaign.status === "Draft" || campaign.status === "Paused" ? (
                          <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5]">
                            <Edit className="w-4 h-4" />
                          </Button>
                        ) : null}
                        <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5]">
                          <Copy className="w-4 h-4" />
                        </Button>
                        {campaign.status === "Active" ? (
                          <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5]">
                            <Pause className="w-4 h-4" />
                          </Button>
                        ) : campaign.status === "Paused" || campaign.status === "Draft" ? (
                          <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5]">
                            <Play className="w-4 h-4" />
                          </Button>
                        ) : null}
                        <Button variant="ghost" size="sm" className="hover:bg-[#F5F5F5] text-[#E74C3C]">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        <div className="bg-[#F5F5F5] px-6 py-4 border-t border-[#E5E5E5]">
          <div className="flex items-center justify-between text-sm text-[#666666]">
            <div>
              แสดง {filteredCampaigns.length} แคมเปญจากทั้งหมด {mockCampaigns.length} แคมเปญ
            </div>
            <div className="flex items-center gap-6">
              <div>
                <span className="font-medium text-[#000000]">
                  {filteredCampaigns.filter((c) => c.status === "Active").length}
                </span>{" "}
                กำลังทำงาน
              </div>
              <div>
                <span className="font-medium text-[#000000]">
                  {filteredCampaigns.filter((c) => c.status === "Scheduled").length}
                </span>{" "}
                กำหนดเวลาแล้ว
              </div>
              <div>
                <span className="font-medium text-[#000000]">
                  {filteredCampaigns.filter((c) => c.status === "Completed").length}
                </span>{" "}
                เสร็จสิ้น
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
