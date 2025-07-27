import Image from 'next/image'
import Link from 'next/link'
import { Calendar, User, Clock, ArrowRight } from 'lucide-react'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  category: 'vida' | 'negocios'
  image?: string
  featured?: boolean
}

interface BlogCardProps {
  post: BlogPost
  variant?: 'default' | 'featured' | 'small'
}

export default function BlogCard({ post, variant = 'default' }: BlogCardProps) {
  const categoryConfig = {
    vida: {
      label: 'Sabedoria para Vida',
      color: 'text-peace-600 bg-peace-50',
      href: '/vida'
    },
    negocios: {
      label: 'Sabedoria para Negócios', 
      color: 'text-wisdom-600 bg-wisdom-50',
      href: '/negocios'
    }
  }

  const config = categoryConfig[post.category]

  if (variant === 'featured') {
    return (
          <article className="group relative overflow-hidden rounded-2xl bg-surface shadow-lg hover:shadow-xl transition-all duration-300 border border-accent">
        {post.image && (
          <div className="relative h-64 overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        )}
        <div className="p-6 text-text">
          <div className="flex items-center justify-between mb-3">
            <Link href={config.href}>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                {config.label}
              </span>
            </Link>
            <div className="flex items-center text-xs text-neutral-500 space-x-3">
              <span className="flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                {post.date}
              </span>
              <span className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {post.readTime}
              </span>
            </div>
          </div>
          
          <h2 className="text-xl font-bold text-gold mb-3 group-hover:text-accent transition-colors">
            <Link href={`/post/${post.id}`}>
              {post.title}
            </Link>
          </h2>
          
          <p className="text-text-subtle mb-4 line-clamp-3">
            {post.excerpt}
          </p>
          
          <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="w-4 h-4 text-gold" />
            <span className="text-sm text-text-subtle">{post.author}</span>
          </div>
            <Link 
              href={`/post/${post.id}`}
              className="flex items-center space-x-1 text-gold hover:text-accent font-medium text-sm group"
            >
              <span>Ler mais</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </article>
    )
  }

  if (variant === 'small') {
    return (
      <article className="group flex space-x-4 p-4 rounded-lg bg-surface hover:bg-main transition-colors border border-border">
        {post.image && (
          <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <Link href={config.href}>
            <span className={`px-2 py-1 rounded text-xs font-medium ${config.color}`}>
              {config.label}
            </span>
          </Link>
          <h3 className="font-semibold text-gold mt-2 mb-1 group-hover:text-accent transition-colors line-clamp-2">
            <Link href={`/post/${post.id}`}>
              {post.title}
            </Link>
          </h3>
          <div className="flex items-center text-xs text-text-subtle space-x-2">
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="group bg-surface rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-border">
      {post.image && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      <div className="p-6 text-text">
        <div className="flex items-center justify-between mb-3">
          <Link href={config.href}>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
              {config.label}
            </span>
          </Link>
          <div className="flex items-center text-xs text-neutral-500 space-x-2">
            <Calendar className="w-3 h-3" />
            <span>{post.date}</span>
          </div>
        </div>
        
        <h3 className="text-lg font-bold text-gold mb-3 group-hover:text-accent transition-colors line-clamp-2">
          <Link href={`/post/${post.id}`}>
            {post.title}
          </Link>
        </h3>
        
        <p className="text-text-subtle mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-text-subtle">
            <User className="w-4 h-4 text-gold" />
            <span>{post.author}</span>
            <span>•</span>
            <Clock className="w-4 h-4 text-gold" />
            <span>{post.readTime}</span>
          </div>
          <Link 
            href={`/post/${post.id}`}
            className="text-gold hover:text-accent font-medium text-sm"
          >
            Ler mais
          </Link>
        </div>
      </div>
    </article>
  )
}
