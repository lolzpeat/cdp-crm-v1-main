"use client"

import { useState } from "react"
import {
  Building2,
  Search,
  Plus,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  TrendingUp,
  Users,
  Database,
  HardDrive,
  Check,
  X,
  Settings,
  Globe,
  Key,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminTenantsContent() {
  const [selectedTenant, setSelectedTenant] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const tenants = [
    {
      id: "1",
      name: "บริษัท ABC จำกัด",
      plan: "Enterprise",
      status: "active",
      eventsPerDay: 145000,
      contacts: 85000,
      storage: "125 GB",
      domain: "abc.example.com",
      modules: { b2b: true, b2c: true },
      sso: true,
      createdAt: "2024-01-15",
    },
    {
      id: "2",
      name: "บริษัท XYZ จำกัด",
      plan: "Professional",
      status: "active",
      eventsPerDay: 52000,
      contacts: 32000,
      storage: "48 GB",
      domain: "xyz.example.com",
      modules: { b2b: true, b2c: false },
      sso: false,
      createdAt: "2024-02-20",
    },
    {
      id: "3",
      name: "บริษัท 123 จำกัด",
      plan: "Starter",
      status: "trial",
      eventsPerDay: 8500,
      contacts: 5000,
      storage: "12 GB",
      domain: "123.example.com",
      modules: { b2b: false, b2c: true },
      sso: false,
      createdAt: "2024-03-01",
    },
  ]

  const tenant = selectedTenant ? tenants.find((t) => t.id === selectedTenant) : null

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Tenant Management</h1>
          <p className="text-[#666666] mt-1">Manage all customer tenants and configurations</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Create Tenant
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Tenants</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{tenants.length}</p>
            </div>
            <Building2 className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Active Tenants</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {tenants.filter((t) => t.status === "active").length}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Events/Day</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {(tenants.reduce((sum, t) => sum + t.eventsPerDay, 0) / 1000).toFixed(0)}K
              </p>
            </div>
            <Database className="w-8 h-8 text-[#3498DB]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Storage</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">185 GB</p>
            </div>
            <HardDrive className="w-8 h-8 text-[#9B59B6]" />
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search tenants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <select className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
            <option value="">All Plans</option>
            <option value="enterprise">Enterprise</option>
            <option value="professional">Professional</option>
            <option value="starter">Starter</option>
          </select>
          <select className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="trial">Trial</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Tenants Table */}
      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Tenant Name</th>
              <th className="text-left px-6 py-4 font-semibold">Plan</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Events/Day</th>
              <th className="text-left px-6 py-4 font-semibold">Contacts</th>
              <th className="text-left px-6 py-4 font-semibold">Storage</th>
              <th className="text-left px-6 py-4 font-semibold">Modules</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((tenant, index) => (
              <tr
                key={tenant.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-[#666666]" />
                    <div>
                      <p className="font-semibold text-[#000000]">{tenant.name}</p>
                      <p className="text-sm text-[#666666]">{tenant.domain}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tenant.plan === "Enterprise"
                        ? "bg-[#9B59B6] text-white"
                        : tenant.plan === "Professional"
                          ? "bg-[#3498DB] text-white"
                          : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {tenant.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tenant.status === "active"
                        ? "bg-[#27AE60] text-white"
                        : tenant.status === "trial"
                          ? "bg-[#F39C12] text-white"
                          : "bg-[#E74C3C] text-white"
                    }`}
                  >
                    {tenant.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{tenant.eventsPerDay.toLocaleString()}</td>
                <td className="px-6 py-4 text-[#000000]">{tenant.contacts.toLocaleString()}</td>
                <td className="px-6 py-4 text-[#000000]">{tenant.storage}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {tenant.modules.b2b && (
                      <span className="px-2 py-1 bg-[#FFFF00] text-[#000000] text-xs font-semibold rounded">B2B</span>
                    )}
                    {tenant.modules.b2c && (
                      <span className="px-2 py-1 bg-[#FFFF00] text-[#000000] text-xs font-semibold rounded">B2C</span>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedTenant(tenant.id)}
                      className="hover:bg-[#FFFF00] hover:text-[#000000] hover:border-[#FFFF00]"
                    >
                      <Eye className="w-4 h-4" />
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
                          Edit Tenant
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Settings className="w-4 h-4 mr-2" />
                          Configure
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

      {/* Tenant Detail Drawer */}
      {tenant && (
        <div className="fixed inset-y-0 right-0 w-[600px] bg-white shadow-2xl z-50 overflow-y-auto">
          <div className="sticky top-0 bg-[#000000] text-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Building2 className="w-6 h-6 text-[#FFFF00]" />
              <div>
                <h2 className="text-xl font-bold">{tenant.name}</h2>
                <p className="text-sm text-[#999999]">{tenant.domain}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedTenant(null)}
              className="text-white hover:bg-[#1a1a1a]"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="p-6 space-y-6">
            {/* Plan & Status */}
            <div>
              <h3 className="text-lg font-bold text-[#000000] mb-4">Plan & Status</h3>
              <div className="bg-[#F9F9F9] rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[#666666]">Plan</span>
                  <span className="font-semibold text-[#000000]">{tenant.plan}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#666666]">Status</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      tenant.status === "active" ? "bg-[#27AE60] text-white" : "bg-[#F39C12] text-white"
                    }`}
                  >
                    {tenant.status.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#666666]">Created</span>
                  <span className="text-[#000000]">{tenant.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Usage Metrics */}
            <div>
              <h3 className="text-lg font-bold text-[#000000] mb-4">Usage Metrics</h3>
              <div className="space-y-4">
                <div className="bg-[#000000] text-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#999999]">Events Per Day</span>
                    <Database className="w-5 h-5 text-[#FFFF00]" />
                  </div>
                  <p className="text-3xl font-bold text-[#FFFF00]">{tenant.eventsPerDay.toLocaleString()}</p>
                  <div className="mt-2 bg-[#333333] rounded-full h-2">
                    <div
                      className="bg-[#FFFF00] h-2 rounded-full"
                      style={{ width: `${(tenant.eventsPerDay / 200000) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#999999] mt-1">Limit: 200,000/day</p>
                </div>

                <div className="bg-[#000000] text-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#999999]">Total Contacts</span>
                    <Users className="w-5 h-5 text-[#FFFF00]" />
                  </div>
                  <p className="text-3xl font-bold text-[#FFFF00]">{tenant.contacts.toLocaleString()}</p>
                  <div className="mt-2 bg-[#333333] rounded-full h-2">
                    <div
                      className="bg-[#FFFF00] h-2 rounded-full"
                      style={{ width: `${(tenant.contacts / 100000) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#999999] mt-1">Limit: 100,000 contacts</p>
                </div>

                <div className="bg-[#000000] text-white rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#999999]">Storage Usage</span>
                    <HardDrive className="w-5 h-5 text-[#FFFF00]" />
                  </div>
                  <p className="text-3xl font-bold text-[#FFFF00]">{tenant.storage}</p>
                  <div className="mt-2 bg-[#333333] rounded-full h-2">
                    <div className="bg-[#FFFF00] h-2 rounded-full" style={{ width: "62%" }} />
                  </div>
                  <p className="text-xs text-[#999999] mt-1">Limit: 200 GB</p>
                </div>
              </div>
            </div>

            {/* Feature Toggles */}
            <div>
              <h3 className="text-lg font-bold text-[#000000] mb-4">Feature Toggles</h3>
              <div className="bg-[#F9F9F9] rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[#000000] font-medium">B2B Module</span>
                  {tenant.modules.b2b ? (
                    <Check className="w-5 h-5 text-[#27AE60]" />
                  ) : (
                    <X className="w-5 h-5 text-[#E74C3C]" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#000000] font-medium">B2C Module</span>
                  {tenant.modules.b2c ? (
                    <Check className="w-5 h-5 text-[#27AE60]" />
                  ) : (
                    <X className="w-5 h-5 text-[#E74C3C]" />
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#000000] font-medium">Single Sign-On (SSO)</span>
                  {tenant.sso ? <Check className="w-5 h-5 text-[#27AE60]" /> : <X className="w-5 h-5 text-[#E74C3C]" />}
                </div>
              </div>
            </div>

            {/* Domain Settings */}
            <div>
              <h3 className="text-lg font-bold text-[#000000] mb-4">Domain Settings</h3>
              <div className="bg-[#F9F9F9] rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#666666]" />
                  <span className="text-[#000000] font-mono">{tenant.domain}</span>
                </div>
                <Button className="w-full bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure Domain
                </Button>
              </div>
            </div>

            {/* SSO Configuration */}
            {tenant.sso && (
              <div>
                <h3 className="text-lg font-bold text-[#000000] mb-4">SSO Configuration</h3>
                <div className="bg-[#F9F9F9] rounded-lg p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <Key className="w-5 h-5 text-[#666666]" />
                    <span className="text-[#000000]">SAML 2.0 Enabled</span>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    View SSO Settings
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
