'use client'
import MainLayout from '@/components/layout/MainLayout'
import ListingCard from '@/components/cards/ListingCard'
import PostCard from '@/components/cards/PostCard'
import { mockUser, mockListings, mockPosts } from '@/data/mock'
import { Star, MapPin, Calendar, Edit2, Building2, BookOpen, Settings, ArrowRight, BadgeCheck } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

const tabs = ['Listings', 'Posts', 'Reviews'] as const

export default function ProfilePage() {
  const [tab, setTab] = useState<typeof tabs[number]>('Listings')

  const userListings = mockListings.slice(0, 4)
  const userPosts = mockPosts.slice(0, 2)

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-3xl">

        {/* Profile Header */}
        <div className="card p-6 mb-6 relative overflow-hidden">
          {/* Background accent */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-r from-brand-600 to-brand-800" />

          {/* Avatar + Actions */}
          <div className="relative flex items-end justify-between mb-4 pt-10">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-3xl font-bold border-4 border-white shadow-lg">
                {mockUser.name.charAt(0)}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-white" />
            </div>
            <div className="flex gap-2">
              <Link href="/edit-profile" className="btn-outline text-sm flex items-center gap-1.5 py-2 px-4">
                <Edit2 size={14} /> Edit Profile
              </Link>
              <Link href="/settings" className="p-2 rounded-xl border border-blue-100 bg-white hover:bg-brand-50 transition-colors">
                <Settings size={17} className="text-slate-600" />
              </Link>
            </div>
          </div>

          {/* Info */}
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-slate-800">{mockUser.name}</h1>
              <BadgeCheck size={18} className="text-brand-600 fill-brand-100" />
            </div>
            <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-500">
              <span className="flex items-center gap-1"><MapPin size={13} />{mockUser.location}</span>
              <span className="flex items-center gap-1"><Calendar size={13} />Joined {mockUser.joinedDate}</span>
            </div>
            <p className="text-slate-600 text-sm mt-2">{mockUser.bio}</p>
          </div>

          {/* Stats */}
          <div className="flex gap-4 py-4 border-t border-slate-100">
            {[
              { label: 'Listings', value: mockUser.totalListings, icon: Building2 },
              { label: 'Posts', value: mockUser.totalPosts, icon: BookOpen },
              { label: 'Rating', value: `${mockUser.rating}★`, icon: Star },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex-1 text-center">
                <div className="text-xl font-bold text-brand-700">{value}</div>
                <div className="text-xs text-slate-500 flex items-center justify-center gap-1 mt-0.5">
                  <Icon size={11} /> {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-blue-100 mb-5 shadow-card">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all
                ${tab === t ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-brand-50'}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'Listings' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-800">My Listings ({userListings.length})</h2>
              <Link href="/add-listing" className="btn-primary text-sm py-2">+ Add New</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {userListings.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
          </div>
        )}

        {tab === 'Posts' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-800">My Posts ({userPosts.length})</h2>
              <Link href="/posts" className="btn-ghost text-sm flex items-center gap-1">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="space-y-4">
              {userPosts.map(p => <PostCard key={p.id} post={p} />)}
            </div>
          </div>
        )}

        {tab === 'Reviews' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-slate-800">Reviews Received</h2>
              <div className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                <Star size={14} className="fill-amber-400" /> {mockUser.rating} avg
              </div>
            </div>
            <div className="space-y-3">
              {['Amazing host, the property was exactly as described!', 'Very clean and well maintained. Would stay again.', 'Perfect location and great communication.'].map((text, i) => (
                <div key={i} className="card p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">G</div>
                    <div>
                      <div className="text-sm font-semibold text-slate-700">Guest {i + 1}</div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => <Star key={s} size={11} className="text-amber-400 fill-amber-400" />)}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </MainLayout>
  )
}
