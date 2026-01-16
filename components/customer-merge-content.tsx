"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Building2, Tag, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Link from "next/link"

type CustomerField = {
  field: string
  label: string
  customer1: string
  customer2: string
  icon?: React.ElementType
}

type Customer = {
  id: string
  name: string
  email: string
  phone: string
  address: string
  city: string
  company: string
  customerType: string
  tags: string[]
  joinDate: string
  lastActivity: string
  totalOrders: number
  lifetimeValue: string
  avatar?: string
}

const customer1: Customer = {
  id: "C-001234",
  name: "บริษัท ABC จำกัด",
  email: "info@abccompany.com",
  phone: "081-234-5678",
  address: "123/45 ถนนสุขุมวิท",
  city: "กรุงเทพมหานคร 10110",
  company: "บริษัท ABC จำกัด",
  customerType: "VIP",
  tags: ["ลูกค้าประจำ", "สนใจโปรโมชั่น"],
  joinDate: "2022-01-15",
  lastActivity: "2024-01-10",
  totalOrders: 45,
  lifetimeValue: "฿245,000",
  avatar: "/generic-company-logo.png",
}

const customer2: Customer = {
  id: "C-005678",
  name: "ABC Company Limited",
  email: "contact@abccompany.co.th",
  phone: "081-234-5678",
  address: "123/45 ถ. สุขุมวิท แขวงคลองเตย",
  city: "กรุงเทพฯ 10110",
  company: "ABC Company Limited",
  customerType: "Regular",
  tags: ["ซื้อบ่อย"],
  joinDate: "2023-06-20",
  lastActivity: "2024-01-12",
  totalOrders: 12,
  lifetimeValue: "฿58,500",
}

const fields: CustomerField[] = [
  { field: "name", label: "ชื่อบริษัท", customer1: customer1.name, customer2: customer2.name, icon: Building2 },
  { field: "email", label: "อีเมล", customer1: customer1.email, customer2: customer2.email, icon: Mail },
  { field: "phone", label: "เบอร์โทรศัพท์", customer1: customer1.phone, customer2: customer2.phone, icon: Phone },
  { field: "address", label: "ที่อยู่", customer1: customer1.address, customer2: customer2.address, icon: MapPin },
  { field: "city", label: "เมือง/รหัสไปรษณีย์", customer1: customer1.city, customer2: customer2.city, icon: MapPin },
  { field: "company", label: "ชื่อทางการ", customer1: customer1.company, customer2: customer2.company, icon: Building2 },
  {
    field: "customerType",
    label: "ประเภทลูกค้า",
    customer1: customer1.customerType,
    customer2: customer2.customerType,
    icon: Tag,
  },
  {
    field: "joinDate",
    label: "วันที่เข้าร่วม",
    customer1: customer1.joinDate,
    customer2: customer2.joinDate,
    icon: Calendar,
  },
]

