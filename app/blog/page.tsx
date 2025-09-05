"use client";
import React from "react";
import Link from "next/link";

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
};

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Agentic Workflows: Lessons from the Trenches",
    excerpt: "What I learned building autonomous research systems that actually work in production. From prompt engineering to RAG architectures.",
    date: "2024-12-15",
    readTime: "8 min read",
    tags: ["AI", "Agents", "Engineering"],
    slug: "building-agentic-workflows"
  },
  {
    id: "2", 
    title: "The Developer Experience Revolution",
    excerpt: "Why DX is the new UX. How great developer tools compound productivity and what makes developers actually want to use your platform.",
    date: "2024-11-28",
    readTime: "6 min read",
    tags: ["DX", "Platform", "Tools"],
    slug: "developer-experience-revolution"
  },
  {
    id: "3",
    title: "Design Systems That Scale",
    excerpt: "Building component libraries that grow with your team. Practical patterns for maintainable, accessible design systems.",
    date: "2024-11-10",
    readTime: "12 min read", 
    tags: ["Design", "Systems", "Frontend"],
    slug: "design-systems-that-scale"
  },
  {
    id: "4",
    title: "Infrastructure as Product Thinking",
    excerpt: "Treating internal tools like products changes everything. How to build platforms developers actually love using.",
    date: "2024-10-22",
    readTime: "10 min read",
    tags: ["Platform", "Product", "Infrastructure"],
    slug: "infrastructure-as-product"
  }
];

export default function BlogPage() {
  return (
    <div className="relative min-h-screen w-full bg-white text-gray-900 transition-colors duration-300 dark:bg-black dark:text-gray-100">
      <Background />
      
      <header className="relative z-10">
        <Nav />
      </header>

      <main className="relative z-10">
        <section className="mx-auto w-full max-w-4xl px-6 pb-16 pt-12 md:pt-20">
          <div className="mb-12">
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
              Writing
            </h1>
            <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
              Thoughts on engineering, design, and building products that matter.
            </p>
          </div>

          <div className="space-y-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-6 transition-colors hover:border-black/20 dark:border-white/10 dark:bg-black dark:hover:border-white/20">
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h2 className="text-xl font-medium tracking-tight hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            {post.title}
          </h2>
        </Link>

        <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long', 
              day: 'numeric'
            })}
          </time>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <Link 
          href={`/blog/${post.slug}`}
          className="mt-4 inline-flex items-center gap-1 text-sm text-gray-900 transition-transform group-hover:translate-x-0.5 dark:text-gray-100"
        >
          Read more <span>→</span>
        </Link>
      </div>
    </article>
  );
}

function Nav() {
  return (
    <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
      <Link
        href="/"
        className="font-medium tracking-tight text-gray-900 hover:text-black dark:text-gray-100 dark:hover:text-white"
      >
        Your Name
      </Link>
      <div className="flex items-center gap-5 text-sm text-gray-700 dark:text-gray-300">
        <Link
          className="hover:text-black dark:hover:text-white"
          href="/#work"
        >
          Work
        </Link>
        <Link
          className="hover:text-black dark:hover:text-white text-emerald-600 dark:text-emerald-400"
          href="/blog"
        >
          Writing
        </Link>
        <Link
          className="hover:text-black dark:hover:text-white"
          href="/#contact"
        >
          Contact
        </Link>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 text-sm text-gray-600 dark:text-gray-400">
      <div className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 dark:border-white/10 md:flex-row md:items-center">
        <p className="opacity-80">
          © {new Date().getFullYear()} Your Name
        </p>
        <p className="opacity-60">
          Inspired by ampcode.com — built with Next.js and Tailwind
        </p>
      </div>
    </footer>
  );
}

function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_-10%,rgba(16,185,129,0.08),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:24px_24px] [color:theme(colors.white)] dark:[color:theme(colors.white)]" />
    </div>
  );
}