import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative min-h-screen w-full bg-white text-gray-900 transition-colors duration-300 dark:bg-black dark:text-gray-100">
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-semibold mb-4">Post Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The blog post you're looking for doesn't exist.
          </p>
          <Link 
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200"
          >
            ← Back to blog
          </Link>
        </div>
      </div>
    </div>
  );
}