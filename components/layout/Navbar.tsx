'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home, Search, PlusSquare, BookOpen, Star,
  User, Bell, LogOut, Settings, Menu, X,
  Building2, MessageSquare, Flag,
} from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '/home',         label: 'Home',      icon: Home },
  { href: '/listings',     label: 'Listings',  icon: Building2 },
  { href: '/posts',        label: 'Posts',     icon: BookOpen },
  { href: '/reviews',      label: 'Reviews',   icon: Star },
  { href: '/profile',      label: 'Profile',   icon: User },
]

const sidebarExtra = [
  { href: '/add-listing',  label: 'Add Listing', icon: PlusSquare },
  { href: '/complaints',   label: 'Report',      icon: Flag },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      {/* ── DESKTOP SIDEBAR ───────────────────────────────── */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 bg-white border-r border-blue-100 shadow-card z-40">
        {/* Logo */}
        <Link href="/home" className="flex items-center gap-3 px-6 py-6 border-b border-blue-50">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm">
            <Building2 size={20} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-lg text-brand-800 leading-none">StayHub</div>
            <div className="text-xs text-slate-400 mt-0.5">Find your stay</div>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">Menu</p>
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive(href)
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'}`}>
              <Icon size={18} className={isActive(href) ? 'text-white' : 'text-slate-400 group-hover:text-brand-500'} />
              {label}
            </Link>
          ))}

          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-3 mt-6">Actions</p>
          {sidebarExtra.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group
                ${isActive(href)
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'}`}>
              <Icon size={18} className={isActive(href) ? 'text-white' : 'text-slate-400 group-hover:text-brand-500'} />
              {label}
            </Link>
          ))}
        </nav>

        {/* User profile at bottom */}
        <div className="px-3 py-4 border-t border-blue-50">
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-brand-50 transition-colors group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm shrink-0">
              A
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-800 truncate">Ahmed Hassan</div>
              <div className="text-xs text-slate-400 truncate">ahmed@stayhub.com</div>
            </div>
          </Link>
          <Link href="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-red-500 hover:bg-red-50 transition-colors mt-1">
            <LogOut size={16} /> Sign Out
          </Link>
        </div>
      </aside>

      {/* ── TABLET HEADER ─────────────────────────────────── */}
      <header className="hidden md:flex lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-blue-100 shadow-card z-40 items-center justify-between px-6">
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
            <Building2 size={16} className="text-white" />
          </div>
          <span className="font-bold text-brand-800 text-lg">StayHub</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${isActive(href) ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'}`}>
              <Icon size={15} />
              <span className="hidden xl:inline">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/add-listing" className="btn-primary text-sm py-2 px-4">+ Add</Link>
          <Link href="/profile" className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm">A</Link>
        </div>
      </header>

      {/* ── MOBILE TOP HEADER ─────────────────────────────── */}
      <header className="flex md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-blue-100 shadow-card z-40 items-center justify-between px-4">
        <Link href="/home" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
            <Building2 size={14} className="text-white" />
          </div>
          <span className="font-bold text-brand-800">StayHub</span>
        </Link>
        <div className="flex items-center gap-2">
          <button className="relative p-2 rounded-lg hover:bg-brand-50">
            <Bell size={18} className="text-slate-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-brand-50">
            <Menu size={18} className="text-slate-600" />
          </button>
        </div>
      </header>

      {/* ── MOBILE BOTTOM NAV ─────────────────────────────── */}
      <nav className="flex md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-blue-100 shadow-nav z-40 pb-safe">
        <div className="flex w-full">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2 transition-colors
                ${isActive(href) ? 'text-brand-600' : 'text-slate-400'}`}>
              <Icon size={20} strokeWidth={isActive(href) ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* ── MOBILE SLIDE-OUT DRAWER ───────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="relative ml-auto w-72 h-full bg-white shadow-2xl flex flex-col animate-slide-right">
            <div className="flex items-center justify-between px-5 py-4 border-b border-blue-50">
              <span className="font-bold text-brand-800">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-brand-50">
                <X size={18} className="text-slate-600" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1">
              {[...navLinks, ...sidebarExtra].map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                    ${isActive(href) ? 'bg-brand-600 text-white' : 'text-slate-700 hover:bg-brand-50 hover:text-brand-700'}`}>
                  <Icon size={17} /> {label}
                </Link>
              ))}
            </nav>
            <div className="px-3 py-4 border-t border-blue-50">
              <Link href="/login" onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors">
                <LogOut size={17} /> Sign Out
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
