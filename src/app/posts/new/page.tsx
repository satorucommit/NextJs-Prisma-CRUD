"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import PostForm from '../../../components/PostForm';
import { useToast } from '../../../components/ToastContainer';

export default function NewPostPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const handleSubmit = async (data: { title: string; content: string }) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to create post');
      }

      showToast('Post created successfully!', 'success');
      setTimeout(() => {
        router.push('/posts');
      }, 1000);
    } catch (error) {
      showToast('Failed to create post', 'error');
    }
  };

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Create New Post
      </h1>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
}