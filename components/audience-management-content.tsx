"use client"

import { useState } from "react"
import { Users, Plus, X, Play, Save, Trash2, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type RuleOperator = "เท่ากับ" | "ไม่เท่ากับ" | "มากกว่า" | "น้อยกว่า" | "มี" | "ไม่มี"
type LogicOperator = "AND" | "OR"

type Rule = {
  id: string
  field: string
  operator: RuleOperator
  value: string
}

type RuleGroup = {
  id: string
  logic: LogicOperator
  rules: Rule[]
}

const presetAudiences = [
  {
    id: "1",
    name: "ลูกค้า VIP",
    description: "ลูกค้าที่มียอดซื้อสะสม > 50,000 บาท",
    count: 1247,
    color: "#FFFF00",
  },
  {
    id: "2",
    name: "ลูกค้าใหม่",
    description: "ลูกค้าที่สมัครภายใน 30 วันที่ผ่านมา",
    count: 856,
    color: "#4CAF50",
  },
  {
    id: "3",
    name: "ลูกค้าไม่ใช้งาน",
    description: "ไม่มีการซื้อมากกว่า 90 วัน",
    count: 2134,
    color: "#F44336",
  },
  {
    id: "4",
    name: "กลุ่มที่สนใจโปรโมชัน",
    description: "เปิดอีเมลโปรโมชัน > 3 ครั้ง",
    count: 3567,
    color: "#2196F3",
  },
  {
    id: "5",
    name: "ลูกค้าจาก LINE OA",
    description: "มีการติดต่อผ่าน LINE OA",
    count: 4892,
    color: "#00B900",
  },
  {
    id: "6",
    name: "กลุ่มอายุ 25-35",
    description: "ลูกค้าในช่วงอายุ 25-35 ปี",
    count: 5621,
    color: "#FF9800",
  },
]

const fieldOptions = [
  "ยอดซื้อสะสม",
  "จำนวนการซื้อ",
  "วันที่สมัคร",
  "วันที่ซื้อล่าสุด",
  "อายุ",
  "เพศ",
  "จังหวัด",
  "ช่องทาง",
  "สถานะสมาชิก",
  "แท็ก",
]

const operatorOptions: RuleOperator[] = ["เท่ากับ", "ไม่เท่ากับ", "มากกว่า", "น้อยกว่า", "มี", "ไม่มี"]

export default function AudienceManagementContent() {
  const [audienceName, setAudienceName] = useState("")
  const [ruleGroups, setRuleGroups] = useState<RuleGroup[]>([
    {
      id: "group-1",
      logic: "AND",
      rules: [
        {
          id: "rule-1",
          field: "ยอดซื้อสะสม",
          operator: "มากกว่า",
          value: "10000",
        },
      ],
    },
  ])
  const [previewCount, setPreviewCount] = useState(12847)

  const addRuleGroup = () => {
    const newGroup: RuleGroup = {
      id: `group-${Date.now()}`,
      logic: "AND",
      rules: [
        {
          id: `rule-${Date.now()}`,
          field: "ยอดซื้อสะสม",
          operator: "เท่ากับ",
          value: "",
        },
      ],
    }
    setRuleGroups([...ruleGroups, newGroup])
  }

  const addRule = (groupId: string) => {
    setRuleGroups(
      ruleGroups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            rules: [
              ...group.rules,
              {
                id: `rule-${Date.now()}`,
                field: "ยอดซื้อสะสม",
                operator: "เท่ากับ",
                value: "",
              },
            ],
          }
        }
        return group
      }),
    )
  }

  const removeRule = (groupId: string, ruleId: string) => {
    setRuleGroups(
      ruleGroups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            rules: group.rules.filter((rule) => rule.id !== ruleId),
          }
        }
        return group
      }),
    )
  }

  const removeGroup = (groupId: string) => {
    setRuleGroups(ruleGroups.filter((group) => group.id !== groupId))
  }

  const updateRule = (groupId: string, ruleId: string, field: keyof Rule, value: string) => {
    setRuleGroups(
      ruleGroups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            rules: group.rules.map((rule) => {
              if (rule.id === ruleId) {
                return { ...rule, [field]: value }
              }
              return rule
            }),
          }
        }
        return group
      }),
    )
  }

  const toggleGroupLogic = (groupId: string) => {
    setRuleGroups(
      ruleGroups.map((group) => {
        if (group.id === groupId) {
          return {
            ...group,
            logic: group.logic === "AND" ? "OR" : "AND",
          }
        }
        return group
      }),
    )
  }

  const handlePreview = () => {
    // Mock preview calculation
    const randomCount = Math.floor(Math.random() * 20000) + 5000
    setPreviewCount(randomCount)
  }

  return (
    <div className="p-6 bg-[#F5F5F5] min-h-full">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#000000]">กลุ่มเป้าหมาย</h1>
            <p className="text-[#666666] mt-1">สร้างและจัดการกลุ่มลูกค้าเป้าหมาย</p>
          </div>
        </div>

        {/* Preset Audiences Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#000000]">กลุ่มเป้าหมายสำเร็จรูป</h2>
            <span className="text-sm text-[#666666]">{presetAudiences.length} กลุ่ม</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {presetAudiences.map((audience) => (
              <Card key={audience.id} className="p-5 bg-white border-[#E0E0E0] hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: audience.color + "20" }}
                  >
                    <Users className="w-5 h-5" style={{ color: audience.color }} />
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 px-2">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
                <h3 className="font-semibold text-[#000000] mb-1">{audience.name}</h3>
                <p className="text-sm text-[#666666] mb-3 leading-relaxed">{audience.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-[#E0E0E0]">
                  <span className="text-sm text-[#666666]">จำนวนสมาชิก</span>
                  <span className="text-lg font-bold text-[#000000]">{audience.count.toLocaleString()}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Audience Builder Section */}
        <div className="bg-white rounded-lg border border-[#E0E0E0] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-[#000000]">สร้างกลุ่มเป้าหมายใหม่</h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handlePreview}
                className="border-[#E0E0E0] hover:bg-[#F5F5F5] bg-transparent"
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                แสดงตัวอย่าง
              </Button>
            </div>
          </div>

          {/* Audience Name Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-[#000000] mb-2">ชื่อกลุ่มเป้าหมาย</label>
            <input
              type="text"
              value={audienceName}
              onChange={(e) => setAudienceName(e.target.value)}
              placeholder="ระบุชื่อกลุ่มเป้าหมาย..."
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20"
            />
          </div>

          {/* Rule Groups */}
          <div className="space-y-4">
            <label className="block text-sm font-medium text-[#000000]">เงื่อนไขการคัดเลือก</label>

            {ruleGroups.map((group, groupIndex) => (
              <div key={group.id}>
                {/* OR Separator between groups */}
                {groupIndex > 0 && (
                  <div className="flex items-center justify-center my-4">
                    <div className="flex-1 h-px bg-[#E0E0E0]" />
                    <span className="px-4 text-sm font-semibold text-[#666666] bg-[#F5F5F5] rounded-full py-1">OR</span>
                    <div className="flex-1 h-px bg-[#E0E0E0]" />
                  </div>
                )}

                <div className="border-2 border-[#E0E0E0] rounded-lg p-4 bg-[#FAFAFA]">
                  {/* Group Header */}
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => toggleGroupLogic(group.id)}
                      className="px-3 py-1 rounded-lg bg-[#FFFF00] text-[#000000] text-sm font-semibold hover:bg-[#FFFF00]/90 transition-colors"
                    >
                      {group.logic}
                    </button>
                    {ruleGroups.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeGroup(group.id)}
                        className="h-8 text-[#E74C3C] hover:text-[#C0392B] hover:bg-[#E74C3C]/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  {/* Rules */}
                  <div className="space-y-3">
                    {group.rules.map((rule, ruleIndex) => (
                      <div key={rule.id}>
                        {/* AND Separator between rules */}
                        {ruleIndex > 0 && group.logic === "AND" && (
                          <div className="flex items-center justify-center my-2">
                            <span className="px-3 py-1 text-xs font-semibold text-[#666666] bg-white rounded-full border border-[#E0E0E0]">
                              AND
                            </span>
                          </div>
                        )}
                        {ruleIndex > 0 && group.logic === "OR" && (
                          <div className="flex items-center justify-center my-2">
                            <span className="px-3 py-1 text-xs font-semibold text-[#666666] bg-white rounded-full border border-[#E0E0E0]">
                              OR
                            </span>
                          </div>
                        )}

                        {/* Rule Row */}
                        <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-[#E0E0E0]">
                          {/* Field Selector */}
                          <select
                            value={rule.field}
                            onChange={(e) => updateRule(group.id, rule.id, "field", e.target.value)}
                            className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                          >
                            {fieldOptions.map((field) => (
                              <option key={field} value={field}>
                                {field}
                              </option>
                            ))}
                          </select>

                          {/* Operator Selector */}
                          <select
                            value={rule.operator}
                            onChange={(e) => updateRule(group.id, rule.id, "operator", e.target.value)}
                            className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                          >
                            {operatorOptions.map((operator) => (
                              <option key={operator} value={operator}>
                                {operator}
                              </option>
                            ))}
                          </select>

                          {/* Value Input */}
                          <input
                            type="text"
                            value={rule.value}
                            onChange={(e) => updateRule(group.id, rule.id, "value", e.target.value)}
                            placeholder="ค่า..."
                            className="flex-1 px-3 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:border-[#FFFF00] focus:ring-2 focus:ring-[#FFFF00]/20 bg-white"
                          />

                          {/* Remove Rule Button */}
                          {group.rules.length > 1 && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeRule(group.id, rule.id)}
                              className="h-9 w-9 p-0 hover:bg-[#E74C3C]/10"
                            >
                              <X className="w-4 h-4 text-[#666666]" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Rule Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => addRule(group.id)}
                    className="mt-3 border-[#E0E0E0] hover:bg-white"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    เพิ่มเงื่อนไข
                  </Button>
                </div>
              </div>
            ))}

            {/* Add Group Button */}
            <Button
              variant="outline"
              onClick={addRuleGroup}
              className="w-full border-2 border-dashed border-[#E0E0E0] hover:border-[#FFFF00] hover:bg-[#FFFF00]/5 bg-transparent"
            >
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มกลุ่มเงื่อนไข (OR)
            </Button>
          </div>

          {/* Preview Section */}
          <div className="mt-6 p-4 bg-[#000000] text-white rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#999999] mb-1">จำนวนลูกค้าที่ตรงตามเงื่อนไข</p>
                <p className="text-3xl font-bold text-[#FFFF00]">{previewCount.toLocaleString()}</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 bg-transparent">
                  <Trash2 className="w-4 h-4 mr-2" />
                  ล้าง
                </Button>
                <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90">
                  <Save className="w-4 h-4 mr-2" />
                  บันทึกกลุ่มเป้าหมาย
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
