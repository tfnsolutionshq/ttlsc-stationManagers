import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  FaBuilding,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaUpload,
  FaArrowLeft,
  FaCheck,
  FaFileAlt,
  FaStore,
  FaUser,
} from 'react-icons/fa'
import DashboardLayout from '../Components/DashboardLayout/DashboardLayout'
import { useRetailOutlets, OUTLET_OWNER_STATUS } from '../context/RetailOutletsContext'
import { formatDate } from '../utils/formatDate'

const DOC_TYPES = [
  { id: 'business_registration', label: 'Certificate of Incorporation / Business Registration', description: 'Legal business registration document' },
  { id: 'retail_license', label: 'Retail License', description: 'Retail outlet / filling station license' },
]

const STEPS = [
  { num: 1, title: 'Business & Contact', short: 'Business' },
  { num: 2, title: 'Outlets', short: 'Outlets' },
  { num: 3, title: 'Documents', short: 'Documents' },
]

const INITIAL_FORM = {
  type: 'organization',
  legalName: '',
  registrationNumber: '',
  taxId: '',
  address: '',
  phone: '',
  email: '',
  businessRegistrationExpiry: '',
  retailLicenseExpiry: '',
  designatedContacts: [],
  deliveryPreferences: { hours: '06:00 - 22:00', documentationRequired: true },
  outlets: [{ name: '', address: '', licenseNumber: '', capacity: '', status: 'pending' }],
  documents: [],
}

const inputBase =
  'w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all'

