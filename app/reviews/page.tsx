'use client'
import MainLayout from '@/components/layout/MainLayout'
import StarRating from '@/components/ui/StarRating'
import { mockReviews, mockListings } from '@/data/mock'
import { Star, ThumbsUp, Filter, Plus, Check } from 'lucide-react'
import { useState } from 'react'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(mockReviews)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState(0)
  const [newReview, setNewReview] = useState({
    rating: 0, title: '', content: '', listingId: 'l1'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length || 0
  const dist = [5,4,3,2,1].map(n => ({
    star: n,
    count: reviews.filter(r => r.rating === n).length,
    pct: Math.round(reviews.filter(r => r.rating === n).length / reviews.length * 100) || 0
  }))

  const filtered = filter > 0 ? reviews.filter(r => r.rating === filter) : reviews

  const validate = () => {
    const e: Record<string, string> = {}
    if (!newReview.rating) e.rating = 'Please select a rating'
    if (!newReview.title.trim()) e.title = 'Title required'
    if (!newReview.content.trim() || newReview.content.length < 20) e.content = 'Write at least 20 characters'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = () => {
    if (!validate()) return
    const r = {
      id: `r${Date.now()}`,
      listingId: newReview.listingId,
      author: 'Ahmed Hassan',
      authorAvatar: '',
      rating: newReview.rating,
      title: newReview.title,
      content: newReview.content,
      date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      helpful: 0,
    }
    setReviews([r, ...reviews])
    setNewReview({ rating: 0, title: '', content: '', listingId: 'l1' })
    setSubmitted(true)
    setTimeout(() => { setShowForm(false); setSubmitted(false) }, 1500)
  }

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-2xl">
        <div className="flex items-center justify-between mb-6">
          <h1 className="section-title">Reviews</h1>
          <button onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> Write Review
          </button>
        </div>

        {/* Rating summary */}
        <div className="card p-5 mb-5">
          <div className="flex gap-6 items-center">
            <div className="text-center">
              <div className="text-5xl font-bold text-brand-700">{avgRating.toFixed(1)}</div>
              <StarRating value={Math.round(avgRating)} readonly size={16} />
              <div className="text-xs text-slate-400 mt-1">{reviews.length} reviews</div>
            </div>
            <div className="flex-1 space-y-1.5">
              {dist.map(d => (
                <div key={d.star} className="flex items-center gap-2">
                  <button onClick={() => setFilter(filter === d.star ? 0 : d.star)}
                    className={`text-xs font-medium w-5 shrink-0 text-right transition-colors ${filter === d.star ? 'text-brand-600' : 'text-slate-500'}`}>
                    {d.star}★
                  </button>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full transition-all" style={{ width: `${d.pct}%` }} />
                  </div>
                  <span className="text-xs text-slate-400 w-7">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
          {filter > 0 && (
            <button onClick={() => setFilter(0)} className="text-xs text-brand-600 mt-3 hover:underline">
              Clear filter
            </button>
          )}
        </div>

        {/* Review Form */}
        {showForm && (
          <div className="card p-5 mb-5 border-2 border-brand-200">
            <h3 className="font-bold text-slate-800 mb-4">Write a Review</h3>
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                  <Check size={24} className="text-green-600" />
                </div>
                <p className="font-semibold text-slate-800">Review submitted!</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="label">Select Property</label>
                  <select value={newReview.listingId}
                    onChange={e => setNewReview({ ...newReview, listingId: e.target.value })}
                    className="input-field cursor-pointer">
                    {mockListings.map(l => (
                      <option key={l.id} value={l.id}>{l.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label">Your Rating *</label>
                  <StarRating value={newReview.rating} onChange={r => setNewReview({ ...newReview, rating: r })} size={28} />
                  {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating}</p>}
                </div>
                <div>
                  <label className="label">Review Title *</label>
                  <input value={newReview.title}
                    onChange={e => setNewReview({ ...newReview, title: e.target.value })}
                    className={`input-field ${errors.title ? 'border-red-400' : ''}`}
                    placeholder="Summarize your experience" />
                  {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                </div>
                <div>
                  <label className="label">Your Review *</label>
                  <textarea value={newReview.content}
                    onChange={e => setNewReview({ ...newReview, content: e.target.value })}
                    className={`input-field min-h-[100px] resize-none ${errors.content ? 'border-red-400' : ''}`}
                    placeholder="Share details about your stay — what did you love? Anything to improve?" />
                  <div className="flex justify-between mt-1">
                    {errors.content
                      ? <p className="text-red-500 text-xs">{errors.content}</p>
                      : <span />}
                    <span className="text-xs text-slate-400">{newReview.content.length}/500</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setShowForm(false)} className="btn-outline flex-1">Cancel</button>
                  <button onClick={submit} className="btn-primary flex-1">Submit Review</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Filter bar */}
        {filter > 0 && (
          <div className="flex items-center gap-2 mb-4">
            <Filter size={14} className="text-brand-600" />
            <span className="text-sm text-slate-600">Showing {filter}★ reviews</span>
            <span className="badge bg-brand-100 text-brand-700">{filtered.length}</span>
          </div>
        )}

        {/* Reviews list */}
        <div className="space-y-4">
          {filtered.map((review, i) => (
            <div key={review.id} className="card p-5" style={{ opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.07}s forwards` }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold shrink-0">
                  {review.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-slate-800 text-sm">{review.author}</div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <StarRating value={review.rating} readonly size={13} />
                        <span className="text-xs text-slate-400">{review.date}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded-full">
                      {review.rating}.0
                    </span>
                  </div>
                </div>
              </div>
              <h4 className="font-semibold text-slate-800 text-sm mb-1.5">{review.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">{review.content}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 border-t border-slate-100 pt-3">
                <button className="flex items-center gap-1.5 hover:text-brand-600 transition-colors">
                  <ThumbsUp size={12} /> Helpful ({review.helpful})
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <Star size={32} className="mx-auto mb-2 opacity-30" />
              <p>No reviews for this rating</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
