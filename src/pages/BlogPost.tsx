import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BlogTemplate } from '../templates/BlogTemplate';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlogPost() {
      try {
        const response = await fetch('/data/blogs.json');
        const data = await response.json();
        const foundPost = data.posts.find(p => p.slug === slug);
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

  return <BlogTemplate post={post} />;
}