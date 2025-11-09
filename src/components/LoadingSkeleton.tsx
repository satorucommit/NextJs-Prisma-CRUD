"use client";
import React from 'react';

export function PostListSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md animate-pulse">
          <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-4"></div>
          <div className="flex gap-2">
            <div className="h-9 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
            <div className="h-9 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
            <div className="h-9 bg-gray-300 dark:bg-gray-700 rounded w-20"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PostDetailSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-md animate-pulse">
      <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-2/3 mb-4"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-4/5 mb-6"></div>
      <div className="flex gap-2">
        <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-24"></div>
        <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-24"></div>
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-md animate-pulse">
      <div className="mb-6">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16 mb-2"></div>
        <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
      </div>
      <div className="mb-6">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20 mb-2"></div>
        <div className="h-32 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
      </div>
      <div className="h-10 bg-gray-300 dark:bg-gray-700 rounded w-32"></div>
    </div>
  );
}