export default function RegisterRetailOutletPage() {
  const navigate = useNavigate()
  const { addOwner } = useRetailOutlets()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [documentUploads, setDocumentUploads] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleOutletChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      outlets: prev.outlets.map((o, i) => (i === index ? { ...o, [field]: value } : o)),
    }))
  }

  const addOutlet = () => {
    setFormData((prev) => ({
      ...prev,
      outlets: [...prev.outlets, { name: '', address: '', licenseNumber: '', capacity: '', status: 'pending' }],
    }))
  }

  const removeOutlet = (index) => {
    if (formData.outlets.length <= 1) return
    setFormData((prev) => ({ ...prev, outlets: prev.outlets.filter((_, i) => i !== index) }))
  }

  const handleDocUpload = (docType, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const uploadedAt = new Date().toISOString().split('T')[0]
    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : null
    setDocumentUploads((prev) => {
      if (prev[docType]?.previewUrl) URL.revokeObjectURL(prev[docType].previewUrl)
      return { ...prev, [docType]: { fileName: file.name, previewUrl, uploadedAt } }
    })
    setFormData((prev) => ({
      ...prev,
      documents: [
        ...(prev.documents || []).filter((d) => d.type !== docType),
        { type: docType, label: DOC_TYPES.find((x) => x.id === docType)?.label || docType, uploadedAt, verified: false },
      ],
    }))
  }

  const removeDocument = (docType) => {
    setDocumentUploads((prev) => {
      if (prev[docType]?.previewUrl) URL.revokeObjectURL(prev[docType].previewUrl)
      const next = { ...prev }
      delete next[docType]
      return next
    })
    setFormData((prev) => ({
      ...prev,
      documents: (prev.documents || []).filter((d) => d.type !== docType),
    }))
  }

  const goNext = (e) => {
    e?.preventDefault()
    setStep((s) => Math.min(3, s + 1))
  }

  const goBack = () => setStep((s) => Math.max(1, s - 1))

  const handleSubmit = (e) => {
    e.preventDefault()
    const owner = {
      ...formData,
      status: OUTLET_OWNER_STATUS.ACTIVE,
      outlets: formData.outlets.map((o, i) => ({ ...o, id: `OUT-NEW-${Date.now()}-${i}` })),
    }
    const newOwner = addOwner(owner)
    navigate(`/retail-outlet-details/${newOwner.id}`)
  }

  const canProceedStep1 = formData.legalName && formData.email && formData.phone && formData.address
  const canProceedStep2 = formData.outlets.length > 0 && formData.outlets.every((o) => o.name && o.address && o.licenseNumber)

  return (
    <DashboardLayout activeMenuItem="retail-outlets">
      <div className="min-h-full bg-gradient-to-b from-gray-50/80 to-white">
        <div className="p-6 lg:p-8 w-full">
          <div className="mb-8">
            <button
              type="button"
              onClick={() => (step > 1 ? goBack() : navigate('/retail-outlets'))}
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 mb-4 transition-colors"
            >
              <FaArrowLeft className="text-xs" />
              {step > 1 ? 'Back' : 'Back to Retail Outlets'}
            </button>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 tracking-tight">Register Retail Outlet Owner</h1>
            <p className="mt-1 text-gray-500">Complete the steps below to onboard a retail outlet owner. All fields marked with * are required.</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between">
              {STEPS.map((s, i) => (
                <React.Fragment key={s.num}>
                  <button
                    type="button"
                    onClick={() => setStep(s.num)}
                    className={`flex flex-col items-center gap-2 group ${step === s.num ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <span
                      className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-all ${
                        step === s.num ? 'bg-green-500 text-white shadow-lg shadow-green-500/30' : step > s.num ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'
                      }`}
                    >
                      {step > s.num ? <FaCheck className="text-xs" /> : s.num}
                    </span>
                    <span className={`text-xs font-medium hidden sm:block ${step === s.num ? 'text-green-600' : 'text-gray-500'}`}>{s.short}</span>
                  </button>
                  {i < STEPS.length - 1 && (
                    <div className={`flex-1 h-1 mx-1 rounded-full transition-colors ${step > s.num ? 'bg-green-200' : 'bg-gray-200'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-center text-sm text-gray-500 mt-3 sm:hidden">Step {step} of 3: {STEPS[step - 1].title}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">Business & contact</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Legal name, registration, and contact details</p>
                </div>
                <div className="p-6 space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Legal name / Business name *</label>
                    <div className="relative">
                      <FaBuilding className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="legalName"
                        required
                        value={formData.legalName}
                        onChange={handleChange}
                        className={inputBase}
                        placeholder="Legal or trading name"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Registration number</label>
                      <input type="text" name="registrationNumber" value={formData.registrationNumber} onChange={handleChange} className={inputBase.replace('pl-10', 'pl-4')} placeholder="e.g. RC 123456" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Tax ID</label>
                      <input type="text" name="taxId" value={formData.taxId} onChange={handleChange} className={inputBase.replace('pl-10', 'pl-4')} placeholder="e.g. TIN-..." />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Address *</label>
                    <div className="relative">
                      <FaMapMarkerAlt className="absolute left-4 top-4 text-gray-400" />
                      <textarea name="address" required value={formData.address} onChange={handleChange} rows={2} className={inputBase + ' resize-none'} placeholder="Business address" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone *</label>
                      <div className="relative">
                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className={inputBase} placeholder="+234 800 000 0000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className={inputBase} placeholder="email@example.com" />
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Business registration expiry</label>
                      <input type="date" name="businessRegistrationExpiry" value={formData.businessRegistrationExpiry} onChange={handleChange} className={inputBase.replace('pl-10', 'pl-4')} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Retail license expiry</label>
                      <input type="date" name="retailLicenseExpiry" value={formData.retailLicenseExpiry} onChange={handleChange} className={inputBase.replace('pl-10', 'pl-4')} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold text-gray-900">Outlets</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Add one or more retail outlets / filling stations</p>
                  </div>
                  <button type="button" onClick={addOutlet} className="flex items-center gap-2 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600">
                    <FaStore /> Add outlet
                  </button>
                </div>
                <div className="p-6 space-y-5">
                  {formData.outlets.map((outlet, index) => (
                    <div key={index} className="border border-gray-200 rounded-xl p-4 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700">Outlet {index + 1}</span>
                        {formData.outlets.length > 1 && (
                          <button type="button" onClick={() => removeOutlet(index)} className="text-red-600 text-sm hover:text-red-700">Remove</button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                          <input
                            value={outlet.name}
                            onChange={(e) => handleOutletChange(index, 'name', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="Outlet name"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                          <input
                            value={outlet.address}
                            onChange={(e) => handleOutletChange(index, 'address', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="Full address"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">License number *</label>
                          <input
                            value={outlet.licenseNumber}
                            onChange={(e) => handleOutletChange(index, 'licenseNumber', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="e.g. RL-001"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                          <input
                            value={outlet.capacity}
                            onChange={(e) => handleOutletChange(index, 'capacity', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm"
                            placeholder="e.g. 50,000L"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100">
                  <h2 className="text-base font-semibold text-gray-900">Document upload</h2>
                  <p className="text-sm text-gray-500 mt-0.5">Upload business registration and retail license.</p>
                </div>
                <div className="p-6 space-y-5">
                  {DOC_TYPES.map((doc) => (
                    <div key={doc.id} className="rounded-xl border border-gray-200 overflow-hidden">
                      {!documentUploads[doc.id] ? (
                        <label className="flex flex-col items-center justify-center gap-3 p-8 cursor-pointer bg-gray-50 hover:bg-green-50/50 border-2 border-dashed border-gray-200 hover:border-green-300 transition-all group">
                          <span className="w-14 h-14 rounded-full bg-gray-100 group-hover:bg-green-100 flex items-center justify-center">
                            <FaUpload className="text-gray-400 group-hover:text-green-500 text-xl transition-colors" />
                          </span>
                          <div className="text-center">
                            <p className="text-sm font-medium text-gray-700">{doc.label}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{doc.description}</p>
                            <p className="text-xs text-gray-400 mt-2">Click to choose image or PDF</p>
                          </div>
                          <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => handleDocUpload(doc.id, e)} />
                        </label>
                      ) : (
                        <div className="flex items-center gap-4 p-4 bg-white">
                          {documentUploads[doc.id].previewUrl ? (
                            <div className="w-20 h-20 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 shrink-0">
                              <img src={documentUploads[doc.id].previewUrl} alt={doc.label} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="w-20 h-20 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0">
                              <FaFileAlt className="text-gray-400 text-2xl" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{documentUploads[doc.id].fileName}</p>
                            <p className="text-xs text-gray-500 mt-0.5">Uploaded {formatDate(documentUploads[doc.id].uploadedAt)}</p>
                            <button type="button" onClick={() => removeDocument(doc.id)} className="mt-2 text-xs font-medium text-red-600 hover:text-red-700">Remove and re-upload</button>
                          </div>
                          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 shrink-0"><FaCheck className="text-xs" /></span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col-reverse sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
              <div>
                {step > 1 ? (
                  <button type="button" onClick={goBack} className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">Back</button>
                ) : (
                  <button type="button" onClick={() => navigate('/retail-outlets')} className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Cancel</button>
                )}
              </div>
              <div className="flex justify-end">
                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
                    className="px-6 py-2.5 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-500/25 transition-all flex items-center gap-2"
                  >
                    Continue <FaArrowLeft className="rotate-180 text-xs" />
                  </button>
                ) : (
                  <button type="submit" className="px-6 py-2.5 bg-green-500 text-white text-sm font-semibold rounded-xl hover:bg-green-600 shadow-lg shadow-green-500/25 transition-all flex items-center gap-2">
                    <FaCheck /> Register outlet owner
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
