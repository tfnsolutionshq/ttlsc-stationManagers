import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
  FaStore,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFileAlt,
  FaExclamationTriangle,
  FaUser,
} from 'react-icons/fa'
import { useRetailOutlets, OUTLET_OWNER_STATUS } from '../../context/RetailOutletsContext'
import { formatDate, formatDateTime } from '../../utils/formatDate'
import SuspendModal from './SuspendModal'

function getStatusBadgeClass(status) {
  const map = {
    [OUTLET_OWNER_STATUS.PENDING]: 'bg-gray-100 text-gray-700 border-gray-200',
    [OUTLET_OWNER_STATUS.PENDING_VERIFICATION]: 'bg-amber-50 text-amber-700 border-amber-200',
    [OUTLET_OWNER_STATUS.ACTIVE]: 'bg-green-50 text-green-700 border-green-200',
    [OUTLET_OWNER_STATUS.SUSPENDED]: 'bg-amber-50 text-amber-700 border-amber-200',
    [OUTLET_OWNER_STATUS.REJECTED]: 'bg-red-50 text-red-700 border-red-200',
    [OUTLET_OWNER_STATUS.EXPIRED]: 'bg-orange-50 text-orange-700 border-orange-200',
    [OUTLET_OWNER_STATUS.INACTIVE]: 'bg-gray-100 text-gray-600 border-gray-200',
  }
  return map[status] || 'bg-gray-100 text-gray-700 border-gray-200'
}

function formatStatusLabel(s) {
  return (s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function RetailOutletDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getOwnerById, getAuditByOwnerId } = useRetailOutlets()
  const [activeModal, setActiveModal] = useState(null)

  const owner = getOwnerById(id)
  const auditEntries = getAuditByOwnerId(id)

  if (!owner) {
    return (
      <div className="p-6">
        <div className="text-center text-gray-600">
          <p>Retail outlet owner not found</p>
          <button onClick={() => navigate('/retail-outlets')} className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
            Back to Retail Outlets
          </button>
        </div>
      </div>
    )
  }

  const name = owner.legalName
  const canSuspend = owner.status === OUTLET_OWNER_STATUS.ACTIVE || owner.status === OUTLET_OWNER_STATUS.VERIFIED

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-4">
        <button onClick={() => navigate('/retail-outlets')} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600">
          <FaArrowLeft />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Retail Outlet Owner Details</h1>
          <p className="text-sm text-gray-500">Profile, outlets, documents, and lifecycle</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {canSuspend && <button onClick={() => setActiveModal('suspend')} className="flex items-center gap-2 px-3 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 text-sm"><FaExclamationTriangle /> Suspend</button>}
        </div>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="w-20 h-20 rounded-xl border border-gray-100 flex-shrink-0 bg-green-100 flex items-center justify-center">
            <span className="text-green-700 font-bold text-2xl">{(name || 'O').charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-semibold text-gray-900">{name}</h2>
            <p className="text-sm text-gray-500">{owner.id} · Stakeholder: {owner.stakeholderId}</p>
            <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full border ${getStatusBadgeClass(owner.status)}`}>
              {formatStatusLabel(owner.status)}
            </span>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-2"><FaEnvelope /> {owner.email}</span>
            <span className="flex items-center gap-2"><FaPhone /> {owner.phone}</span>
            <span className="flex items-center gap-2"><FaMapMarkerAlt /> {owner.address || '—'}</span>
          </div>
        </div>
      </div>

      {/* Business details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Business (Stakeholder)</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="text-gray-500">Type:</span> {owner.type === 'organization' ? 'Organization' : 'Person'}</li>
            {owner.registrationNumber && <li><span className="text-gray-500">Registration:</span> {owner.registrationNumber}</li>}
            {owner.taxId && <li><span className="text-gray-500">Tax ID:</span> {owner.taxId}</li>}
            {owner.businessRegistrationExpiry && <li><span className="text-gray-500">Registration expiry:</span> {formatDate(owner.businessRegistrationExpiry)}</li>}
            {owner.retailLicenseExpiry && <li><span className="text-gray-500">Retail license expiry:</span> {formatDate(owner.retailLicenseExpiry)}</li>}
          </ul>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Delivery Preferences</h3>
          <ul className="space-y-2 text-sm">
            <li><span className="text-gray-500">Hours:</span> {owner.deliveryPreferences?.hours || '—'}</li>
            <li><span className="text-gray-500">Documentation required:</span> {owner.deliveryPreferences?.documentationRequired ? 'Yes' : 'No'}</li>
          </ul>
        </div>
      </div>

      {/* Outlets */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><FaStore /> Outlets</h3>
        <div className="space-y-3">
          {(owner.outlets || []).map((outlet) => (
            <div key={outlet.id} className="border border-gray-100 rounded-lg p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-medium text-gray-900">{outlet.name}</p>
                <p className="text-sm text-gray-600">{outlet.address}</p>
                <p className="text-xs text-gray-500">License: {outlet.licenseNumber} · Capacity: {outlet.capacity}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full border ${outlet.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                {outlet.status}
              </span>
            </div>
          ))}
          {(!owner.outlets || owner.outlets.length === 0) && <p className="text-sm text-gray-500">No outlets registered.</p>}
        </div>
      </div>

      {/* Designated contacts */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><FaUser /> Designated Contacts</h3>
        <div className="space-y-2">
          {(owner.designatedContacts || []).map((c, i) => (
            <div key={i} className="flex flex-wrap gap-4 text-sm">
              <span className="font-medium text-gray-800">{c.name}</span>
              <span className="text-gray-500">{c.role}</span>
              <span className="text-gray-600">{c.phone}</span>
              <span className="text-gray-600">{c.email}</span>
            </div>
          ))}
          {(!owner.designatedContacts || owner.designatedContacts.length === 0) && <p className="text-sm text-gray-500">No designated contacts.</p>}
        </div>
      </div>

      {/* Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4 flex items-center gap-2"><FaFileAlt /> Documents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {(owner.documents || []).map((doc, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-800">{doc.label}</p>
              <p className="text-xs text-gray-500">Uploaded: {formatDate(doc.uploadedAt)}</p>
              <span className="text-xs text-gray-600">On file</span>
            </div>
          ))}
          {(!owner.documents || owner.documents.length === 0) && <p className="text-sm text-gray-500 col-span-full">No documents uploaded.</p>}
        </div>
      </div>

      {/* Status notes - suspension only */}
      {owner.suspensionReason && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Status Notes</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li><span className="text-amber-600 font-medium">Suspension:</span> {owner.suspensionReason} {owner.suspensionEndDate && `(End: ${formatDate(owner.suspensionEndDate)})`}</li>
          </ul>
        </div>
      )}

      {/* Audit log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">Audit Log</h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {auditEntries.map((entry) => (
            <div key={entry.id} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
              <span className="text-gray-700">{entry.action}</span>
              <span className="text-gray-500 text-xs">{formatDateTime(entry.at)}</span>
            </div>
          ))}
          {auditEntries.length === 0 && <p className="text-sm text-gray-500">No audit entries.</p>}
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'suspend' && <SuspendModal owner={owner} isOpen onClose={() => setActiveModal(null)} onSuccess={() => setActiveModal(null)} />}
    </div>
  )
}
