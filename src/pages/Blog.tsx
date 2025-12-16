import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { SchemaOrg } from '../components/SchemaOrg';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  author: string;
  date: string;
  summary: string;
  content: string;
  tags: string[];
  readTime: string;
}

export function Blog() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlogPost() {
      try {
        // In production, this would be a CDN URL
        const response = await fetch('/data/blogs.json');
        const data = await response.json();
        const foundPost = data.posts.find((p: BlogPost) => p.slug === slug);
        setPost(foundPost || null);
      } catch (error) {
        console.error('Error loading blog post:', error);
      } finally {
        setLoading(false);
      }
    }

    loadBlogPost();
  }, [slug]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!post) {
    return <div>Blog post not found</div>;
  }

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
      <div className="min-h-screen bg-gray-50 pt-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">{post.title}</h1>
            <div className="mt-4 flex items-center text-gray-600">
              <span>{post.author}</span>
              <span className="mx-2">•</span>
              <time>{new Date(post.date).toLocaleDateString()}</time>
              <span className="mx-2">•</span>
              <span>{post.readTime}</span>
            </div>
          </header>
          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </>
  );
}