'use client'
import MainLayout from '@/components/layout/MainLayout'
import StarRating from '@/components/ui/StarRating'
import { mockListings, mockReviews } from '@/data/mock'
import {
  MapPin, Users, Bed, Bath, Wifi, Star, Heart, Share2,
  ChevronLeft, ArrowRight, Check, MessageSquare,
} from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

export default function PlacePage() {
  const params = useSearchParams()
  const id = params.get('id') || 'l1'
  const listing = mockListings.find(l => l.id === id) || mockListings[0]
  const reviews = mockReviews.filter(r => r.listingId === listing.id)

  const [fav, setFav] = useState(listing.isFavorite)
  const [activeImg, setActiveImg] = useState(0)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(1)
  const [booked, setBooked] = useState(false)

  const nights = checkIn && checkOut
    ? Math.max(0, Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000))
    : 0

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-5xl">

        {/* Back */}
        <Link href="/listings" className="inline-flex items-center gap-2 text-brand-600 font-medium text-sm mb-5 hover:gap-3 transition-all">
          <ChevronLeft size={16} /> Back to listings
        </Link>

        {/* Image Gallery */}
        <div className="mb-6">
          <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-brand-100 to-blue-200 flex items-center justify-center mb-3">
            <span className="text-8xl md:text-9xl">{listing.images[activeImg]}</span>
            <button onClick={() => setFav(!fav)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-md hover:bg-white transition-colors">
              <Heart size={18} className={fav ? 'text-red-500 fill-red-500' : 'text-slate-400'} />
            </button>
            <button className="absolute top-4 right-16 w-10 h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-md hover:bg-white transition-colors">
              <Share2 size={16} className="text-slate-600" />
            </button>
            <span className="absolute top-4 left-4 badge bg-brand-600 text-white">{listing.category}</span>
          </div>
          <div className="flex gap-2">
            {listing.images.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl transition-all
                  ${i === activeImg ? 'ring-2 ring-brand-600 bg-brand-50' : 'bg-slate-100 hover:bg-brand-50'}`}>
                {img}
              </button>
            ))}
          </div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{listing.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-brand-500" />{listing.location}</span>
                <span className="flex items-center gap-1.5"><Star size={14} className="text-amber-400 fill-amber-400" />
                  <strong className="text-slate-800">{listing.rating}</strong> ({listing.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Users, label: `${listing.capacity} guests` },
                { icon: Bed, label: `${listing.bedrooms} bedrooms` },
                { icon: Bath, label: `${listing.bathrooms} bathrooms` },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white border border-blue-100 rounded-xl px-4 py-2 text-sm text-slate-700 shadow-card">
                  <Icon size={15} className="text-brand-500" /> {label}
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="card p-5">
              <h3 className="font-bold text-slate-800 mb-3">About this place</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{listing.description}</p>
            </div>

            {/* Amenities */}
            <div className="card p-5">
              <h3 className="font-bold text-slate-800 mb-3">Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {listing.amenities.map(a => (
                  <div key={a} className="flex items-center gap-2 text-sm text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                      <Check size={11} className="text-brand-600" />
                    </div>
                    {a}
                  </div>
                ))}
              </div>
            </div>

            {/* Host */}
            <div className="card p-5">
              <h3 className="font-bold text-slate-800 mb-3">Hosted by</h3>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-xl">
                  {listing.host.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-slate-800">{listing.host}</div>
                  <div className="flex items-center gap-1 text-sm text-slate-500">
                    <Star size={12} className="text-amber-400 fill-amber-400" /> Superhost · 4+ years hosting
                  </div>
                  <button className="btn-ghost text-xs mt-1 px-2 py-1 flex items-center gap-1">
                    <MessageSquare size={12} /> Contact host
                  </button>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-slate-800">Guest Reviews</h3>
                <Link href="/reviews" className="btn-ghost text-sm flex items-center gap-1">
                  All reviews <ArrowRight size={14} />
                </Link>
              </div>
              <div className="space-y-4">
                {reviews.length > 0 ? reviews.map(r => (
                  <div key={r.id} className="card p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {r.author.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 text-sm">{r.author}</div>
                        <div className="flex items-center gap-2">
                          <StarRating value={r.rating} readonly size={13} />
                          <span className="text-xs text-slate-400">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-semibold text-slate-700 text-sm mb-1">{r.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{r.content}</p>
                  </div>
                )) : (
                  <div className="text-center py-8 text-slate-400">
                    <Star size={32} className="mx-auto mb-2 opacity-30" />
                    <p className="text-sm">No reviews yet. Be the first!</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Booking */}
          <div className="lg:col-span-1">
            <div className="card p-5 sticky top-24">
              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-3xl font-bold text-brand-700">${listing.price}</span>
                <span className="text-slate-400 text-sm">/{listing.priceUnit}</span>
              </div>

              {booked ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <Check size={28} className="text-green-600" />
                  </div>
                  <h3 className="font-bold text-slate-800 mb-1">Booking Confirmed!</h3>
                  <p className="text-slate-500 text-sm">You'll receive a confirmation email shortly.</p>
                  <button onClick={() => setBooked(false)} className="btn-outline w-full mt-4">Book Again</button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div>
                    <label className="label">Check-in</label>
                    <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)}
                      className="input-field" min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <label className="label">Check-out</label>
                    <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)}
                      className="input-field" min={checkIn || new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <label className="label">Guests</label>
                    <select value={guests} onChange={e => setGuests(Number(e.target.value))} className="input-field cursor-pointer">
                      {Array.from({ length: listing.capacity }, (_, i) => i + 1).map(n => (
                        <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>

                  {nights > 0 && (
                    <div className="bg-brand-50 rounded-xl p-3 space-y-1 text-sm">
                      <div className="flex justify-between text-slate-600">
                        <span>${listing.price} × {nights} nights</span>
                        <span>${listing.price * nights}</span>
                      </div>
                      <div className="flex justify-between text-slate-600">
                        <span>Service fee</span>
                        <span>${Math.round(listing.price * nights * 0.12)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-slate-800 pt-1 border-t border-brand-200 mt-1">
                        <span>Total</span>
                        <span>${Math.round(listing.price * nights * 1.12)}</span>
                      </div>
                    </div>
                  )}

                  <button onClick={() => setBooked(true)} className="btn-primary w-full py-3 text-base">
                    {nights > 0 ? `Book for $${Math.round(listing.price * nights * 1.12)}` : 'Reserve'}
                  </button>
                  <p className="text-xs text-center text-slate-400">You won't be charged yet</p>
                </div>
              )}

              <div className="flex items-center justify-center gap-1 mt-4 text-xs text-slate-400">
                <Wifi size={12} /> Free cancellation within 48 hours
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
