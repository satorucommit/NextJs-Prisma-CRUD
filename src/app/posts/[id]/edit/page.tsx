"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import PostForm from "../../../../components/PostForm";
import { FormSkeleton } from "../../../../components/LoadingSkeleton";
import { useToast } from "../../../../components/ToastContainer";

interface Post {
  id?: number;
  title: string;
  content: string;
}

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string | undefined;
  const { showToast } = useToast();

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/posts/${id}`);
        if (!res.ok) throw new Error("Failed to load post");
        const data = await res.json();
        if (mounted) setPost(data);
      } catch (err: any) {
        if (mounted) {
          showToast(err.message || "Failed to load post", "error");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id, showToast]);

  const handleSubmit = async (data: { title: string; content: string }) => {
    if (!id) return;
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Update failed");
      showToast("Post updated successfully!", "success");
      setTimeout(() => {
        router.push(`/posts/${id}`);
      }, 1000);
    } catch (err: any) {
      showToast(err.message || "Failed to update post", "error");
    }
  };

  if (loading) {
    return (
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Edit Post
        </h1>
        <FormSkeleton />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Post Not Found</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">The post you're trying to edit doesn't exist.</p>
        <Link href="/posts">
          <button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
            Back to Posts
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href={`/posts/${id}`} className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6">
        ← Back to Post
      </Link>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Edit Post
      </h1>
      <PostForm post={post} onSubmit={handleSubmit} />
    </div>
  );
}