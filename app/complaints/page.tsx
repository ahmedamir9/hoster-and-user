'use client'
import MainLayout from '@/components/layout/MainLayout'
import { mockListings } from '@/data/mock'
import { Flag, AlertTriangle, CheckCircle, ChevronLeft, Send, Shield } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const complaintTypes = [
  { id: 'misleading', label: 'Misleading Listing', icon: '📋', desc: 'Property doesn\'t match description' },
  { id: 'fraud', label: 'Fraudulent Activity', icon: '🚫', desc: 'Suspicious or scam behavior' },
  { id: 'unsafe', label: 'Safety Concern', icon: '⚠️', desc: 'Unsafe conditions or hazards' },
  { id: 'behavior', label: 'Host Behavior', icon: '👤', desc: 'Inappropriate host conduct' },
  { id: 'payment', label: 'Payment Issue', icon: '💳', desc: 'Billing or payment problems' },
  { id: 'other', label: 'Other', icon: '📝', desc: 'Something else not listed' },
]

export default function ComplaintsPage() {
  const [form, setForm] = useState({
    type: '',
    listingId: '',
    subject: '',
    description: '',
    contact: '',
    urgent: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.type) e.type = 'Please select a complaint type'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.description.trim() || form.description.length < 30) e.description = 'Please provide at least 30 characters of detail'
    return e
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setSubmitted(true)
  }

  if (submitted) return (
    <MainLayout>
      <div className="page-container py-20 max-w-md">
        <div className="card p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={36} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Report Submitted</h2>
          <p className="text-slate-500 text-sm mb-2">Thank you for helping keep StayHub safe.</p>
          <p className="text-slate-400 text-sm mb-6">Our team will review your complaint within 24–48 hours. You'll receive a response at your registered email.</p>
          <div className="bg-brand-50 rounded-xl p-4 mb-6 text-left">
            <div className="text-xs font-bold text-brand-700 uppercase tracking-wide mb-1">Reference ID</div>
            <div className="font-mono font-bold text-brand-800">RPT-{Date.now().toString().slice(-6)}</div>
          </div>
          <Link href="/home" className="btn-primary w-full flex items-center justify-center gap-2">
            <Shield size={16} /> Back to Home
          </Link>
        </div>
      </div>
    </MainLayout>
  )

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-xl">
        <Link href="/home" className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm mb-5 hover:gap-3 transition-all">
          <ChevronLeft size={16} /> Back
        </Link>

        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
            <Flag size={18} className="text-red-600" />
          </div>
          <div>
            <h1 className="section-title">Submit a Complaint</h1>
            <p className="text-slate-500 text-sm">Help us maintain a safe community</p>
          </div>
        </div>

        {/* Info banner */}
        <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4 my-5">
          <AlertTriangle size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            All complaints are reviewed by our Trust & Safety team. False reports may result in account suspension.
            For emergencies, contact local authorities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Type */}
          <div>
            <label className="label">Complaint Type *</label>
            <div className="grid grid-cols-2 gap-2">
              {complaintTypes.map(ct => (
                <button key={ct.id} type="button" onClick={() => setForm({ ...form, type: ct.id })}
                  className={`flex items-start gap-3 p-3 rounded-xl border text-left transition-all
                    ${form.type === ct.id
                      ? 'border-brand-500 bg-brand-50 shadow-sm'
                      : 'border-blue-100 bg-white hover:border-brand-300 hover:bg-brand-50'}`}>
                  <span className="text-xl shrink-0">{ct.icon}</span>
                  <div>
                    <div className={`text-xs font-semibold ${form.type === ct.id ? 'text-brand-700' : 'text-slate-700'}`}>
                      {ct.label}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{ct.desc}</div>
                  </div>
                </button>
              ))}
            </div>
            {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
          </div>

          {/* Related Listing */}
          <div>
            <label className="label">Related Listing <span className="font-normal text-slate-400">(optional)</span></label>
            <select value={form.listingId} onChange={e => setForm({ ...form, listingId: e.target.value })}
              className="input-field cursor-pointer">
              <option value="">No specific listing</option>
              {mockListings.map(l => (
                <option key={l.id} value={l.id}>{l.title}</option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="label">Subject *</label>
            <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}
              className={`input-field ${errors.subject ? 'border-red-400' : ''}`}
              placeholder="Brief summary of the issue" />
            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="label">Detailed Description *</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className={`input-field min-h-[130px] resize-none ${errors.description ? 'border-red-400' : ''}`}
              placeholder="Please provide as much detail as possible — dates, names, what happened, evidence..." />
            <div className="flex items-center justify-between mt-1">
              {errors.description
                ? <p className="text-red-500 text-xs">{errors.description}</p>
                : <span className="text-xs text-slate-400">Min. 30 characters</span>}
              <span className="text-xs text-slate-400">{form.description.length}/1000</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <label className="label">Preferred Contact <span className="font-normal text-slate-400">(optional)</span></label>
            <input value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })}
              className="input-field" placeholder="Phone or alternate email" />
          </div>

          {/* Urgent toggle */}
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-blue-100 hover:bg-brand-50 transition-colors">
            <input type="checkbox" checked={form.urgent}
              onChange={e => setForm({ ...form, urgent: e.target.checked })}
              className="w-4 h-4 accent-red-600" />
            <div>
              <div className="text-sm font-semibold text-slate-800">Mark as Urgent</div>
              <div className="text-xs text-slate-400">This issue poses an immediate safety risk</div>
            </div>
          </label>

          <button type="submit" disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-base">
            {loading
              ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : <><Send size={17} /> Submit Complaint</>}
          </button>
        </form>
      </div>
    </MainLayout>
  )
}
