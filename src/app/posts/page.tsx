"use client";
import React, { useEffect, useState } from 'react';
import PostList from '../../components/PostList';
import { PostListSkeleton } from '../../components/LoadingSkeleton';
import { useToast } from '../../components/ToastContainer';
import Link from 'next/link';

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/posts');
      if (res.ok) {
        setPosts(await res.json());
      } else {
        showToast('Failed to load posts', 'error');
      }
    } catch (error) {
      showToast('An error occurred while loading posts', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPosts((p) => p.filter((x) => x.id !== id));
      showToast('Post deleted successfully!', 'success');
    } else {
      showToast('Failed to delete post', 'error');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">All Posts</h1>
        <Link href="/posts/new">
          <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
            + New Post
          </button>
        </Link>
      </div>
      {loading ? <PostListSkeleton /> : <PostList posts={posts} onDelete={handleDelete} />}
    </div>
  );
}