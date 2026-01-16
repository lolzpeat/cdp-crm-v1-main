"use client"

import type React from "react"
import type { ReactElement } from "react"
import {
  Building2,
  Users,
  Database,
  FileCode,
  GitMerge,
  Shield,
  ScrollText,
  CreditCard,
  ChevronDown,
  User,
  LogOut,
  Settings,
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

type MenuItem = {
  id: string
  label: string
  icon: React.ElementType
  href: string
}

const menuItems: MenuItem[] = [
  { id: "tenants", label: "Tenants", icon: Building2, href: "/admin" },
  { id: "users", label: "Users & Roles", icon: Users, href: "/admin/users" },
  { id: "datasources", label: "Data Sources", icon: Database, href: "/admin/datasources" },
  { id: "schemas", label: "Schemas", icon: FileCode, href: "/admin/schemas" },
  { id: "identity", label: "Identity Rules", icon: GitMerge, href: "/admin/identity" },
  { id: "consent", label: "Consent", icon: Shield, href: "/admin/consent" },
  { id: "audit", label: "Audit Logs", icon: ScrollText, href: "/admin/audit" },
  { id: "billing", label: "Billing", icon: CreditCard, href: "/admin/billing" },
]

export default function AdminLayout({ children }: { children: ReactElement }) {
  const pathname = usePathname()

  return (
    <div className="flex h-screen bg-[#F5F5F5]">
      {/* Left Sidebar */}
      <aside className="w-64 bg-[#000000] text-white flex flex-col">
        {/* Logo/Brand */}
        <div className="p-6 border-b border-[#333333]">
          <h1 className="text-xl font-bold">CDP & CRM</h1>
          <p className="text-xs text-[#FFFF00] mt-1">Admin Portal</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`w-full flex items-center gap-3 px-6 py-3 text-left transition-colors ${
                  isActive ? "bg-[#FFFF00] text-[#000000] font-semibold" : "text-white hover:bg-[#1a1a1a]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer Info */}
        <div className="p-4 border-t border-[#333333] text-xs text-[#999999]">
          <p>Admin Version 1.0.0</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-[#000000] text-white border-b border-[#333333]">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Admin Badge */}
            <div className="flex items-center gap-3">
              <div className="bg-[#FFFF00] text-[#000000] px-4 py-2 rounded-lg font-bold text-sm">ADMIN PORTAL</div>
            </div>

            {/* User Profile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-3 hover:bg-[#1a1a1a] px-4 py-2 rounded-lg transition-colors">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="/user-avatar.jpg" alt="Admin" />
                  <AvatarFallback className="bg-[#FFFF00] text-[#000000]">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="text-left hidden md:block">
                  <p className="text-sm font-semibold">System Admin</p>
                  <p className="text-xs text-[#999999]">admin@cdpcrm.com</p>
                </div>
                <ChevronDown className="w-4 h-4 text-[#999999]" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer">
                  <User className="w-4 h-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer">
                  <Settings className="w-4 h-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center gap-3 p-3 cursor-pointer text-[#E74C3C]">
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
