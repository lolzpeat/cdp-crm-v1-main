"use client"

import { useState } from "react"
import { Search, Filter, Download, UserPlus, Eye, Mail, Phone, MapPin, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

type Customer = {
  id: string
  company: string
  email: string
  phone: string
  segment: string
  status: "Active" | "Inactive" | "VIP" | "New"
  lifetimeValue: number
  totalOrders: number
  lastPurchase: string
  location: string
  tags: string[]
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    company: "บริษัท สมชาย จำกัด",
    email: "somchai@example.com",
    phone: "081-234-5678",
    segment: "VIP",
    status: "VIP",
    lifetimeValue: 245000,
    totalOrders: 34,
    lastPurchase: "2024-01-10",
    location: "กรุงเทพฯ",
    tags: ["High Value", "Frequent Buyer"],
  },
  {
    id: "2",
    company: "ร้าน สมหญิง",
    email: "somying@example.com",
    phone: "082-345-6789",
    segment: "Active",
    status: "Active",
    lifetimeValue: 89000,
    totalOrders: 12,
    lastPurchase: "2024-01-08",
    location: "เชียงใหม่",
    tags: ["Loyal"],
  },
  {
    id: "3",
    company: "บริษัท วิชัย จำกัด",
    email: "wichai@example.com",
    phone: "083-456-7890",
    segment: "New",
    status: "New",
    lifetimeValue: 12500,
    totalOrders: 2,
    lastPurchase: "2024-01-12",
    location: "ภูเก็ต",
    tags: ["New Customer"],
  },
  {
    id: "4",
    company: "ดาวใจ เทรดดิ้ง",
    email: "daowjai@example.com",
    phone: "084-567-8901",
    segment: "Active",
    status: "Active",
    lifetimeValue: 156000,
    totalOrders: 23,
    lastPurchase: "2024-01-05",
    location: "กรุงเทพฯ",
    tags: ["Regular"],
  },
  {
    id: "5",
    company: "บริษัท ประยุทธ จำกัด",
    email: "prayut@example.com",
    phone: "085-678-9012",
    segment: "Inactive",
    status: "Inactive",
    lifetimeValue: 45000,
    totalOrders: 8,
    lastPurchase: "2023-10-15",
    location: "ขอนแก่น",
    tags: ["At Risk"],
  },
  {
    id: "6",
    company: "นภาพร อินเตอร์",
    email: "napaporn@example.com",
    phone: "086-789-0123",
    segment: "VIP",
    status: "VIP",
    lifetimeValue: 320000,
    totalOrders: 45,
    lastPurchase: "2024-01-11",
    location: "กรุงเทพฯ",
    tags: ["High Value", "Brand Ambassador"],
  },
  {
    id: "7",
    company: "อนุชา คอร์ปอเรชั่น",
    email: "anucha@example.com",
    phone: "087-890-1234",
    segment: "Active",
    status: "Active",
    lifetimeValue: 67000,
    totalOrders: 15,
    lastPurchase: "2024-01-09",
    location: "พัทยา",
    tags: ["Regular"],
  },
  {
    id: "8",
    company: "ชนิดา จำกัด",
    email: "chanida@example.com",
    phone: "088-901-2345",
    segment: "New",
    status: "New",
    lifetimeValue: 8900,
    totalOrders: 1,
    lastPurchase: "2024-01-13",
    location: "สมุทรปราการ",
    tags: ["New Customer"],
  },
]

