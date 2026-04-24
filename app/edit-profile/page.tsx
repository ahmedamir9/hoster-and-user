'use client'
import MainLayout from '@/components/layout/MainLayout'
import { mockUser } from '@/data/mock'
import { Camera, User, Mail, Phone, MapPin, FileText, Save, Check, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function EditProfilePage() {
  const [form, setForm] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: mockUser.phone,
    location: mockUser.location,
    bio: mockUser.bio,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    return e
  }

  const handleSave = async () => {
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-xl">
        <Link href="/profile" className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm mb-5 hover:gap-3 transition-all">
          <ChevronLeft size={16} /> Back to Profile
        </Link>

        <h1 className="section-title mb-1">Edit Profile</h1>
        <p className="text-slate-500 text-sm mb-6">Update your personal information</p>

        {/* Avatar section */}
        <div className="card p-6 mb-5">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-3xl font-bold">
                {form.name.charAt(0)}
              </div>
              <button className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center shadow-md hover:bg-brand-700 transition-colors">
                <Camera size={14} className="text-white" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm">{form.name}</p>
              <p className="text-slate-400 text-xs mt-0.5">{form.email}</p>
              <button className="text-brand-600 text-xs font-medium mt-2 hover:text-brand-800 transition-colors">
                Change photo
              </button>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="card p-6 space-y-5">
          <div>
            <label className="label">Full Name *</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className={`input-field pl-10 ${errors.name ? 'border-red-400' : ''}`}
                placeholder="Your full name" />
            </div>
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="label">Email Address *</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className={`input-field pl-10 ${errors.email ? 'border-red-400' : ''}`}
                placeholder="your@email.com" />
            </div>
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="label">Phone Number</label>
            <div className="relative">
              <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                className="input-field pl-10" placeholder="+20 100 000 0000" />
            </div>
          </div>

          <div>
            <label className="label">Location</label>
            <div className="relative">
              <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                className="input-field pl-10" placeholder="City, Country" />
            </div>
          </div>

          <div>
            <label className="label">Bio</label>
            <div className="relative">
              <FileText size={16} className="absolute left-3.5 top-3.5 text-slate-400" />
              <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
                className="input-field pl-10 min-h-[90px] resize-none"
                placeholder="Tell guests a bit about yourself..." />
            </div>
            <div className="text-right text-xs text-slate-400 mt-1">{form.bio.length}/200</div>
          </div>

          <button onClick={handleSave} disabled={loading || saved}
            className={`btn-primary w-full py-3 flex items-center justify-center gap-2 text-base
              ${saved ? 'bg-green-600 hover:bg-green-600' : ''}`}>
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : saved ? (
              <><Check size={18} /> Changes Saved!</>
            ) : (
              <><Save size={17} /> Save Changes</>
            )}
          </button>
        </div>

        {/* Danger zone */}
        <div className="mt-6 card p-5 border border-red-100 bg-red-50/30">
          <h3 className="font-semibold text-red-700 mb-1 text-sm">Danger Zone</h3>
          <p className="text-red-400 text-xs mb-3">These actions are irreversible. Please be careful.</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <button className="flex-1 py-2 px-4 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors">
              Deactivate Account
            </button>
            <button className="flex-1 py-2 px-4 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
