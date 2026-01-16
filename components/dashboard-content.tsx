"use client"

import { useState } from "react"
import {
  TrendingUp,
  Users,
  UserCheck,
  Building,
  DollarSign,
  Calendar,
  Ticket,
  ShoppingCart,
  Percent,
  AlertTriangle,
  CheckCircle,
  Clock,
  Mail,
  MessageSquare,
  Activity,
  Target,
  BarChart3,
} from "lucide-react"

type DashboardContentProps = {
  mode?: "B2B" | "B2C" | "Hybrid"
}

export default function DashboardContent({ mode = "Hybrid" }: DashboardContentProps) {
  const [hybridTab, setHybridTab] = useState<"B2B" | "B2C">("B2B")

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#000000]">แดชบอร์ดรวม</h1>
        <p className="text-[#666666] mt-1">
          {mode === "B2B" && "ภาพรวมข้อมูลบัญชีองค์กรและประสิทธิภาพธุรกิจ"}
          {mode === "B2C" && "ภาพรวมข้อมูลลูกค้าและประสิทธิภาพธุรกิจ"}
          {mode === "Hybrid" && "ภาพรวมข้อมูลองค์กรและลูกค้าแบบครบวงจร"}
        </p>
      </div>

      {/* KPI Cards Section */}
      {mode === "Hybrid" ? (
        <div>
          {/* Hybrid Mode Tabs */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setHybridTab("B2B")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                hybridTab === "B2B" ? "bg-[#000000] text-[#FFFF00]" : "bg-[#F5F5F5] text-[#666666] hover:bg-[#E0E0E0]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4" />
                B2B - องค์กร
              </div>
            </button>
            <button
              onClick={() => setHybridTab("B2C")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                hybridTab === "B2C" ? "bg-[#000000] text-[#FFFF00]" : "bg-[#F5F5F5] text-[#666666] hover:bg-[#E0E0E0]"
              }`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                B2C - บุคคล
              </div>
            </button>
          </div>

          {/* B2B KPIs (shown when hybridTab === "B2B") */}
          {hybridTab === "B2B" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Pipeline Value */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+24.5%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">มูลค่าไปป์ไลน์</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">฿42.5M</span>
                  </p>
                </div>
              </div>

              {/* Active Accounts */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <Building className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+12.3%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">บัญชีที่ใช้งาน</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">1,842</span>
                  </p>
                </div>
              </div>

              {/* Renewal Due */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#F39C12] text-sm">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">30 วัน</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">ต่ออายุในเดือนนี้</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">87</span>
                  </p>
                </div>
              </div>

              {/* Open Tickets */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <Ticket className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#E74C3C] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+5.2%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">ตั๋วที่เปิดอยู่</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">234</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* B2C KPIs (shown when hybridTab === "B2C") */}
          {hybridTab === "B2C" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Active Users */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+18.7%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">ผู้ใช้งานที่ใช้งาน</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">32,104</span>
                  </p>
                </div>
              </div>

              {/* Conversion Rate */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <Percent className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+3.4%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">อัตราการแปลง</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">24.3%</span>
                  </p>
                </div>
              </div>

              {/* Repeat Purchase Rate */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <ShoppingCart className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+8.9%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">อัตราซื้อซ้ำ</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">38.7%</span>
                  </p>
                </div>
              </div>

              {/* Open Tickets */}
              <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                    <Ticket className="w-5 h-5 text-[#000000]" />
                  </div>
                  <div className="flex items-center gap-1 text-[#E74C3C] text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="font-medium">+12.1%</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-[#666666] text-sm">ตั๋วที่เปิดอยู่</p>
                  <p className="text-4xl font-bold text-[#000000] mt-1">
                    <span className="text-[#FFFF00] bg-[#000000] px-2">456</span>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : mode === "B2B" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* B2B KPIs */}
          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+24.5%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">มูลค่าไปป์ไลน์</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">฿42.5M</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <Building className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+12.3%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">บัญชีที่ใช้งาน</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">1,842</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#F39C12] text-sm">
                <Clock className="w-4 h-4" />
                <span className="font-medium">30 วัน</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">ต่ออายุในเดือนนี้</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">87</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <Ticket className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#E74C3C] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+5.2%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">ตั๋วที่เปิดอยู่</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">234</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* B2C KPIs */}
          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+18.7%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">ผู้ใช้งานที่ใช้งาน</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">32,104</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <Percent className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+3.4%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">อัตราการแปลง</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">24.3%</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+8.9%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">อัตราซื้อซ้ำ</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">38.7%</span>
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                <Ticket className="w-5 h-5 text-[#000000]" />
              </div>
              <div className="flex items-center gap-1 text-[#E74C3C] text-sm">
                <TrendingUp className="w-4 h-4" />
                <span className="font-medium">+12.1%</span>
              </div>
            </div>
            <div className="mt-3">
              <p className="text-[#666666] text-sm">ตั๋วที่เปิดอยู่</p>
              <p className="text-4xl font-bold text-[#000000] mt-1">
                <span className="text-[#FFFF00] bg-[#000000] px-2">456</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            แนวโน้มรายได้
          </h2>
          <div className="space-y-3">
            {[
              { month: "ม.ค.", revenue: 2100000, growth: 15.2 },
              { month: "ก.พ.", revenue: 2350000, growth: 11.9 },
              { month: "มี.ค.", revenue: 2580000, growth: 9.8 },
              { month: "เม.ย.", revenue: 2820000, growth: 9.3 },
              { month: "พ.ค.", revenue: 3150000, growth: 11.7 },
              { month: "มิ.ย.", revenue: 3420000, growth: 8.6 },
            ].map((item) => {
              const maxRevenue = 3500000
              const barWidth = (item.revenue / maxRevenue) * 100
              return (
                <div key={item.month} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#666666] w-10">{item.month}</span>
                    <span className="font-bold text-[#000000]">฿{(item.revenue / 1000000).toFixed(1)}M</span>
                    <span className="text-[#2ECC71] text-xs">+{item.growth}%</span>
                  </div>
                  <div className="w-full bg-[#F5F5F5] rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-[#000000] rounded-full transition-all"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Funnel/Conversion Trend */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            แนวโน้มการแปลง
          </h2>
          <div className="space-y-3">
            {[
              { stage: "เข้าชม", count: 25680, percentage: 100, color: "#3498DB" },
              { stage: "สนใจ", count: 15408, percentage: 60, color: "#2ECC71" },
              { stage: "พิจารณา", count: 7704, percentage: 30, color: "#F39C12" },
              { stage: "ตัดสินใจ", count: 3852, percentage: 15, color: "#E74C3C" },
              { stage: "สำเร็จ", count: 2568, percentage: 10, color: "#000000" },
            ].map((item) => (
              <div key={item.stage} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#666666]">{item.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#000000]">{item.count.toLocaleString()}</span>
                    <span className="text-[#666666] w-10 text-right">{item.percentage}%</span>
                  </div>
                </div>
                <div
                  className="rounded h-6 flex items-center px-2 transition-all"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                    minWidth: "60px",
                  }}
                >
                  <span className="text-xs font-medium text-white">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Segment Growth */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            การเติบโตของกลุ่ม
          </h2>
          <div className="space-y-4">
            {[
              { segment: "VIP", count: 3842, growth: 24.5, color: "#000000" },
              { segment: "Active", count: 18204, growth: 15.3, color: "#2ECC71" },
              { segment: "At Risk", count: 5621, growth: -8.2, color: "#F39C12" },
              { segment: "Churned", count: 2184, growth: -12.4, color: "#E74C3C" },
            ].map((item) => (
              <div key={item.segment} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm font-medium text-[#000000]">{item.segment}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold text-[#000000]">{item.count.toLocaleString()}</span>
                  <span className={`text-xs font-semibold ${item.growth > 0 ? "text-[#2ECC71]" : "text-[#E74C3C]"}`}>
                    {item.growth > 0 ? "+" : ""}
                    {item.growth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operational Lists Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities Timeline */}
        <div className="bg-[#000000] text-white rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#FFFF00]" />
            กิจกรรมล่าสุด
          </h2>
          <div className="space-y-3">
            {[
              { time: "09:23", event: "ส่งอีเมล Campaign Q2", icon: Mail, type: "email" },
              { time: "10:45", event: "แชทกับลูกค้า #45231", icon: MessageSquare, type: "chat" },
              { time: "11:12", event: "ตั๋วใหม่ #TK-8842", icon: Ticket, type: "ticket" },
              { time: "12:30", event: "ลูกค้าใหม่ลงทะเบียน", icon: Users, type: "event" },
              { time: "14:15", event: "อัพเดทโปรไฟล์บัญชี", icon: Building, type: "event" },
              { time: "15:40", event: "ปิดการขาย Deal #3421", icon: CheckCircle, type: "event" },
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="flex items-start gap-3 pb-3 border-b border-[#333333] last:border-0">
                  <div className="text-xs text-[#FFFF00] font-mono bg-[#1a1a1a] px-2 py-1 rounded min-w-[45px] text-center">
                    {item.time}
                  </div>
                  <Icon className="w-4 h-4 text-[#FFFF00] mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-white flex-1">{item.event}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Segments */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
            <Target className="w-5 h-5" />
            กลุ่มเป้าหมายยอดนิยม
          </h2>
          <div className="space-y-4">
            {[
              { name: "VIP ซื้อบ่อย", size: 3842, revenue: "฿12.4M", growth: 24.5 },
              { name: "ลูกค้าใหม่ Q2", size: 5621, revenue: "฿4.2M", growth: 18.3 },
              { name: "Engaged Mobile", size: 8204, revenue: "฿8.8M", growth: 15.7 },
              { name: "Re-engagement", size: 2184, revenue: "฿2.1M", growth: 12.4 },
              { name: "High LTV Potential", size: 1523, revenue: "฿5.6M", growth: 28.9 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#000000]">{item.name}</span>
                  <span className="text-xs text-[#2ECC71] font-medium">+{item.growth}%</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#666666]">
                  <span>{item.size.toLocaleString()} คน</span>
                  <span className="font-bold text-[#000000]">{item.revenue}</span>
                </div>
                <div className="w-full bg-[#F5F5F5] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full bg-[#000000] rounded-full"
                    style={{ width: `${Math.min((item.size / 10000) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts & Issues */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            แจ้งเตือนและปัญหา
          </h2>
          <div className="space-y-3">
            {[
              {
                type: "quality",
                title: "คุณภาพข้อมูล",
                message: "พบข้อมูลที่ไม่สมบูรณ์ 234 รายการ",
                severity: "warning",
                time: "15 นาทีที่แล้ว",
              },
              {
                type: "merge",
                title: "ข้อขัดแย้งการรวมข้อมูล",
                message: "มีข้อมูลซ้ำซ้อน 12 คู่ต้องตรวจสอบ",
                severity: "error",
                time: "1 ชั่วโมงที่แล้ว",
              },
              {
                type: "sla",
                title: "ละเมิด SLA",
                message: "ตั๋ว #TK-8821 เกินเวลาตอบกลับ",
                severity: "error",
                time: "2 ชั่วโมงที่แล้ว",
              },
              {
                type: "sync",
                title: "ซิงค์ข้อมูล",
                message: "การซิงค์ Salesforce ล่าช้า",
                severity: "warning",
                time: "3 ชั่วโมงที่แล้ว",
              },
              {
                type: "api",
                title: "API Rate Limit",
                message: "ใกล้ถึงขีดจำกัด LINE API",
                severity: "info",
                time: "4 ชั่วโมงที่แล้ว",
              },
            ].map((alert, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  alert.severity === "error"
                    ? "bg-[#FEF2F2] border-[#E74C3C]"
                    : alert.severity === "warning"
                      ? "bg-[#FFF9E6] border-[#F39C12]"
                      : "bg-[#F0F9FF] border-[#3498DB]"
                }`}
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle
                    className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                      alert.severity === "error"
                        ? "text-[#E74C3C]"
                        : alert.severity === "warning"
                          ? "text-[#F39C12]"
                          : "text-[#3498DB]"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#000000]">{alert.title}</p>
                    <p className="text-xs text-[#666666] mt-1">{alert.message}</p>
                    <p className="text-xs text-[#999999] mt-1">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
