import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { FaTruck, FaUser, FaPhone, FaEnvelope, FaSearch, FaArrowRight } from 'react-icons/fa'
import coatOfArm from '../assets/coatofarm.png'
import { TANKER_DIRECTORY } from '../data/tankerDirectory'

function formatStatus(status) {
  return (status || '').replace(/\b\w/g, (c) => c.toUpperCase())
}

function getStatusClass(status) {
  if (status === 'active') return 'bg-emerald-500/10 text-emerald-700 border-emerald-200'
  if (status === 'maintenance') return 'bg-amber-500/10 text-amber-700 border-amber-200'
  if (status === 'inactive') return 'bg-slate-100 text-slate-600 border-slate-200'
  return 'bg-slate-100 text-slate-600 border-slate-200'
}

export default function TankerDirectoryLandingPage() {
  const [search, setSearch] = useState('')

  const filteredTankers = useMemo(() => {
    if (!search.trim()) return TANKER_DIRECTORY
    const q = search.toLowerCase()
    return TANKER_DIRECTORY.filter(
      (t) =>
        (t.id || '').toLowerCase().includes(q) ||
        (t.plateNumber || '').toLowerCase().includes(q) ||
        (t.registrationNumber || '').toLowerCase().includes(q) ||
        (t.ownerName || '').toLowerCase().includes(q) ||
        (t.ownerEmail || '').toLowerCase().includes(q) ||
        (t.ownerPhone || '').toLowerCase().includes(q)
    )
  }, [search])

  const uniqueOwners = useMemo(() => new Set(filteredTankers.map((t) => t.ownerId)).size, [filteredTankers])

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Background accent */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-32 w-64 h-64 bg-teal-100/40 rounded-full blur-3xl" />
      </div>

      {/* Header - higher z-index so it stays above scrolling content */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 ring-1 ring-slate-200/80 shadow-sm">
              <img src={coatOfArm} alt="" className="w-full h-full object-contain bg-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">PQAQC PRIMIS</h1>
              <p className="text-xs font-medium text-slate-500 mt-0.5">Tanker Directory</p>
            </div>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 rounded-xl shadow-lg shadow-emerald-500/25 hover:bg-emerald-700 hover:shadow-emerald-500/30 transition-all duration-200"
          >
            Sign in
            <FaArrowRight className="text-xs opacity-90" />
          </Link>
        </div>
      </header>

      <main className="relative z-0 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {/* Hero + search */}
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Tanker directory
          </h2>
          <p className="mt-2 text-slate-600 text-lg max-w-xl">
            All tankers in the system with their registered owners. Search by ID, plate, or owner.
          </p>

          <div className="mt-8">
            <div className="relative max-w-xl">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tankers, plates, owners..."
                className="w-full pl-11 pr-5 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-400 shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <span className="text-slate-600">
              <strong className="font-semibold text-slate-900">{filteredTankers.length}</strong> tanker{filteredTankers.length !== 1 ? 's' : ''}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-600">
              <strong className="font-semibold text-slate-900">{uniqueOwners}</strong> owner{uniqueOwners !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {/* Directory card */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200">
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4">Tanker</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4">Plate</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4">Capacity</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4">Owner</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-4 hidden sm:table-cell">Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTankers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-16 text-center">
                      <p className="text-slate-500 font-medium">No tankers match your search.</p>
                      <p className="text-slate-400 text-sm mt-1">Try a different term or clear the search.</p>
                    </td>
                  </tr>
                ) : (
                  filteredTankers.map((t) => (
                    <tr key={t.id} className="group hover:bg-slate-50/70 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{t.id}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{t.registrationNumber}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-700 bg-slate-100/80 px-2 py-0.5 rounded">{t.plateNumber}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">{t.capacity}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex text-xs font-semibold px-2.5 py-1 rounded-lg border ${getStatusClass(t.status)}`}>
                          {formatStatus(t.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0 text-emerald-600">
                            <FaUser className="text-sm" />
                          </span>
                          <div>
                            <div className="font-medium text-slate-900">{t.ownerName}</div>
                            <div className="text-xs text-slate-500">{t.ownerId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <div className="flex flex-col gap-1 text-sm text-slate-600">
                          <a href={`tel:${t.ownerPhone}`} className="flex items-center gap-2 hover:text-emerald-600 transition-colors">
                            <FaPhone className="text-slate-400 text-xs" /> {t.ownerPhone}
                          </a>
                          <a href={`mailto:${t.ownerEmail}`} className="flex items-center gap-2 hover:text-emerald-600 transition-colors truncate max-w-[220px]">
                            <FaEnvelope className="text-slate-400 text-xs flex-shrink-0" /> {t.ownerEmail}
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="relative z-0 mt-16 py-8 border-t border-slate-200/80 text-center">
        <p className="text-sm text-slate-500">
          PQAQC PRIMIS · Tanker Directory · TurboFlux Network Solutions Ltd
        </p>
      </footer>
    </div>
  )
}
