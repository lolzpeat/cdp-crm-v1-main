"use client"

import React from "react"
import type { ReactElement } from "react"
import { useState } from "react"
import {
  LayoutDashboard,
  Database,
  Users,
  Target,
  FileText,
  Megaphone,
  Settings,
  BarChart3,
  ChevronDown,
  ChevronRight,
  User,
  LogOut,
  Building2,
  TrendingUp,
  Activity,
  Map,
  Building,
  UserCircle,
  Layers,
  Headphones,
  Search,
  Shuffle,
  FileCheck,
  RefreshCw,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"
import { usePathname } from "next/navigation"

type Mode = "B2B" | "B2C" | "Hybrid"

type MenuItem = {
  id: string
  label: string
  icon: React.ElementType
  href: string
  modes: Mode[]
}

type MenuSection = {
  id: string
  label: string
  icon: React.ElementType
  modes: Mode[]
  items: MenuItem[]
  defaultOpen?: boolean
}

const menuSections: MenuSection[] = [
  // Dashboard (single item section)
  {
    id: "home",
    label: "หน้าหลัก",
    icon: LayoutDashboard,
    modes: ["B2B", "B2C", "Hybrid"],
    defaultOpen: true,
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "/", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
  // Customers - consolidated
  {
    id: "customers",
    label: "ลูกค้า",
    icon: Users,
    modes: ["B2B", "B2C", "Hybrid"],
    defaultOpen: true,
    items: [
      { id: "customer360", label: "ค้นหาลูกค้า", icon: Search, href: "/customer360", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "accounts", label: "บัญชีองค์กร", icon: Building, href: "/customers", modes: ["B2B", "Hybrid"] },
      { id: "contacts", label: "ผู้ติดต่อ", icon: UserCircle, href: "/leads", modes: ["B2B", "Hybrid"] },
      { id: "consumers", label: "ลูกค้าทั่วไป", icon: Users, href: "/customers", modes: ["B2C"] },
      { id: "identity", label: "รวมข้อมูลซ้ำ", icon: Shuffle, href: "/customers/merge", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
  // Sales (B2B)
  {
    id: "sales",
    label: "การขาย",
    icon: TrendingUp,
    modes: ["B2B", "Hybrid"],
    items: [
      { id: "pipeline", label: "Pipeline", icon: TrendingUp, href: "/pipeline", modes: ["B2B", "Hybrid"] },
      { id: "quotes", label: "ใบเสนอราคา", icon: FileCheck, href: "/quotes", modes: ["B2B", "Hybrid"] },
      { id: "contracts", label: "สัญญา", icon: FileText, href: "/contracts", modes: ["B2B", "Hybrid"] },
      { id: "renewals", label: "ต่อสัญญา", icon: RefreshCw, href: "/renewals", modes: ["B2B", "Hybrid"] },
    ],
  },
  // Marketing - consolidated
  {
    id: "marketing",
    label: "การตลาด",
    icon: Megaphone,
    modes: ["B2B", "B2C", "Hybrid"],
    items: [
      { id: "segments", label: "กลุ่มเป้าหมาย", icon: Target, href: "/audience", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "journeys", label: "Customer Journey", icon: Map, href: "/journey", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "campaigns", label: "แคมเปญ", icon: Megaphone, href: "/campaign", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "cdp", label: "Events & CDP", icon: Activity, href: "/cdp", modes: ["B2C", "Hybrid"] },
      { id: "content", label: "เทมเพลต", icon: FileText, href: "/content", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
  // Support - simplified (tabs handled in page)
  {
    id: "support",
    label: "บริการลูกค้า",
    icon: Headphones,
    modes: ["B2B", "B2C", "Hybrid"],
    items: [
      { id: "tickets", label: "Tickets", icon: Headphones, href: "/support", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
  // Analytics - simplified
  {
    id: "analytics",
    label: "รายงาน",
    icon: BarChart3,
    modes: ["B2B", "B2C", "Hybrid"],
    items: [
      { id: "reports", label: "Analytics", icon: BarChart3, href: "/analytics", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "metrics", label: "Metrics", icon: Activity, href: "/metrics", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
  // Settings - consolidated
  {
    id: "settings",
    label: "ตั้งค่า",
    icon: Settings,
    modes: ["B2B", "B2C", "Hybrid"],
    items: [
      { id: "datasources", label: "Data Sources", icon: Database, href: "/datalog", modes: ["B2B", "B2C", "Hybrid"] },
      { id: "setup", label: "ตั้งค่าระบบ", icon: Settings, href: "/setup", modes: ["B2B", "B2C", "Hybrid"] },
    ],
  },
]

const tenants = [
  { id: "1", name: "บริษัท ABC จำกัด", logo: "/generic-company-logo.png" },
  { id: "2", name: "บริษัท XYZ จำกัด", logo: "/company-logo-2.jpg" },
  { id: "3", name: "บริษัท 123 จำกัด", logo: "/company-logo-3.jpg" },
]

export default function TenantLayout({ children }: { children: ReactElement }) {
  const pathname = usePathname()
  const [selectedTenant, setSelectedTenant] = useState(tenants[0])
  const [mode, setMode] = useState<Mode>("Hybrid")
  const [expandedSections, setExpandedSections] = useState<string[]>(["home", "customers"])

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]
    )
  }

  const visibleSections = menuSections
    .filter((section) => section.modes.includes(mode))
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => item.modes.includes(mode)),
    }))
    .filter((section) => section.items.length > 0)

  const isItemActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(href.split("?")[0])
  }

  const isSectionActive = (section: MenuSection) => {
    return section.items.some((item) => isItemActive(item.href))
  }

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      {/* Left Sidebar */}
      <aside className="w-60 bg-[#0F172A] text-white flex flex-col shadow-xl">
        {/* Logo/Brand */}
        <div className="px-5 py-5 border-b border-[#1E293B]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#FACC15] rounded-lg flex items-center justify-center">
              <Layers className="w-5 h-5 text-[#0F172A]" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">CDP & CRM</h1>
              <p className="text-[10px] text-slate-400">Customer Platform</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 py-3 overflow-y-auto">
          {visibleSections.map((section) => {
            const SectionIcon = section.icon
            const isExpanded = expandedSections.includes(section.id)
            const isActive = isSectionActive(section)
            const isSingleItem = section.items.length === 1

            // For single item sections, render as direct link
            if (isSingleItem) {
              const item = section.items[0]
              const Icon = item.icon
              const itemActive = isItemActive(item.href)

              return (
                <Link
                  key={section.id}
                  href={item.href}
                  className={`flex items-center gap-3 mx-2 px-3 py-2.5 rounded-lg transition-all ${
                    itemActive
                      ? "bg-[#FACC15] text-[#0F172A] font-semibold shadow-lg shadow-yellow-500/20"
                      : "text-slate-300 hover:bg-[#1E293B] hover:text-white"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span className="text-sm">{section.label}</span>
                </Link>
              )
            }

            return (
              <div key={section.id} className="mb-1">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`w-full flex items-center justify-between mx-2 px-3 py-2.5 rounded-lg transition-all ${
                    isActive && !isExpanded
                      ? "bg-[#1E293B] text-[#FACC15]"
                      : "text-slate-400 hover:bg-[#1E293B] hover:text-white"
                  }`}
                  style={{ width: "calc(100% - 16px)" }}
                >
                  <div className="flex items-center gap-3">
                    <SectionIcon className="w-[18px] h-[18px]" />
                    <span className="text-sm font-medium">{section.label}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {/* Section Items */}
                {isExpanded && (
                  <div className="mt-1 ml-4 space-y-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon
                      const itemActive = isItemActive(item.href)

                      return (
                        <Link
                          key={item.id}
                          href={item.href}
                          className={`flex items-center gap-3 mx-2 px-3 py-2 rounded-lg transition-all text-sm ${
                            itemActive
                              ? "bg-[#FACC15] text-[#0F172A] font-semibold shadow-lg shadow-yellow-500/20"
                              : "text-slate-400 hover:bg-[#1E293B] hover:text-white"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-[#1E293B]">
          <Link
            href="/admin"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-400 hover:bg-[#1E293B] hover:text-white transition-all"
          >
            <Settings className="w-4 h-4" />
            <span className="text-sm">Admin Portal</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-3">
            {/* Tenant Switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-slate-50 px-3 py-2 rounded-lg transition-colors">
                <Avatar className="w-8 h-8 ring-2 ring-slate-100">
                  <AvatarImage src={selectedTenant.logo || "/placeholder.svg"} alt={selectedTenant.name} />
                  <AvatarFallback className="bg-[#FACC15] text-[#0F172A]">
                    <Building2 className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="text-left">
                  <p className="text-sm font-semibold text-slate-800">{selectedTenant.name}</p>
                  <p className="text-xs text-slate-500">เปลี่ยนองค์กร</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64">
                {tenants.map((tenant) => (
                  <DropdownMenuItem
                    key={tenant.id}
                    onClick={() => setSelectedTenant(tenant)}
                    className="flex items-center gap-3 p-3 cursor-pointer"
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarImage src={tenant.logo || "/placeholder.svg"} alt={tenant.name} />
                      <AvatarFallback className="bg-[#FACC15] text-[#0F172A]">
                        <Building2 className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                    <span className={tenant.id === selectedTenant.id ? "font-semibold" : ""}>{tenant.name}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mode Switcher - Simplified */}
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              {[
                { key: "B2B", label: "B2B", icon: Building },
                { key: "B2C", label: "B2C", icon: UserCircle },
                { key: "Hybrid", label: "ทั้งหมด", icon: Layers },
              ].map((m) => (
                <button
                  key={m.key}
                  onClick={() => setMode(m.key as Mode)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                    mode === m.key
                      ? "bg-[#0F172A] text-[#FACC15] shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  <m.icon className="w-4 h-4" />
                  <span>{m.label}</span>
                </button>
              ))}
            </div>

            {/* User Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-slate-50 px-3 py-2 rounded-lg transition-colors">
                <Avatar className="w-8 h-8 ring-2 ring-slate-100">
                  <AvatarImage src="/user-avatar.jpg" alt="User" />
                  <AvatarFallback className="bg-[#FACC15] text-[#0F172A]">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="text-left hidden md:block">
                  <p className="text-sm font-semibold text-slate-800">ผู้ดูแลระบบ</p>
                  <p className="text-xs text-slate-500">admin@example.com</p>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer">
                  <User className="w-4 h-4" />
                  <span>โปรไฟล์</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer">
                  <Settings className="w-4 h-4" />
                  <span>ตั้งค่าบัญชี</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer text-red-600">
                  <LogOut className="w-4 h-4" />
                  <span>ออกจากระบบ</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-[#F8F9FA]">{React.cloneElement(children, { mode })}</main>
      </div>
    </div>
  )
}
