"use client"

import { useState } from "react"
import {
  Clock,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Settings,
  Save,
  BarChart3,
  Target,
  Bell,
  Users,
  Timer,
  Zap,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Mode = "B2B" | "B2C" | "Hybrid"

const slaMetrics = [
  {
    label: "SLA Compliance",
    value: "94.2%",
    target: "95%",
    trend: "+2.1%",
    isPositive: true,
  },
  {
    label: "Avg First Response",
    value: "1.8h",
    target: "2h",
    trend: "-15%",
    isPositive: true,
  },
  {
    label: "Avg Resolution Time",
    value: "18.5h",
    target: "24h",
    trend: "-8%",
    isPositive: true,
  },
  {
    label: "SLA Breaches",
    value: "7",
    target: "0",
    trend: "+2",
    isPositive: false,
  },
]

const slaPolicies = [
  {
    id: "1",
    name: "Critical Priority",
    firstResponse: "1 hour",
    resolution: "4 hours",
    escalationTime: "45 min",
    status: "active",
    breachCount: 2,
    complianceRate: 92,
  },
  {
    id: "2",
    name: "High Priority",
    firstResponse: "4 hours",
    resolution: "24 hours",
    escalationTime: "3 hours",
    status: "active",
    breachCount: 3,
    complianceRate: 95,
  },
  {
    id: "3",
    name: "Medium Priority",
    firstResponse: "8 hours",
    resolution: "48 hours",
    escalationTime: "6 hours",
    status: "active",
    breachCount: 1,
    complianceRate: 98,
  },
  {
    id: "4",
    name: "Low Priority",
    firstResponse: "24 hours",
    resolution: "120 hours",
    escalationTime: "18 hours",
    status: "active",
    breachCount: 1,
    complianceRate: 97,
  },
]

const recentBreaches = [
  {
    ticketId: "TKT-001",
    customer: "บริษัท ABC จำกัด",
    priority: "Critical",
    breachType: "First Response",
    exceededBy: "15 min",
    agent: "สมชาย",
    timestamp: "2024-01-15 14:30",
  },
  {
    ticketId: "TKT-045",
    customer: "คุณสมหญิง ใจดี",
    priority: "High",
    breachType: "Resolution",
    exceededBy: "2 hours",
    agent: "วิชัย",
    timestamp: "2024-01-15 12:15",
  },
  {
    ticketId: "TKT-089",
    customer: "บริษัท XYZ จำกัด",
    priority: "Critical",
    breachType: "First Response",
    exceededBy: "8 min",
    agent: "นภัส",
    timestamp: "2024-01-14 16:45",
  },
]

export default function SupportSLAContent({ mode = "Hybrid" }: { mode?: Mode }) {
  const [showConfig, setShowConfig] = useState(false)

  if (showConfig) {
    return (
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#000000]">SLA Configuration</h2>
            <p className="text-[#666666] mt-1">กำหนดระยะเวลาการตอบสนองตามลำดับความสำคัญ</p>
          </div>
          <Button onClick={() => setShowConfig(false)} variant="outline">
            ย้อนกลับ
          </Button>
        </div>

        <Card className="p-6">
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-4">Response Time Targets</h3>
              <div className="space-y-4">
                {["Critical", "High", "Medium", "Low"].map((priority) => (
                  <div key={priority} className="flex items-center gap-4 p-4 bg-[#F5F5F5] rounded-lg">
                    <div className="flex-1">
                      <p className="font-semibold">{priority} Priority</p>
                      <p className="text-sm text-[#666666]">ความสำคัญระดับ {priority}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-[#666666]">First Response:</label>
                      <input
                        type="number"
                        className="w-20 px-3 py-2 border border-[#DDDDDD] rounded"
                        defaultValue={
                          priority === "Critical" ? "1" : priority === "High" ? "4" : priority === "Medium" ? "8" : "24"
                        }
                      />
                      <span className="text-sm text-[#666666]">hours</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-[#666666]">Resolution:</label>
                      <input
                        type="number"
                        className="w-20 px-3 py-2 border border-[#DDDDDD] rounded"
                        defaultValue={
                          priority === "Critical"
                            ? "4"
                            : priority === "High"
                              ? "24"
                              : priority === "Medium"
                                ? "48"
                                : "120"
                        }
                      />
                      <span className="text-sm text-[#666666]">hours</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Escalation Rules</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 bg-[#F5F5F5] rounded-lg">
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                  <span className="flex-1">Auto-escalate when SLA breach is imminent (80% threshold)</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#F5F5F5] rounded-lg">
                  <input type="checkbox" defaultChecked className="w-4 h-4" />
                  <span className="flex-1">Notify manager when Critical ticket is unassigned for 15 minutes</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-[#F5F5F5] rounded-lg">
                  <input type="checkbox" className="w-4 h-4" />
                  <span className="flex-1">Send SMS alert for SLA breaches</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Business Hours</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-[#F5F5F5] rounded-lg">
                  <p className="font-semibold mb-2">Working Days</p>
                  <div className="flex gap-2 flex-wrap">
                    {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                      <Badge key={day} className="bg-[#FFFF00] text-[#000000]">
                        {day}
                      </Badge>
                    ))}
                    {["Sat", "Sun"].map((day) => (
                      <Badge key={day} variant="outline">
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="p-4 bg-[#F5F5F5] rounded-lg">
                  <p className="font-semibold mb-2">Working Hours</p>
                  <div className="flex items-center gap-2">
                    <input type="time" defaultValue="09:00" className="px-3 py-2 border border-[#DDDDDD] rounded" />
                    <span>to</span>
                    <input type="time" defaultValue="18:00" className="px-3 py-2 border border-[#DDDDDD] rounded" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowConfig(false)}>
                ยกเลิก
              </Button>
              <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#EEEE00]">
                <Save className="w-4 h-4 mr-2" />
                บันทึกการตั้งค่า
              </Button>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#000000]">SLA Management</h2>
          <p className="text-[#666666] mt-1">ติดตามและจัดการ Service Level Agreements</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowConfig(true)}>
            <Settings className="w-4 h-4 mr-2" />
            Configure SLA
          </Button>
        </div>
      </div>

      {/* SLA Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {slaMetrics.map((metric, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#666666]">{metric.label}</p>
                <p className="text-3xl font-bold text-[#000000] mt-2">{metric.value}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Target className="w-4 h-4 text-[#666666]" />
                  <span className="text-sm text-[#666666]">Target: {metric.target}</span>
                </div>
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded ${
                  metric.isPositive ? "bg-[#27AE60]/10 text-[#27AE60]" : "bg-[#E74C3C]/10 text-[#E74C3C]"
                }`}
              >
                {metric.isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="text-sm font-semibold">{metric.trend}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* SLA Performance Chart Placeholder */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">SLA Compliance Trend</h3>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              7 Days
            </Button>
            <Button size="sm" className="bg-[#FFFF00] text-[#000000]">
              30 Days
            </Button>
            <Button size="sm" variant="outline">
              90 Days
            </Button>
          </div>
        </div>
        <div className="h-64 bg-[#F5F5F5] rounded-lg flex items-center justify-center">
          <div className="text-center">
            <BarChart3 className="w-12 h-12 text-[#999999] mx-auto mb-2" />
            <p className="text-[#666666]">SLA Compliance Chart</p>
            <p className="text-sm text-[#999999]">Showing trend over selected period</p>
          </div>
        </div>
      </Card>

      {/* SLA Policies Table */}
      <Card className="mb-6">
        <div className="p-4 border-b border-[#DDDDDD]">
          <h3 className="font-semibold text-lg">SLA Policies</h3>
          <p className="text-sm text-[#666666]">นโยบาย SLA ตามระดับความสำคัญ</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5]">
              <tr className="text-left text-sm text-[#666666]">
                <th className="px-6 py-3 font-semibold">Policy Name</th>
                <th className="px-6 py-3 font-semibold">First Response</th>
                <th className="px-6 py-3 font-semibold">Resolution</th>
                <th className="px-6 py-3 font-semibold">Escalation</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">Compliance</th>
                <th className="px-6 py-3 font-semibold">Breaches</th>
              </tr>
            </thead>
            <tbody>
              {slaPolicies.map((policy) => (
                <tr key={policy.id} className="border-t border-[#EEEEEE] hover:bg-[#F5F5F5]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Timer className="w-4 h-4 text-[#666666]" />
                      <span className="font-semibold">{policy.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{policy.firstResponse}</td>
                  <td className="px-6 py-4">{policy.resolution}</td>
                  <td className="px-6 py-4">{policy.escalationTime}</td>
                  <td className="px-6 py-4">
                    <Badge className="bg-[#27AE60] text-white">Active</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-[#E0E0E0] rounded-full max-w-[100px]">
                        <div
                          className={`h-2 rounded-full ${
                            policy.complianceRate >= 95 ? "bg-[#27AE60]" : "bg-[#F39C12]"
                          }`}
                          style={{ width: `${policy.complianceRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold">{policy.complianceRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant="outline"
                      className={policy.breachCount > 0 ? "border-[#E74C3C] text-[#E74C3C]" : ""}
                    >
                      {policy.breachCount}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Recent Breaches */}
      <Card>
        <div className="p-4 border-b border-[#DDDDDD] flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#E74C3C]" />
              Recent SLA Breaches
            </h3>
            <p className="text-sm text-[#666666]">การละเมิด SLA ล่าสุด</p>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FEF2F2]">
              <tr className="text-left text-sm text-[#666666]">
                <th className="px-6 py-3 font-semibold">Ticket ID</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Priority</th>
                <th className="px-6 py-3 font-semibold">Breach Type</th>
                <th className="px-6 py-3 font-semibold">Exceeded By</th>
                <th className="px-6 py-3 font-semibold">Agent</th>
                <th className="px-6 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentBreaches.map((breach, index) => (
                <tr key={index} className="border-t border-[#EEEEEE] hover:bg-[#FEF2F2]">
                  <td className="px-6 py-4">
                    <span className="font-semibold text-[#E74C3C]">{breach.ticketId}</span>
                  </td>
                  <td className="px-6 py-4">{breach.customer}</td>
                  <td className="px-6 py-4">
                    <Badge
                      className={
                        breach.priority === "Critical" ? "bg-[#E74C3C] text-white" : "bg-[#E67E22] text-white"
                      }
                    >
                      {breach.priority}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">{breach.breachType}</td>
                  <td className="px-6 py-4">
                    <span className="bg-[#FFFF00] text-[#000000] font-bold px-2 py-1 rounded">{breach.exceededBy}</span>
                  </td>
                  <td className="px-6 py-4">{breach.agent}</td>
                  <td className="px-6 py-4 text-sm text-[#666666]">{breach.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
