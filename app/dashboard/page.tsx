
import { DashboardClientLayout } from '@/components/layout/dashboard-client-layout'
import { DashboardContent } from '@/components/dashboard/dashboard-content'

export const dynamic = 'force-dynamic'

export default function DashboardPage() {
  return (
    <DashboardClientLayout>
      <DashboardContent />
    </DashboardClientLayout>
  )
}
