'use client'
import { Heart, MessageCircle, Bookmark, Share2 } from 'lucide-react'
import { useState } from 'react'

interface PostCardProps {
  post: {
    id: string
    author: string
    authorAvatar: string
    content: string
    image: string
    likes: number
    comments: number
    isLiked: boolean
    timestamp: string
    tags: string[]
  }
}

export default function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(post.isLiked)
  const [likes, setLikes] = useState(post.likes)
  const [saved, setSaved] = useState(false)

  const handleLike = () => {
    setLiked(!liked)
    setLikes(prev => liked ? prev - 1 : prev + 1)
  }

  return (
    <div className="card p-4 space-y-3">
      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold shrink-0">
          {post.author.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-slate-800 text-sm">{post.author}</div>
          <div className="text-xs text-slate-400">{post.timestamp}</div>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-brand-50 text-slate-400 hover:text-brand-600 transition-colors">
          <Share2 size={15} />
        </button>
      </div>

      {/* Content */}
      <p className="text-sm text-slate-700 leading-relaxed">{post.content}</p>

      {/* Tags */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map(tag => (
            <span key={tag} className="badge bg-brand-50 text-brand-600">#{tag}</span>
          ))}
        </div>
      )}

      {/* Image */}
      {post.image && (
        <div className="h-40 rounded-xl bg-gradient-to-br from-brand-100 to-blue-100 flex items-center justify-center">
          <span className="text-6xl">{post.image}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-100">
        <div className="flex items-center gap-1">
          <button onClick={handleLike}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all active:scale-95
              ${liked ? 'text-red-500 bg-red-50' : 'text-slate-500 hover:bg-slate-50'}`}>
            <Heart size={15} className={liked ? 'fill-red-500' : ''} />
            {likes}
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors">
            <MessageCircle size={15} />
            {post.comments}
          </button>
        </div>
        <button onClick={() => setSaved(!saved)}
          className={`p-2 rounded-lg transition-colors ${saved ? 'text-brand-600 bg-brand-50' : 'text-slate-400 hover:bg-slate-50'}`}>
          <Bookmark size={15} className={saved ? 'fill-brand-600' : ''} />
        </button>
      </div>
    </div>
  )
}
