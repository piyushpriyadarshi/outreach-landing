import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Tag, Share2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { SchemaOrg } from '../components/SchemaOrg';

interface BlogTemplateProps {
  post: {
    title: string;
    date: string;
    author: string;
    readTime: string;
    tags: string[];
    content: string;
    summary: string;
    slug: string;
  };
}

export function BlogTemplate({ post }: BlogTemplateProps) {
  return (
    <>
      <SEO 
        title={post.title}
        description={post.summary}
        canonical={`https://easyhyre.com/blog/${post.slug}`}
        type="article"
      />
      <SchemaOrg
        type="Article"
        url={`https://easyhyre.com/blog/${post.slug}`}
        title={post.title}
        description={post.summary}
      />
      <article className="min-h-screen bg-gray-50 pt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-500">
              <li><Link to="/" className="hover:text-gray-700">Home</Link></li>
              <li>/</li>
              <li><Link to="/blog" className="hover:text-gray-700">Blog</Link></li>
              <li>/</li>
              <li className="text-gray-900">{post.title}</li>
            </ol>
          </nav>

          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-gray-600">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                <time>{new Date(post.date).toLocaleDateString()}</time>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center">
                <Tag className="w-5 h-5 mr-2" />
                <div className="flex gap-2">
                  {post.tags.map(tag => (
                    <span 
                      key={tag}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </header>

          {/* Author */}
          <div className="mb-12 flex items-center">
            <div className="mr-4">
              <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                <span className="text-xl text-indigo-600">{post.author[0]}</span>
              </div>
            </div>
            <div>
              <div className="text-lg font-medium text-gray-900">{post.author}</div>
              <div className="text-gray-600">Technical Content Writer</div>
            </div>
          </div>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none mb-12"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share */}
          <div className="border-t border-gray-200 pt-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">Share this article:</span>
                <button 
                  onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`, '_blank')}
                  className="text-gray-400 hover:text-blue-400"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
              <Link
                to="/blog"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                ← Back to Blog
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}