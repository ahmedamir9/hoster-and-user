'use client'
import Link from 'next/link'
import { MapPin, Users, Star, Heart } from 'lucide-react'
import { useState } from 'react'

interface ListingCardProps {
  listing: {
    id: string
    title: string
    location: string
    price: number
    priceUnit: string
    capacity: number
    rating: number
    reviewCount: number
    category: string
    images: string[]
    isFavorite: boolean
  }
  variant?: 'default' | 'horizontal'
}

export default function ListingCard({ listing, variant = 'default' }: ListingCardProps) {
  const [fav, setFav] = useState(listing.isFavorite)

  if (variant === 'horizontal') {
    return (
      <Link href={`/place?id=${listing.id}`} className="card card-hover flex gap-4 p-3 group">
        <div className="w-24 h-24 shrink-0 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center text-4xl">
          {listing.images[0]}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-slate-800 text-sm leading-snug truncate">{listing.title}</h3>
            <button onClick={e => { e.preventDefault(); setFav(!fav) }}
              className="shrink-0 p-1 rounded-lg hover:bg-red-50 transition-colors">
              <Heart size={15} className={fav ? 'text-red-500 fill-red-500' : 'text-slate-300'} />
            </button>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
            <MapPin size={11} className="text-brand-400" /> {listing.location}
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold text-slate-700">{listing.rating}</span>
              <span className="text-xs text-slate-400">({listing.reviewCount})</span>
            </div>
            <div className="text-sm font-bold text-brand-700">
              ${listing.price}<span className="text-xs font-normal text-slate-400">/{listing.priceUnit}</span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/place?id=${listing.id}`} className="card card-hover group block">
      {/* Image */}
      <div className="relative h-44 bg-gradient-to-br from-brand-100 via-brand-50 to-blue-100 flex items-center justify-center">
        <span className="text-6xl">{listing.images[0]}</span>
        <button
          onClick={e => { e.preventDefault(); setFav(!fav) }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-sm hover:bg-white transition-colors">
          <Heart size={15} className={fav ? 'text-red-500 fill-red-500' : 'text-slate-400'} />
        </button>
        <span className="absolute top-3 left-3 badge bg-brand-600 text-white">{listing.category}</span>
      </div>
      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-1 group-hover:text-brand-700 transition-colors">
          {listing.title}
        </h3>
        <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
          <MapPin size={11} className="text-brand-400" /> {listing.location}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1"><Users size={11} /> {listing.capacity}</span>
            <span className="flex items-center gap-1">
              <Star size={11} className="text-amber-400 fill-amber-400" />
              <span className="font-semibold text-slate-700">{listing.rating}</span>
              <span>({listing.reviewCount})</span>
            </span>
          </div>
          <div className="text-right">
            <span className="text-base font-bold text-brand-700">${listing.price}</span>
            <span className="text-xs text-slate-400">/{listing.priceUnit}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
