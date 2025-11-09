import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
        Welcome to CRUD ProSystems
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-300 mb-12">
        A modern, full-featured CRUD application built with Next.js, Prisma, and PostgreSQL
      </p>
      
      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <Link href="/posts">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all p-8 cursor-pointer group">
            <div className="text-4xl mb-4">📚</div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              View Posts
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Browse all posts and manage your content
            </p>
          </div>
        </Link>
        
        <Link href="/posts/new">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all p-8 cursor-pointer group">
            <div className="text-4xl mb-4">✍️</div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              Create Post
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Start writing a new post right away
            </p>
          </div>
        </Link>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg p-6">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Fast & Modern
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Built with Next.js 16 and React 19 for optimal performance
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg p-6">
          <div className="text-3xl mb-3">🎨</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Beautiful UI
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Styled with Tailwind CSS and supports dark mode
          </p>
        </div>
        
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg p-6">
          <div className="text-3xl mb-3">🔒</div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Type Safe
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Fully typed with TypeScript and Prisma ORM
          </p>
        </div>
      </div>
    </div>
  );
}