import React from "react";
import { useParams, Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "How to Master React in 2025",
    description:
      "A detailed guide on the latest React features, hooks, and best practices to become a pro.",
    image: "/src/assets/warks/01.png",
    date: "July 20, 2025",
    content: `React in 2025 has evolved far beyond what we used to know.
With features like Server Components, Suspense, and Concurrent Rendering,
React now allows developers to build faster, more scalable, and optimized apps.

What you’ll learn in this article:
- Mastering new hooks like useTransition and useDeferredValue.
- Using Server Components to simplify backend-driven UI.
- Performance tips like memoization, lazy loading, and code-splitting.
- Building an enterprise-level folder structure.

By the end, you'll be ready to create production-level apps with React.`,
  },
  {
    id: 2,
    title: "CSS Tricks for Responsive Design",
    description:
      "Learn the top CSS techniques to make your websites beautifully responsive on any device.",
    image: "/src/assets/warks/02.png",
    date: "July 18, 2025",
    content: `Responsive design is a must in today’s web development.
From smartphones to ultra-wide screens, your site needs to adapt.

This article covers:
- CSS Grid for complex, responsive layouts.
- Combining Flexbox and Grid effectively.
- Using clamp() and container queries for fluid typography.
- Utility frameworks like Tailwind CSS for speed.

Follow these techniques to make your website fast, flexible, and beautiful.`,
  },
  {
    id: 3,
    title: "Boost Your YouTube Growth Fast",
    description:
      "Proven strategies for creators to grow their YouTube channels organically and monetize effectively.",
    image: "/src/assets/warks/03.png",
    date: "July 15, 2025",
    content: `YouTube remains the top platform for creators, but competition is fierce.

What’s inside:
- YouTube SEO: Optimize titles, tags, and descriptions.
- Crafting engaging thumbnails and hooks to improve CTR.
- Retention strategies with better storytelling.
- Monetization: Ads, sponsorships, memberships.

Plus, we share tools like TubeBuddy and VidIQ to analyze growth effectively.`,
  },
  {
    id: 4,
    title: "Getting Started with Node.js Backend",
    description:
      "A beginner-friendly tutorial on building fast, scalable backend APIs with Node.js and Express.",
    image: "/src/assets/warks/04.png",
    date: "July 12, 2025",
    content: `Node.js is the backbone of many fast and scalable apps.
Whether you're making APIs or full-stack projects, Node.js is essential.

This tutorial teaches:
- Setting up Express and routing.
- Using middleware and error handling.
- MongoDB integration for a scalable database.
- JWT authentication for security.

After reading, you’ll be able to launch a production-ready API.`,
  },
  {
    id: 5,
    title: "SEO Essentials for 2025",
    description:
      "Master the latest SEO techniques to rank higher on Google and drive massive traffic.",
    image: "/src/assets/warks/05.png",
    date: "July 10, 2025",
    content: `Search algorithms keep evolving, and SEO strategies must adapt.
Voice search, AI-driven SERPs, and mobile-first indexing dominate now.

Here’s what you’ll learn:
- Optimizing for AI-powered Google Search.
- Long-tail keywords and voice search strategies.
- Creating content clusters for authority.
- Core Web Vitals, schema, and page speed tips.

Master these to keep your website ranking on top in 2025.`,
  },
  {
    id: 6,
    title: "Designing Stunning UI with Tailwind CSS",
    description:
      "Learn how to quickly design modern, responsive, and elegant UIs using Tailwind CSS.",
    image: "/src/assets/warks/06.png",
    date: "July 8, 2025",
    content: `Tailwind CSS is the fastest way to create beautiful, production-ready designs.

In this guide:
- Setting up Tailwind with React & Vite.
- Building reusable cards, modals, and layouts.
- Dark mode and theming tips.
- Optimizing CSS size for better performance.

With Tailwind, you can design apps 5x faster while maintaining quality.`,
  },
];

function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find((b) => b.id === parseInt(id));

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
        Blog not found.
      </div>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-6 py-16 text-white bg-gradient-to-br from-gray-900 via-purple-900 to-black rounded-lg shadow-lg">
      <h1 className="text-4xl font-extrabold mb-4">{blog.title}</h1>
      <p className="text-gray-400 mb-6">{blog.date}</p>
      <img
        src={blog.image}
        alt={blog.title}
        className="w-full rounded-lg mb-8 shadow-lg object-cover max-h-96 mx-auto"
      />
      <article className="prose prose-invert max-w-none text-lg leading-relaxed whitespace-pre-line">
        {blog.content}
      </article>

      <Link
        to="/blog"
        className="inline-block mt-10 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white font-semibold transition"
      >
        ← Back to Blogs
      </Link>
    </section>
  );
}

export default BlogDetail;
