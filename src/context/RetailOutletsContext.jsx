import React, { createContext, useContext, useState, useCallback } from 'react'

// Status constants per documentation (Section 5.1 – no blacklisted for retail outlets)
export const OUTLET_OWNER_STATUS = {
  PENDING: 'pending',
  PENDING_VERIFICATION: 'pending_verification',
  VERIFIED: 'verified',
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  REJECTED: 'rejected',
  EXPIRED: 'expired',
  INACTIVE: 'inactive',
}

function buildInitialOwners() {
  return [
    {
      stakeholderId: 'STK-RO-001',
      id: 'RO-001',
      type: 'organization',
      legalName: 'GRA Filling Station Ltd',
      registrationNumber: 'RC 123456',
      taxId: 'TIN-987654321',
      address: 'GRA Phase 2, Port Harcourt, Nigeria',
      phone: '+234 802 345 6789',
      email: 'contact@grastation.com',
      status: OUTLET_OWNER_STATUS.ACTIVE,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      createdBy: 'admin',
      verificationNotes: '',
      businessRegistrationExpiry: '2025-12-31',
      retailLicenseExpiry: '2025-06-30',
      designatedContacts: [
        { name: 'Emeka Okonkwo', role: 'Manager', phone: '+234 803 111 2222', email: 'emeka@grastation.com' },
      ],
      deliveryPreferences: { hours: '06:00 - 22:00', documentationRequired: true },
      outlets: [
        { id: 'OUT-001', name: 'GRA Main Station', address: 'GRA Phase 2, Port Harcourt', licenseNumber: 'RL-GRA-001', capacity: '50,000L', status: 'active' },
      ],
      documents: [
        { type: 'business_registration', label: 'Certificate of Incorporation', uploadedAt: '2024-01-10', verified: true },
        { type: 'retail_license', label: 'Retail License', uploadedAt: '2024-01-10', verified: true },
      ],
      suspensionReason: null,
      suspensionEndDate: null,
      rejectReason: null,
    },
    {
      stakeholderId: 'STK-RO-002',
      id: 'RO-002',
      type: 'person',
      legalName: 'Mile 1 Petroleum Ventures',
      registrationNumber: '',
      taxId: '',
      address: 'Mile 1 Diobu, Port Harcourt',
      phone: '+234 803 456 7890',
      email: 'mile1petro@example.com',
      status: OUTLET_OWNER_STATUS.ACTIVE,
      createdAt: '2024-02-10',
      updatedAt: '2024-02-10',
      createdBy: 'admin',
      verificationNotes: '',
      businessRegistrationExpiry: null,
      retailLicenseExpiry: '2025-08-15',
      designatedContacts: [
        { name: 'Funke Adebayo', role: 'Owner', phone: '+234 804 333 4444', email: 'funke@example.com' },
      ],
      deliveryPreferences: { hours: '07:00 - 20:00', documentationRequired: true },
      outlets: [
        { id: 'OUT-002', name: 'Mile 1 Station', address: 'Mile 1 Diobu, PH', licenseNumber: 'RL-M1-002', capacity: '33,000L', status: 'active' },
      ],
      documents: [
        { type: 'retail_license', label: 'Retail License', uploadedAt: '2024-02-05', verified: true },
      ],
      suspensionReason: null,
      suspensionEndDate: null,
      rejectReason: null,
    },
    {
      stakeholderId: 'STK-RO-003',
      id: 'RO-003',
      type: 'organization',
      legalName: 'Trans Amadi Energy Ltd',
      registrationNumber: 'RC 789012',
      taxId: 'TIN-112233445',
      address: 'Trans Amadi Industrial Layout, Port Harcourt',
      phone: '+234 804 567 8901',
      email: 'info@transamadienergy.com',
      status: OUTLET_OWNER_STATUS.ACTIVE,
      createdAt: '2024-03-05',
      updatedAt: '2024-03-05',
      createdBy: 'admin',
      verificationNotes: '',
      businessRegistrationExpiry: '2026-01-01',
      retailLicenseExpiry: '2025-09-20',
      designatedContacts: [],
      deliveryPreferences: { hours: '06:00 - 22:00', documentationRequired: true },
      outlets: [
        { id: 'OUT-003', name: 'Trans Amadi Station', address: 'Trans Amadi, PH', licenseNumber: 'RL-TA-003', capacity: '45,000L', status: 'active' },
      ],
      documents: [
        { type: 'business_registration', label: 'Certificate of Incorporation', uploadedAt: '2024-03-01', verified: true },
        { type: 'retail_license', label: 'Retail License', uploadedAt: '2024-03-01', verified: true },
      ],
      suspensionReason: null,
      suspensionEndDate: null,
      rejectReason: null,
    },
  ]
}

function buildInitialAuditLog() {
  return [
    { id: 1, ownerId: 'RO-001', action: 'approved', by: 'admin', at: '2024-01-15T10:00:00Z' },
    { id: 2, ownerId: 'RO-002', action: 'approved', by: 'admin', at: '2024-02-10T09:00:00Z' },
  ]
}

const RetailOutletsContext = createContext(null)

export function RetailOutletsProvider({ children }) {
  const [owners, setOwners] = useState(buildInitialOwners)
  const [auditLog, setAuditLog] = useState(buildInitialAuditLog)

  const getOwnerById = useCallback(
    (id) => owners.find((o) => o.id === id) || null,
    [owners]
  )

  const updateOwner = useCallback((id, updates) => {
    setOwners((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : o
      )
    )
  }, [])

  const addOwner = useCallback(
    (owner) => {
      const newId = `RO-00${owners.length + 1}`
      const stakeholderId = `STK-RO-00${owners.length + 1}`
      const newOwner = {
        ...owner,
        id: newId,
        stakeholderId,
        status: owner.status || OUTLET_OWNER_STATUS.ACTIVE,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
        createdBy: 'admin',
        documents: owner.documents || [],
        outlets: owner.outlets || [],
        designatedContacts: owner.designatedContacts || [],
        suspensionReason: null,
        suspensionEndDate: null,
        rejectReason: null,
      }
      setOwners((prev) => [...prev, newOwner])
      return newOwner
    },
    [owners.length]
  )

  const addAuditEntry = useCallback((entry) => {
    const newEntry = { id: auditLog.length + 1, ...entry, at: new Date().toISOString() }
    setAuditLog((prev) => [...prev, newEntry])
  }, [auditLog.length])

  const getAuditByOwnerId = useCallback(
    (ownerId) =>
      auditLog.filter((e) => e.ownerId === ownerId).sort((a, b) => new Date(b.at) - new Date(a.at)),
    [auditLog]
  )

  const value = {
    owners,
    setOwners,
    getOwnerById,
    updateOwner,
    addOwner,
    auditLog,
    addAuditEntry,
    getAuditByOwnerId,
    OUTLET_OWNER_STATUS,
  }

  return (
    <RetailOutletsContext.Provider value={value}>{children}</RetailOutletsContext.Provider>
  )
}

export function useRetailOutlets() {
  const ctx = useContext(RetailOutletsContext)
  if (!ctx) throw new Error('useRetailOutlets must be used within RetailOutletsProvider')
  return ctx
}
