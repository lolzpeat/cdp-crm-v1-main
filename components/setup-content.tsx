"use client"

import type React from "react"

import { useState } from "react"
import {
  Building2,
  Mail,
  Phone,
  Globe,
  MessageSquare,
  Facebook,
  Instagram,
  Key,
  Eye,
  EyeOff,
  Copy,
  Database,
  ArrowRight,
  Plus,
  Edit2,
  Trash2,
  Save,
  Users,
  Shield,
  UserPlus,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type ChannelConnection = {
  id: string
  name: string
  icon: React.ElementType
  connected: boolean
  status: "active" | "inactive" | "error"
}

type CustomField = {
  id: string
  fieldName: string
  fieldType: string
  required: boolean
}

type User = {
  id: string
  name: string
  email: string
  role: string
  status: "active" | "inactive"
}

export default function SetupContent() {
  const [showApiKey, setShowApiKey] = useState(false)
  const [showWebhookSecret, setShowWebhookSecret] = useState(false)
  const [customFields, setCustomFields] = useState<CustomField[]>([
    { id: "1", fieldName: "customer_tier", fieldType: "text", required: false },
    { id: "2", fieldName: "preferred_contact_time", fieldType: "datetime", required: false },
    { id: "3", fieldName: "loyalty_points", fieldType: "number", required: false },
  ])
  const [newField, setNewField] = useState({ fieldName: "", fieldType: "text", required: false })

  const channels: ChannelConnection[] = [
    { id: "1", name: "LINE Official Account", icon: MessageSquare, connected: true, status: "active" },
    { id: "2", name: "Facebook Messenger", icon: Facebook, connected: true, status: "active" },
    { id: "3", name: "Instagram DM", icon: Instagram, connected: false, status: "inactive" },
    { id: "4", name: "Email (SMTP)", icon: Mail, connected: true, status: "active" },
    { id: "5", name: "SMS Gateway", icon: Phone, connected: false, status: "inactive" },
    { id: "6", name: "Website Chat", icon: Globe, connected: true, status: "error" },
  ]

  const users: User[] = [
    { id: "1", name: "สมชาย ใจดี", email: "somchai@abc.com", role: "Admin", status: "active" },
    { id: "2", name: "สมหญิง รักดี", email: "somying@abc.com", role: "Manager", status: "active" },
    { id: "3", name: "วิชัย ทำงาน", email: "wichai@abc.com", role: "Marketer", status: "active" },
    { id: "4", name: "นภา วิเคราะห์", email: "napa@abc.com", role: "Analyst", status: "inactive" },
  ]

  const apiKey = "cdp_live_1234567890abcdefghijklmnopqrstuvwxyz"
  const webhookSecret = "whsec_1a2b3c4d5e6f7g8h9i0j"

  const addCustomField = () => {
    if (newField.fieldName) {
      setCustomFields([...customFields, { id: Date.now().toString(), ...newField }])
      setNewField({ fieldName: "", fieldType: "text", required: false })
    }
  }

  const deleteCustomField = (id: string) => {
    setCustomFields(customFields.filter((field) => field.id !== id))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#000000]">ตั้งค่าระบบ</h1>
        <p className="text-[#666666] mt-2">จัดการข้อมูลองค์กร ช่องทางการสื่อสาร และสิทธิ์การใช้งาน</p>
      </div>

      {/* Section 1: Company Profile */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
            <Building2 className="w-5 h-5 text-[#FFFF00]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#000000]">ข้อมูลองค์กร</h2>
            <p className="text-sm text-[#666666]">ข้อมูลบริษัทและการติดต่อ</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">ชื่อบริษัท</label>
            <input
              type="text"
              defaultValue="บริษัท ABC จำกัด"
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">เลขทะเบียนนิติบุคคล</label>
            <input
              type="text"
              defaultValue="0105558123456"
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">อีเมลติดต่อ</label>
            <input
              type="email"
              defaultValue="contact@abc.com"
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">เบอร์โทรศัพท์</label>
            <input
              type="tel"
              defaultValue="02-123-4567"
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-[#000000] mb-2">ที่อยู่</label>
            <textarea
              defaultValue="123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110"
              rows={3}
              className="w-full px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
            <Save className="w-4 h-4 mr-2" />
            บันทึกข้อมูล
          </Button>
        </div>
      </section>

      {/* Section 2: Channel Integration */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-[#FFFF00]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#000000]">ช่องทางการสื่อสาร</h2>
            <p className="text-sm text-[#666666]">เชื่อมต่อและจัดการช่องทางการสื่อสาร</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {channels.map((channel) => {
            const Icon = channel.icon
            return (
              <div
                key={channel.id}
                className="border border-[#E0E0E0] rounded-lg p-4 hover:border-[#FFFF00] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F5F5F5] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#000000] text-sm">{channel.name}</h3>
                      <span
                        className={`text-xs px-2 py-1 rounded-full inline-block mt-1 ${
                          channel.status === "active"
                            ? "bg-[#4CAF50] text-white"
                            : channel.status === "error"
                              ? "bg-[#E74C3C] text-white"
                              : "bg-[#999999] text-white"
                        }`}
                      >
                        {channel.status === "active"
                          ? "เชื่อมต่อแล้ว"
                          : channel.status === "error"
                            ? "ข้อผิดพลาด"
                            : "ยังไม่เชื่อมต่อ"}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className={`w-full ${channel.connected ? "border-[#E0E0E0]" : "border-[#FFFF00] bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90"}`}
                >
                  {channel.connected ? "จัดการ" : "เชื่อมต่อ"}
                </Button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Section 3: API Key & Webhook */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
            <Key className="w-5 h-5 text-[#FFFF00]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#000000]">API Key & Webhook</h2>
            <p className="text-sm text-[#666666]">จัดการ API Key และ Webhook สำหรับการเชื่อมต่อ</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* API Key */}
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">API Key</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={apiKey}
                  readOnly
                  className="w-full px-4 py-2 pr-24 border border-[#E0E0E0] rounded-lg bg-[#F5F5F5] font-mono text-sm"
                />
                <button
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-12 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#000000]"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(apiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#000000]"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <Button
                variant="outline"
                className="border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white bg-transparent"
              >
                สร้างใหม่
              </Button>
            </div>
            <p className="text-xs text-[#666666] mt-2">ใช้สำหรับเชื่อมต่อ API กับระบบภายนอก เก็บรักษาความปลอดภัย</p>
          </div>

          {/* Webhook URL */}
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">Webhook URL</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value="https://api.cdp-crm.com/webhook/abc-company"
                readOnly
                className="flex-1 px-4 py-2 border border-[#E0E0E0] rounded-lg bg-[#F5F5F5] font-mono text-sm"
              />
              <button
                onClick={() => navigator.clipboard.writeText("https://api.cdp-crm.com/webhook/abc-company")}
                className="p-2 border border-[#E0E0E0] rounded-lg hover:bg-[#F5F5F5]"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Webhook Secret */}
          <div>
            <label className="block text-sm font-semibold text-[#000000] mb-2">Webhook Secret</label>
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  type={showWebhookSecret ? "text" : "password"}
                  value={webhookSecret}
                  readOnly
                  className="w-full px-4 py-2 pr-24 border border-[#E0E0E0] rounded-lg bg-[#F5F5F5] font-mono text-sm"
                />
                <button
                  onClick={() => setShowWebhookSecret(!showWebhookSecret)}
                  className="absolute right-12 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#000000]"
                >
                  {showWebhookSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => navigator.clipboard.writeText(webhookSecret)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#000000]"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <Button
                variant="outline"
                className="border-[#E74C3C] text-[#E74C3C] hover:bg-[#E74C3C] hover:text-white bg-transparent"
              >
                สร้างใหม่
              </Button>
            </div>
            <p className="text-xs text-[#666666] mt-2">ใช้สำหรับตรวจสอบความถูกต้องของ Webhook events</p>
          </div>
        </div>
      </section>

      {/* Section 4: Data Mapping */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
            <Database className="w-5 h-5 text-[#FFFF00]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#000000]">Data Mapping</h2>
            <p className="text-sm text-[#666666]">จับคู่ฟิลด์ข้อมูลจากแหล่งข้อมูลต่างๆ</p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { source: "LINE OA", field: "user_id", target: "customer_id" },
            { source: "Facebook", field: "fb_id", target: "customer_id" },
            { source: "E-Commerce", field: "order_id", target: "transaction_id" },
            { source: "CRM", field: "contact_email", target: "email" },
            { source: "Marketing", field: "campaign_id", target: "campaign_ref" },
          ].map((mapping, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 border border-[#E0E0E0] rounded-lg hover:border-[#FFFF00] transition-colors"
            >
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#000000]">{mapping.source}</p>
                <p className="text-xs text-[#666666] font-mono">{mapping.field}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#999999]" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-[#000000]">CDP Field</p>
                <p className="text-xs text-[#666666] font-mono">{mapping.target}</p>
              </div>
              <Button variant="outline" size="sm">
                <Edit2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Button
            variant="outline"
            className="border-[#FFFF00] text-[#000000] hover:bg-[#FFFF00] hover:text-[#000000] bg-transparent"
          >
            <Plus className="w-4 h-4 mr-2" />
            เพิ่ม Data Mapping
          </Button>
        </div>
      </section>

      {/* Section 5: Custom Fields */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
            <Database className="w-5 h-5 text-[#FFFF00]" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#000000]">Custom Fields</h2>
            <p className="text-sm text-[#666666]">สร้างและจัดการฟิลด์ข้อมูลเพิ่มเติม</p>
          </div>
        </div>

        {/* Custom Fields Table */}
        <div className="overflow-x-auto mb-4">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E0E0E0]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ชื่อฟิลด์</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ชนิดข้อมูล</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">Required</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[#000000]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customFields.map((field) => (
                <tr key={field.id} className="border-b border-[#F5F5F5] hover:bg-[#F5F5F5]">
                  <td className="py-3 px-4 text-sm font-mono text-[#000000]">{field.fieldName}</td>
                  <td className="py-3 px-4 text-sm text-[#666666]">{field.fieldType}</td>
                  <td className="py-3 px-4 text-sm">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${field.required ? "bg-[#E74C3C] text-white" : "bg-[#E0E0E0] text-[#666666]"}`}
                    >
                      {field.required ? "Required" : "Optional"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteCustomField(field.id)}
                        className="text-[#E74C3C] hover:text-[#E74C3C] hover:bg-[#E74C3C]/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add New Field Form */}
        <div className="border-t border-[#E0E0E0] pt-4 mt-4">
          <h3 className="text-sm font-semibold text-[#000000] mb-3">เพิ่มฟิลด์ใหม่</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="ชื่อฟิลด์ (เช่น loyalty_tier)"
              value={newField.fieldName}
              onChange={(e) => setNewField({ ...newField, fieldName: e.target.value })}
              className="px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
            <Select
              value={newField.fieldType}
              onValueChange={(value) => setNewField({ ...newField, fieldType: value })}
            >
              <SelectTrigger className="border-[#E0E0E0]">
                <SelectValue placeholder="ชนิดข้อมูล" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="number">Number</SelectItem>
                <SelectItem value="boolean">Boolean</SelectItem>
                <SelectItem value="datetime">Date/Time</SelectItem>
                <SelectItem value="json">JSON</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={newField.required.toString()}
              onValueChange={(value) => setNewField({ ...newField, required: value === "true" })}
            >
              <SelectTrigger className="border-[#E0E0E0]">
                <SelectValue placeholder="Required" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="false">Optional</SelectItem>
                <SelectItem value="true">Required</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={addCustomField}
              className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" />
              เพิ่มฟิลด์
            </Button>
          </div>
        </div>
      </section>

      {/* Section 6: User & Role Management */}
      <section className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#000000] flex items-center justify-center">
              <Users className="w-5 h-5 text-[#FFFF00]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#000000]">จัดการผู้ใช้และสิทธิ์</h2>
              <p className="text-sm text-[#666666]">เพิ่มผู้ใช้และกำหนดบทบาท</p>
            </div>
          </div>
          <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
            <UserPlus className="w-4 h-4 mr-2" />
            เพิ่มผู้ใช้
          </Button>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E0E0E0]">
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ชื่อผู้ใช้</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">อีเมล</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">บทบาท</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">สถานะ</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-[#000000]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-[#F5F5F5] hover:bg-[#F5F5F5]">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#000000] text-[#FFFF00] flex items-center justify-center text-sm font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <span className="text-sm font-semibold text-[#000000]">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#666666]">{user.email}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#666666]" />
                      <span className="text-sm font-semibold text-[#000000]">{user.role}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === "active" ? "bg-[#4CAF50] text-white" : "bg-[#999999] text-white"
                      }`}
                    >
                      {user.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#E74C3C] hover:text-[#E74C3C] hover:bg-[#E74C3C]/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Role Permissions Summary */}
        <div className="mt-6 p-4 bg-[#F5F5F5] rounded-lg">
          <h3 className="text-sm font-semibold text-[#000000] mb-3">สิทธิ์การใช้งานตามบทบาท</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { role: "Admin", permissions: "เข้าถึงทุกฟีเจอร์" },
              { role: "Manager", permissions: "จัดการแคมเปญ, ดูรายงาน" },
              { role: "Marketer", permissions: "สร้างแคมเปญ, จัดการเนื้อหา" },
              { role: "Analyst", permissions: "ดูรายงานและวิเคราะห์" },
            ].map((item, index) => (
              <div key={index} className="bg-white p-3 rounded-lg border border-[#E0E0E0]">
                <p className="text-sm font-semibold text-[#000000] mb-1">{item.role}</p>
                <p className="text-xs text-[#666666]">{item.permissions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
