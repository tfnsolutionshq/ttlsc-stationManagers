import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaStore, FaPhone, FaEnvelope, FaMapMarkerAlt, FaPlus, FaFilter } from 'react-icons/fa'
import { useRetailOutlets, OUTLET_OWNER_STATUS } from '../../context/RetailOutletsContext'

function StatCard({ title, value, subtitle, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">{title}</p>
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${color}`}>
          <FaStore className="text-white" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
  )
}

function getStatusBadgeClass(status) {
  const map = {
    [OUTLET_OWNER_STATUS.PENDING]: 'bg-gray-100 text-gray-700 border-gray-200',
    [OUTLET_OWNER_STATUS.PENDING_VERIFICATION]: 'bg-amber-50 text-amber-700 border-amber-200',
    [OUTLET_OWNER_STATUS.VERIFIED]: 'bg-blue-50 text-blue-700 border-blue-200',
    [OUTLET_OWNER_STATUS.ACTIVE]: 'bg-green-50 text-green-700 border-green-200',
    [OUTLET_OWNER_STATUS.SUSPENDED]: 'bg-amber-50 text-amber-700 border-amber-200',
    [OUTLET_OWNER_STATUS.REJECTED]: 'bg-red-50 text-red-700 border-red-200',
    [OUTLET_OWNER_STATUS.EXPIRED]: 'bg-orange-50 text-orange-700 border-orange-200',
    [OUTLET_OWNER_STATUS.INACTIVE]: 'bg-gray-100 text-gray-600 border-gray-200',
  }
  return map[status] || 'bg-gray-100 text-gray-700 border-gray-200'
}

function formatStatusLabel(status) {
  if (!status) return 'Unknown'
  return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function OwnerRow({ owner, onViewClick }) {
  const name = owner.legalName
  return (
    <div className="bg-white border-b border-gray-100 p-3 hover:bg-gray-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100 bg-green-100 flex items-center justify-center">
            <span className="text-green-700 font-semibold text-sm">{(name || 'O').charAt(0)}</span>
          </div>
          <div className="flex-1 grid grid-cols-1 gap-3 min-w-0 md:grid-cols-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">{name}</p>
              <p className="text-xs text-gray-500 truncate">{owner.id}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{owner.email}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{owner.phone}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-800 truncate">{owner.address || '—'}</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className={`text-xs px-1.5 py-0.5 rounded-full border ${getStatusBadgeClass(owner.status)}`}>
            {formatStatusLabel(owner.status)}
          </span>
          <button onClick={() => onViewClick && onViewClick(owner)} className="px-2 py-1 text-xs rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800">
            View
          </button>
        </div>
      </div>
    </div>
  )
}

export default function RetailOutletManagement() {
  const navigate = useNavigate()
  const { owners } = useRetailOutlets()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filteredOwners = useMemo(() => {
    let list = owners
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (o) =>
          (o.legalName || '').toLowerCase().includes(q) ||
          (o.email || '').toLowerCase().includes(q) ||
          (o.id || '').toLowerCase().includes(q) ||
          (o.address || '').toLowerCase().includes(q)
      )
    }
    if (statusFilter) list = list.filter((o) => o.status === statusFilter)
    return list
  }, [owners, search, statusFilter])

  const handleViewOwner = (owner) => {
    navigate(`/retail-outlet-details/${owner.id}`, { state: { owner } })
  }

  const activeCount = owners.filter((o) => o.status === OUTLET_OWNER_STATUS.ACTIVE).length

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Retail Outlet Owners</h1>
          <p className="text-sm text-gray-500">Onboarding, lifecycle management, and outlet operations</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/retail-outlets/register')}
            className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 shadow-lg shadow-green-500/30 transition-all transform hover:-translate-y-0.5"
          >
            <FaPlus size={14} />
            Register Outlet Owner
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Total Owners" value={owners.length} subtitle="All registered" color="bg-orange-500" />
        <StatCard title="Active" value={activeCount} subtitle="Fully operational" color="bg-green-500" />
        <StatCard title="Suspended" value={owners.filter((o) => o.status === OUTLET_OWNER_STATUS.SUSPENDED).length} subtitle="Lifecycle status" color="bg-red-500" />
      </div>

      <div className="bg-white border border-gray-100 rounded-xl p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex-1 min-w-[200px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, ID, address..."
              className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <FaFilter className="text-gray-500" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-green-500 text-sm">
              <option value="">All statuses</option>
              {Object.values(OUTLET_OWNER_STATUS).map((s) => (
                <option key={s} value={s}>{formatStatusLabel(s)}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-gray-50 border-b border-gray-100 p-3">
          <div className="flex items-center gap-3">
            <div className="w-6"></div>
            <div className="flex-1 grid grid-cols-1 gap-3 md:grid-cols-4">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Name / ID</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Phone</div>
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Address</div>
            </div>
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">Status / Actions</div>
          </div>
        </div>
        {filteredOwners.length === 0 ? (
          <div className="text-center text-gray-600 text-sm py-8">No retail outlet owners found</div>
        ) : (
          filteredOwners.map((owner) => <OwnerRow key={owner.id} owner={owner} onViewClick={handleViewOwner} />)
        )}
      </div>
    </div>
  )
}
