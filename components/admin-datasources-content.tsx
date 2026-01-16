"use client"

import { useState } from "react"
import {
  Database,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Check,
  X,
  RefreshCw,
  AlertCircle,
  Plug,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminDatasourcesContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const datasources = [
    {
      id: "1",
      name: "MySQL Production",
      type: "database",
      status: "connected",
      lastSync: "2024-01-15 14:30",
      tables: 45,
      records: 1250000,
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "2",
      name: "CRM API",
      type: "api",
      status: "connected",
      lastSync: "2024-01-15 14:25",
      tables: 12,
      records: 85000,
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "3",
      name: "PostgreSQL Analytics",
      type: "database",
      status: "connected",
      lastSync: "2024-01-15 14:20",
      tables: 30,
      records: 520000,
      tenant: "บริษัท XYZ จำกัด",
    },
    {
      id: "4",
      name: "MongoDB Events",
      type: "database",
      status: "error",
      lastSync: "2024-01-14 10:00",
      tables: 8,
      records: 340000,
      tenant: "บริษัท 123 จำกัด",
    },
    {
      id: "5",
      name: "Shopify Store",
      type: "ecommerce",
      status: "disconnected",
      lastSync: "2024-01-13 16:00",
      tables: 5,
      records: 12000,
      tenant: "บริษัท 123 จำกัด",
    },
  ]

  const filteredDatasources = datasources.filter(
    (ds) =>
      ds.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (statusFilter === "" || ds.status === statusFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Data Sources</h1>
          <p className="text-[#666666] mt-1">Manage data source connections and synchronization</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Add Data Source
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Sources</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{datasources.length}</p>
            </div>
            <Database className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Connected</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {datasources.filter((ds) => ds.status === "connected").length}
              </p>
            </div>
            <Check className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Errors</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {datasources.filter((ds) => ds.status === "error").length}
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-[#E74C3C]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Records</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {(datasources.reduce((sum, ds) => sum + ds.records, 0) / 1000000).toFixed(2)}M
              </p>
            </div>
            <Plug className="w-8 h-8 text-[#9B59B6]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search data sources..."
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
            <option value="connected">Connected</option>
            <option value="disconnected">Disconnected</option>
            <option value="error">Error</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Data Source</th>
              <th className="text-left px-6 py-4 font-semibold">Type</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Tables/Collections</th>
              <th className="text-left px-6 py-4 font-semibold">Records</th>
              <th className="text-left px-6 py-4 font-semibold">Last Sync</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDatasources.map((ds, index) => (
              <tr
                key={ds.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#FFFF00] flex items-center justify-center">
                      <Database className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{ds.name}</p>
                      <p className="text-sm text-[#666666]">{ds.tenant}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#3498DB] text-white">
                    {ds.type.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      ds.status === "connected"
                        ? "bg-[#27AE60] text-white"
                        : ds.status === "error"
                          ? "bg-[#E74C3C] text-white"
                          : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {ds.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{ds.tables}</td>
                <td className="px-6 py-4 text-[#000000]">{ds.records.toLocaleString()}</td>
                <td className="px-6 py-4 text-[#000000]">{ds.lastSync}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:bg-[#FFFF00] hover:text-[#000000] hover:border-[#FFFF00]"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Configuration
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Database className="w-4 h-4 mr-2" />
                          View Schema
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-[#E74C3C]">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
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
