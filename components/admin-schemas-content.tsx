"use client"

import { useState } from "react"
import {
  LayoutGrid,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  FileText,
  Table,
  Check,
  X,
  Clock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminSchemasContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const schemas = [
    {
      id: "1",
      name: "Customer Profile",
      version: "v2.1",
      status: "active",
      fields: 25,
      lastModified: "2024-01-15 14:30",
      createdBy: "สมชาย ใจดี",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "2",
      name: "Order History",
      version: "v1.5",
      status: "active",
      fields: 18,
      lastModified: "2024-01-14 09:15",
      createdBy: "มานี มีตา",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "3",
      name: "Event Tracking",
      version: "v3.0",
      status: "active",
      fields: 42,
      lastModified: "2024-01-13 16:45",
      createdBy: "สมชาย ใจดี",
      tenant: "บริษัท XYZ จำกัด",
    },
    {
      id: "4",
      name: "Product Catalog",
      version: "v1.0",
      status: "draft",
      fields: 15,
      lastModified: "2024-01-12 11:20",
      createdBy: "สมศักดิ์ รักงาน",
      tenant: "บริษัท 123 จำกัด",
    },
    {
      id: "5",
      name: "Campaign Events",
      version: "v2.0",
      status: "active",
      fields: 22,
      lastModified: "2024-01-10 14:00",
      createdBy: "วิภาวี สุขใจ",
      tenant: "บริษัท 123 จำกัด",
    },
  ]

  const filteredSchemas = schemas.filter(
    (schema) =>
      schema.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (statusFilter === "" || schema.status === statusFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Schemas</h1>
          <p className="text-[#666666] mt-1">Manage data schemas and field definitions</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Create Schema
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Schemas</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{schemas.length}</p>
            </div>
            <LayoutGrid className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Active</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {schemas.filter((s) => s.status === "active").length}
              </p>
            </div>
            <Check className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Draft</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {schemas.filter((s) => s.status === "draft").length}
              </p>
            </div>
            <FileText className="w-8 h-8 text-[#95A5A6]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Fields</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {schemas.reduce((sum, s) => sum + s.fields, 0)}
              </p>
            </div>
            <Table className="w-8 h-8 text-[#3498DB]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search schemas..."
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
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Schema</th>
              <th className="text-left px-6 py-4 font-semibold">Version</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Fields</th>
              <th className="text-left px-6 py-4 font-semibold">Tenant</th>
              <th className="text-left px-6 py-4 font-semibold">Last Modified</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredSchemas.map((schema, index) => (
              <tr
                key={schema.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#FFFF00] flex items-center justify-center">
                      <LayoutGrid className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{schema.name}</p>
                      <p className="text-sm text-[#666666]">Created by {schema.createdBy}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#9B59B6] text-white">
                    {schema.version}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      schema.status === "active" ? "bg-[#27AE60] text-white" : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {schema.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{schema.fields}</td>
                <td className="px-6 py-4 text-[#000000]">{schema.tenant}</td>
                <td className="px-6 py-4 text-[#000000]">
                  <div className="flex items-center gap-1 text-[#666666]">
                    <Clock className="w-3 h-3" />
                    {schema.lastModified}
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
                          Edit Schema
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Table className="w-4 h-4 mr-2" />
                          View Fields
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileText className="w-4 h-4 mr-2" />
                          Export Schema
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
