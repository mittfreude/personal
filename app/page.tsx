"use client";
import React from "react";

type Project = {
  title: string;
  description: string;
  href: string;
  tags: string[];
};

type Testimonial = {
  quote: string;
  author: string;
  handle?: string;
  href?: string;
};

const projects: Project[] = [
  {
    title: "Agentic Research Copilot",
    description:
      "Autonomous research flows that read, reason, and draft briefs. Built with Next.js, Edge runtime, and RAG.",
    href: "#",
    tags: ["Next.js", "RAG", "Agents"],
  },
  {
    title: "Realtime UI System",
    description:
      "High-contrast design system for dashboards with live data, focused on speed and clarity.",
    href: "#",
    tags: ["Design", "Tailwind", "DX"],
  },
  {
    title: "Infra as Product",
    description:
      "Developer platform that turns best-practices into reusable blueprints. Time-to-first-deploy in minutes.",
    href: "#",
    tags: ["Platform", "CLI", "DX"],
  },
];

const testimonials: Testimonial[] = [
  {
    quote:
      "Fast, thoughtful, and relentlessly focused on quality. The best collaborator I've had on complex builds.",
    author: "Jane Park",
    handle: "@janep",
  },
  {
    quote:
      "Turns ambiguous problem spaces into crisp, shippable products. 10/10 would work together again.",
    author: "Samir Patel",
    handle: "@samir",
  },
  {
    quote:
      "Tasteful defaults, sharp abstractions, and a deep understanding of the stack.",
    author: "Chris Lin",
    handle: "@chrislin",
  },
];

export default function Page() {
  return (
    <div
      className="relative min-h-screen w-full bg-white text-gray-900 transition-colors duration-300 dark:bg-black dark:text-gray-100"
      data-oid="t5u6_72"
    >
      {/* Ambient background */}
      <Background data-oid="20ep_pu" />
      <header className="relative z-10" data-oid="ecw-fim">
        <Nav data-oid="t6jc2gg" />
      </header>
      <main className="relative z-10" data-oid="9ik-m43">
        <Hero data-oid="7zcfhzq" />
        <Projects data-oid="0s5d6pj" />
        <Testimonials data-oid="ccq8-s." />
        <Contact data-oid="3bdh6jv" />
      </main>
      <Footer data-oid="p65-c09" />
    </div>
  );
}

function Nav() {
  return (
    <nav
      className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5"
      data-oid="fz1u6:."
    >
      <a
        href="#"
        className="font-medium tracking-tight text-gray-900 hover:text-black dark:text-gray-100 dark:hover:text-white"
        data-oid=":z_aox0"
      >
        Your Name
      </a>
      <div
        className="flex items-center gap-5 text-sm text-gray-700 dark:text-gray-300"
        data-oid="xqvups_"
      >
        <a
          className="hover:text-black dark:hover:text-white"
          href="#work"
          data-oid="cnj8dk:"
        >
          Work
        </a>
        <a
          className="hover:text-black dark:hover:text-white"
          href="/blog"
          data-oid="k6qs3se"
        >
          Writing
        </a>
        <a
          className="hover:text-black dark:hover:text-white"
          href="#contact"
          data-oid="p1h:gog"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 pb-10 pt-12 md:pb-16 md:pt-20"
      data-oid="va6rqcx"
    >
      <div
        className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-3 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
        data-oid="fq0a8sn"
      >
        <span
          className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500"
          data-oid="5su1k4d"
        />
        Available for select collaborations
      </div>
      <h1
        className="mt-6 text-5xl font-semibold tracking-tight md:text-7xl"
        data-oid="54kfi9h"
      >
        Everything is changing.
        <br data-oid="-_ip1.5" />
        <span
          className="text-balance text-gray-700 dark:text-gray-300"
          data-oid="-u0excc"
        >
          I design and build clear, fast software.
        </span>
      </h1>
      <p
        className="mt-6 max-w-2xl text-lg text-gray-700 dark:text-gray-300"
        data-oid="kmw-hid"
      >
        Engineer and product designer focused on agentic workflows, developer
        experience, and high-signal interfaces. I ship end-to-end: strategy,
        systems, and polish.
      </p>
      <div
        className="mt-8 flex flex-wrap items-center gap-3"
        data-oid="y2u:r99"
      >
        <a
          href="mailto:hello@example.com"
          className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200"
          data-oid="cxj77.o"
        >
          Get in touch
          <span
            className="transition-transform group-hover:translate-x-0.5"
            data-oid="9mou7aj"
          >
            →
          </span>
        </a>
        <a
          href="#work"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/15 dark:bg-black dark:text-gray-100 dark:hover:bg-white/5"
          data-oid="9m6xyz2"
        >
          View work
        </a>
      </div>
      <div
        className="mt-10 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400"
        data-oid="hups7y1"
      >
        <span className="opacity-60" data-oid="mxxy5yy">
          Previously at
        </span>
        <Badge data-oid="veah.jv">Acme AI</Badge>
        <Badge data-oid="l5nw9jt">Northstar</Badge>
        <Badge data-oid="lu_homb">Atlas</Badge>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section
      id="work"
      className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16"
      data-oid="x35rt34"
    >
      <div className="mb-6 flex items-end justify-between" data-oid="ycnya3d">
        <h2
          className="text-2xl font-semibold tracking-tight md:text-3xl"
          data-oid="6wqk53z"
        >
          Selected work
        </h2>
        <a
          href="#"
          className="text-sm text-gray-600 underline-offset-4 hover:underline dark:text-gray-400"
          data-oid=".rvcsp5"
        >
          See all →
        </a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3" data-oid="g7qhgej">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} data-oid="ge0miwj" />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white p-5 transition-colors hover:border-black/20 dark:border-white/10 dark:bg-black dark:hover:border-white/20"
      data-oid="q.xw0c_"
    >
      {/* Accent */}
      <div
        className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        data-oid="b1niw5-"
      />
      <div className="relative z-10" data-oid="6tdh5n5">
        <div className="flex items-center gap-2" data-oid="xese_q_">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-black/10 bg-black/5 px-2 py-0.5 text-[11px] font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
              data-oid="38iz7.t"
            >
              {t}
            </span>
          ))}
        </div>
        <h3
          className="mt-3 text-lg font-medium tracking-tight"
          data-oid="z863t-p"
        >
          {project.title}
        </h3>
        <p
          className="mt-2 text-sm text-gray-600 dark:text-gray-400"
          data-oid="ib3secp"
        >
          {project.description}
        </p>
        <div
          className="mt-4 inline-flex items-center gap-1 text-sm text-gray-900 transition-transform group-hover:translate-x-0.5 dark:text-gray-100"
          data-oid="q012n2e"
        >
          Explore <span data-oid="6ehzvlz">→</span>
        </div>
      </div>
      {/* Faux thumbnail */}
      <div
        className="mt-5 h-28 w-full rounded-xl bg-[radial-gradient(80%_80%_at_50%_0%,rgba(16,185,129,0.25),transparent)] ring-1 ring-inset ring-black/5 dark:ring-white/5"
        data-oid="c8ft4ge"
      />
    </a>
  );
}

