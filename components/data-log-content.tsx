"use client"

import type React from "react"

import { useState } from "react"
import {
  Database,
  Code,
  Upload,
  AlertCircle,
  Search,
  Filter,
  Calendar,
  Facebook,
  Instagram,
  Mail,
  MessageSquare,
  Globe,
  ShoppingCart,
  Smartphone,
  FileSpreadsheet,
  Cloud,
  Link2,
} from "lucide-react"

type TabId = "data-log" | "api-log" | "import-log" | "error-log"

type Tab = {
  id: TabId
  label: string
  icon: React.ElementType
}

const tabs: Tab[] = [
  { id: "data-log", label: "บันทึกข้อมูล", icon: Database },
  { id: "api-log", label: "บันทึก API", icon: Code },
  { id: "import-log", label: "บันทึกการนำเข้า", icon: Upload },
  { id: "error-log", label: "บันทึกข้อผิดพลาด", icon: AlertCircle },
]

// Mock data for Data Log
const dataLogEntries = [
  {
    id: "DL-001",
    timestamp: "2024-01-15 14:32:15",
    source: "Facebook Ads",
    eventType: "การเข้าชมหน้าเว็บ",
    customer: "สมชาย ใจดี",
    status: "success",
    records: 1,
  },
  {
    id: "DL-002",
    timestamp: "2024-01-15 14:30:42",
    source: "E-commerce",
    eventType: "การซื้อสินค้า",
    customer: "สมหญิง รักดี",
    status: "success",
    records: 1,
  },
  {
    id: "DL-003",
    timestamp: "2024-01-15 14:28:19",
    source: "LINE OA",
    eventType: "ข้อความ",
    customer: "สมศักดิ์ มั่นคง",
    status: "success",
    records: 1,
  },
  {
    id: "DL-004",
    timestamp: "2024-01-15 14:25:33",
    source: "Email Campaign",
    eventType: "เปิดอีเมล",
    customer: "สมพร สว่างดี",
    status: "success",
    records: 1,
  },
  {
    id: "DL-005",
    timestamp: "2024-01-15 14:22:11",
    source: "Mobile App",
    eventType: "เข้าสู่ระบบ",
    customer: "สมใจ ยิ้มแย้ม",
    status: "success",
    records: 1,
  },
]

// Mock data for API Log
const apiLogEntries = [
  {
    id: "API-001",
    timestamp: "2024-01-15 14:35:22",
    endpoint: "/api/v1/customers",
    method: "POST",
    status: "success",
    responseTime: "124ms",
    statusCode: 200,
  },
  {
    id: "API-002",
    timestamp: "2024-01-15 14:34:18",
    endpoint: "/api/v1/events",
    method: "POST",
    status: "success",
    responseTime: "89ms",
    statusCode: 200,
  },
  {
    id: "API-003",
    timestamp: "2024-01-15 14:33:45",
    endpoint: "/api/v1/campaigns",
    method: "GET",
    status: "success",
    responseTime: "156ms",
    statusCode: 200,
  },
  {
    id: "API-004",
    timestamp: "2024-01-15 14:32:09",
    endpoint: "/api/v1/customers/search",
    method: "GET",
    status: "warning",
    responseTime: "2,340ms",
    statusCode: 200,
  },
  {
    id: "API-005",
    timestamp: "2024-01-15 14:30:55",
    endpoint: "/api/v1/segments",
    method: "PUT",
    status: "error",
    responseTime: "5,120ms",
    statusCode: 500,
  },
]

// Mock data for Import Log
const importLogEntries = [
  {
    id: "IMP-001",
    timestamp: "2024-01-15 14:00:00",
    fileName: "customers_jan_2024.csv",
    source: "CSV Upload",
    status: "success",
    totalRows: 15420,
    successRows: 15420,
    failedRows: 0,
  },
  {
    id: "IMP-002",
    timestamp: "2024-01-15 13:30:00",
    fileName: "transactions_december.xlsx",
    source: "Excel Import",
    status: "warning",
    totalRows: 8932,
    successRows: 8845,
    failedRows: 87,
  },
  {
    id: "IMP-003",
    timestamp: "2024-01-15 12:00:00",
    fileName: "leads_q1.csv",
    source: "CSV Upload",
    status: "success",
    totalRows: 3250,
    successRows: 3250,
    failedRows: 0,
  },
  {
    id: "IMP-004",
    timestamp: "2024-01-15 10:30:00",
    fileName: "contacts_external.json",
    source: "API Import",
    status: "error",
    totalRows: 1200,
    successRows: 450,
    failedRows: 750,
  },
  {
    id: "IMP-005",
    timestamp: "2024-01-15 09:00:00",
    fileName: "events_tracking.csv",
    source: "Batch Upload",
    status: "success",
    totalRows: 25680,
    successRows: 25680,
    failedRows: 0,
  },
]

