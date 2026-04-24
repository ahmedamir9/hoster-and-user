'use client'
import MainLayout from '@/components/layout/MainLayout'
import ListingCard from '@/components/cards/ListingCard'
import { mockListings, mockUser } from '@/data/mock'
import { Search, MapPin, TrendingUp, Star, ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const featured = mockListings.filter(l => l.featured)
const stats = [
  { label: 'Properties', value: '1,200+' },
  { label: 'Happy Guests', value: '8,500+' },
  { label: 'Cities', value: '24' },
]

export default function HomePage() {
  const [search, setSearch] = useState('')

  return (
    <MainLayout>
      <div className="page-container py-6 space-y-8">

        {/* Hero */}
        <section className="relative bg-gradient-to-r from-brand-700 to-brand-900 rounded-3xl overflow-hidden px-6 py-8 md:px-10 md:py-12">
          {/* Bg circles */}
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/5 blur-2xl" />

          <div className="relative z-10 max-w-lg">
            <div className="flex items-center gap-2 badge bg-white/10 text-white w-fit mb-3">
              <Sparkles size={12} /> Top destinations 2025
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-2">
              Find your perfect<br />
              <span className="text-brand-300">stay in Egypt</span>
            </h2>
            <p className="text-brand-200 text-sm md:text-base mb-6">
              Unique stays for every style and budget
            </p>

            {/* Search */}
            <div className="flex gap-2 bg-white rounded-2xl p-2 shadow-lg max-w-md">
              <div className="flex items-center gap-2 flex-1 px-3">
                <Search size={16} className="text-brand-500 shrink-0" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="flex-1 text-sm outline-none text-slate-800 placeholder-slate-400 bg-transparent"
                  placeholder="Search by city, property..." />
              </div>
              <Link href={`/listings?q=${search}`}
                className="btn-primary text-sm py-2 px-5 rounded-xl whitespace-nowrap">
                Search
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex gap-6 mt-6">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-white font-bold text-lg md:text-xl">{s.value}</div>
                  <div className="text-brand-300 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Welcome chip */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="section-title">Welcome back, {mockUser.name.split(' ')[0]} 👋</h2>
            <p className="text-slate-500 text-sm mt-0.5">Discover your next adventure</p>
          </div>
          <Link href="/listings" className="btn-ghost text-sm flex items-center gap-1">
            See all <ArrowRight size={14} />
          </Link>
        </div>

        {/* Featured Listings */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-brand-600" />
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide">Featured Stays</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featured.map((l, i) => (
              <div key={l.id} style={{ animationDelay: `${i * 0.07}s`, opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.07}s forwards` }}>
                <ListingCard listing={l} />
              </div>
            ))}
          </div>
        </section>

        {/* Quick actions */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Add Listing', icon: '🏠', href: '/add-listing', color: 'from-brand-500 to-brand-700' },
            { label: 'Write Post', icon: '✍️', href: '/posts', color: 'from-blue-500 to-blue-700' },
            { label: 'Leave Review', icon: '⭐', href: '/reviews', color: 'from-amber-500 to-orange-500' },
            { label: 'Report Issue', icon: '🚩', href: '/complaints', color: 'from-red-500 to-rose-600' },
          ].map(a => (
            <Link key={a.label} href={a.href}
              className={`bg-gradient-to-br ${a.color} rounded-2xl p-4 text-white flex flex-col items-center gap-2 text-center active:scale-95 transition-transform shadow-sm hover:shadow-md`}>
              <span className="text-2xl">{a.icon}</span>
              <span className="text-xs font-semibold">{a.label}</span>
            </Link>
          ))}
        </section>

        {/* Near you */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={16} className="text-brand-600" />
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide">Near Cairo</h3>
          </div>
          <div className="space-y-3">
            {mockListings.slice(0, 3).map(l => (
              <ListingCard key={l.id} listing={l} variant="horizontal" />
            ))}
          </div>
        </section>

      </div>
    </MainLayout>
  )
}
