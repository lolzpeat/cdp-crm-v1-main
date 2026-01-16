"use client"

import { useState } from "react"
import {
  Fingerprint,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Check,
  X,
  Link,
  UserCircle,
  Settings,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminIdentityContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const rules = [
    {
      id: "1",
      name: "Email Match",
      description: "Match identities based on email address",
      priority: 1,
      status: "active",
      fields: ["email"],
      confidence: 100,
      lastModified: "2024-01-15 14:30",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "2",
      name: "Phone Number Match",
      description: "Match identities based on phone number",
      priority: 2,
      status: "active",
      fields: ["phone"],
      confidence: 95,
      lastModified: "2024-01-14 09:15",
      tenant: "บริษัท ABC จำกัด",
    },
    {
      id: "3",
      name: "Name + Email Combination",
      description: "Match by name and email combination",
      priority: 3,
      status: "active",
      fields: ["name", "email"],
      confidence: 98,
      lastModified: "2024-01-13 16:45",
      tenant: "บริษัท XYZ จำกัด",
    },
    {
      id: "4",
      name: "Customer ID Match",
      description: "Match by unique customer ID",
      priority: 4,
      status: "draft",
      fields: ["customer_id"],
      confidence: 100,
      lastModified: "2024-01-12 11:20",
      tenant: "บริษัท 123 จำกัด",
    },
  ]

  const filteredRules = rules.filter(
    (rule) =>
      rule.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (statusFilter === "" || rule.status === statusFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Identity Rules</h1>
          <p className="text-[#666666] mt-1">Configure identity matching and deduplication rules</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Create Rule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Rules</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{rules.length}</p>
            </div>
            <Settings className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Active Rules</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {rules.filter((r) => r.status === "active").length}
              </p>
            </div>
            <Check className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Draft Rules</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {rules.filter((r) => r.status === "draft").length}
              </p>
            </div>
            <Fingerprint className="w-8 h-8 text-[#95A5A6]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Avg Confidence</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {(rules.reduce((sum, r) => sum + r.confidence, 0) / rules.length).toFixed(0)}%
              </p>
            </div>
            <Zap className="w-8 h-8 text-[#F39C12]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search identity rules..."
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
              <th className="text-left px-6 py-4 font-semibold">Rule</th>
              <th className="text-left px-6 py-4 font-semibold">Priority</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Fields</th>
              <th className="text-left px-6 py-4 font-semibold">Confidence</th>
              <th className="text-left px-6 py-4 font-semibold">Tenant</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRules.map((rule, index) => (
              <tr
                key={rule.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#FFFF00] flex items-center justify-center">
                      <Fingerprint className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{rule.name}</p>
                      <p className="text-sm text-[#666666]">{rule.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#E74C3C] text-white">
                    #{rule.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      rule.status === "active" ? "bg-[#27AE60] text-white" : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {rule.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1">
                    {rule.fields.map((field) => (
                      <span key={field} className="px-2 py-1 bg-[#F9F9F9] text-[#000000] text-xs rounded">
                        {field}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-[#E5E5E5] rounded-full h-2">
                      <div
                        className="bg-[#F39C12] h-2 rounded-full"
                        style={{ width: `${rule.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-[#000000]">{rule.confidence}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#000000]">{rule.tenant}</td>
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
                          Edit Rule
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Zap className="w-4 h-4 mr-2" />
                          Test Rule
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
