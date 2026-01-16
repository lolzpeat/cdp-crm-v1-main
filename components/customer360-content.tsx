"use client"

import { useState } from "react"
import {
  Search,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  Users,
  ShoppingBag,
  MessageSquare,
  Ticket,
  Activity,
  Star,
  Globe,
  Smartphone,
  Laptop,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Link2,
  GitMerge,
  Flag,
  Plus,
  FileText,
  Target,
  Shield,
  Clock,
  CreditCard,
  Heart,
  Send,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Mode = "B2B" | "B2C" | "Hybrid"
type EntityType = "Account" | "Contact" | "Consumer"
type Tab = "overview" | "timeline" | "transactions" | "engagement" | "support" | "segments" | "consent"

export default function Customer360Content({ mode = "Hybrid" }: { mode?: Mode }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedEntity, setSelectedEntity] = useState<EntityType>("Account")
  const [activeTab, setActiveTab] = useState<Tab>("overview")

  // Mock entity data
  const entityData = {
    Account: {
      name: "บริษัท เทคโนโลยีอัจฉริยะ จำกัด",
      type: "Account",
      status: "Active",
      industry: "เทคโนโลยี",
      size: "201-500 พนักงาน",
      revenue: "฿150M",
      since: "มี.ค. 2023",
      owner: "สมชาย ใจดี",
      email: "contact@smarttech.co.th",
      phone: "02-123-4567",
      website: "www.smarttech.co.th",
      address: "กรุงเทพมหานคร",
      avatar: "/generic-company-logo.png",
      identityScore: 98,
      linkedContacts: 12,
      activeDeals: 3,
      totalContracts: 8,
      lifetimeValue: 8500000,
    },
    Contact: {
      name: "คุณสมหญิง ผู้จัดการ",
      type: "Contact",
      status: "Active",
      role: "Decision Maker",
      department: "IT",
      accountName: "บริษัท เทคโนโลยีอัจฉริยะ จำกัด",
      email: "somying@smarttech.co.th",
      phone: "081-234-5678",
      position: "CTO",
      since: "มี.ค. 2023",
      avatar: "/user-avatar.jpg",
      identityScore: 95,
      engagementScore: 8.5,
      lastContact: "2 วันที่แล้ว",
    },
    Consumer: {
      name: "สมศักดิ์ ลูกค้าดี",
      type: "Consumer",
      status: "VIP",
      email: "somsak@example.com",
      phone: "089-765-4321",
      since: "ม.ค. 2024",
      age: 35,
      gender: "ชาย",
      location: "กรุงเทพมหานคร",
      avatar: "/user-avatar.jpg",
      identityScore: 92,
      devices: 3,
      totalOrders: 24,
      lifetimeValue: 125000,
      avgOrderValue: 5208,
      lastPurchase: "3 วันที่แล้ว",
    },
  }

  const currentEntity = entityData[selectedEntity]

  // Identity graph data - merged profiles
  const mergedProfiles = [
    {
      id: "1",
      source: "Website",
      email: currentEntity.email,
      confidence: 98,
      mergedDate: "15 ม.ค. 2025",
    },
    {
      id: "2",
      source: "LINE OA",
      phone: currentEntity.phone,
      confidence: 95,
      mergedDate: "10 ม.ค. 2025",
    },
    {
      id: "3",
      source: "Facebook",
      identifier: "@smarttech_fb",
      confidence: 88,
      mergedDate: "5 ม.ค. 2025",
    },
  ]

  // Timeline events
  const timelineEvents = [
    {
      id: "1",
      type: "email",
      title: "เปิดอีเมลแคมเปญ",
      description: "Product Launch Q1 2025",
      timestamp: "2 ชั่วโมงที่แล้ว",
      icon: Mail,
      color: "#007AFF",
    },
    {
      id: "2",
      type: "purchase",
      title: selectedEntity === "Account" ? "ซื้อสินค้า Enterprise" : "ซื้อสินค้า",
      description: selectedEntity === "Account" ? "Deal #2025-001 - ฿2.5M" : "Order #ORD-2025-0234 - ฿8,500",
      timestamp: "3 วันที่แล้ว",
      icon: ShoppingBag,
      color: "#34C759",
    },
    {
      id: "3",
      type: "meeting",
      title: selectedEntity === "Contact" ? "ประชุมกับทีมขาย" : "โทรสอบถาม",
      description: "หารือแผนการใช้งานในปีหน้า",
      timestamp: "1 สัปดาห์ที่แล้ว",
      icon: Users,
      color: "#FF9500",
    },
    {
      id: "4",
      type: "support",
      title: "เปิดตั๋วซัพพอร์ต",
      description: "Ticket #TK-2025-0045 - แก้ไขปัญหาระบบ",
      timestamp: "2 สัปดาห์ที่แล้ว",
      icon: Ticket,
      color: "#FF3B30",
    },
  ]

  // Tabs configuration
  const tabs = [
    { id: "overview" as Tab, label: "ภาพรวม", icon: Activity },
    { id: "timeline" as Tab, label: "ไทม์ไลน์", icon: Clock },
    { id: "transactions" as Tab, label: "ธุรกรรม", icon: CreditCard },
    { id: "engagement" as Tab, label: "การมีส่วนร่วม", icon: Heart },
    { id: "support" as Tab, label: "การสนับสนุน", icon: Ticket },
    { id: "segments" as Tab, label: "กลุ่มเป้าหมาย", icon: Target },
    { id: "consent" as Tab, label: "ความยินยอม", icon: Shield },
  ]

  return (
    <div className="h-full flex flex-col bg-[#F5F5F5]">
      {/* Search Bar */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-4xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาด้วย บริษัท / ชื่อ / อีเมล / โทรศัพท์ / Device ID..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00] focus:border-transparent text-sm"
            />
          </div>
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setSelectedEntity("Account")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedEntity === "Account"
                  ? "bg-[#FFFF00] text-[#000000]"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Building2 className="w-3 h-3 inline mr-1" />
              Account (B2B)
            </button>
            <button
              onClick={() => setSelectedEntity("Contact")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedEntity === "Contact"
                  ? "bg-[#FFFF00] text-[#000000]"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <User className="w-3 h-3 inline mr-1" />
              Contact (B2B)
            </button>
            <button
              onClick={() => setSelectedEntity("Consumer")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                selectedEntity === "Consumer"
                  ? "bg-[#FFFF00] text-[#000000]"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <User className="w-3 h-3 inline mr-1" />
              Consumer (B2C)
            </button>
          </div>
        </div>
      </div>

      {/* Split View Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Entity Summary + Identity Graph */}
        <div className="w-96 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
          {/* Entity Summary Card */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={currentEntity.avatar || "/placeholder.svg"} alt={currentEntity.name} />
                <AvatarFallback className="bg-[#FFFF00] text-[#000000] text-xl font-bold">
                  {currentEntity.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-[#000000] truncate">{currentEntity.name}</h2>
                <p className="text-xs text-gray-600 mt-1">
                  {selectedEntity === "Account" && (
                    <>
                      <Building2 className="w-3 h-3 inline mr-1" />
                      Account
                    </>
                  )}
                  {selectedEntity === "Contact" && (
                    <>
                      <User className="w-3 h-3 inline mr-1" />
                      Contact
                    </>
                  )}
                  {selectedEntity === "Consumer" && (
                    <>
                      <User className="w-3 h-3 inline mr-1" />
                      Consumer
                    </>
                  )}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge className="bg-green-100 text-green-800">{currentEntity.status}</Badge>
                  {selectedEntity === "Consumer" && <Badge className="bg-[#000000] text-[#FFFF00]">VIP</Badge>}
                </div>
              </div>
            </div>

            {/* Key Info */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">{currentEntity.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">{currentEntity.phone}</span>
              </div>
              {selectedEntity === "Account" && (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.website}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.size}</span>
                  </div>
                </>
              )}
              {selectedEntity === "Contact" && (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.position}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.accountName}</span>
                  </div>
                </>
              )}
              {selectedEntity === "Consumer" && (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">{currentEntity.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">
                      {currentEntity.age} ปี • {currentEntity.gender}
                    </span>
                  </div>
                </>
              )}
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-700">ลูกค้าตั้งแต่ {currentEntity.since}</span>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-200">
              {selectedEntity === "Account" && (
                <>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Lifetime Value</p>
                    <p className="text-sm font-bold text-[#000000]">
                      ฿{(currentEntity.lifetimeValue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Active Deals</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.activeDeals}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Contacts</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.linkedContacts}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Contracts</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.totalContracts}</p>
                  </div>
                </>
              )}
              {selectedEntity === "Contact" && (
                <>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Role</p>
                    <p className="text-xs font-bold text-[#000000]">{currentEntity.role}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Engagement</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.engagementScore}/10</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg col-span-2">
                    <p className="text-xs text-gray-600 mb-1">Last Contact</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.lastContact}</p>
                  </div>
                </>
              )}
              {selectedEntity === "Consumer" && (
                <>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">LTV</p>
                    <p className="text-sm font-bold text-[#000000]">
                      ฿{(currentEntity.lifetimeValue / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Orders</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.totalOrders}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Avg Order</p>
                    <p className="text-sm font-bold text-[#000000]">
                      ฿{(currentEntity.avgOrderValue / 1000).toFixed(1)}K
                    </p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Devices</p>
                    <p className="text-sm font-bold text-[#000000]">{currentEntity.devices}</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Identity Resolution Widget */}
          <div className="p-6 border-b border-gray-200 bg-[#000000]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-white">Identity Resolution</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FFFF00] rounded-full animate-pulse" />
                <span className="text-xs text-[#FFFF00] font-semibold">{currentEntity.identityScore}% Confidence</span>
              </div>
            </div>

            <div className="space-y-3">
              {mergedProfiles.map((profile) => (
                <div key={profile.id} className="p-3 bg-[#1a1a1a] rounded-lg border border-[#333333]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Link2 className="w-4 h-4 text-[#FFFF00]" />
                      <span className="text-xs font-semibold text-white">{profile.source}</span>
                    </div>
                    <Badge
                      className={`text-xs ${
                        profile.confidence >= 95
                          ? "bg-green-100 text-green-800"
                          : profile.confidence >= 85
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-orange-100 text-orange-800"
                      }`}
                    >
                      {profile.confidence}%
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-400">{profile.email || profile.phone || profile.identifier}</p>
                  <p className="text-xs text-gray-500 mt-1">Merged: {profile.mergedDate}</p>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 px-3 py-2 bg-[#FFFF00] text-[#000000] rounded-lg text-xs font-semibold hover:bg-[#FFFF00]/90 transition-colors flex items-center justify-center gap-2">
                <GitMerge className="w-3 h-3" />
                Merge
              </button>
              <button className="px-3 py-2 bg-[#1a1a1a] text-white rounded-lg text-xs font-semibold hover:bg-[#2a2a2a] transition-colors border border-[#333333]">
                <XCircle className="w-3 h-3 inline mr-1" />
                Split
              </button>
              <button className="px-3 py-2 bg-[#1a1a1a] text-white rounded-lg text-xs font-semibold hover:bg-[#2a2a2a] transition-colors border border-[#333333]">
                <Flag className="w-3 h-3 inline mr-1" />
                Flag
              </button>
            </div>
          </div>

          {/* Identity Graph Visualization */}
          <div className="p-6">
            <h3 className="text-sm font-bold text-[#000000] mb-4">Identity Graph</h3>
            <div className="relative">
              <div className="flex flex-col items-center">
                {/* Center node */}
                <div className="w-16 h-16 bg-[#FFFF00] rounded-full flex items-center justify-center border-4 border-[#000000] relative z-10">
                  {selectedEntity === "Account" ? (
                    <Building2 className="w-8 h-8 text-[#000000]" />
                  ) : (
                    <User className="w-8 h-8 text-[#000000]" />
                  )}
                </div>

                {/* Connected nodes */}
                <div className="grid grid-cols-3 gap-4 mt-6">
                  {[
                    { icon: Mail, label: "Email", color: "#007AFF" },
                    { icon: Phone, label: "Phone", color: "#34C759" },
                    { icon: Laptop, label: "Web", color: "#5856D6" },
                    { icon: Smartphone, label: "Mobile", color: "#FF9500" },
                    { icon: MessageSquare, label: "LINE", color: "#00B900" },
                    { icon: Globe, label: "Social", color: "#FF3B30" },
                  ].map((node, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${node.color}20` }}
                      >
                        <node.icon className="w-5 h-5" style={{ color: node.color }} />
                      </div>
                      <span className="text-xs text-gray-600 mt-1">{node.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Tabbed Details */}
        <div className="flex-1 flex flex-col bg-white overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-gray-200 overflow-x-auto">
            <div className="flex">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors relative whitespace-nowrap ${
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
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-[#000000] mb-4">
                    {selectedEntity === "Account"
                      ? "Account Overview"
                      : selectedEntity === "Contact"
                        ? "Contact Overview"
                        : "Consumer Overview"}
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedEntity === "Account" && (
                      <>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Annual Revenue</p>
                          <p className="text-2xl font-bold text-[#000000]">{currentEntity.revenue}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Active Deals</p>
                          <p className="text-2xl font-bold text-[#000000]">{currentEntity.activeDeals}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Account Health</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div className="bg-green-500 h-2 rounded-full" style={{ width: "85%" }} />
                            </div>
                            <span className="text-sm font-bold text-[#000000]">85%</span>
                          </div>
                        </div>
                      </>
                    )}
                    {selectedEntity === "Contact" && (
                      <>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Decision Authority</p>
                          <Badge className="bg-[#FFFF00] text-[#000000] mt-1">{currentEntity.role}</Badge>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Engagement Score</p>
                          <p className="text-2xl font-bold text-[#000000]">{currentEntity.engagementScore}/10</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Response Rate</p>
                          <p className="text-2xl font-bold text-[#000000]">92%</p>
                        </div>
                      </>
                    )}
                    {selectedEntity === "Consumer" && (
                      <>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Lifetime Value</p>
                          <p className="text-2xl font-bold text-[#000000]">
                            ฿{(currentEntity.lifetimeValue / 1000).toFixed(0)}K
                          </p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Total Orders</p>
                          <p className="text-2xl font-bold text-[#000000]">{currentEntity.totalOrders}</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">Customer Score</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {selectedEntity === "Account" && (
                  <div>
                    <h4 className="text-md font-bold text-[#000000] mb-3">
                      Linked Contacts ({currentEntity.linkedContacts})
                    </h4>
                    <div className="space-y-2">
                      {[
                        { name: "คุณสมหญิง ผู้จัดการ", role: "Decision Maker", dept: "IT" },
                        { name: "คุณสมชาย ทีมงาน", role: "Influencer", dept: "Operations" },
                        { name: "คุณสมศรี ผู้ใช้", role: "User", dept: "Marketing" },
                      ].map((contact, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-[#FFFF00] text-[#000000] text-xs">
                                {contact.name.charAt(2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-semibold text-[#000000]">{contact.name}</p>
                              <p className="text-xs text-gray-600">{contact.dept}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {contact.role}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === "timeline" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">Activity Timeline</h3>
                <div className="space-y-4">
                  {timelineEvents.map((event) => {
                    const Icon = event.icon
                    return (
                      <div key={event.id} className="flex gap-4">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${event.color}20` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: event.color }} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-[#000000]">{event.title}</p>
                          <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                          <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {event.timestamp}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {activeTab === "transactions" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">
                  {selectedEntity === "Account" ? "Deals & Contracts" : "Transaction History"}
                </h3>
                <div className="space-y-3">
                  {[
                    {
                      id: "1",
                      name: selectedEntity === "Account" ? "Deal #2025-001" : "Order #ORD-2025-0234",
                      amount: selectedEntity === "Account" ? 2500000 : 8500,
                      date: "20 ม.ค. 2025",
                      status: "completed",
                    },
                    {
                      id: "2",
                      name: selectedEntity === "Account" ? "Contract Renewal" : "Order #ORD-2025-0198",
                      amount: selectedEntity === "Account" ? 1800000 : 5200,
                      date: "8 ม.ค. 2025",
                      status: "pending",
                    },
                  ].map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-semibold text-[#000000]">{transaction.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#000000]">฿{transaction.amount.toLocaleString()}</p>
                        <Badge
                          className={`mt-1 ${
                            transaction.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {transaction.status === "completed" ? "สำเร็จ" : "รอดำเนินการ"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "engagement" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">Engagement Metrics</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Email Open Rate</p>
                    <p className="text-2xl font-bold text-[#000000]">68%</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Click Rate</p>
                    <p className="text-2xl font-bold text-[#000000]">24%</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Website Visits</p>
                    <p className="text-2xl font-bold text-[#000000]">142</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Last Activity</p>
                    <p className="text-sm font-bold text-[#000000]">2 ชั่วโมงที่แล้ว</p>
                  </div>
                </div>

                <h4 className="text-md font-bold text-[#000000] mb-3">Recent Campaigns</h4>
                <div className="space-y-2">
                  {[
                    { name: "Product Launch Q1 2025", status: "opened", date: "2 ชั่วโมงที่แล้ว" },
                    { name: "Year End Sale", status: "clicked", date: "3 วันที่แล้ว" },
                  ].map((campaign, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-sm font-semibold text-[#000000]">{campaign.name}</p>
                        <p className="text-xs text-gray-600 mt-1">{campaign.date}</p>
                      </div>
                      <Badge
                        className={
                          campaign.status === "clicked" ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800"
                        }
                      >
                        {campaign.status === "clicked" ? "Clicked" : "Opened"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "support" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">Support History</h3>
                <div className="space-y-3">
                  {[
                    {
                      id: "TK-2025-0045",
                      title: "ปัญหาการเข้าสู่ระบบ",
                      status: "resolved",
                      date: "2 สัปดาห์ที่แล้ว",
                      priority: "high",
                    },
                    {
                      id: "TK-2024-0932",
                      title: "สอบถามฟีเจอร์ใหม่",
                      status: "open",
                      date: "1 เดือนที่แล้ว",
                      priority: "medium",
                    },
                  ].map((ticket) => (
                    <div key={ticket.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-sm font-semibold text-[#000000]">{ticket.id}</p>
                          <p className="text-sm text-gray-700 mt-1">{ticket.title}</p>
                          <p className="text-xs text-gray-600 mt-2">{ticket.date}</p>
                        </div>
                        <div className="flex flex-col gap-2 items-end">
                          <Badge
                            className={
                              ticket.status === "resolved"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {ticket.status === "resolved" ? "แก้ไขแล้ว" : "รอดำเนินการ"}
                          </Badge>
                          <Badge
                            variant="secondary"
                            className={
                              ticket.priority === "high" ? "bg-red-100 text-red-800" : "bg-orange-100 text-orange-800"
                            }
                          >
                            {ticket.priority === "high" ? "สำคัญมาก" : "ปานกลาง"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "segments" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">Audience Segments</h3>
                <div className="space-y-2">
                  {[
                    { name: "VIP Customers", members: 1234, status: "active" },
                    { name: "High Value Accounts", members: 567, status: "active" },
                    { name: "At Risk Customers", members: 89, status: "monitored" },
                  ].map((segment, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#FFFF00] rounded-lg flex items-center justify-center">
                          <Target className="w-5 h-5 text-[#000000]" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#000000]">{segment.name}</p>
                          <p className="text-xs text-gray-600 mt-1">{segment.members.toLocaleString()} members</p>
                        </div>
                      </div>
                      <Badge
                        className={
                          segment.status === "active" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"
                        }
                      >
                        {segment.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "consent" && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">Privacy & Consent</h3>
                <div className="space-y-4">
                  {[
                    {
                      type: "Email Marketing",
                      status: "granted",
                      date: "15 ม.ค. 2025",
                      icon: Mail,
                    },
                    {
                      type: "SMS Marketing",
                      status: "granted",
                      date: "15 ม.ค. 2025",
                      icon: MessageSquare,
                    },
                    {
                      type: "Data Sharing",
                      status: "denied",
                      date: "15 ม.ค. 2025",
                      icon: Shield,
                    },
                  ].map((consent, i) => {
                    const Icon = consent.icon
                    return (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#000000]">{consent.type}</p>
                            <p className="text-xs text-gray-600 mt-1">Updated: {consent.date}</p>
                          </div>
                        </div>
                        {consent.status === "granted" ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-blue-900">PDPA Compliance</p>
                      <p className="text-xs text-blue-800 mt-1">
                        ลูกค้าได้ให้ความยินยอมตามกฎหมาย PDPA ครบถ้วนแล้ว สามารถติดต่อทางอีเมลและ SMS ได้
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="bg-[#000000] border-t border-[#333333] px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Quick Actions:</span>
          </div>
          <div className="flex items-center gap-3">
            {(selectedEntity === "Account" || selectedEntity === "Contact") && (
              <button className="px-4 py-2 bg-[#FFFF00] text-[#000000] rounded-lg font-semibold hover:bg-[#FFFF00]/90 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create Deal
              </button>
            )}
            {selectedEntity === "Consumer" && (
              <button className="px-4 py-2 bg-[#FFFF00] text-[#000000] rounded-lg font-semibold hover:bg-[#FFFF00]/90 transition-colors flex items-center gap-2">
                <Send className="w-4 h-4" />
                Create Campaign
              </button>
            )}
            <button className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg font-semibold hover:bg-[#2a2a2a] transition-colors border border-[#333333] flex items-center gap-2">
              <Ticket className="w-4 h-4" />
              Create Ticket
            </button>
            <button className="px-4 py-2 bg-[#1a1a1a] text-white rounded-lg font-semibold hover:bg-[#2a2a2a] transition-colors border border-[#333333] flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Add Note
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
