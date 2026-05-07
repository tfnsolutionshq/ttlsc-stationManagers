import React from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { FaStore, FaPlus, FaArrowRight, FaCheckCircle } from 'react-icons/fa'
import { useRetailOutlets, OUTLET_OWNER_STATUS } from '../context/RetailOutletsContext'

function DashboardPage() {
  const navigate = useNavigate()
  const { owners } = useRetailOutlets()

  const activeCount = owners.filter((o) => o.status === OUTLET_OWNER_STATUS.ACTIVE).length
  const outletCount = owners.reduce((acc, o) => acc + (o.outlets?.length || 0), 0)

  return (
    <DashboardLayout>
      <div className="min-h-full bg-gradient-to-b from-gray-50/60 to-white">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Retail Outlet Dashboard</h1>
            <p className="mt-1 text-gray-500">Overview of retail outlet owners, onboarding, and outlets</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total owners</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{owners.length}</p>
                  <p className="mt-1 text-xs text-gray-500">Registered in system</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <FaStore className="text-green-600 text-xl" />
                </span>
              </div>
              <button
                onClick={() => navigate('/retail-outlets')}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
              >
                View all
                <FaArrowRight className="text-xs" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Active</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{activeCount}</p>
                  <p className="mt-1 text-xs text-gray-500">Fully operational</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <FaCheckCircle className="text-emerald-600 text-xl" />
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total outlets</p>
                  <p className="mt-1 text-3xl font-bold text-gray-900">{outletCount}</p>
                  <p className="mt-1 text-xs text-gray-500">Across all owners</p>
                </div>
                <span className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <FaStore className="text-blue-600 text-xl" />
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/80">
                  <h2 className="text-base font-semibold text-gray-900">Quick actions</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Shortcuts to common tasks</p>
                </div>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => navigate('/retail-outlets/register')}
                    className="flex items-center gap-4 p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-green-300 hover:bg-green-50/50 transition-all text-left group"
                  >
                    <span className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <FaPlus className="text-white text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Register outlet owner</p>
                      <p className="text-sm text-gray-500">Start onboarding</p>
                    </div>
                  </button>
                  <button
                    onClick={() => navigate('/retail-outlets')}
                    className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-green-200 hover:bg-gray-50 transition-all text-left group"
                  >
                    <span className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                      <FaStore className="text-gray-600 group-hover:text-green-600 text-lg" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">Manage outlet owners</p>
                      <p className="text-sm text-gray-500">View and edit list</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-1">Welcome</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Use <strong>Retail Outlet Owners</strong> to register outlet owners, add outlets, update profiles, and manage status. Outlets are available for deliveries and waybills once registered.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default DashboardPage
