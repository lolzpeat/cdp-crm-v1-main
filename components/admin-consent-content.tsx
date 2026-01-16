"use client"

import { useState } from "react"
import {
  ShieldCheck,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Check,
  X,
  Eye,
  FileText,
  Clock,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminConsentContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const consents = [
    {
      id: "1",
      name: "Email Marketing Consent",
      type: "email",
      description: "Consent for email marketing communications",
      version: "v2.0",
      status: "active",
      totalOptIns: 45200,
      optInRate: 78,
      lastUpdated: "2024-01-15 14:30",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "2",
      name: "SMS Marketing Consent",
      type: "sms",
      description: "Consent for SMS marketing communications",
      version: "v1.5",
      status: "active",
      totalOptIns: 32100,
      optInRate: 62,
      lastUpdated: "2024-01-14 09:15",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "3",
      name: "Data Processing Consent",
      type: "data",
      description: "Consent for data processing and analytics",
      version: "v3.0",
      status: "active",
      totalOptIns: 58500,
      optInRate: 92,
      lastUpdated: "2024-01-13 16:45",
      tenant: "บริษัท XYZ จำกัด",
    },
    {
      id: "4",
      name: "Cookie Consent",
      type: "cookie",
      description: "Website cookie consent tracking",
      version: "v1.0",
      status: "draft",
      totalOptIns: 0,
      optInRate: 0,
      lastUpdated: "2024-01-12 11:20",
      tenant: "บริษัท 123 จำกัด",
    },
  ]

  const filteredConsents = consents.filter(
    (consent) =>
      consent.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (statusFilter === "" || consent.status === statusFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Consent</h1>
          <p className="text-[#666666] mt-1">Manage consent preferences and privacy compliance</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Create Consent
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Consents</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{consents.length}</p>
            </div>
            <ShieldCheck className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Active Consents</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {consents.filter((c) => c.status === "active").length}
              </p>
            </div>
            <Check className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Opt-ins</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {(consents.reduce((sum, c) => sum + c.totalOptIns, 0) / 1000).toFixed(0)}K
              </p>
            </div>
            <Eye className="w-8 h-8 text-[#3498DB]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Avg Opt-in Rate</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {(
                  consents
                    .filter((c) => c.status === "active")
                    .reduce((sum, c) => sum + c.optInRate, 0) /
                  consents.filter((c) => c.status === "active").length
                ).toFixed(0)}
                %
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-[#F39C12]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search consents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Consent</th>
              <th className="text-left px-6 py-4 font-semibold">Type</th>
              <th className="text-left px-6 py-4 font-semibold">Version</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Total Opt-ins</th>
              <th className="text-left px-6 py-4 font-semibold">Opt-in Rate</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredConsents.map((consent, index) => (
              <tr
                key={consent.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#FFFF00] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{consent.name}</p>
                      <p className="text-sm text-[#666666]">{consent.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      consent.type === "email"
                        ? "bg-[#3498DB] text-white"
                        : consent.type === "sms"
                          ? "bg-[#9B59B6] text-white"
                          : consent.type === "data"
                            ? "bg-[#27AE60] text-white"
                            : "bg-[#F39C12] text-white"
                    }`}
                  >
                    {consent.type.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E5E5E5] text-[#000000]">
                    {consent.version}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      consent.status === "active" ? "bg-[#27AE60] text-white" : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {consent.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{consent.totalOptIns.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-[#E5E5E5] rounded-full h-2">
                      <div
                        className="bg-[#27AE60] h-2 rounded-full"
                        style={{ width: `${consent.optInRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#000000]">{consent.optInRate}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Consent
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileText className="w-4 h-4 mr-2" />
                          View Responses
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Clock className="w-4 h-4 mr-2" />
                          View History
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-[#E74C3C]">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
