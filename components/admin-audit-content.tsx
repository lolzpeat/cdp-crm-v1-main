"use client"

import { useState } from "react"
import {
  FileText,
  Search,
  Download,
  Filter,
  AlertTriangle,
  Shield,
  Calendar,
  User,
  Activity,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminAuditContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [actionFilter, setActionFilter] = useState("")
  const [dateFilter, setDateFilter] = useState("")

  const logs = [
    {
      id: "1",
      action: "CREATE",
      entity: "User",
      entityId: "user-123",
      userId: "สมชาย ใจดี",
      userEmail: "somchai@example.com",
      tenant: "บริษัท ABC จำกัด",
      timestamp: "2024-01-15 14:30:45",
      ip: "203.154.12.45",
      details: "Created new user account",
      severity: "info",
    },
    {
      id: "2",
      action: "UPDATE",
      entity: "Schema",
      entityId: "schema-456",
      userId: "มานี มีตา",
      userEmail: "manee@example.com",
      tenant: "บริษัท ABC จำกัด",
      timestamp: "2024-01-15 14:15:20",
      ip: "203.154.12.46",
      details: "Updated Customer Profile schema",
      severity: "info",
    },
    {
      id: "3",
      action: "DELETE",
      entity: "Tenant",
      entityId: "tenant-789",
      userId: "สมชาย ใจดี",
      userEmail: "somchai@example.com",
      tenant: "บริษัท ABC จำกัด",
      timestamp: "2024-01-15 13:45:10",
      ip: "203.154.12.45",
      details: "Deleted inactive tenant",
      severity: "warning",
    },
    {
      id: "4",
      action: "LOGIN",
      entity: "Session",
      entityId: "session-321",
      userId: "สมศักดิ์ รักงาน",
      userEmail: "somsak@example.com",
      tenant: "บริษัท XYZ จำกัด",
      timestamp: "2024-01-15 13:30:00",
      ip: "203.154.12.47",
      details: "User logged in successfully",
      severity: "info",
    },
    {
      id: "5",
      action: "FAILED_LOGIN",
      entity: "Session",
      entityId: "session-654",
      userId: "unknown",
      userEmail: "hacker@malicious.com",
      tenant: "บริษัท XYZ จำกัด",
      timestamp: "2024-01-15 13:15:30",
      ip: "198.51.100.1",
      details: "Failed login attempt",
      severity: "danger",
    },
    {
      id: "6",
      action: "EXPORT",
      entity: "Data",
      entityId: "export-987",
      userId: "วิภาวี สุขใจ",
      userEmail: "wipawee@example.com",
      tenant: "บริษัท 123 จำกัด",
      timestamp: "2024-01-15 12:45:15",
      ip: "203.154.12.48",
      details: "Exported customer data (5,000 records)",
      severity: "warning",
    },
    {
      id: "7",
      action: "UPDATE",
      entity: "Permission",
      entityId: "perm-159",
      userId: "สมชาย ใจดี",
      userEmail: "somchai@example.com",
      tenant: "บริษัท ABC จำกัด",
      timestamp: "2024-01-15 12:30:00",
      ip: "203.154.12.45",
      details: "Changed user role to Admin",
      severity: "info",
    },
    {
      id: "8",
      action: "CREATE",
      entity: "Data Source",
      entityId: "ds-357",
      userId: "มานี มีตา",
      userEmail: "manee@example.com",
      tenant: "บริษัท ABC จำกัด",
      timestamp: "2024-01-15 12:00:00",
      ip: "203.154.12.46",
      details: "Added new MySQL datasource",
      severity: "info",
    },
  ]

  const filteredLogs = logs.filter(
    (log) =>
      (log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.userId.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (actionFilter === "" || log.action === actionFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Audit Logs</h1>
          <p className="text-[#666666] mt-1">View all system activity and audit trail</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Download className="w-4 h-4 mr-2" />
          Export Logs
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Logs</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{logs.length}</p>
            </div>
            <Activity className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Today's Activity</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{logs.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-[#3498DB]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Warnings</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {logs.filter((l) => l.severity === "warning").length}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-[#F39C12]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Security Events</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {logs.filter((l) => l.severity === "danger").length}
              </p>
            </div>
            <Shield className="w-8 h-8 text-[#E74C3C]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 relative min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
          >
            <option value="">All Actions</option>
            <option value="CREATE">Create</option>
            <option value="UPDATE">Update</option>
            <option value="DELETE">Delete</option>
            <option value="LOGIN">Login</option>
            <option value="FAILED_LOGIN">Failed Login</option>
            <option value="EXPORT">Export</option>
          </select>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
          >
            <option value="">All Time</option>
            <option value="today">Today</option>
            <option value="yesterday">Yesterday</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Timestamp</th>
              <th className="text-left px-6 py-4 font-semibold">Action</th>
              <th className="text-left px-6 py-4 font-semibold">User</th>
              <th className="text-left px-6 py-4 font-semibold">Entity</th>
              <th className="text-left px-6 py-4 font-semibold">Tenant</th>
              <th className="text-left px-6 py-4 font-semibold">Details</th>
              <th className="text-center px-6 py-4 font-semibold">Severity</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log, index) => (
              <tr
                key={log.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4 text-[#000000] text-sm">{log.timestamp}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      log.action === "CREATE"
                        ? "bg-[#27AE60] text-white"
                        : log.action === "UPDATE"
                          ? "bg-[#3498DB] text-white"
                          : log.action === "DELETE"
                            ? "bg-[#E74C3C] text-white"
                            : log.action === "LOGIN"
                              ? "bg-[#9B59B6] text-white"
                              : log.action === "FAILED_LOGIN"
                                ? "bg-[#E74C3C] text-white"
                                : "bg-[#F39C12] text-white"
                    }`}
                  >
                    {log.action}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#FFFF00] flex items-center justify-center">
                      <span className="text-[#000000] text-xs font-bold">{log.userId.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000] text-sm">{log.userId}</p>
                      <p className="text-xs text-[#666666]">{log.userEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-semibold text-[#000000] text-sm">{log.entity}</p>
                    <p className="text-xs text-[#666666]">{log.entityId}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#000000] text-sm">{log.tenant}</td>
                <td className="px-6 py-4 text-[#000000] text-sm max-w-xs truncate">{log.details}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      log.severity === "danger"
                        ? "bg-[#E74C3C] text-white"
                        : log.severity === "warning"
                          ? "bg-[#F39C12] text-white"
                          : "bg-[#27AE60] text-white"
                    }`}
                  >
                    {log.severity.toUpperCase()}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
