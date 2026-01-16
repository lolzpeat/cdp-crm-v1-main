"use client"

import type React from "react"

import { useState } from "react"
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Star,
  TrendingUp,
  ShoppingBag,
  MessageCircle,
  Activity,
  Tag,
  User,
  Package,
  MessageSquare,
  Clock,
  DollarSign,
  Heart,
  AlertCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users } from "lucide-react" // Declare the Users variable

type Tab = "overview" | "purchase" | "line" | "activity"

type CustomerAttribute = {
  label: string
  value: string
  icon: React.ElementType
}

type TimelineEvent = {
  id: string
  type: "purchase" | "message" | "activity" | "note"
  title: string
  description: string
  timestamp: string
  icon: React.ElementType
  color: string
}

type Purchase = {
  id: string
  orderNumber: string
  date: string
  items: number
  total: number
  status: "completed" | "pending" | "cancelled"
  channel: string
}

type LineMessage = {
  id: string
  sender: "customer" | "agent"
  message: string
  timestamp: string
}

type ActivityLog = {
  id: string
  action: string
  details: string
  timestamp: string
  user: string
}

export default function CustomerProfileContent({ customerId }: { customerId: string }) {
  const [activeTab, setActiveTab] = useState<Tab>("overview")

  // Mock customer data
  const customer = {
    id: customerId,
    name: "บริษัท สมชาย จำกัด",
    email: "somchai@example.com",
    phone: "081-234-5678",
    location: "กรุงเทพมหานคร",
    joinDate: "15 มี.ค. 2024",
    status: "VIP",
    tags: ["ลูกค้าประจำ", "ซื้อบ่อย", "สนใจโปรโมชั่น"],
    avatar: "/user-avatar.jpg",
    segment: "High Value",
    lifetimeValue: 125000,
    totalOrders: 18,
    avgOrderValue: 6944,
    lastPurchase: "2 วันที่แล้ว",
    npsScore: 9,
    csatScore: 4.8,
  }

  const attributes: CustomerAttribute[] = [
    { label: "อีเมล", value: customer.email, icon: Mail },
    { label: "โทรศัพท์", value: customer.phone, icon: Phone },
    { label: "ที่อยู่", value: customer.location, icon: MapPin },
    { label: "วันที่เข้าร่วม", value: customer.joinDate, icon: Calendar },
    { label: "กลุ่มลูกค้า", value: customer.segment, icon: Users },
    { label: "ผู้ติดต่อ", value: "คุณสมชาย ใจดี", icon: User },
  ]

  const timelineEvents: TimelineEvent[] = [
    {
      id: "1",
      type: "purchase",
      title: "ซื้อสินค้า",
      description: "คำสั่งซื้อ #ORD-2024-0156 - ฿8,500",
      timestamp: "2 วันที่แล้ว",
      icon: ShoppingBag,
      color: "#34C759",
    },
    {
      id: "2",
      type: "message",
      title: "แชท LINE OA",
      description: "ลูกค้าสอบถามเกี่ยวกับโปรโมชั่น",
      timestamp: "5 วันที่แล้ว",
      icon: MessageCircle,
      color: "#00B900",
    },
    {
      id: "3",
      type: "activity",
      title: "เปิดอีเมล",
      description: "เปิดอีเมลแคมเปญ Summer Sale 2024",
      timestamp: "1 สัปดาห์ที่แล้ว",
      icon: Mail,
      color: "#007AFF",
    },
    {
      id: "4",
      type: "purchase",
      title: "ซื้อสินค้า",
      description: "คำสั่งซื้อ #ORD-2024-0142 - ฿5,200",
      timestamp: "2 สัปดาห์ที่แล้ว",
      icon: ShoppingBag,
      color: "#34C759",
    },
    {
      id: "5",
      type: "note",
      title: "บันทึกโดยทีมขาย",
      description: "ลูกค้าสนใจสินค้าใหม่ ติดตามในเดือนหน้า",
      timestamp: "3 สัปดาห์ที่แล้ว",
      icon: AlertCircle,
      color: "#FF9500",
    },
  ]

  const purchases: Purchase[] = [
    {
      id: "1",
      orderNumber: "ORD-2024-0156",
      date: "20 ม.ค. 2025",
      items: 3,
      total: 8500,
      status: "completed",
      channel: "Website",
    },
    {
      id: "2",
      orderNumber: "ORD-2024-0142",
      date: "8 ม.ค. 2025",
      items: 2,
      total: 5200,
      status: "completed",
      channel: "LINE OA",
    },
    {
      id: "3",
      orderNumber: "ORD-2024-0128",
      date: "25 ธ.ค. 2024",
      items: 5,
      total: 12300,
      status: "completed",
      channel: "Website",
    },
    {
      id: "4",
      orderNumber: "ORD-2024-0115",
      date: "15 ธ.ค. 2024",
      items: 1,
      total: 3500,
      status: "completed",
      channel: "Mobile App",
    },
  ]

  const lineMessages: LineMessage[] = [
    {
      id: "1",
      sender: "customer",
      message: "สวัสดีครับ ผมอยากสอบถามเกี่ยวกับโปรโมชั่นในเดือนนี้ครับ",
      timestamp: "5 วันที่แล้ว 14:23",
    },
    {
      id: "2",
      sender: "agent",
      message: "สวัสดีค่ะคุณสมชาย ขณะนี้เรามีโปรโมชั่น Summer Sale ลดสูงสุด 50% ค่ะ",
      timestamp: "5 วันที่แล้ว 14:25",
    },
    {
      id: "3",
      sender: "agent",
      message: "สินค้าที่ร่วมรายการมีทั้งหมด 500+ รายการ สามารถดูรายละเอียดได้ที่เว็บไซต์เลยค่ะ",
      timestamp: "5 วันที่แล้ว 14:25",
    },
    {
      id: "4",
      sender: "customer",
      message: "ขอบคุณครับ ผมจะไปดูเลยครับ",
      timestamp: "5 วันที่แล้ว 14:27",
    },
    {
      id: "5",
      sender: "customer",
      message: "สินค้าที่ผมสั่งเมื่อวานนี้ ส่งถึงเมื่อไหร่ครับ",
      timestamp: "3 วันที่แล้ว 10:15",
    },
    {
      id: "6",
      sender: "agent",
      message: "คำสั่งซื้อของคุณอยู่ระหว่างจัดส่งค่ะ คาดว่าจะถึงภายในวันพรุ่งนี้ค่ะ",
      timestamp: "3 วันที่แล้ว 10:18",
    },
  ]

  const activityLogs: ActivityLog[] = [
    {
      id: "1",
      action: "อัปเดตโปรไฟล์",
      details: "เปลี่ยนเบอร์โทรศัพท์จาก 081-234-5677 เป็น 081-234-5678",
      timestamp: "2 วันที่แล้ว 16:45",
      user: "ระบบอัตโนมัติ",
    },
    {
      id: "2",
      action: "เพิ่มแท็ก",
      details: "เพิ่มแท็ก 'สนใจโปรโมชั่น' โดยทีมการตลาด",
      timestamp: "1 สัปดาห์ที่แล้ว 11:20",
      user: "สุดา ทีมการตลาด",
    },
    {
      id: "3",
      action: "เปลี่ยนสถานะ",
      details: "อัปเกรดเป็นลูกค้า VIP (Lifetime Value > ฿100,000)",
      timestamp: "2 สัปดาห์ที่แล้ว 09:30",
      user: "ระบบอัตโนมัติ",
    },
    {
      id: "4",
      action: "บันทึกหมายเหตุ",
      details: "ลูกค้าสนใจสินค้าใหม่ ติดตามในเดือนหน้า",
      timestamp: "3 สัปดาห์ที่แล้ว 15:10",
      user: "วิชัย ทีมขาย",
    },
  ]

  const tabs = [
    { id: "overview" as Tab, label: "ภาพรวม", icon: TrendingUp },
    { id: "purchase" as Tab, label: "ประวัติการซื้อ", icon: ShoppingBag },
    { id: "line" as Tab, label: "ประวัติแชท LINE OA", icon: MessageCircle },
    { id: "activity" as Tab, label: "บันทึกกิจกรรม", icon: Activity },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "สำเร็จ"
      case "pending":
        return "รอดำเนินการ"
      case "cancelled":
        return "ยกเลิก"
      default:
        return status
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src={customer.avatar || "/placeholder.svg"} alt={customer.name} />
              <AvatarFallback className="bg-[#FFFF00] text-[#000000] text-2xl font-bold">
                {customer.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold text-[#000000]">{customer.name}</h1>
              <p className="text-sm text-gray-600 mt-1">ID: {customer.id}</p>
              <div className="flex items-center gap-2 mt-3">
                <Badge className="bg-[#000000] text-[#FFFF00] hover:bg-[#000000]">{customer.status}</Badge>
                {customer.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700">
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[#FFFF00] text-[#000000] rounded-lg hover:bg-[#FFFF00]/90 font-semibold transition-colors">
              แก้ไขโปรไฟล์
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold transition-colors">
              ส่งข้อความ
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">มูลค่าตลอดชีพ</p>
              <p className="text-lg font-bold text-[#000000]">฿{customer.lifetimeValue.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">จำนวนคำสั่งซื้อ</p>
              <p className="text-lg font-bold text-[#000000]">{customer.totalOrders}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">มูลค่าเฉลี่ย</p>
              <p className="text-lg font-bold text-[#000000]">฿{customer.avgOrderValue.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-xs text-gray-600">NPS / CSAT</p>
              <p className="text-lg font-bold text-[#000000]">
                {customer.npsScore} / {customer.csatScore}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Attributes Panel */}
        <div className="col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-[#000000] mb-4">ข้อมูลติดต่อ</h2>
            <div className="space-y-4">
              {attributes.map((attr) => {
                const Icon = attr.icon
                return (
                  <div key={attr.label} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">{attr.label}</p>
                      <p className="text-sm font-medium text-[#000000] mt-1">{attr.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Timeline Snapshot */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
            <h2 className="text-lg font-bold text-[#000000] mb-4">ไทม์ไลน์ล่าสุด</h2>
            <div className="space-y-4">
              {timelineEvents.slice(0, 5).map((event) => {
                const Icon = event.icon
                return (
                  <div key={event.id} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${event.color}20` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: event.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#000000]">{event.title}</p>
                      <p className="text-xs text-gray-600 mt-1 truncate">{event.description}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.timestamp}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Main Content with Tabs */}
        <div className="col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <div className="flex">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold transition-colors relative ${
                        activeTab === tab.id
                          ? "text-[#000000] bg-[#FFFF00]/10"
                          : "text-gray-600 hover:text-[#000000] hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                      {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FFFF00]" />}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-md font-bold text-[#000000] mb-4">สรุปข้อมูลลูกค้า</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">การซื้อครั้งล่าสุด</p>
                        <p className="text-sm font-semibold text-[#000000]">{customer.lastPurchase}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">กลุ่มลูกค้า</p>
                        <p className="text-sm font-semibold text-[#000000]">{customer.segment}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">คะแนน NPS</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-[#000000]">{customer.npsScore}/10</p>
                          <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">คะแนน CSAT</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-[#000000]">{customer.csatScore}/5</p>
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-md font-bold text-[#000000] mb-4">กิจกรรมล่าสุด</h3>
                    <div className="space-y-3">
                      {timelineEvents.map((event) => {
                        const Icon = event.icon
                        return (
                          <div
                            key={event.id}
                            className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                              style={{ backgroundColor: `${event.color}20` }}
                            >
                              <Icon className="w-5 h-5" style={{ color: event.color }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-[#000000]">{event.title}</p>
                              <p className="text-xs text-gray-600 mt-1">{event.description}</p>
                            </div>
                            <p className="text-xs text-gray-500 flex-shrink-0">{event.timestamp}</p>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "purchase" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-md font-bold text-[#000000]">ประวัติการซื้อทั้งหมด</h3>
                    <p className="text-sm text-gray-600">
                      ทั้งหมด <span className="font-semibold text-[#000000]">{purchases.length}</span> รายการ
                    </p>
                  </div>
                  <div className="space-y-3">
                    {purchases.map((purchase) => (
                      <div
                        key={purchase.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                            <Package className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#000000]">{purchase.orderNumber}</p>
                            <p className="text-xs text-gray-600 mt-1">
                              {purchase.date} • {purchase.items} รายการ • {purchase.channel}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <p className="text-sm font-bold text-[#000000]">฿{purchase.total.toLocaleString()}</p>
                          <Badge className={getStatusColor(purchase.status)}>{getStatusLabel(purchase.status)}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "line" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-md font-bold text-[#000000]">ประวัติการสนทนา LINE OA</h3>
                    <Badge className="bg-[#00B900] text-white hover:bg-[#00B900]">
                      <MessageSquare className="w-3 h-3 mr-1" />
                      LINE Official Account
                    </Badge>
                  </div>
                  <div className="space-y-3 max-h-[500px] overflow-y-auto">
                    {lineMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.sender === "customer" ? "justify-start" : "justify-end"}`}
                      >
                        <div
                          className={`max-w-[70%] p-3 rounded-lg ${
                            msg.sender === "customer" ? "bg-gray-100 text-[#000000]" : "bg-[#000000] text-white"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                          <p
                            className={`text-xs mt-2 ${msg.sender === "customer" ? "text-gray-500" : "text-gray-400"}`}
                          >
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "activity" && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-md font-bold text-[#000000]">บันทึกกิจกรรมทั้งหมด</h3>
                    <p className="text-sm text-gray-600">
                      ทั้งหมด <span className="font-semibold text-[#000000]">{activityLogs.length}</span> รายการ
                    </p>
                  </div>
                  <div className="space-y-3">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Activity className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-semibold text-[#000000]">{log.action}</p>
                            <p className="text-xs text-gray-500">{log.timestamp}</p>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                            <User className="w-3 h-3" />
                            โดย {log.user}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
