import React from 'react'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import RetailOutletDetails from '../Components/RetailOutletManagement/RetailOutletDetails'

export default function RetailOutletDetailsPage() {
  return (
    <DashboardLayout activeMenuItem="retail-outlets">
      <RetailOutletDetails />
    </DashboardLayout>
  )
}
