import '../styles/globals.css'
import { ToastProvider } from '@/components/ToastContainer'
import ThemeToggle from '@/components/ThemeToggle'

export const metadata = {
  title: 'Next Prisma CRUD',
  description: 'A modern CRUD application built with Next.js and Prisma',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (theme === 'dark' || (!theme && prefersDark)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
        <ToastProvider>
          <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  Training CRUD Ops
                </h1>
                <nav className="flex items-center gap-6">
                  <ul className="flex gap-6">
                    <li>
                      <a 
                        href="/" 
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                      >
                        Home
                      </a>
                    </li>
                    <li>
                      <a 
                        href="/posts" 
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                      >
                        Posts
                      </a>
                    </li>
                    <li>
                      <a 
                        href="/posts/new" 
                        className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium"
                      >
                        Create Post
                      </a>
                    </li>
                  </ul>
                  <ThemeToggle />
                </nav>
              </div>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8 min-h-[calc(100vh-180px)]">
            {children}
          </main>
          <footer className="bg-white dark:bg-gray-800 shadow-md mt-auto">
            <div className="container mx-auto px-4 py-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                &copy; 2025 Ved. All rights reserved.
              </p>
            </div>
          </footer>
        </ToastProvider>
      </body>
    </html>
  );
}