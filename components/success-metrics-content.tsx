"use client"

import { TrendingUp, TrendingDown, Clock, Users, Database, Target } from "lucide-react"

export default function SuccessMetricsContent() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-[#000000]">ตัวชี้วัดความสำเร็จ</h1>
        <p className="text-[#666666] mt-1">Success Metrics - ประเมินประสิทธิภาพและความสำเร็จของแพลตฟอร์ม</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Time to First Value (TTFV) */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#000000]" />
            </div>
            <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
              <TrendingDown className="w-4 h-4" />
              <span className="font-medium">-24.5%</span>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[#666666] text-sm">Time to First Value</p>
            <p className="text-xs text-[#999999]">เวลาถึงการใช้งานครั้งแรก</p>
            <p className="text-4xl font-bold text-[#000000] mt-2">
              <span className="text-[#FFFF00] bg-[#000000] px-2">3.2</span>
            </p>
            <p className="text-sm text-[#666666] mt-1">วัน (Days)</p>
          </div>
        </div>

        {/* Active Users per Tenant */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
              <Users className="w-5 h-5 text-[#000000]" />
            </div>
            <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">+15.8%</span>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[#666666] text-sm">Active Users per Tenant</p>
            <p className="text-xs text-[#999999]">ผู้ใช้งานต่อองค์กร</p>
            <p className="text-4xl font-bold text-[#000000] mt-2">
              <span className="text-[#FFFF00] bg-[#000000] px-2">12.4</span>
            </p>
            <p className="text-sm text-[#666666] mt-1">Users/Tenant</p>
          </div>
        </div>

        {/* Data Ingestion Success Rate */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
              <Database className="w-5 h-5 text-[#000000]" />
            </div>
            <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">+2.3%</span>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[#666666] text-sm">Data Ingestion Success Rate</p>
            <p className="text-xs text-[#999999]">อัตราความสำเร็จการนำเข้าข้อมูล</p>
            <p className="text-4xl font-bold text-[#000000] mt-2">
              <span className="text-[#FFFF00] bg-[#000000] px-2">98.7</span>
            </p>
            <p className="text-sm text-[#666666] mt-1">Percent (%)</p>
          </div>
        </div>

        {/* Campaign Conversion Rate */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
              <Target className="w-5 h-5 text-[#000000]" />
            </div>
            <div className="flex items-center gap-1 text-[#2ECC71] text-sm">
              <TrendingUp className="w-4 h-4" />
              <span className="font-medium">+8.4%</span>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-[#666666] text-sm">Campaign Conversion Rate</p>
            <p className="text-xs text-[#999999]">อัตราการแปลงแคมเปญ</p>
            <p className="text-4xl font-bold text-[#000000] mt-2">
              <span className="text-[#FFFF00] bg-[#000000] px-2">24.3</span>
            </p>
            <p className="text-sm text-[#666666] mt-1">Percent (%)</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TTFV Breakdown by Tenant Type */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4">TTFV แยกตามประเภทองค์กร</h2>
          <p className="text-sm text-[#666666] mb-4">Time to First Value by Tenant Type</p>
          <div className="space-y-4">
            {[
              { type: "Enterprise", days: 2.1, percentage: 65, color: "#2ECC71", trend: "down" },
              { type: "SME", days: 3.2, percentage: 78, color: "#3498DB", trend: "down" },
              { type: "Startup", days: 4.8, percentage: 92, color: "#F39C12", trend: "up" },
              { type: "Individual", days: 5.3, percentage: 100, color: "#E74C3C", trend: "up" },
            ].map((item) => (
              <div key={item.type} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#000000]">{item.type}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#000000]">{item.days} วัน</span>
                    {item.trend === "down" ? (
                      <TrendingDown className="w-4 h-4 text-[#2ECC71]" />
                    ) : (
                      <TrendingUp className="w-4 h-4 text-[#E74C3C]" />
                    )}
                  </div>
                </div>
                <div className="w-full bg-[#F5F5F5] rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Users Trend (Dark Section) */}
        <div className="bg-[#000000] text-white rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">แนวโน้มผู้ใช้งาน</h2>
          <p className="text-sm text-[#999999] mb-4">Active Users Trend - 7 Days</p>
          <div className="space-y-3">
            {[
              { day: "Mon", users: 10.2, tenants: 856, percentage: 75 },
              { day: "Tue", users: 11.4, tenants: 862, percentage: 82 },
              { day: "Wed", users: 12.1, tenants: 871, percentage: 89 },
              { day: "Thu", users: 11.8, tenants: 868, percentage: 87 },
              { day: "Fri", users: 13.2, tenants: 879, percentage: 95 },
              { day: "Sat", users: 12.4, tenants: 875, percentage: 91 },
              { day: "Sun", users: 12.4, tenants: 877, percentage: 91 },
            ].map((item) => (
              <div key={item.day} className="flex items-center gap-4">
                <div className="text-xs text-[#FFFF00] font-mono bg-[#1a1a1a] px-2 py-1 rounded min-w-[40px] text-center">
                  {item.day}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-white">{item.users} users/tenant</span>
                    <span className="text-xs text-[#999999]">{item.tenants} tenants</span>
                  </div>
                  <div className="w-full bg-[#1a1a1a] rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-[#FFFF00] rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Ingestion Performance */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4">ประสิทธิภาพการนำเข้าข้อมูล</h2>
          <p className="text-sm text-[#666666] mb-4">Data Ingestion Performance by Source</p>
          <div className="space-y-3">
            {[
              { source: "LINE OA", success: 99.2, total: 45823, errors: 367 },
              { source: "Facebook", success: 98.7, total: 32145, errors: 418 },
              { source: "Email", success: 99.5, total: 28934, errors: 145 },
              { source: "Website", success: 97.8, total: 52341, errors: 1152 },
              { source: "API", success: 98.3, total: 18234, errors: 310 },
            ].map((item) => (
              <div key={item.source} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#000000]">{item.source}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#666666]">{item.total.toLocaleString()} records</span>
                    <span
                      className={`text-sm font-bold ${item.success >= 99 ? "text-[#2ECC71]" : item.success >= 98 ? "text-[#F39C12]" : "text-[#E74C3C]"}`}
                    >
                      {item.success}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-[#F5F5F5] rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        item.success >= 99 ? "bg-[#2ECC71]" : item.success >= 98 ? "bg-[#F39C12]" : "bg-[#E74C3C]"
                      }`}
                      style={{ width: `${item.success}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#E74C3C] min-w-[60px] text-right">{item.errors} errors</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign Conversion Breakdown */}
        <div className="bg-white rounded-lg p-6 border border-[#E0E0E0]">
          <h2 className="text-xl font-bold text-[#000000] mb-4">การแปลงแคมเปญ</h2>
          <p className="text-sm text-[#666666] mb-4">Campaign Conversion by Channel</p>
          <div className="space-y-4">
            {/* Summary Highlight */}
            <div className="bg-[#F5F5F5] rounded-lg p-4">
              <p className="text-sm text-[#666666] mb-1">อัตราการแปลงโดยรวม</p>
              <p className="text-3xl font-bold text-[#000000]">
                <span className="text-[#FFFF00] bg-[#000000] px-2">24.3%</span>
              </p>
              <div className="flex items-center gap-2 mt-2">
                <TrendingUp className="w-4 h-4 text-[#2ECC71]" />
                <span className="text-sm text-[#2ECC71] font-medium">+8.4% จากเดือนที่แล้ว</span>
              </div>
            </div>

            {/* Channel Breakdown */}
            <div className="space-y-3">
              {[
                { channel: "LINE OA", rate: 32.4, sent: 12450, converted: 4034 },
                { channel: "Facebook", rate: 28.7, sent: 8920, converted: 2560 },
                { channel: "Email", rate: 18.2, sent: 15680, converted: 2854 },
                { channel: "SMS", rate: 15.3, sent: 6240, converted: 955 },
              ].map((item) => (
                <div
                  key={item.channel}
                  className="flex items-center justify-between py-2 border-b border-[#E0E0E0] last:border-0"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#000000]">{item.channel}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-[#666666]">
                        {item.converted.toLocaleString()} / {item.sent.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-[#000000] ml-4">{item.rate}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Additional Metrics */}
      <div className="bg-[#000000] text-white rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">ตัวชี้วัดเพิ่มเติม</h2>
        <p className="text-sm text-[#999999] mb-6">Additional Success Metrics</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Average Session Duration", value: "18.4", unit: "นาที", change: "+12.3%", trend: "up" },
            { label: "Feature Adoption Rate", value: "76.8", unit: "%", change: "+5.2%", trend: "up" },
            { label: "Customer Satisfaction", value: "4.6", unit: "/ 5", change: "+0.3", trend: "up" },
          ].map((metric) => (
            <div key={metric.label} className="space-y-2">
              <p className="text-sm text-[#999999]">{metric.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-[#FFFF00]">{metric.value}</span>
                <span className="text-sm text-white">{metric.unit}</span>
              </div>
              <div className="flex items-center gap-2">
                {metric.trend === "up" ? (
                  <TrendingUp className="w-4 h-4 text-[#2ECC71]" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-[#E74C3C]" />
                )}
                <span className={`text-sm font-medium ${metric.trend === "up" ? "text-[#2ECC71]" : "text-[#E74C3C]"}`}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
