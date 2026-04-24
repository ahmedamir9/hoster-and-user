'use client'
import MainLayout from '@/components/layout/MainLayout'
import ListingCard from '@/components/cards/ListingCard'
import { mockListings, categories } from '@/data/mock'
import { Search, SlidersHorizontal, X, MapPin, Grid, List } from 'lucide-react'
import { useState, useMemo } from 'react'

export default function ListingsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [showFilters, setShowFilters] = useState(false)
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    let list = [...mockListings]
    if (search) list = list.filter(l =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.location.toLowerCase().includes(search.toLowerCase()))
    if (category !== 'All') list = list.filter(l => l.category === category)
    if (minPrice) list = list.filter(l => l.price >= Number(minPrice))
    if (maxPrice) list = list.filter(l => l.price <= Number(maxPrice))
    if (minRating > 0) list = list.filter(l => l.rating >= minRating)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    return list
  }, [search, category, minPrice, maxPrice, minRating, sort])

  const hasFilters = category !== 'All' || minPrice || maxPrice || minRating > 0

  const clearFilters = () => {
    setCategory('All'); setMinPrice(''); setMaxPrice(''); setMinRating(0)
  }

  return (
    <MainLayout>
      <div className="page-container py-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="section-title">Explore Listings</h1>
            <p className="text-slate-500 text-sm mt-0.5">{filtered.length} properties found</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')}
              className="p-2 rounded-xl border border-blue-100 bg-white hover:bg-brand-50 transition-colors">
              {view === 'grid' ? <List size={17} className="text-brand-600" /> : <Grid size={17} className="text-brand-600" />}
            </button>
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-colors
                ${showFilters ? 'bg-brand-600 text-white border-brand-600' : 'bg-white border-blue-100 text-slate-700 hover:bg-brand-50'}`}>
              <SlidersHorizontal size={15} />
              Filters
              {hasFilters && <span className="w-2 h-2 rounded-full bg-red-500" />}
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-2 mb-4">
          <div className="flex items-center gap-2 flex-1 bg-white border border-blue-100 rounded-xl px-4 py-2.5 shadow-card">
            <Search size={16} className="text-slate-400 shrink-0" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="flex-1 text-sm outline-none text-slate-800 placeholder-slate-400 bg-transparent"
              placeholder="Search by name or location..." />
            {search && (
              <button onClick={() => setSearch('')}><X size={14} className="text-slate-400" /></button>
            )}
          </div>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="bg-white border border-blue-100 rounded-xl px-3 py-2.5 text-sm text-slate-700 outline-none shadow-card cursor-pointer">
            <option value="featured">Featured</option>
            <option value="price-asc">Price ↑</option>
            <option value="price-desc">Price ↓</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all shrink-0
                ${category === cat
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-blue-100 hover:bg-brand-50 hover:border-brand-300'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Filters panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-blue-100 shadow-card p-5 mb-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-800">Filter Options</h3>
              {hasFilters && (
                <button onClick={clearFilters} className="text-sm text-red-500 hover:text-red-700 font-medium flex items-center gap-1">
                  <X size={13} /> Clear all
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="label">Min Price ($/night)</label>
                <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)}
                  className="input-field" placeholder="e.g. 50" />
              </div>
              <div>
                <label className="label">Max Price ($/night)</label>
                <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                  className="input-field" placeholder="e.g. 500" />
              </div>
              <div>
                <label className="label">Min Rating</label>
                <select value={minRating} onChange={e => setMinRating(Number(e.target.value))}
                  className="input-field cursor-pointer">
                  <option value={0}>Any</option>
                  <option value={3}>3★ & above</option>
                  <option value={4}>4★ & above</option>
                  <option value={4.5}>4.5★ & above</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="font-semibold text-slate-700 mb-2">No listings found</h3>
            <p className="text-slate-400 text-sm mb-4">Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); clearFilters() }} className="btn-primary">Clear Search</button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((l, i) => (
              <div key={l.id} style={{ opacity: 0, animation: `fadeUp 0.4s ease ${i * 0.06}s forwards` }}>
                <ListingCard listing={l} />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(l => <ListingCard key={l.id} listing={l} variant="horizontal" />)}
          </div>
        )}

      </div>
    </MainLayout>
  )
}
