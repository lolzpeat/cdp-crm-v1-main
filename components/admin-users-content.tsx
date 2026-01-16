"use client"

import { useState } from "react"
import {
  Users,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Shield,
  Mail,
  Check,
  X,
  Key,
  UserCog,
  Crown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export default function AdminUsersContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("")

  const users = [
    {
      id: "1",
      name: "สมชาย ใจดี",
      email: "somchai@example.com",
      role: "Super Admin",
      status: "active",
      tenant: "บริษัท ABC จำกัด",
      lastLogin: "2024-01-15 14:30",
      createdAt: "2024-01-01",
    },
    {
      id: "2",
      name: "มานี มีตา",
      email: "manee@example.com",
      role: "Admin",
      status: "active",
      tenant: "บริษัท ABC จำกัด",
      lastLogin: "2024-01-14 09:15",
      createdAt: "2024-01-05",
    },
    {
      id: "3",
      name: "สมศักดิ์ รักงาน",
      email: "somsak@example.com",
      role: "User",
      status: "active",
      tenant: "บริษัท XYZ จำกัด",
      lastLogin: "2024-01-13 16:45",
      createdAt: "2024-01-10",
    },
    {
      id: "4",
      name: "วิภาวี สุขใจ",
      email: "wipawee@example.com",
      role: "User",
      status: "inactive",
      tenant: "บริษัท 123 จำกัด",
      lastLogin: "2024-01-10 11:20",
      createdAt: "2024-01-08",
    },
  ]

  const filteredUsers = users.filter(
    (user) =>
      (user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (roleFilter === "" || user.role === roleFilter)
  )

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Users & Roles</h1>
          <p className="text-[#666666] mt-1">Manage users and their access permissions</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Plus className="w-4 h-4 mr-2" />
          Create User
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Users</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{users.length}</p>
            </div>
            <Users className="w-8 h-8 text-[#FFFF00]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Active Users</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {users.filter((u) => u.status === "active").length}
              </p>
            </div>
            <Check className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Admin Users</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {users.filter((u) => u.role === "Admin" || u.role === "Super Admin").length}
              </p>
            </div>
            <Shield className="w-8 h-8 text-[#E74C3C]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Inactive Users</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                {users.filter((u) => u.status === "inactive").length}
              </p>
            </div>
            <X className="w-8 h-8 text-[#95A5A6]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E5E5] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
            />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-[#E5E5E5] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#FFFF00]"
          >
            <option value="">All Roles</option>
            <option value="Super Admin">Super Admin</option>
            <option value="Admin">Admin</option>
            <option value="User">User</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">User</th>
              <th className="text-left px-6 py-4 font-semibold">Role</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Tenant</th>
              <th className="text-left px-6 py-4 font-semibold">Last Login</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFFF00] flex items-center justify-center">
                      <span className="text-[#000000] font-bold">{user.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{user.name}</p>
                      <p className="text-sm text-[#666666] flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${
                      user.role === "Super Admin"
                        ? "bg-[#E74C3C] text-white"
                        : user.role === "Admin"
                          ? "bg-[#F39C12] text-white"
                          : "bg-[#3498DB] text-white"
                    }`}
                  >
                    {user.role === "Super Admin" && <Crown className="w-3 h-3" />}
                    {user.role === "Admin" && <Shield className="w-3 h-3" />}
                    {user.role === "User" && <UserCog className="w-3 h-3" />}
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.status === "active" ? "bg-[#27AE60] text-white" : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {user.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{user.tenant}</td>
                <td className="px-6 py-4 text-[#000000]">{user.lastLogin}</td>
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
                          <Key className="w-4 h-4 mr-2" />
                          Reset Password
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Shield className="w-4 h-4 mr-2" />
                          Change Role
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
