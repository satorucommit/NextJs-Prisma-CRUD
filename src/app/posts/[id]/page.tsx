"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { PostDetailSkeleton } from '../../../components/LoadingSkeleton';
import ConfirmModal from '../../../components/ConfirmModal';
import { useToast } from '../../../components/ToastContainer';

interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

const PostPage = () => {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    if (id) {
      const fetchPost = async () => {
        try {
          const response = await fetch(`/api/posts/${id}`);
          if (response.ok) {
            const data = await response.json();
            setPost(data);
          } else {
            showToast('Post not found', 'error');
          }
        } catch (error) {
          showToast('Failed to load post', 'error');
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, showToast]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const response = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
      if (response.ok) {
        showToast('Post deleted successfully!', 'success');
        setTimeout(() => {
          router.push('/posts');
        }, 1000);
      } else {
        showToast('Failed to delete post', 'error');
      }
    } catch (error) {
      showToast('An error occurred', 'error');
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return <PostDetailSkeleton />;
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Post Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">The post you're looking for doesn't exist.</p>
        <Link href="/posts">
          <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
            Back to Posts
          </button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-3xl mx-auto">
        <Link href="/posts" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6">
          ← Back to Posts
        </Link>
        
        <article className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>
          
          <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
            <span>Created: {new Date(post.createdAt).toLocaleDateString()}</span>
            <span>•</span>
            <span>Updated: {new Date(post.updatedAt).toLocaleDateString()}</span>
          </div>
          
          <div className="prose dark:prose-invert max-w-none mb-8">
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>
          
          <div className="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
            <Link href={`/posts/${post.id}/edit`} className="flex-1">
              <button className="w-full bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                Edit Post
              </button>
            </Link>
            <button 
              onClick={() => setShowDeleteModal(true)}
              className="flex-1 bg-red-600 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Delete Post
            </button>
          </div>
        </article>
      </div>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Post"
        message="Are you sure you want to delete this post? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        confirmText={deleting ? 'Deleting...' : 'Delete'}
        cancelText="Cancel"
        type="danger"
      />
    </>
  );
};

export default PostPage;