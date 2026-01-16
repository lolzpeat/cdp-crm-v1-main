"use client"

import { useState } from "react"
import {
  Star,
  ThumbsUp,
  ThumbsDown,
  TrendingUp,
  TrendingDown,
  Users,
  MessageSquare,
  BarChart3,
  Filter,
  Download,
  Calendar,
  Smile,
  Meh,
  Frown,
  Award,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Mode = "B2B" | "B2C" | "Hybrid"

const satisfactionMetrics = [
  {
    label: "CSAT Score",
    value: "4.5",
    suffix: "/5",
    trend: "+0.3",
    isPositive: true,
    icon: Star,
    color: "#F39C12",
  },
  {
    label: "NPS Score",
    value: "+45",
    suffix: "",
    trend: "+5",
    isPositive: true,
    icon: Award,
    color: "#27AE60",
  },
  {
    label: "Response Rate",
    value: "68",
    suffix: "%",
    trend: "+12%",
    isPositive: true,
    icon: MessageSquare,
    color: "#3498DB",
  },
  {
    label: "Total Responses",
    value: "1,245",
    suffix: "",
    trend: "+156",
    isPositive: true,
    icon: Users,
    color: "#9B59B6",
  },
]

const npsBreakdown = {
  promoters: 52,
  passives: 31,
  detractors: 17,
}

const csatDistribution = [
  { rating: 5, count: 520, percentage: 42 },
  { rating: 4, count: 380, percentage: 31 },
  { rating: 3, count: 185, percentage: 15 },
  { rating: 2, count: 95, percentage: 7 },
  { rating: 1, count: 65, percentage: 5 },
]

const recentFeedback = [
  {
    id: "1",
    customer: "บริษัท ABC จำกัด",
    type: "CSAT",
    rating: 5,
    npsCategory: null,
    comment: "ทีมซัพพอร์ตตอบกลับเร็วมากและแก้ปัญหาได้อย่างมืออาชีพ ขอบคุณครับ",
    agent: "สมชาย",
    ticketId: "TKT-001",
    timestamp: "2024-01-15 14:30",
  },
  {
    id: "2",
    customer: "คุณสมหญิง ใจดี",
    type: "NPS",
    rating: 9,
    npsCategory: "Promoter",
    comment: "จะแนะนำบริการนี้ให้เพื่อนแน่นอนค่ะ",
    agent: "วิชัย",
    ticketId: "TKT-045",
    timestamp: "2024-01-15 12:15",
  },
  {
    id: "3",
    customer: "บริษัท XYZ จำกัด",
    type: "CSAT",
    rating: 3,
    npsCategory: null,
    comment: "การแก้ปัญหาใช้เวลานานกว่าที่คาดไว้",
    agent: "นภัส",
    ticketId: "TKT-089",
    timestamp: "2024-01-14 16:45",
  },
  {
    id: "4",
    customer: "คุณประภาส วงศ์ดี",
    type: "NPS",
    rating: 6,
    npsCategory: "Passive",
    comment: "บริการปกติ ไม่มีอะไรพิเศษ",
    agent: "สุดา",
    ticketId: "TKT-102",
    timestamp: "2024-01-14 10:20",
  },
  {
    id: "5",
    customer: "บริษัท 123 จำกัด",
    type: "CSAT",
    rating: 4,
    npsCategory: null,
    comment: "พอใจกับการให้บริการ แต่อยากให้มี live chat 24/7",
    agent: "สมชาย",
    ticketId: "TKT-115",
    timestamp: "2024-01-13 15:00",
  },
]

const agentPerformance = [
  { name: "สมชาย", avgCsat: 4.8, totalReviews: 145, nps: 52 },
  { name: "วิชัย", avgCsat: 4.6, totalReviews: 132, nps: 48 },
  { name: "นภัส", avgCsat: 4.4, totalReviews: 128, nps: 42 },
  { name: "สุดา", avgCsat: 4.3, totalReviews: 115, nps: 38 },
]

export default function SupportSatisfactionContent({ mode = "Hybrid" }: { mode?: Mode }) {
  const [activeTab, setActiveTab] = useState<"overview" | "csat" | "nps">("overview")

  const getRatingIcon = (rating: number) => {
    if (rating >= 4) return <Smile className="w-5 h-5 text-[#27AE60]" />
    if (rating >= 3) return <Meh className="w-5 h-5 text-[#F39C12]" />
    return <Frown className="w-5 h-5 text-[#E74C3C]" />
  }

  const getNPSColor = (category: string | null) => {
    switch (category) {
      case "Promoter":
        return "bg-[#27AE60] text-white"
      case "Passive":
        return "bg-[#F39C12] text-white"
      case "Detractor":
        return "bg-[#E74C3C] text-white"
      default:
        return "bg-[#95A5A6] text-white"
    }
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#000000]">CSAT & NPS</h2>
          <p className="text-[#666666] mt-1">ติดตามความพึงพอใจและความภักดีของลูกค้า</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Last 30 Days
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {satisfactionMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-[#666666]">{metric.label}</p>
                  <p className="text-3xl font-bold text-[#000000] mt-2">
                    {metric.value}
                    <span className="text-lg text-[#666666]">{metric.suffix}</span>
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${metric.color}20` }}>
                    <Icon className="w-6 h-6" style={{ color: metric.color }} />
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded text-sm ${
                      metric.isPositive ? "bg-[#27AE60]/10 text-[#27AE60]" : "bg-[#E74C3C]/10 text-[#E74C3C]"
                    }`}
                  >
                    {metric.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    <span className="font-semibold">{metric.trend}</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {[
          { id: "overview", label: "Overview" },
          { id: "csat", label: "CSAT Details" },
          { id: "nps", label: "NPS Analysis" },
        ].map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "outline"}
            className={activeTab === tab.id ? "bg-[#FFFF00] text-[#000000] hover:bg-[#EEEE00]" : ""}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* CSAT Distribution */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-[#F39C12]" />
            CSAT Distribution
          </h3>
          <div className="space-y-3">
            {csatDistribution.map((item) => (
              <div key={item.rating} className="flex items-center gap-3">
                <div className="flex items-center gap-1 w-16">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#F39C12] text-[#F39C12]" />
                  ))}
                </div>
                <div className="flex-1 h-4 bg-[#E0E0E0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FFFF00] rounded-full transition-all"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-sm font-semibold w-12 text-right">{item.percentage}%</span>
                <span className="text-sm text-[#666666] w-16 text-right">({item.count})</span>
              </div>
            ))}
          </div>
        </Card>

        {/* NPS Breakdown */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#27AE60]" />
            NPS Breakdown
          </h3>
          <div className="flex justify-center mb-4">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="70" fill="none" stroke="#E0E0E0" strokeWidth="12" />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#27AE60"
                  strokeWidth="12"
                  strokeDasharray={`${npsBreakdown.promoters * 4.4} 440`}
                  strokeDashoffset="0"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#F39C12"
                  strokeWidth="12"
                  strokeDasharray={`${npsBreakdown.passives * 4.4} 440`}
                  strokeDashoffset={`-${npsBreakdown.promoters * 4.4}`}
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  fill="none"
                  stroke="#E74C3C"
                  strokeWidth="12"
                  strokeDasharray={`${npsBreakdown.detractors * 4.4} 440`}
                  strokeDashoffset={`-${(npsBreakdown.promoters + npsBreakdown.passives) * 4.4}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-[#27AE60]">+45</p>
                  <p className="text-sm text-[#666666]">NPS</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-[#27AE60]/10 rounded">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#27AE60] rounded-full" />
                <span className="text-sm">Promoters (9-10)</span>
              </div>
              <span className="font-semibold">{npsBreakdown.promoters}%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-[#F39C12]/10 rounded">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#F39C12] rounded-full" />
                <span className="text-sm">Passives (7-8)</span>
              </div>
              <span className="font-semibold">{npsBreakdown.passives}%</span>
            </div>
            <div className="flex items-center justify-between p-2 bg-[#E74C3C]/10 rounded">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#E74C3C] rounded-full" />
                <span className="text-sm">Detractors (0-6)</span>
              </div>
              <span className="font-semibold">{npsBreakdown.detractors}%</span>
            </div>
          </div>
        </Card>

        {/* Agent Performance */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#3498DB]" />
            Agent Performance
          </h3>
          <div className="space-y-3">
            {agentPerformance.map((agent, index) => (
              <div key={agent.name} className="p-3 bg-[#F5F5F5] rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#000000] text-[#FFFF00] flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="font-semibold">{agent.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#F39C12] text-[#F39C12]" />
                    <span className="font-bold">{agent.avgCsat}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-[#666666]">
                  <span>{agent.totalReviews} reviews</span>
                  <span>NPS: +{agent.nps}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Feedback */}
      <Card>
        <div className="p-4 border-b border-[#DDDDDD] flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Recent Feedback</h3>
            <p className="text-sm text-[#666666]">ความคิดเห็นล่าสุดจากลูกค้า</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5]">
              <tr className="text-left text-sm text-[#666666]">
                <th className="px-6 py-3 font-semibold">Customer</th>
                <th className="px-6 py-3 font-semibold">Type</th>
                <th className="px-6 py-3 font-semibold">Rating</th>
                <th className="px-6 py-3 font-semibold">Comment</th>
                <th className="px-6 py-3 font-semibold">Agent</th>
                <th className="px-6 py-3 font-semibold">Ticket</th>
                <th className="px-6 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentFeedback.map((feedback) => (
                <tr key={feedback.id} className="border-t border-[#EEEEEE] hover:bg-[#F5F5F5]">
                  <td className="px-6 py-4 font-semibold">{feedback.customer}</td>
                  <td className="px-6 py-4">
                    <Badge
                      className={feedback.type === "CSAT" ? "bg-[#F39C12] text-white" : "bg-[#3498DB] text-white"}
                    >
                      {feedback.type}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {feedback.type === "CSAT" ? (
                        <>
                          {getRatingIcon(feedback.rating)}
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < feedback.rating
                                    ? "fill-[#F39C12] text-[#F39C12]"
                                    : "fill-[#E0E0E0] text-[#E0E0E0]"
                                }`}
                              />
                            ))}
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="text-lg font-bold">{feedback.rating}</span>
                          {feedback.npsCategory && (
                            <Badge className={getNPSColor(feedback.npsCategory)}>{feedback.npsCategory}</Badge>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="text-sm text-[#666666] line-clamp-2">{feedback.comment}</p>
                  </td>
                  <td className="px-6 py-4">{feedback.agent}</td>
                  <td className="px-6 py-4">
                    <span className="text-[#3498DB] font-semibold">{feedback.ticketId}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#666666]">{feedback.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
