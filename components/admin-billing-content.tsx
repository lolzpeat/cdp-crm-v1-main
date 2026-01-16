"use client"

import { useState } from "react"
import {
  CreditCard,
  Search,
  Download,
  FileText,
  TrendingUp,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign,
  Package,
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminBillingContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("")

  const invoices = [
    {
      id: "INV-2024-001",
      tenant: "บริษัท ABC จำกัด",
      plan: "Enterprise",
      amount: 125000,
      status: "paid",
      dueDate: "2024-01-15",
      paidDate: "2024-01-14",
      items: [
        { name: "Enterprise Plan", quantity: 1, price: 100000 },
        { name: "Additional Users (25)", quantity: 25, price: 1000 },
      ],
    },
    {
      id: "INV-2024-002",
      tenant: "บริษัท XYZ จำกัด",
      plan: "Professional",
      amount: 45000,
      status: "paid",
      dueDate: "2024-01-10",
      paidDate: "2024-01-08",
      items: [
        { name: "Professional Plan", quantity: 1, price: 40000 },
        { name: "Additional Storage (5GB)", quantity: 1, price: 5000 },
      ],
    },
    {
      id: "INV-2024-003",
      tenant: "บริษัท 123 จำกัด",
      plan: "Starter",
      amount: 12000,
      status: "pending",
      dueDate: "2024-01-20",
      paidDate: null,
      items: [{ name: "Starter Plan", quantity: 1, price: 12000 }],
    },
    {
      id: "INV-2024-004",
      tenant: "บริษัท ABC จำกัด",
      plan: "Enterprise",
      amount: 125000,
      status: "overdue",
      dueDate: "2024-01-05",
      paidDate: null,
      items: [
        { name: "Enterprise Plan", quantity: 1, price: 100000 },
        { name: "Additional Users (25)", quantity: 25, price: 1000 },
      ],
    },
    {
      id: "INV-2024-005",
      tenant: "บริษัท XYZ จำกัด",
      plan: "Professional",
      amount: 45000,
      status: "paid",
      dueDate: "2024-01-01",
      paidDate: "2023-12-30",
      items: [
        { name: "Professional Plan", quantity: 1, price: 40000 },
        { name: "Additional Storage (5GB)", quantity: 1, price: 5000 },
      ],
    },
  ]

  const filteredInvoices = invoices.filter(
    (invoice) =>
      (invoice.tenant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        invoice.id.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (statusFilter === "" || invoice.status === statusFilter)
  )

  const totalRevenue = invoices
    .filter((inv) => inv.status === "paid")
    .reduce((sum, inv) => sum + inv.amount, 0)

  const pendingAmount = invoices
    .filter((inv) => inv.status === "pending" || inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#000000]">Billing</h1>
          <p className="text-[#666666] mt-1">Manage invoices, payments, and subscriptions</p>
        </div>
        <Button className="bg-[#FFFF00] text-[#000000] hover:bg-[#FFFF00]/90 font-semibold">
          <Download className="w-4 h-4 mr-2" />
          Export Reports
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Revenue</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">฿{(totalRevenue / 1000).toFixed(0)}K</p>
            </div>
            <DollarSign className="w-8 h-8 text-[#27AE60]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Pending Payment</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">฿{(pendingAmount / 1000).toFixed(0)}K</p>
            </div>
            <Clock className="w-8 h-8 text-[#F39C12]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Overdue</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">
                ฿{(
                  invoices
                    .filter((inv) => inv.status === "overdue")
                    .reduce((sum, inv) => sum + inv.amount, 0) / 1000
                ).toFixed(0)}
                K
              </p>
            </div>
            <AlertCircle className="w-8 h-8 text-[#E74C3C]" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-[#E5E5E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#666666]">Total Invoices</p>
              <p className="text-3xl font-bold text-[#000000] mt-2">{invoices.length}</p>
            </div>
            <CreditCard className="w-8 h-8 text-[#3498DB]" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 border border-[#E5E5E5]">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 relative min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#999999] w-5 h-5" />
            <input
              type="text"
              placeholder="Search invoices..."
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
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-[#E5E5E5] overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#000000] text-white">
            <tr>
              <th className="text-left px-6 py-4 font-semibold">Invoice</th>
              <th className="text-left px-6 py-4 font-semibold">Tenant</th>
              <th className="text-left px-6 py-4 font-semibold">Plan</th>
              <th className="text-left px-6 py-4 font-semibold">Amount</th>
              <th className="text-left px-6 py-4 font-semibold">Status</th>
              <th className="text-left px-6 py-4 font-semibold">Due Date</th>
              <th className="text-left px-6 py-4 font-semibold">Paid Date</th>
              <th className="text-center px-6 py-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((invoice, index) => (
              <tr
                key={invoice.id}
                className={`border-b border-[#E5E5E5] hover:bg-[#F9F9F9] ${
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                }`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-[#FFFF00] flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-[#000000]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#000000]">{invoice.id}</p>
                      <p className="text-sm text-[#666666]">{invoice.items.length} item(s)</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-[#000000]">{invoice.tenant}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      invoice.plan === "Enterprise"
                        ? "bg-[#9B59B6] text-white"
                        : invoice.plan === "Professional"
                          ? "bg-[#3498DB] text-white"
                          : "bg-[#95A5A6] text-white"
                    }`}
                  >
                    {invoice.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="font-semibold text-[#000000]">฿{invoice.amount.toLocaleString()}</p>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      invoice.status === "paid"
                        ? "bg-[#27AE60] text-white"
                        : invoice.status === "pending"
                          ? "bg-[#F39C12] text-white"
                          : "bg-[#E74C3C] text-white"
                    }`}
                  >
                    {invoice.status.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4 text-[#000000]">{invoice.dueDate}</td>
                <td className="px-6 py-4 text-[#000000]">{invoice.paidDate || "-"}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:bg-[#FFFF00] hover:text-[#000000] hover:border-[#FFFF00]"
                    >
                      <FileText className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="hover:bg-[#FFFF00] hover:text-[#000000] hover:border-[#FFFF00]"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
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