export default function CustomerListContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [segmentFilter, setSegmentFilter] = useState("all")

  const filteredCustomers = mockCustomers.filter((customer) => {
    const matchesSearch =
      customer.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery)

    const matchesStatus = statusFilter === "all" || customer.status === statusFilter
    const matchesSegment = segmentFilter === "all" || customer.segment === segmentFilter

    return matchesSearch && matchesStatus && matchesSegment
  })

  const getStatusBadgeColor = (status: Customer["status"]) => {
    switch (status) {
      case "VIP":
        return "bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/80"
      case "Active":
        return "bg-[#27AE60] text-white"
      case "New":
        return "bg-[#3498DB] text-white"
      case "Inactive":
        return "bg-[#95A5A6] text-white"
      default:
        return "bg-[#E5E7EB] text-[#000000]"
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#000000]">ลูกค้า</h1>
            <p className="text-sm text-[#666666] mt-1">จัดการข้อมูลลูกค้าทั้งหมด</p>
          </div>
          <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
            <UserPlus className="w-4 h-4 mr-2" />
            เพิ่มลูกค้าใหม่
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg border border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#666666]">ลูกค้าทั้งหมด</p>
                <p className="text-2xl font-bold text-[#000000] mt-1">1,234</p>
              </div>
              <div className="bg-[#000000] p-3 rounded-lg">
                <Tag className="w-5 h-5 text-[#FFFF00]" />
              </div>
            </div>
            <p className="text-xs text-[#27AE60] mt-2">+12% จากเดือนที่แล้ว</p>
          </div>

          <div className="bg-white p-4 rounded-lg border border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#666666]">ลูกค้า VIP</p>
                <p className="text-2xl font-bold text-[#000000] mt-1">156</p>
              </div>
              <div className="bg-[#FFFF00] p-3 rounded-lg">
                <Tag className="w-5 h-5 text-[#000000]" />
              </div>
            </div>
            <p className="text-xs text-[#27AE60] mt-2">+8% จากเดือนที่แล้ว</p>
          </div>

          <div className="bg-white p-4 rounded-lg border border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#666666]">ลูกค้าใหม่</p>
                <p className="text-2xl font-bold text-[#000000] mt-1">89</p>
              </div>
              <div className="bg-[#3498DB] p-3 rounded-lg">
                <UserPlus className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-xs text-[#27AE60] mt-2">+23% จากเดือนที่แล้ว</p>
          </div>

          <div className="bg-white p-4 rounded-lg border border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#666666]">มูลค่ารวม (LTV)</p>
                <p className="text-2xl font-bold text-[#000000] mt-1">฿45.2M</p>
              </div>
              <div className="bg-[#27AE60] p-3 rounded-lg">
                <Tag className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-xs text-[#27AE60] mt-2">+15% จากเดือนที่แล้ว</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 bg-white p-4 rounded-lg border border-[#E5E7EB]">
          <div className="flex-1 min-w-[250px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#999999]" />
              <Input
                type="text"
                placeholder="ค้นหาชื่อบริษัท, อีเมล, หรือเบอร์โทร..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="สถานะ" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">สถานะทั้งหมด</SelectItem>
              <SelectItem value="VIP">VIP</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="New">New</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>

          <Select value={segmentFilter} onValueChange={setSegmentFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="กลุ่ม" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">กลุ่มทั้งหมด</SelectItem>
              <SelectItem value="VIP">VIP</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="New">New</SelectItem>
              <SelectItem value="Inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            ตัวกรองเพิ่มเติม
          </Button>

          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E7EB]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  ชื่อบริษัท
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  ติดต่อ
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  สถานะ
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  LTV
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  คำสั่งซื้อ
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  ซื้อล่าสุด
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  แท็ก
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-[#666666] uppercase tracking-wider">
                  การดำเนินการ
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-[#F9FAFB] transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-[#000000]">{customer.company}</p>
                      <div className="flex items-center gap-1 text-xs text-[#666666] mt-1">
                        <MapPin className="w-3 h-3" />
                        {customer.location}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-[#666666]">
                        <Mail className="w-3 h-3" />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#666666]">
                        <Phone className="w-3 h-3" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getStatusBadgeColor(customer.status)}>{customer.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-[#000000]">฿{customer.lifetimeValue.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-[#000000]">{customer.totalOrders} คำสั่งซื้อ</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#666666]">{customer.lastPurchase}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {customer.tags.map((tag, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Link href={`/customers/${customer.id}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="hover:bg-[#FFFF00] hover:text-[#000000] hover:border-[#FFFF00] bg-transparent"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        ดูข้อมูล
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-[#E5E7EB]">
          <p className="text-sm text-[#666666]">
            แสดง <span className="font-semibold text-[#000000]">{filteredCustomers.length}</span> จาก{" "}
            <span className="font-semibold text-[#000000]">{mockCustomers.length}</span> รายการ
          </p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              ก่อนหน้า
            </Button>
            <Button variant="outline" size="sm" className="bg-[#FFFF00] text-[#000000] border-[#FFFF00]">
              1
            </Button>
            <Button variant="outline" size="sm">
              2
            </Button>
            <Button variant="outline" size="sm">
              3
            </Button>
            <Button variant="outline" size="sm">
              ถัดไป
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