export default function CustomerMergeContent() {
  const [selectedFields, setSelectedFields] = useState<Record<string, "customer1" | "customer2">>({
    name: "customer1",
    email: "customer1",
    phone: "customer1",
    address: "customer1",
    city: "customer1",
    company: "customer1",
    customerType: "customer1",
    joinDate: "customer1",
  })

  const toggleFieldSelection = (field: string, source: "customer1" | "customer2") => {
    setSelectedFields((prev) => ({ ...prev, [field]: source }))
  }

  const getMergedData = () => {
    const merged: Record<string, string> = {}
    fields.forEach((field) => {
      merged[field.label] = selectedFields[field.field] === "customer1" ? field.customer1 : field.customer2
    })
    return merged
  }

  const mergedData = getMergedData()

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <Link
          href="/customers"
          className="inline-flex items-center gap-2 text-sm text-[#666666] hover:text-[#000000] mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          กลับไปหน้าลูกค้า
        </Link>
        <h1 className="text-2xl font-bold text-[#000000]">รวมข้อมูลลูกค้าที่ซ้ำกัน</h1>
        <p className="text-sm text-[#666666] mt-1">เลือกข้อมูลที่ต้องการเก็บไว้จากแต่ละฟิลด์</p>
      </div>

      {/* Customer Cards Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Customer 1 Card */}
        <div className="bg-white border-2 border-[#FFFF00] rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={customer1.avatar || "/placeholder.svg"} alt={customer1.name} />
              <AvatarFallback className="bg-[#FFFF00] text-[#000000] text-xl font-bold">
                {customer1.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold text-[#000000]">{customer1.name}</h2>
              <p className="text-sm text-[#666666]">{customer1.id}</p>
              <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold bg-[#FFFF00] text-[#000000] rounded">
                ลูกค้าหลัก
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-[#666666]" />
              <span>{customer1.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-[#666666]" />
              <span>{customer1.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="w-4 h-4 text-[#666666]" />
              <span>{customer1.company}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#E5E5E5]">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[#666666]">ยอดสั่งซื้อ</p>
                <p className="font-bold text-[#000000]">{customer1.totalOrders}</p>
              </div>
              <div>
                <p className="text-[#666666]">มูลค่ารวม</p>
                <p className="font-bold text-[#000000]">{customer1.lifetimeValue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer 2 Card */}
        <div className="bg-white border-2 border-[#E5E5E5] rounded-lg p-6">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={customer2.avatar || "/placeholder.svg"} alt={customer2.name} />
              <AvatarFallback className="bg-[#E5E5E5] text-[#000000] text-xl font-bold">
                {customer2.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-bold text-[#000000]">{customer2.name}</h2>
              <p className="text-sm text-[#666666]">{customer2.id}</p>
              <span className="inline-block mt-1 px-2 py-1 text-xs font-semibold bg-[#E5E5E5] text-[#666666] rounded">
                ข้อมูลซ้ำ
              </span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-[#666666]" />
              <span>{customer2.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-[#666666]" />
              <span>{customer2.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="w-4 h-4 text-[#666666]" />
              <span>{customer2.company}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#E5E5E5]">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[#666666]">ยอดสั่งซื้อ</p>
                <p className="font-bold text-[#000000]">{customer2.totalOrders}</p>
              </div>
              <div>
                <p className="text-[#666666]">มูลค่ารวม</p>
                <p className="font-bold text-[#000000]">{customer2.lifetimeValue}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Field Comparison Table */}
      <div className="bg-white rounded-lg border border-[#E5E5E5] mb-6 overflow-hidden">
        <div className="bg-[#000000] text-white px-6 py-4">
          <h3 className="text-lg font-bold">เปรียบเทียบและเลือกข้อมูล</h3>
          <p className="text-sm text-[#999999] mt-1">คลิกเพื่อเลือกข้อมูลที่ต้องการเก็บไว้</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5F5F5] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-semibold text-[#000000] w-1/4">ฟิลด์</th>
                <th className="text-center px-6 py-3 text-sm font-semibold text-[#000000] w-3/8">
                  ลูกค้าหลัก ({customer1.id})
                </th>
                <th className="text-center px-6 py-3 text-sm font-semibold text-[#000000] w-3/8">
                  ข้อมูลซ้ำ ({customer2.id})
                </th>
              </tr>
            </thead>
            <tbody>
              {fields.map((field, index) => {
                const Icon = field.icon
                const isCustomer1Selected = selectedFields[field.field] === "customer1"
                const isCustomer2Selected = selectedFields[field.field] === "customer2"

                return (
                  <tr key={field.field} className={index % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {Icon && <Icon className="w-4 h-4 text-[#666666]" />}
                        <span className="text-sm font-medium text-[#000000]">{field.label}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleFieldSelection(field.field, "customer1")}
                        className={`w-full px-4 py-3 text-left text-sm rounded-lg transition-all ${
                          isCustomer1Selected
                            ? "bg-[#FFFF00] text-[#000000] font-semibold border-2 border-[#FFFF00]"
                            : "bg-white text-[#666666] border border-[#E5E5E5] hover:border-[#FFFF00]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex-1">{field.customer1}</span>
                          {isCustomer1Selected && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
                        </div>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleFieldSelection(field.field, "customer2")}
                        className={`w-full px-4 py-3 text-left text-sm rounded-lg transition-all ${
                          isCustomer2Selected
                            ? "bg-[#FFFF00] text-[#000000] font-semibold border-2 border-[#FFFF00]"
                            : "bg-white text-[#666666] border border-[#E5E5E5] hover:border-[#FFFF00]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex-1">{field.customer2}</span>
                          {isCustomer2Selected && <CheckCircle2 className="w-5 h-5 flex-shrink-0" />}
                        </div>
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Merge Preview Section */}
      <div className="bg-[#000000] text-white rounded-lg p-6 mb-6">
        <h3 className="text-lg font-bold mb-4">ตัวอย่างข้อมูลที่จะรวม</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(mergedData).map(([label, value]) => (
            <div key={label} className="bg-[#1a1a1a] rounded-lg p-4">
              <p className="text-xs text-[#999999] mb-1">{label}</p>
              <p className="text-sm font-semibold text-[#FFFF00]">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 p-4 bg-[#1a1a1a] rounded-lg border-l-4 border-[#FFFF00]">
          <p className="text-xs text-[#999999] mb-1">ข้อมูลเพิ่มเติม</p>
          <ul className="text-sm space-y-1">
            <li>• ประวัติการสั่งซื้อจะถูกรวมเข้าด้วยกัน ({customer1.totalOrders + customer2.totalOrders} รายการ)</li>
            <li>
              • มูลค่ารวมจะถูกคำนวณใหม่ (฿
              {(
                Number.parseInt(customer1.lifetimeValue.replace(/[^\d]/g, "")) +
                Number.parseInt(customer2.lifetimeValue.replace(/[^\d]/g, ""))
              ).toLocaleString()}
              )
            </li>
            <li>• แท็กจะถูกรวมเข้าด้วยกัน</li>
            <li>• บันทึกกิจกรรมจะถูกรวมเข้าด้วยกัน</li>
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          asChild
          className="border-[#E5E5E5] text-[#666666] hover:text-[#000000] bg-transparent"
        >
          <Link href="/customers">ยกเลิก</Link>
        </Button>
        <Button className="bg-[#FFFF00] text-[#000000] font-bold hover:bg-[#FFFF00]/90 px-8">รวมข้อมูลลูกค้า</Button>
      </div>
    </div>
  )
}
