'use client'
import MainLayout from '@/components/layout/MainLayout'
import PostCard from '@/components/cards/PostCard'
import { mockPosts } from '@/data/mock'
import { Plus, Image, Send, X, Hash, TrendingUp } from 'lucide-react'
import { useState } from 'react'

const trendingTags = ['Egypt', 'RedSea', 'Cairo', 'Travel', 'StayHub', 'Hosting', 'Adventure']

export default function PostsPage() {
  const [posts, setPosts] = useState(mockPosts)
  const [showCompose, setShowCompose] = useState(false)
  const [newPost, setNewPost] = useState('')
  const [newTags, setNewTags] = useState('')
  const [tab, setTab] = useState<'feed' | 'trending'>('feed')

  const handlePost = () => {
    if (!newPost.trim()) return
    const tags = newTags.split(' ').filter(t => t.startsWith('#')).map(t => t.slice(1))
    const p = {
      id: `p${Date.now()}`,
      author: 'Ahmed Hassan',
      authorAvatar: '',
      content: newPost,
      image: '',
      likes: 0,
      comments: 0,
      isLiked: false,
      timestamp: 'Just now',
      tags,
    }
    setPosts([p, ...posts])
    setNewPost('')
    setNewTags('')
    setShowCompose(false)
  }

  return (
    <MainLayout>
      <div className="page-container py-6 max-w-2xl">
        <div className="flex items-center justify-between mb-5">
          <h1 className="section-title">Community Posts</h1>
          <button onClick={() => setShowCompose(!showCompose)}
            className="btn-primary flex items-center gap-2 text-sm">
            <Plus size={16} /> New Post
          </button>
        </div>

        {/* Compose */}
        {showCompose && (
          <div className="card p-5 mb-5 border-2 border-brand-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-sm">A</div>
                <span className="font-semibold text-slate-800 text-sm">Ahmed Hassan</span>
              </div>
              <button onClick={() => setShowCompose(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X size={16} className="text-slate-400" />
              </button>
            </div>
            <textarea
              value={newPost}
              onChange={e => setNewPost(e.target.value)}
              className="w-full text-sm text-slate-800 placeholder-slate-400 outline-none resize-none bg-transparent min-h-[100px]"
              placeholder="Share your travel experience, hosting tips, or a new listing..." />
            <div className="relative mt-2">
              <Hash size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input value={newTags} onChange={e => setNewTags(e.target.value)}
                className="input-field pl-8 py-2 text-xs"
                placeholder="#Tags e.g. #Egypt #Travel" />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-3">
              <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600 transition-colors">
                <Image size={16} /> Add photo
              </button>
              <button onClick={handlePost} disabled={!newPost.trim()}
                className="btn-primary text-sm py-2 px-5 flex items-center gap-2">
                <Send size={14} /> Publish
              </button>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl p-1 border border-blue-100 mb-5 shadow-card">
          {(['feed', 'trending'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize
                ${tab === t ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-brand-50'}`}>
              {t === 'trending' ? '🔥 Trending' : '📰 Feed'}
            </button>
          ))}
        </div>

        {tab === 'feed' ? (
          <div className="space-y-4">
            {posts.map(p => <PostCard key={p.id} post={p} />)}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Trending tags */}
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={15} className="text-brand-600" />
                <h3 className="font-bold text-slate-800 text-sm">Trending Topics</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map(tag => (
                  <span key={tag} className="badge bg-brand-50 text-brand-600 cursor-pointer hover:bg-brand-100 transition-colors">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
            {/* Trending posts (sorted by likes) */}
            {[...posts].sort((a, b) => b.likes - a.likes).map(p => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
