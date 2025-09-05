"use client";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPost = {
  id: string;
  title: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  slug: string;
};

// This would typically come from a CMS or markdown files
const blogPosts: Record<string, BlogPost> = {
  "building-agentic-workflows": {
    id: "1",
    title: "Building Agentic Workflows: Lessons from the Trenches",
    content: `
# Building Agentic Workflows: Lessons from the Trenches

After spending the last year building autonomous research systems, I've learned that the gap between AI demos and production-ready agentic workflows is massive. Here's what actually works.

## The Reality Check

Most agentic systems fail not because of the AI, but because of everything around it. The orchestration, error handling, and human-in-the-loop patterns matter more than the model you choose.

## What I've Learned

### 1. Start with the Human Experience

Before building any autonomous system, map out exactly when and how humans need to intervene. Your agents will fail—plan for it.

### 2. Observability is Everything

You can't debug what you can't see. Every agent action needs logging, every decision needs context, every failure needs a clear path to resolution.

### 3. RAG is Just the Beginning

Retrieval-Augmented Generation gets you started, but production systems need:
- Multi-step reasoning chains
- Tool use and API integration  
- Memory and context management
- Quality gates and validation

## The Stack That Works

After trying everything, here's what I've settled on:

- **Orchestration**: LangGraph for complex workflows
- **Models**: GPT-4 for reasoning, Claude for analysis
- **Vector Store**: Pinecone for production reliability
- **Monitoring**: Custom dashboards + LangSmith
- **Infrastructure**: Vercel Edge Functions for speed

## Key Patterns

### The Research Loop
1. Query decomposition
2. Parallel information gathering
3. Synthesis and validation
4. Human review gates
5. Output generation

### Error Recovery
- Graceful degradation at every step
- Clear escalation paths to humans
- Automatic retry with backoff
- Context preservation across failures

## What's Next

The future isn't fully autonomous agents—it's human-AI collaboration patterns that compound our capabilities. The best systems I've built feel like having a brilliant research assistant who never sleeps.

The key is building systems that make humans more capable, not systems that replace them.

---

*Want to discuss agentic workflows? [Reach out](mailto:hello@example.com) - I'm always excited to talk about this stuff.*
    `,
    date: "2024-12-15",
    readTime: "8 min read",
    tags: ["AI", "Agents", "Engineering"],
    slug: "building-agentic-workflows"
  }
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];
  
  if (!post) {
    notFound();
  }

  return (
    <div className="relative min-h-screen w-full bg-white text-gray-900 transition-colors duration-300 dark:bg-black dark:text-gray-100">
      <Background />
      
      <header className="relative z-10">
        <Nav />
      </header>

      <main className="relative z-10">
        <article className="mx-auto w-full max-w-3xl px-6 pb-16 pt-12 md:pt-20">
          <div className="mb-8">
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 mb-6"
            >
              ← Back to writing
            </Link>
            
            <div className="flex items-center gap-2 mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl mb-4">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-8">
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
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <div 
              className="leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: post.content.split('\n').map(line => {
                  if (line.startsWith('# ')) {
                    return `<h1 class="text-2xl font-semibold mt-8 mb-4">${line.slice(2)}</h1>`;
                  }
                  if (line.startsWith('## ')) {
                    return `<h2 class="text-xl font-medium mt-6 mb-3">${line.slice(3)}</h2>`;
                  }
                  if (line.startsWith('### ')) {
                    return `<h3 class="text-lg font-medium mt-4 mb-2">${line.slice(4)}</h3>`;
                  }
                  if (line.startsWith('- ')) {
                    return `<li class="ml-4">${line.slice(2)}</li>`;
                  }
                  if (line.trim() === '') {
                    return '<br>';
                  }
                  if (line.startsWith('*') && line.endsWith('*')) {
                    return `<p class="italic text-gray-600 dark:text-gray-400 border-l-2 border-emerald-500 pl-4 my-4">${line.slice(1, -1)}</p>`;
                  }
                  return `<p class="mb-4">${line}</p>`;
                }).join('')
              }}
            />
          </div>
        </article>
      </main>

      <Footer />
    </div>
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