// Mock data for Error/Validation Log
const errorLogEntries = [
  {
    id: "ERR-001",
    timestamp: "2024-01-15 14:32:09",
    source: "API /segments",
    errorType: "Server Error",
    message: "Database connection timeout",
    severity: "error",
    affected: 1,
  },
  {
    id: "ERR-002",
    timestamp: "2024-01-15 14:20:15",
    source: "Import CSV",
    errorType: "Validation Error",
    message: "Invalid email format in row 145",
    severity: "warning",
    affected: 87,
  },
  {
    id: "ERR-003",
    timestamp: "2024-01-15 14:15:33",
    source: "API /customers",
    errorType: "Validation Error",
    message: "Missing required field: phone_number",
    severity: "warning",
    affected: 3,
  },
  {
    id: "ERR-004",
    timestamp: "2024-01-15 14:10:22",
    source: "Facebook Integration",
    errorType: "Authentication Error",
    message: "Access token expired",
    severity: "error",
    affected: 12,
  },
  {
    id: "ERR-005",
    timestamp: "2024-01-15 14:05:11",
    source: "LINE OA Webhook",
    errorType: "Network Error",
    message: "Failed to reach endpoint after 3 retries",
    severity: "error",
    affected: 5,
  },
]

// Data sources
const dataSources = [
  { id: "facebook", name: "Facebook Ads", icon: Facebook, status: "active", lastSync: "5 นาทีที่แล้ว" },
  { id: "instagram", name: "Instagram", icon: Instagram, status: "active", lastSync: "10 นาทีที่แล้ว" },
  { id: "email", name: "Email Marketing", icon: Mail, status: "active", lastSync: "15 นาทีที่แล้ว" },
  { id: "line", name: "LINE OA", icon: MessageSquare, status: "active", lastSync: "2 นาทีที่แล้ว" },
  { id: "website", name: "Website", icon: Globe, status: "active", lastSync: "1 นาทีที่แล้ว" },
  { id: "ecommerce", name: "E-commerce", icon: ShoppingCart, status: "active", lastSync: "8 นาทีที่แล้ว" },
  { id: "mobile", name: "Mobile App", icon: Smartphone, status: "warning", lastSync: "2 ชั่วโมงที่แล้ว" },
  { id: "csv", name: "CSV Import", icon: FileSpreadsheet, status: "active", lastSync: "30 นาทีที่แล้ว" },
  { id: "cloud", name: "Cloud Storage", icon: Cloud, status: "inactive", lastSync: "ไม่ได้ใช้งาน" },
  { id: "api", name: "API Integration", icon: Link2, status: "active", lastSync: "3 นาทีที่แล้ว" },
]

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    success: "bg-[#2ECC71] text-white",
    warning: "bg-[#F39C12] text-white",
    error: "bg-[#E74C3C] text-white",
    info: "bg-[#3498DB] text-white",
    active: "bg-[#2ECC71] text-white",
    inactive: "bg-[#666666] text-white",
  }

  const labels = {
    success: "สำเร็จ",
    warning: "คำเตือน",
    error: "ข้อผิดพลาด",
    info: "ข้อมูล",
    active: "ใช้งาน",
    inactive: "ไม่ใช้งาน",
  }

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles] || styles.info}`}
    >
      {labels[status as keyof typeof labels] || status}
    </span>
  )
}

export default function DataLogContent() {
  const [activeTab, setActiveTab] = useState<TabId>("data-log")
  const [searchQuery, setSearchQuery] = useState("")
  const [dateFilter, setDateFilter] = useState("today")
  const [statusFilter, setStatusFilter] = useState("all")

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#000000]">บันทึกข้อมูลและการนำเข้า</h1>
          <p className="text-sm text-[#666666] mt-1">ติดตามและจัดการข้อมูลที่เข้าสู่ระบบ</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-[#E0E0E0]">
        <div className="flex border-b border-[#E0E0E0] overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#000000] border-b-2 border-[#FFFF00] bg-[#FFFEF0]"
                    : "text-[#666666] hover:text-[#000000] hover:bg-[#F5F5F5]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Filters */}
        <div className="p-4 bg-[#F5F5F5] border-b border-[#E0E0E0]">
          <div className="flex flex-wrap gap-3">
            {/* Search */}
            <div className="flex-1 min-w-[250px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#666666]" />
                <input
                  type="text"
                  placeholder="ค้นหา..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00] focus:border-transparent"
                />
              </div>
            </div>

            {/* Date Filter */}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#666666]" />
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00] focus:border-transparent bg-white"
              >
                <option value="today">วันนี้</option>
                <option value="yesterday">เมื่อวาน</option>
                <option value="week">7 วันที่แล้ว</option>
                <option value="month">30 วันที่แล้ว</option>
                <option value="all">ทั้งหมด</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#666666]" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-2 border border-[#E0E0E0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00] focus:border-transparent bg-white"
              >
                <option value="all">สถานะทั้งหมด</option>
                <option value="success">สำเร็จ</option>
                <option value="warning">คำเตือน</option>
                <option value="error">ข้อผิดพลาด</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Data Log Tab */}
          {activeTab === "data-log" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">เวลา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">แหล่งข้อมูล</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ประเภทเหตุการณ์</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ลูกค้า</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">สถานะ</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">จำนวนบันทึก</th>
                  </tr>
                </thead>
                <tbody>
                  {dataLogEntries.map((entry) => (
                    <tr key={entry.id} className="border-b border-[#E0E0E0] hover:bg-[#F5F5F5] transition-colors">
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.id}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.timestamp}</td>
                      <td className="py-3 px-4 text-sm text-[#000000]">{entry.source}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.eventType}</td>
                      <td className="py-3 px-4 text-sm text-[#000000]">{entry.customer}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={entry.status} />
                      </td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.records}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* API Log Tab */}
          {activeTab === "api-log" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">เวลา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">Endpoint</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">Method</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">สถานะ</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">เวลาตอบสนอง</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">Status Code</th>
                  </tr>
                </thead>
                <tbody>
                  {apiLogEntries.map((entry) => (
                    <tr key={entry.id} className="border-b border-[#E0E0E0] hover:bg-[#F5F5F5] transition-colors">
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.id}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.timestamp}</td>
                      <td className="py-3 px-4 text-sm text-[#000000] font-mono">{entry.endpoint}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 bg-[#000000] text-[#FFFF00] rounded text-xs font-medium">
                          {entry.method}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={entry.status} />
                      </td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.responseTime}</td>
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.statusCode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Import Log Tab */}
          {activeTab === "import-log" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">เวลา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ชื่อไฟล์</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">แหล่งที่มา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">สถานะ</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ทั้งหมด</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">สำเร็จ</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ล้มเหลว</th>
                  </tr>
                </thead>
                <tbody>
                  {importLogEntries.map((entry) => (
                    <tr key={entry.id} className="border-b border-[#E0E0E0] hover:bg-[#F5F5F5] transition-colors">
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.id}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.timestamp}</td>
                      <td className="py-3 px-4 text-sm text-[#000000]">{entry.fileName}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.source}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={entry.status} />
                      </td>
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">
                        {entry.totalRows.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#2ECC71] font-medium">
                        {entry.successRows.toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-sm text-[#E74C3C] font-medium">
                        {entry.failedRows.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Error/Validation Log Tab */}
          {activeTab === "error-log" && (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E0E0E0]">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">เวลา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">แหล่งที่มา</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ประเภทข้อผิดพลาด</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ข้อความ</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">ความรุนแรง</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-[#000000]">จำนวนที่ได้รับผล</th>
                  </tr>
                </thead>
                <tbody>
                  {errorLogEntries.map((entry) => (
                    <tr key={entry.id} className="border-b border-[#E0E0E0] hover:bg-[#F5F5F5] transition-colors">
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.id}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.timestamp}</td>
                      <td className="py-3 px-4 text-sm text-[#000000]">{entry.source}</td>
                      <td className="py-3 px-4 text-sm text-[#666666]">{entry.errorType}</td>
                      <td className="py-3 px-4 text-sm text-[#000000] max-w-xs truncate">{entry.message}</td>
                      <td className="py-3 px-4">
                        <StatusBadge status={entry.severity} />
                      </td>
                      <td className="py-3 px-4 text-sm text-[#000000] font-medium">{entry.affected}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Data Sources Section */}
      <div className="bg-white rounded-lg border border-[#E0E0E0] p-6">
        <h2 className="text-lg font-bold text-[#000000] mb-4">แหล่งข้อมูลที่เชื่อมต่อ</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {dataSources.map((source) => {
            const Icon = source.icon
            return (
              <div
                key={source.id}
                className="flex flex-col items-center p-4 border border-[#E0E0E0] rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center mb-3">
                  <Icon className="w-6 h-6 text-[#000000]" />
                </div>
                <h3 className="text-sm font-semibold text-[#000000] text-center mb-2">{source.name}</h3>
                <StatusBadge status={source.status} />
                <p className="text-xs text-[#666666] mt-2 text-center">{source.lastSync}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
