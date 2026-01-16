"use client"

import { useState, useEffect } from "react"
import {
  Activity,
  Filter,
  Calendar,
  Radio,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Save,
  TrendingUp,
  X,
  Eye,
  Copy,
  Users,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Event = {
  id: string
  timestamp: string
  user: string
  userId: string
  eventName: string
  properties: Record<string, any>
  source: string
}

type DataQualityIssue = {
  type: "missing_id" | "duplicate_id" | "schema_drift"
  count: number
  severity: "high" | "medium" | "low"
}

type SegmentCondition = {
  id: string
  type: "event" | "frequency" | "recency" | "transaction" | "attribute"
  field: string
  operator: string
  value: string
}

const mockEvents: Event[] = [
  {
    id: "1",
    timestamp: "2024-01-15 14:32:15",
    user: "สมชาย ใจดี",
    userId: "U12345",
    eventName: "page_view",
    properties: { page: "/products/shoes", duration: "45s" },
    source: "Website",
  },
  {
    id: "2",
    timestamp: "2024-01-15 14:31:58",
    user: "สมหญิง รักสวย",
    userId: "U12346",
    eventName: "add_to_cart",
    properties: { product: "รองเท้าผ้าใบ", price: "2,990", quantity: "1" },
    source: "Mobile App",
  },
  {
    id: "3",
    timestamp: "2024-01-15 14:31:42",
    user: "วิชัย สุขใจ",
    userId: "U12347",
    eventName: "purchase",
    properties: { order_id: "ORD-9876", total: "5,480", items: "3" },
    source: "LINE OA",
  },
  {
    id: "4",
    timestamp: "2024-01-15 14:31:25",
    user: "นภา ดีงาม",
    userId: "U12348",
    eventName: "email_open",
    properties: { campaign: "Summer Sale 2024", subject: "ลดสูงสุด 50%" },
    source: "Email",
  },
  {
    id: "5",
    timestamp: "2024-01-15 14:31:10",
    user: "ประยุทธ์ มั่นคง",
    userId: "U12349",
    eventName: "video_watch",
    properties: { video: "Product Demo", watch_time: "2m 35s" },
    source: "Facebook",
  },
  {
    id: "6",
    timestamp: "2024-01-15 14:30:55",
    user: "สุภา แสงสว่าง",
    userId: "U12350",
    eventName: "form_submit",
    properties: { form: "Contact Us", type: "Support" },
    source: "Website",
  },
]

const eventNames = ["ทั้งหมด", "page_view", "add_to_cart", "purchase", "email_open", "video_watch", "form_submit"]
const channels = ["ทั้งหมด", "Website", "Mobile App", "LINE OA", "Email", "Facebook"]

const dataQualityIssues: DataQualityIssue[] = [
  { type: "missing_id", count: 127, severity: "high" },
  { type: "duplicate_id", count: 43, severity: "medium" },
  { type: "schema_drift", count: 15, severity: "low" },
]

export default function CDPContent() {
  const [activeTab, setActiveTab] = useState<"events" | "segments">("events")
  const [isRealtime, setIsRealtime] = useState(true)
  const [eventFilter, setEventFilter] = useState("ทั้งหมด")
  const [channelFilter, setChannelFilter] = useState("ทั้งหมด")
  const [events, setEvents] = useState<Event[]>(mockEvents)
  const [eventCount, setEventCount] = useState(15847)

  // Segment Builder State
  const [segmentName, setSegmentName] = useState("")
  const [conditions, setConditions] = useState<SegmentCondition[]>([
    {
      id: "cond-1",
      type: "event",
      field: "purchase",
      operator: "มากกว่า",
      value: "3",
    },
  ])
  const [previewCount, setPreviewCount] = useState(8542)

  useEffect(() => {
    if (isRealtime) {
      const interval = setInterval(() => {
        setEventCount((prev) => prev + Math.floor(Math.random() * 5))
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isRealtime])

  const addCondition = () => {
    setConditions([
      ...conditions,
      {
        id: `cond-${Date.now()}`,
        type: "event",
        field: "page_view",
        operator: "เท่ากับ",
        value: "",
      },
    ])
  }

  const removeCondition = (id: string) => {
    setConditions(conditions.filter((c) => c.id !== id))
  }

  const updateCondition = (id: string, field: keyof SegmentCondition, value: string) => {
    setConditions(
      conditions.map((c) => {
        if (c.id === id) {
          return { ...c, [field]: value }
        }
        return c
      }),
    )
  }

  const handlePreviewSegment = () => {
    const randomCount = Math.floor(Math.random() * 15000) + 3000
    setPreviewCount(randomCount)
  }

  return (
    <div className="p-6 bg-[#F5F5F5] min-h-full">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#000000]">B2C CDP - Events & Segments</h1>
            <p className="text-[#666666] mt-1">จัดการข้อมูลพฤติกรรมและสร้างกลุ่มลูกค้า</p>
          </div>

          {/* Realtime Indicator */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                isRealtime ? "bg-[#000000] text-white" : "bg-white border border-[#E0E0E0]"
              }`}
            >
              <Radio className={`w-4 h-4 ${isRealtime ? "text-[#FFFF00] animate-pulse" : "text-[#666666]"}`} />
              <span className="text-sm font-semibold">{isRealtime ? "Realtime" : "Paused"}</span>
              <button onClick={() => setIsRealtime(!isRealtime)} className="ml-2 text-xs underline hover:opacity-80">
                {isRealtime ? "หยุด" : "เริ่ม"}
              </button>
            </div>
          </div>
        </div>

        {/* Data Quality Panel */}
        <Card className="p-5 bg-white border-[#E0E0E0]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-[#FF9800]" />
              <h3 className="font-semibold text-[#000000]">Data Quality Monitor</h3>
            </div>
            <span className="text-sm text-[#666666]">{dataQualityIssues.length} ประเภทปัญหา</span>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-[#FFF3E0] border border-[#FF9800] rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <AlertCircle className="w-5 h-5 text-[#FF9800]" />
                <span className="text-xs font-semibold text-[#FF9800] bg-white px-2 py-1 rounded">HIGH</span>
              </div>
              <p className="text-sm text-[#666666] mb-1">Missing User IDs</p>
              <p className="text-2xl font-bold text-[#000000]">{dataQualityIssues[0].count}</p>
              <p className="text-xs text-[#666666] mt-1">เหตุการณ์ที่ไม่มี User ID</p>
            </div>

            <div className="p-4 bg-[#FFF3E0] border border-[#FFA726] rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <AlertTriangle className="w-5 h-5 text-[#FFA726]" />
                <span className="text-xs font-semibold text-[#FFA726] bg-white px-2 py-1 rounded">MEDIUM</span>
              </div>
              <p className="text-sm text-[#666666] mb-1">Duplicate IDs</p>
              <p className="text-2xl font-bold text-[#000000]">{dataQualityIssues[1].count}</p>
              <p className="text-xs text-[#666666] mt-1">User ID ซ้ำกัน</p>
            </div>

            <div className="p-4 bg-[#E8F5E9] border border-[#66BB6A] rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <CheckCircle2 className="w-5 h-5 text-[#66BB6A]" />
                <span className="text-xs font-semibold text-[#66BB6A] bg-white px-2 py-1 rounded">LOW</span>
              </div>
              <p className="text-sm text-[#666666] mb-1">Schema Drift</p>
              <p className="text-2xl font-bold text-[#000000]">{dataQualityIssues[2].count}</p>
              <p className="text-xs text-[#666666] mt-1">Schema ไม่ตรงกับที่กำหนด</p>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E0E0E0]">
          <button
            onClick={() => setActiveTab("events")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "events" ? "text-[#000000]" : "text-[#666666] hover:text-[#000000]"
            }`}
          >
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              <span>Events</span>
            </div>
            {activeTab === "events" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FFFF00]" />}
          </button>

          <button
            onClick={() => setActiveTab("segments")}
            className={`px-6 py-3 font-semibold transition-colors relative ${
              activeTab === "segments" ? "text-[#000000]" : "text-[#666666] hover:text-[#000000]"
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Segments</span>
            </div>
            {activeTab === "segments" && <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#FFFF00]" />}
          </button>
        </div>

        {/* Events Tab Content */}
        {activeTab === "events" && (
          <div className="space-y-4">
            {/* Filters Bar */}
            <Card className="p-4 bg-white border-[#E0E0E0]">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#666666]" />
                  <span className="text-sm font-medium text-[#000000]">ตัวกรอง:</span>
                </div>

                <select
                  value={eventFilter}
                  onChange={(e) => setEventFilter(e.target.value)}
                  className="px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                >
                  {eventNames.map((name) => (
                    <option key={name} value={name}>
                      Event: {name}
                    </option>
                  ))}
                </select>

                <select
                  value={channelFilter}
                  onChange={(e) => setChannelFilter(e.target.value)}
                  className="px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                >
                  {channels.map((channel) => (
                    <option key={channel} value={channel}>
                      Channel: {channel}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2 px-4 py-2 border border-[#E0E0E0] rounded-lg bg-white">
                  <Calendar className="w-4 h-4 text-[#666666]" />
                  <input type="date" className="text-sm focus:outline-none bg-transparent" defaultValue="2024-01-15" />
                  <span className="text-[#666666]">-</span>
                  <input type="date" className="text-sm focus:outline-none bg-transparent" defaultValue="2024-01-15" />
                </div>

                <div className="ml-auto flex items-center gap-3">
                  <div className="px-4 py-2 bg-[#000000] text-white rounded-lg">
                    <span className="text-sm">Total Events: </span>
                    <span className="text-lg font-bold text-[#FFFF00]">{eventCount.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Event Stream Table */}
            <Card className="overflow-hidden border-[#E0E0E0]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#000000] text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Timestamp</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">User</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Event Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Properties</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Source</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-[#E0E0E0]">
                    {events.map((event) => (
                      <tr key={event.id} className="hover:bg-[#F5F5F5] transition-colors">
                        <td className="px-6 py-4 text-sm text-[#666666]">{event.timestamp}</td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="text-sm font-medium text-[#000000]">{event.user}</p>
                            <p className="text-xs text-[#666666]">{event.userId}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-[#FFFF00] text-[#000000] text-xs font-semibold rounded-full">
                            {event.eventName}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-xs text-[#666666] space-y-1">
                            {Object.entries(event.properties).map(([key, value]) => (
                              <div key={key}>
                                <span className="font-medium">{key}:</span> {value}
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-[#F5F5F5] text-[#000000] text-xs rounded border border-[#E0E0E0]">
                            {event.source}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Copy className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        )}

        {/* Segments Tab Content */}
        {activeTab === "segments" && (
          <div className="space-y-4">
            <Card className="p-6 bg-white border-[#E0E0E0]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-[#000000]">Segment Builder</h2>
                <Button
                  onClick={handlePreviewSegment}
                  variant="outline"
                  className="border-[#E0E0E0] hover:bg-[#F5F5F5] bg-transparent"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  แสดงตัวอย่าง
                </Button>
              </div>

              {/* Segment Name */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-[#000000] mb-2">ชื่อ Segment</label>
                <input
                  type="text"
                  value={segmentName}
                  onChange={(e) => setSegmentName(e.target.value)}
                  placeholder="ระบุชื่อ segment..."
                  className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20"
                />
              </div>

              {/* Conditions */}
              <div className="space-y-4">
                <label className="block text-sm font-medium text-[#000000]">เงื่อนไข</label>

                {conditions.map((condition, index) => (
                  <div key={condition.id}>
                    {index > 0 && (
                      <div className="flex items-center justify-center my-3">
                        <span className="px-3 py-1 text-xs font-semibold text-[#666666] bg-[#F5F5F5] rounded-full border border-[#E0E0E0]">
                          AND
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 p-4 bg-[#F5F5F5] rounded-lg border border-[#E0E0E0]">
                      <select
                        value={condition.type}
                        onChange={(e) => updateCondition(condition.id, "type", e.target.value)}
                        className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                      >
                        <option value="event">Behavioral Event</option>
                        <option value="frequency">Frequency</option>
                        <option value="recency">Recency</option>
                        <option value="transaction">Transaction Value</option>
                        <option value="attribute">Attribute</option>
                      </select>

                      {/* Field Selector */}
                      <input
                        type="text"
                        value={condition.field}
                        onChange={(e) => updateCondition(condition.id, "field", e.target.value)}
                        placeholder="Field..."
                        className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                      />

                      {/* Operator Selector */}
                      <select
                        value={condition.operator}
                        onChange={(e) => updateCondition(condition.id, "operator", e.target.value)}
                        className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                      >
                        <option value="เท่ากับ">เท่ากับ</option>
                        <option value="ไม่เท่ากับ">ไม่เท่ากับ</option>
                        <option value="มากกว่า">มากกว่า</option>
                        <option value="น้อยกว่า">น้อยกว่า</option>
                        <option value="ระหว่าง">ระหว่าง</option>
                      </select>

                      {/* Value Input */}
                      <input
                        type="text"
                        value={condition.value}
                        onChange={(e) => updateCondition(condition.id, "value", e.target.value)}
                        placeholder="Value..."
                        className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                      />

                      {/* Remove Button */}
                      {conditions.length > 1 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeCondition(condition.id)}
                          className="h-9 w-9 p-0 hover:bg-[#E74C3C]/10"
                        >
                          <X className="w-4 h-4 text-[#666666]" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}

                <Button
                  variant="outline"
                  onClick={addCondition}
                  className="w-full border-2 border-dashed border-[#E0E0E0] hover:border-[#FFFF00] hover:bg-[#FFFF00]/5 bg-transparent"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  เพิ่มเงื่อนไข
                </Button>
              </div>

              {/* Preview Section */}
              <div className="mt-6 p-5 bg-[#000000] text-white rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#999999] mb-1">จำนวนผู้ใช้ที่ตรงตามเงื่อนไข</p>
                    <p className="text-4xl font-bold text-[#FFFF00]">{previewCount.toLocaleString()}</p>
                    <p className="text-xs text-[#999999] mt-2">
                      คิดเป็น {((previewCount / eventCount) * 100).toFixed(1)}% ของทั้งหมด
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
                      <Save className="w-4 h-4 mr-2" />
                      บันทึก Segment
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
