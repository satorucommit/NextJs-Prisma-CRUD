"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import ConfirmModal from './ConfirmModal';
import { useToast } from './ToastContainer';

interface Post {
  id: number;
  title: string;
  content: string;
}

export default function PostList({
  posts,
  onDelete,
}: {
  posts: Post[];
  onDelete?: (id: number) => Promise<void> | void;
}) {
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { showToast } = useToast();

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    
    setDeleting(true);
    try {
      if (onDelete) {
        await onDelete(deleteId);
      } else {
        const res = await fetch(`/api/posts/${deleteId}`, { method: 'DELETE' });
        if (!res.ok) {
          showToast('Failed to delete post', 'error');
          return;
        }
        showToast('Post deleted successfully!', 'success');
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      }
    } catch (error) {
      showToast('An error occurred', 'error');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteId(null);
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">No posts found</p>
        <Link href="/posts/new">
          <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
            Create Your First Post
          </button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 flex flex-col"
          >
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
              {post.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow line-clamp-3">
              {post.content}
            </p>
            <div className="flex gap-2 mt-auto">
              <Link href={`/posts/${post.id}`} className="flex-1">
                <button 
                  className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  type="button"
                >
                  View
                </button>
              </Link>
              <Link href={`/posts/${post.id}/edit`} className="flex-1">
                <button 
                  className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  type="button"
                >
                  Edit
                </button>
              </Link>
              <button 
                className="bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                type="button" 
                onClick={() => handleDeleteClick(post.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        isOpen={deleteId !== null}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText={deleting ? 'Deleting...' : 'Delete'}
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
}