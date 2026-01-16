"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import TenantLayout from "@/components/tenant-layout"
import SupportContent from "@/components/support-content"
import SupportSLAContent from "@/components/support-sla-content"
import SupportSatisfactionContent from "@/components/support-satisfaction-content"
import { Headphones, Clock, ThumbsUp } from "lucide-react"

function SupportTabs({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  const tabs = [
    { id: "tickets", label: "Tickets", icon: Headphones },
    { id: "sla", label: "SLA", icon: Clock },
    { id: "satisfaction", label: "CSAT / NPS", icon: ThumbsUp },
  ]

  return (
    <div className="bg-white border-b border-slate-200 px-6">
      <div className="flex gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                isActive
                  ? "border-[#FACC15] text-[#0F172A] bg-[#FACC15]/5"
                  : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function SupportPageContent() {
  const searchParams = useSearchParams()
  const initialTab = searchParams.get("tab") || "tickets"
  const [activeTab, setActiveTab] = useState(initialTab)

  const renderContent = () => {
    switch (activeTab) {
      case "sla":
        return <SupportSLAContent />
      case "satisfaction":
        return <SupportSatisfactionContent />
      default:
        return <SupportContent />
    }
  }

  return (
    <TenantLayout>
      <div className="h-full flex flex-col">
        <SupportTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="flex-1 overflow-auto">
          {renderContent()}
        </div>
      </div>
    </TenantLayout>
  )
}

export default function SupportPage() {
  return (
    <Suspense fallback={<TenantLayout><div className="p-8">Loading...</div></TenantLayout>}>
      <SupportPageContent />
    </Suspense>
  )
}
