import TenantLayout from "@/components/tenant-layout"
import JourneyBuilderContent from "@/components/journey-builder-content"

export default function JourneyPage() {
  return (
    <TenantLayout>
      <JourneyBuilderContent mode="Hybrid" />
    </TenantLayout>
  )
}
