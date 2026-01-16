import TenantLayout from "@/components/tenant-layout"
import CustomerProfileContent from "@/components/customer-profile-content"

export default function CustomerProfilePage({ params }: { params: { id: string } }) {
  return (
    <TenantLayout>
      <CustomerProfileContent customerId={params.id} />
    </TenantLayout>
  )
}
