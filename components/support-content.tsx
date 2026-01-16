"use client"

import { useState } from "react"
import {
  TicketIcon,
  Mail,
  MessageSquare,
  Globe,
  Clock,
  AlertTriangle,
  CheckCircle,
  Filter,
  Plus,
  Search,
  User,
  Building,
  Phone,
  Send,
  FileText,
  Star,
  ThumbsUp,
  Settings,
  Save,
  Eye,
  ChevronRight,
  Package,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"

type Mode = "B2B" | "B2C" | "Hybrid"

type Priority = "Critical" | "High" | "Medium" | "Low"
type Status = "New" | "In Progress" | "Escalated" | "Closed"
type Channel = "Email" | "LINE" | "Web" | "Phone"

type SupportTicket = {
  id: string
  priority: Priority
  status: Status
  customer: string
  entityType: "Account" | "Consumer"
  channel: Channel
  assignedAgent: string
  subject: string
  lastUpdate: string
  slaTimer: string
  slaStatus: "safe" | "warning" | "breach"
}

const mockTickets: SupportTicket[] = [
  {
    id: "TKT-001",
    priority: "Critical",
    status: "New",
    customer: "บริษัท ABC จำกัด",
    entityType: "Account",
    channel: "Email",
    assignedAgent: "สมชาย",
    subject: "ระบบไม่สามารถเข้าใช้งานได้",
    lastUpdate: "5 นาทีที่แล้ว",
    slaTimer: "45 นาที",
    slaStatus: "breach",
  },
  {
    id: "TKT-002",
    priority: "High",
    status: "In Progress",
    customer: "คุณสมหญิง ใจดี",
    entityType: "Consumer",
    channel: "LINE",
    assignedAgent: "วิชัย",
    subject: "สอบถามการคืนเงิน",
    lastUpdate: "1 ชั่วโมงที่แล้ว",
    slaTimer: "3 ชั่วโมง",
    slaStatus: "warning",
  },
  {
    id: "TKT-003",
    priority: "Medium",
    status: "In Progress",
    customer: "บริษัท XYZ จำกัด",
    entityType: "Account",
    channel: "Web",
    assignedAgent: "นภัส",
    subject: "ขอใบเสนอราคาเพิ่มเติม",
    lastUpdate: "2 ชั่วโมงที่แล้ว",
    slaTimer: "20 ชั่วโมง",
    slaStatus: "safe",
  },
  {
    id: "TKT-004",
    priority: "Low",
    status: "Closed",
    customer: "คุณประภาส วงศ์ดี",
    entityType: "Consumer",
    channel: "Email",
    assignedAgent: "สุดา",
    subject: "สอบถามข้อมูลสินค้า",
    lastUpdate: "1 วันที่แล้ว",
    slaTimer: "Resolved",
    slaStatus: "safe",
  },
]

export default function SupportContent({ mode = "Hybrid" }: { mode?: Mode }) {
  const [selectedTab, setSelectedTab] = useState<"All" | "New" | "In Progress" | "Escalated" | "SLA Risk" | "Closed">(
    "All",
  )
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [showSLAConfig, setShowSLAConfig] = useState(false)
  const [showMacros, setShowMacros] = useState(false)
  const [internalNote, setInternalNote] = useState("")
  const [reply, setReply] = useState("")

  const tabs = ["All", "New", "In Progress", "Escalated", "SLA Risk", "Closed"] as const

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case "Critical":
        return "bg-[#E74C3C] text-white"
      case "High":
        return "bg-[#E67E22] text-white"
      case "Medium":
        return "bg-[#F39C12] text-white"
      case "Low":
        return "bg-[#95A5A6] text-white"
    }
  }

  const getStatusColor = (status: Status) => {
    switch (status) {
      case "New":
        return "bg-[#3498DB] text-white"
      case "In Progress":
        return "bg-[#F39C12] text-white"
      case "Escalated":
        return "bg-[#E74C3C] text-white"
      case "Closed":
        return "bg-[#27AE60] text-white"
    }
  }

  const getSLAColor = (slaStatus: "safe" | "warning" | "breach") => {
    switch (slaStatus) {
      case "safe":
        return "text-[#27AE60]"
      case "warning":
        return "text-[#F39C12]"
      case "breach":
        return "bg-[#FFFF00] text-[#000000] font-bold px-2 py-1 rounded"
    }
  }

  const getChannelIcon = (channel: Channel) => {
    switch (channel) {
      case "Email":
        return <Mail className="w-4 h-4" />
      case "LINE":
        return <MessageSquare className="w-4 h-4" />
      case "Web":
        return <Globe className="w-4 h-4" />
      case "Phone":
        return <Phone className="w-4 h-4" />
    }
  }

  if (showSLAConfig) {
    return (
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#000000]">SLA Configuration</h2>
            <p className="text-[#666666] mt-1">กำหนดระยะเวลาการตอบสนองตามลำดับความสำคัญ</p>
          </div>
          <Button onClick={() => setShowSLAConfig(false)} variant="outline">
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

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setShowSLAConfig(false)}>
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

  if (showMacros) {
    return (
      <div className="p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#000000]">Macros & Templates</h2>
            <p className="text-[#666666] mt-1">เทมเพลตข้อความตอบกลับอัตโนมัติ</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setShowMacros(false)} variant="outline">
              ย้อนกลับ
            </Button>
            <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#EEEE00]">
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มเทมเพลต
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: "Welcome Message",
              category: "General",
              content: "สวัสดีครับ/ค่ะ ขอบคุณที่ติดต่อเรา เราได้รับคำขอของคุณแล้วและกำลังดำเนินการตรวจสอบ",
            },
            {
              name: "Refund Request - Approved",
              category: "B2C",
              content: "เราได้อนุมัติคำขอคืนเงินของคุณแล้ว เงินจะถูกโอนกลับภายใน 7-14 วันทำการ",
            },
            {
              name: "Quote Follow-up",
              category: "B2B",
              content: "ตามที่ได้ส่งใบเสนอราคาให้ท่านไปแล้ว หากมีข้อสงสัยหรือต้องการปรับเปลี่ยนรายละเอียด กรุณาแจ้งให้เราทราบ",
            },
            {
              name: "Technical Issue - Under Investigation",
              category: "General",
              content: "ทีมเทคนิคของเรากำลังตรวจสอบปัญหาที่คุณแจ้ง เราจะอัพเดทความคืบหน้าให้คุณทราบภายใน 2 ชั่วโมง",
            },
          ].map((macro, index) => (
            <Card key={index} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold">{macro.name}</h3>
                  <Badge variant="outline" className="mt-1">
                    {macro.category}
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <FileText className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-[#666666] line-clamp-2">{macro.content}</p>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (selectedTicket) {
    return (
      <div className="flex h-full">
        {/* Conversation Thread */}
        <div className="flex-1 flex flex-col border-r border-[#DDDDDD]">
          {/* Ticket Header */}
          <div className="p-6 border-b border-[#DDDDDD] bg-white">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Button size="sm" variant="outline" onClick={() => setSelectedTicket(null)}>
                    ← ย้อนกลับ
                  </Button>
                  <h2 className="text-xl font-bold">{selectedTicket.subject}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getPriorityColor(selectedTicket.priority)}>{selectedTicket.priority}</Badge>
                  <Badge className={getStatusColor(selectedTicket.status)}>{selectedTicket.status}</Badge>
                  <span className={getSLAColor(selectedTicket.slaStatus)}>
                    <Clock className="w-4 h-4 inline mr-1" />
                    {selectedTicket.slaTimer}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Close Ticket
                </Button>
                <Button size="sm" className="bg-[#E74C3C] text-white hover:bg-[#C0392B]">
                  Escalate
                </Button>
              </div>
            </div>
          </div>

          {/* Conversation Messages */}
          <div className="flex-1 overflow-y-auto p-6 bg-[#F5F5F5]">
            <div className="space-y-4">
              {/* Customer Message */}
              <div className="flex gap-3">
                <Avatar>
                  <AvatarFallback className="bg-[#3498DB] text-white">
                    {selectedTicket.entityType === "Account" ? (
                      <Building className="w-4 h-4" />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{selectedTicket.customer}</span>
                      <span className="text-xs text-[#999999]">2 ชั่วโมงที่แล้ว</span>
                    </div>
                    <p className="text-[#333333]">
                      สวัสดีครับ ผมพยายามเข้าสู่ระบบแต่ไม่สามารถทำได้ มีข้อความแจ้งว่า "Invalid credentials"
                      แม้จะใช้รหัสผ่านที่ถูกต้องแล้วก็ตาม ต้องการความช่วยเหลือด่วนครับ
                    </p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-[#666666]">
                      {getChannelIcon(selectedTicket.channel)}
                      <span>{selectedTicket.channel}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agent Reply */}
              <div className="flex gap-3 justify-end">
                <div className="flex-1 max-w-2xl">
                  <div className="bg-[#000000] text-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{selectedTicket.assignedAgent} (Support Agent)</span>
                      <span className="text-xs text-[#999999]">1 ชั่วโมงที่แล้ว</span>
                    </div>
                    <p>
                      สวัสดีครับ ขอโทษที่ทำให้คุณประสบปัญหา ผมได้ตรวจสอบบัญชีของคุณแล้วและพบว่ามีการ lock
                      เนื่องจากมีการพยายามเข้าระบบผิดหลายครั้ง ผมได้ทำการ unlock ให้แล้ว กรุณาลองเข้าระบบอีกครั้งและแจ้งผมหากยังพบปัญหาครับ
                    </p>
                  </div>
                </div>
                <Avatar>
                  <AvatarFallback className="bg-[#FFFF00] text-[#000000]">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Internal Note */}
              <div className="bg-[#FFF3CD] border border-[#FFE69C] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2 text-[#856404]">
                  <FileText className="w-4 h-4" />
                  <span className="font-semibold text-sm">Internal Note</span>
                  <span className="text-xs">- Only visible to agents</span>
                </div>
                <p className="text-sm text-[#856404]">
                  Account was locked due to 5 failed login attempts. Unlock performed. Monitoring for any further
                  issues.
                </p>
              </div>
            </div>
          </div>

          {/* Reply Section */}
          <div className="p-4 bg-white border-t border-[#DDDDDD]">
            <div className="mb-3 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => setShowMacros(true)}>
                <FileText className="w-4 h-4 mr-2" />
                Use Template
              </Button>
              <Button size="sm" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Add Internal Note
              </Button>
            </div>
            <Textarea
              placeholder="Type your reply..."
              className="mb-3 min-h-[100px]"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
            />
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Attach File
                </Button>
              </div>
              <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#EEEE00]">
                <Send className="w-4 h-4 mr-2" />
                Send Reply
              </Button>
            </div>
          </div>
        </div>

        {/* Customer Context Panel */}
        <div className="w-96 bg-white overflow-y-auto">
          <div className="p-6">
            <h3 className="font-semibold text-lg mb-4">
              {selectedTicket.entityType === "Account" ? "Account 360" : "Customer 360"}
            </h3>

            {/* Entity Summary */}
            <Card className="p-4 mb-4 bg-[#000000] text-white">
              <div className="flex items-center gap-3 mb-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-[#FFFF00] text-[#000000]">
                    {selectedTicket.entityType === "Account" ? (
                      <Building className="w-6 h-6" />
                    ) : (
                      <User className="w-6 h-6" />
                    )}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{selectedTicket.customer}</p>
                  <p className="text-xs text-[#999999]">{selectedTicket.entityType}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[#999999]">Total Tickets</p>
                  <p className="font-semibold text-[#FFFF00]">12</p>
                </div>
                <div>
                  <p className="text-[#999999]">Open Tickets</p>
                  <p className="font-semibold text-[#FFFF00]">3</p>
                </div>
                <div>
                  <p className="text-[#999999]">Avg Response</p>
                  <p className="font-semibold">2.5 ชม.</p>
                </div>
                <div>
                  <p className="text-[#999999]">CSAT Score</p>
                  <p className="font-semibold">4.5/5</p>
                </div>
              </div>
            </Card>

            {/* Linked Orders/Invoices */}
            <div className="mb-4">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Recent Orders
              </h4>
              <div className="space-y-2">
                {[
                  { id: "ORD-1234", date: "15 ม.ค. 2567", amount: "฿45,000", status: "Delivered" },
                  { id: "ORD-1190", date: "10 ม.ค. 2567", amount: "฿32,500", status: "In Transit" },
                ].map((order) => (
                  <Card key={order.id} className="p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm">{order.id}</span>
                      <Badge variant="outline" className="text-xs">
                        {order.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#666666]">
                      <span>{order.date}</span>
                      <span className="font-semibold text-[#000000]">{order.amount}</span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* CSAT Capture */}
            <Card className="p-4 bg-[#F5F5F5]">
              <h4 className="font-semibold mb-3">Request Feedback</h4>
              <p className="text-sm text-[#666666] mb-3">Send CSAT/NPS survey after ticket resolution</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  CSAT
                </Button>
                <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                  <Star className="w-4 h-4 mr-1" />
                  NPS
                </Button>
              </div>
            </Card>

            {/* Recent Activity */}
            <div className="mt-4">
              <h4 className="font-semibold mb-3">Recent Activity</h4>
              <div className="space-y-3 text-sm">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#3498DB] mt-1.5" />
                  <div>
                    <p className="text-[#666666]">Logged in to account</p>
                    <p className="text-xs text-[#999999]">2 ชั่วโมงที่แล้ว</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#27AE60] mt-1.5" />
                  <div>
                    <p className="text-[#666666]">Order delivered</p>
                    <p className="text-xs text-[#999999]">1 วันที่แล้ว</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#F39C12] mt-1.5" />
                  <div>
                    <p className="text-[#666666]">Previous ticket resolved</p>
                    <p className="text-xs text-[#999999]">3 วันที่แล้ว</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#000000]">Support Center</h2>
          <p className="text-[#666666] mt-1">
            {mode === "B2B"
              ? "จัดการ Ticket สำหรับบัญชีองค์กร"
              : mode === "B2C"
                ? "จัดการ Ticket สำหรับลูกค้าทั่วไป"
                : "จัดการ Ticket ทั้งหมด"}
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowSLAConfig(true)}>
            <Settings className="w-4 h-4 mr-2" />
            SLA Config
          </Button>
          <Button variant="outline" onClick={() => setShowMacros(true)}>
            <FileText className="w-4 h-4 mr-2" />
            Macros
          </Button>
          <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#EEEE00]">
            <Plus className="w-4 h-4 mr-2" />
            Create Ticket
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Tickets", value: "324", change: "+12%", icon: TicketIcon },
          { label: "Open Tickets", value: "89", change: "+5%", icon: AlertTriangle },
          { label: "SLA Breached", value: "7", change: "-2%", icon: Clock, highlight: true },
          { label: "Avg Response Time", value: "2.3h", change: "-15%", icon: CheckCircle },
        ].map((stat, index) => (
          <Card key={index} className={stat.highlight ? "p-4 bg-[#000000] text-white" : "p-4"}>
            <div className="flex items-start justify-between">
              <div>
                <p className={stat.highlight ? "text-[#999999] text-sm" : "text-[#666666] text-sm"}>{stat.label}</p>
                <p className={stat.highlight ? "text-3xl font-bold text-[#FFFF00] mt-2" : "text-3xl font-bold mt-2"}>
                  {stat.value}
                </p>
                <p className="text-sm text-[#27AE60] mt-1">{stat.change}</p>
              </div>
              <stat.icon className={stat.highlight ? "w-8 h-8 text-[#FFFF00]" : "w-8 h-8 text-[#999999]"} />
            </div>
          </Card>
        ))}
      </div>

      {/* Tabs and Filters */}
      <Card className="mb-4">
        <div className="border-b border-[#DDDDDD]">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    selectedTab === tab
                      ? "bg-[#FFFF00] text-[#000000]"
                      : "text-[#666666] hover:bg-[#F5F5F5] hover:text-[#000000]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999]" />
                <input
                  type="text"
                  placeholder="Search tickets..."
                  className="pl-10 pr-4 py-2 border border-[#DDDDDD] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
                />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Ticket Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5]">
              <tr className="text-left text-sm text-[#666666]">
                <th className="px-6 py-3 font-semibold">Ticket ID</th>
                <th className="px-6 py-3 font-semibold">Priority</th>
                <th className="px-6 py-3 font-semibold">Status</th>
                <th className="px-6 py-3 font-semibold">SLA Timer</th>
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Channel</th>
                <th className="px-6 py-3 font-semibold">Assigned Agent</th>
                <th className="px-6 py-3 font-semibold">Last Update</th>
                <th className="px-6 py-3 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockTickets.map((ticket) => (
                <tr
                  key={ticket.id}
                  className="border-t border-[#EEEEEE] hover:bg-[#F5F5F5] transition-colors cursor-pointer"
                  onClick={() => setSelectedTicket(ticket)}
                >
                  <td className="px-6 py-4">
                    <span className="font-semibold">{ticket.id}</span>
                    <p className="text-sm text-[#666666] line-clamp-1">{ticket.subject}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getPriorityColor(ticket.priority)}>{ticket.priority}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <span className={getSLAColor(ticket.slaStatus)}>
                      <Clock className="w-4 h-4 inline mr-1" />
                      {ticket.slaTimer}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {ticket.entityType === "Account" ? (
                        <Building className="w-4 h-4 text-[#666666]" />
                      ) : (
                        <User className="w-4 h-4 text-[#666666]" />
                      )}
                      <span>{ticket.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {getChannelIcon(ticket.channel)}
                      <span>{ticket.channel}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{ticket.assignedAgent}</td>
                  <td className="px-6 py-4 text-sm text-[#666666]">{ticket.lastUpdate}</td>
                  <td className="px-6 py-4">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedTicket(ticket)
                      }}
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
