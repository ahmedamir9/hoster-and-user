'use client'
import MainLayout from '@/components/layout/MainLayout'
import { categories } from '@/data/mock'
import { Upload, Plus, X, Check, MapPin, DollarSign, Users, Bed, Bath } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const amenitiesList = ['WiFi', 'Pool', 'Parking', 'Kitchen', 'AC', 'Garden', 'Gym', 'Beach Access', 'Breakfast', 'Pets Allowed', 'Sea View', 'Balcony']

const steps = ['Basic Info', 'Location & Price', 'Amenities', 'Photos']

export default function AddListingPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', category: '',
    location: '', price: '', capacity: '', bedrooms: '', bathrooms: '',
    amenities: [] as string[],
    images: [] as string[],
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const toggleAmenity = (a: string) => {
    setForm(prev => ({
      ...prev,
      amenities: prev.amenities.includes(a)
        ? prev.amenities.filter(x => x !== a)
        : [...prev.amenities, a],
    }))
  }

  const validateStep = () => {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!form.title.trim()) e.title = 'Title is required'
      if (!form.description.trim()) e.description = 'Description is required'
      if (!form.category) e.category = 'Select a category'
    }
    if (step === 1) {
      if (!form.location.trim()) e.location = 'Location is required'
      if (!form.price || Number(form.price) <= 0) e.price = 'Valid price required'
      if (!form.capacity || Number(form.capacity) <= 0) e.capacity = 'Capacity required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validateStep()) setStep(s => Math.min(s + 1, 3)) }
  const back = () => setStep(s => Math.max(s - 1, 0))

  const submit = () => {
    setSubmitted(true)
    setTimeout(() => router.push('/listings'), 2000)
  }

  if (submitted) return (
    <MainLayout>
      <div className="page-container py-20 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <Check size={36} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Listing Created!</h2>
        <p className="text-slate-500 mb-6">Your property has been submitted for review. You'll be redirected shortly.</p>
        <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    </MainLayout>
  )

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-2xl">
        <h1 className="section-title mb-1">Add New Listing</h1>
        <p className="text-slate-500 text-sm mb-6">Share your property with thousands of travelers</p>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all
                ${i < step ? 'bg-green-500 text-white' : i === step ? 'bg-brand-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:inline ${i === step ? 'text-brand-700' : 'text-slate-400'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i < step ? 'bg-green-400' : 'bg-slate-200'}`} />}
            </div>
          ))}
        </div>

        <div className="card p-6 space-y-5">
          {/* Step 0: Basic Info */}
          {step === 0 && (
            <>
              <div>
                <label className="label">Property Title *</label>
                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                  className={`input-field ${errors.title ? 'border-red-400' : ''}`}
                  placeholder="e.g. Luxury Villa with Pool" />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="label">Description *</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  className={`input-field min-h-[120px] resize-none ${errors.description ? 'border-red-400' : ''}`}
                  placeholder="Describe your property — highlights, unique features, nearby attractions..." />
                <div className="text-right text-xs text-slate-400 mt-1">{form.description.length}/500</div>
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
              </div>
              <div>
                <label className="label">Category *</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {categories.filter(c => c !== 'All').map(cat => (
                    <button key={cat} type="button" onClick={() => setForm({ ...form, category: cat })}
                      className={`px-3 py-2 rounded-xl text-sm font-medium border transition-all
                        ${form.category === cat ? 'bg-brand-600 text-white border-brand-600' : 'border-blue-100 text-slate-700 hover:border-brand-400 hover:bg-brand-50'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
              </div>
            </>
          )}

          {/* Step 1: Location & Price */}
          {step === 1 && (
            <>
              <div>
                <label className="label">Location *</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })}
                    className={`input-field pl-10 ${errors.location ? 'border-red-400' : ''}`}
                    placeholder="City, Country" />
                </div>
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>
              <div>
                <label className="label">Price per night ($) *</label>
                <div className="relative">
                  <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })}
                    className={`input-field pl-10 ${errors.price ? 'border-red-400' : ''}`}
                    placeholder="0" min="0" />
                </div>
                {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="label">Capacity *</label>
                  <div className="relative">
                    <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="number" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })}
                      className={`input-field pl-9 ${errors.capacity ? 'border-red-400' : ''}`}
                      placeholder="0" min="1" />
                  </div>
                  {errors.capacity && <p className="text-red-500 text-xs mt-1">{errors.capacity}</p>}
                </div>
                <div>
                  <label className="label">Bedrooms</label>
                  <div className="relative">
                    <Bed size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="number" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })}
                      className="input-field pl-9" placeholder="0" min="0" />
                  </div>
                </div>
                <div>
                  <label className="label">Bathrooms</label>
                  <div className="relative">
                    <Bath size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="number" value={form.bathrooms} onChange={e => setForm({ ...form, bathrooms: e.target.value })}
                      className="input-field pl-9" placeholder="0" min="0" />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 2: Amenities */}
          {step === 2 && (
            <div>
              <label className="label">Select Amenities</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {amenitiesList.map(a => (
                  <button key={a} type="button" onClick={() => toggleAmenity(a)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium border transition-all
                      ${form.amenities.includes(a)
                        ? 'bg-brand-600 text-white border-brand-600'
                        : 'border-blue-100 text-slate-700 hover:border-brand-400 hover:bg-brand-50'}`}>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0
                      ${form.amenities.includes(a) ? 'bg-white/20' : 'bg-slate-100'}`}>
                      {form.amenities.includes(a) && <Check size={10} className="text-white" />}
                    </div>
                    {a}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">{form.amenities.length} amenities selected</p>
            </div>
          )}

          {/* Step 3: Photos */}
          {step === 3 && (
            <div>
              <label className="label">Property Photos</label>
              <div className="border-2 border-dashed border-blue-200 rounded-2xl p-8 text-center hover:border-brand-400 hover:bg-brand-50 transition-colors cursor-pointer">
                <Upload size={32} className="text-brand-400 mx-auto mb-3" />
                <p className="font-semibold text-slate-700">Upload photos</p>
                <p className="text-slate-400 text-sm mt-1">PNG, JPG up to 10MB each</p>
                <button type="button" className="btn-outline mt-4 text-sm">Choose Files</button>
              </div>
              {/* Preview placeholders */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                {['🏠', '🏊', '🌿'].map((emoji, i) => (
                  <div key={i} className="relative aspect-square rounded-xl bg-gradient-to-br from-brand-100 to-blue-100 flex items-center justify-center">
                    <span className="text-3xl">{emoji}</span>
                    <button className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 flex items-center justify-center">
                      <X size={12} className="text-white" />
                    </button>
                  </div>
                ))}
                <button className="aspect-square rounded-xl border-2 border-dashed border-blue-200 flex items-center justify-center hover:border-brand-400 hover:bg-brand-50 transition-colors">
                  <Plus size={20} className="text-brand-400" />
                </button>
              </div>
            </div>
          )}

          {/* Nav buttons */}
          <div className="flex gap-3 pt-2">
            {step > 0 && (
              <button onClick={back} className="btn-outline flex-1">Back</button>
            )}
            {step < 3 ? (
              <button onClick={next} className="btn-primary flex-1">Continue</button>
            ) : (
              <button onClick={submit} className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Check size={16} /> Submit Listing
              </button>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
