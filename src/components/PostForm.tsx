"use client";
import React, { useState } from 'react';
import { useToast } from './ToastContainer';

interface Post {
  id?: number;
  title: string;
  content: string;
}

export default function PostForm({
  post,
  onSubmit,
}: {
  post?: Post;
  onSubmit?: (data: { title: string; content: string }) => Promise<void> | void;
}) {
  const [formData, setFormData] = useState<Post>({
    title: post?.title || '',
    content: post?.content || '',
  });
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit({ title: formData.title, content: formData.content });
      } else {
        const method = post ? 'PUT' : 'POST';
        const url = post ? `/api/posts/${post.id}` : '/api/posts';

        const response = await fetch(url, {
          method,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });

        if (response.ok) {
          showToast(
            post ? 'Post updated successfully!' : 'Post created successfully!',
            'success'
          );
          setTimeout(() => {
            window.location.href = '/posts';
          }, 1000);
        } else {
          showToast('Failed to submit the form', 'error');
        }
      }
    } catch (error) {
      showToast('An error occurred', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <label 
          htmlFor="title" 
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
        >
          Title
        </label>
        <input 
          id="title" 
          name="title" 
          value={formData.title} 
          onChange={handleChange} 
          required 
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors"
          placeholder="Enter post title"
        />
      </div>
      <div className="mb-6">
        <label 
          htmlFor="content" 
          className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
        >
          Content
        </label>
        <textarea 
          id="content" 
          name="content" 
          value={formData.content} 
          onChange={handleChange} 
          required 
          rows={8}
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 transition-colors resize-none"
          placeholder="Enter post content"
        />
      </div>
      <button 
        type="submit" 
        disabled={submitting}
        className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>{post ? 'Updating...' : 'Creating...'}</span>
          </>
        ) : (
          <span>{post ? 'Update Post' : 'Create Post'}</span>
        )}
      </button>
    </form>
  );
}