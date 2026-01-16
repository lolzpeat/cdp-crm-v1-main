"use client"

import { BarChart3, TrendingUp, Users, UserX, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const analyticsCards = [
  {
    id: "campaign",
    title: "Campaign Performance",
    titleTh: "ประสิทธิภาพแคมเปญ",
    description: "Track campaign metrics, ROI, and engagement rates across all channels",
    descriptionTh: "ติดตามตัวชี้วัดแคมเปญ ROI และอัตราการมีส่วนร่วมในทุกช่องทาง",
    icon: BarChart3,
    features: ["Multi-channel analytics", "Real-time tracking", "Custom date ranges", "Export reports"],
    featuresTh: ["วิเคราะห์หลายช่องทาง", "ติดตามแบบเรียลไทม์", "กำหนดช่วงวันเอง", "ส่งออกรายงาน"],
  },
  {
    id: "attribution",
    title: "Attribution",
    titleTh: "การระบุแหล่งที่มา",
    description: "Understand customer journey and touchpoint contribution to conversions",
    descriptionTh: "เข้าใจการเดินทางของลูกค้าและจุดสัมผัสที่มีส่วนช่วยในการแปลง",
    icon: TrendingUp,
    features: ["First-touch attribution", "Last-touch attribution", "Multi-touch models", "Channel impact"],
    featuresTh: ["แหล่งแรกสัมผัส", "แหล่งสุดท้ายสัมผัส", "โมเดลหลายจุด", "ผลกระทบของช่องทาง"],
  },
  {
    id: "clv",
    title: "Customer Lifetime Value",
    titleTh: "มูลค่าตลอดชีวิตลูกค้า (CLV)",
    description: "Analyze and predict customer lifetime value segments",
    descriptionTh: "วิเคราะห์และคาดการณ์มูลค่าตลอดชีวิตของลูกค้า",
    icon: Users,
    features: ["CLV calculation", "Cohort analysis", "Predictive modeling", "Segment comparison"],
    featuresTh: ["คำนวณ CLV", "วิเคราะห์กลุ่มอายุ", "โมเดลคาดการณ์", "เปรียบเทียบกลุ่ม"],
  },
  {
    id: "churn",
    title: "Churn Analysis",
    titleTh: "การวิเคราะห์การสูญเสียลูกค้า",
    description: "Identify at-risk customers and analyze churn patterns",
    descriptionTh: "ระบุลูกค้าที่มีความเสี่ยงและวิเคราะห์รูปแบบการสูญเสีย",
    icon: UserX,
    features: ["Churn rate tracking", "Risk scoring", "Retention analysis", "Win-back strategies"],
    featuresTh: ["ติดตามอัตราสูญเสีย", "คะแนนความเสี่ยง", "วิเคราะห์การรักษา", "กลยุทธ์ดึงกลับ"],
  },
]

export default function AnalyticsPlaceholder() {
  return (
    <div className="p-6 space-y-6">
      {/* Header with Phase Badge */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">วิเคราะห์และรายงาน</h1>
          <p className="text-[#666666] mt-1">Analytics & Reporting Dashboard</p>
        </div>
        <div className="bg-[#000000] text-[#FFFF00] px-6 py-3 rounded-lg flex items-center gap-2">
          <Lock className="w-5 h-5" />
          <span className="font-semibold">Phase 2</span>
        </div>
      </div>

      {/* Coming Soon Banner */}
      <div className="bg-gradient-to-r from-[#000000] to-[#333333] text-white p-8 rounded-lg">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold mb-3">เร็วๆ นี้</h2>
          <p className="text-[#CCCCCC] text-lg leading-relaxed">
            ระบบวิเคราะห์และรายงานขั้นสูงกำลังจะมาในเร็วๆ นี้ ให้คุณสามารถติดตามและวิเคราะห์ข้อมูลลูกค้าได้อย่างละเอียด
            พร้อมด้วยรายงานที่ครบถ้วนและการคาดการณ์ที่แม่นยำ
          </p>
          <p className="text-[#FFFF00] mt-4 font-semibold">
            Advanced analytics and reporting features coming soon with detailed insights and predictive capabilities.
          </p>
        </div>
      </div>

      {/* Analytics Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analyticsCards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.id} className="border-2 border-[#E0E0E0] hover:border-[#FFFF00] transition-colors relative">
              {/* Phase 2 Overlay */}
              <div className="absolute top-4 right-4">
                <div className="bg-[#000000] text-[#FFFF00] px-3 py-1 rounded text-xs font-semibold flex items-center gap-1">
                  <Lock className="w-3 h-3" />
                  <span>Phase 2</span>
                </div>
              </div>

              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-[#000000] p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-[#FFFF00]" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl text-[#000000] mb-1">{card.titleTh}</CardTitle>
                    <CardDescription className="text-sm text-[#666666]">{card.title}</CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-[#666666] leading-relaxed">{card.descriptionTh}</p>
                <p className="text-sm text-[#999999] italic">{card.description}</p>

                {/* Features List */}
                <div className="pt-4 border-t border-[#E0E0E0]">
                  <h4 className="text-sm font-semibold text-[#000000] mb-3">คุณสมบัติที่จะมา:</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {card.featuresTh.map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#FFFF00] mt-2 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-[#666666]">{feature}</p>
                          <p className="text-xs text-[#999999]">{card.features[index]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Bottom Info Section */}
      <div className="bg-white border-2 border-[#E0E0E0] p-6 rounded-lg">
        <div className="flex items-start gap-4">
          <div className="bg-[#FFFF00] p-3 rounded-lg">
            <BarChart3 className="w-6 h-6 text-[#000000]" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-[#000000] mb-2">ต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Phase 2?</h3>
            <p className="text-[#666666] mb-4">
              ติดต่อทีมงานของเราเพื่อรับข้อมูลเพิ่มเติมเกี่ยวกับคุณสมบัติการวิเคราะห์ขั้นสูงและกำหนดการเปิดตัว
            </p>
            <button className="bg-[#000000] text-[#FFFF00] px-6 py-2 rounded-lg font-semibold hover:bg-[#1a1a1a] transition-colors">
              ติดต่อเรา
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
