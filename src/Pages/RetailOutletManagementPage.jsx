import React from 'react'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import RetailOutletManagement from '../Components/RetailOutletManagement/RetailOutletManagement'

export default function RetailOutletManagementPage() {
  return (
    <DashboardLayout activeMenuItem="retail-outlets">
      <RetailOutletManagement />
    </DashboardLayout>
  )
}