function Testimonials() {
  return (
    <section
      className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16"
      data-oid="4tnyqda"
    >
      <h2
        className="mb-6 text-2xl font-semibold tracking-tight md:text-3xl"
        data-oid="a50n-gk"
      >
        Nice words
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3" data-oid="orq8r60">
        {testimonials.map((t, i) => (
          <blockquote
            key={i}
            className="rounded-2xl border border-black/10 bg-white p-5 text-sm leading-relaxed text-gray-700 dark:border-white/10 dark:bg-black dark:text-gray-300"
            data-oid="l3.3:v1"
          >
            <p data-oid="au_:l1v">"{t.quote}"</p>
            <footer
              className="mt-3 text-xs text-gray-500 dark:text-gray-400"
              data-oid="sjz8l:m"
            >
              — {t.author}{" "}
              {t.handle && (
                <span className="opacity-70" data-oid="vqa-eca">
                  {t.handle}
                </span>
              )}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16"
      data-oid="8_1k7l9"
    >
      <div
        className="rounded-2xl border border-black/10 bg-gradient-to-br from-white to-white/70 p-8 dark:border-white/10 dark:from-white/5 dark:to-transparent"
        data-oid="rj9z8-t"
      >
        <h3
          className="text-xl font-semibold tracking-tight md:text-2xl"
          data-oid="k6zs.bi"
        >
          Let's build something great
        </h3>
        <p
          className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-400"
          data-oid="tei9iwh"
        >
          I partner with founders and teams to craft fast, legible
          products—strategy to polish. If that's you, I'd love to hear from you.
        </p>
        <div
          className="mt-6 flex flex-wrap items-center gap-3"
          data-oid="28s0xlg"
        >
          <a
            href="mailto:hello@example.com"
            className="group inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-black dark:bg-white dark:text-black dark:hover:bg-gray-200"
            data-oid="e690nox"
          >
            Email me
            <span
              className="transition-transform group-hover:translate-x-0.5"
              data-oid="xs:x17r"
            >
              →
            </span>
          </a>
          <a
            href="https://x.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/15 dark:bg-black dark:text-gray-100 dark:hover:bg-white/5"
            data-oid="on737.r"
          >
            X/Twitter
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-50 dark:border-white/15 dark:bg-black dark:text-gray-100 dark:hover:bg-white/5"
            data-oid="afg3jt3"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="relative z-10 mx-auto w-full max-w-6xl px-6 py-12 text-sm text-gray-600 dark:text-gray-400"
      data-oid="9animq1"
    >
      <div
        className="flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-6 dark:border-white/10 md:flex-row md:items-center"
        data-oid="boy:7h0"
      >
        <p className="opacity-80" data-oid="3_z2jsx">
          © {new Date().getFullYear()} Your Name
        </p>
        <p className="opacity-60" data-oid="12qy6l.">
          Inspired by ampcode.com — built with Next.js and Tailwind
        </p>
      </div>
    </footer>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="rounded-full border border-black/10 bg-black/5 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-300"
      data-oid="0tpfzk:"
    >
      {children}
    </span>
  );
}

function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      data-oid="2m8-4qw"
    >
      {/* Soft vignette */}
      <div
        className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_-10%,rgba(16,185,129,0.08),transparent_60%)]"
        data-oid="w7pa-wn"
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] [background-size:24px_24px] [color:theme(colors.white)] dark:[color:theme(colors.white)]"
        data-oid="ui25zou"
      />
    </div>
  );
}