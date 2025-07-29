import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "How to Master React in 2025",
    description:
      "A detailed guide on the latest React features, hooks, and best practices to become a pro.",
    image: "/src/assets/warks/01.png",
    date: "July 20, 2025",
  },
  {
    id: 2,
    title: "CSS Tricks for Responsive Design",
    description:
      "Learn the top CSS techniques to make your websites beautifully responsive on any device.",
    image: "/src/assets/warks/02.png",
    date: "July 18, 2025",
  },
  {
    id: 3,
    title: "Boost Your YouTube Growth Fast",
    description:
      "Effective YouTube marketing strategies and content tips to grow your channel organically.",
    image: "/src/assets/warks/03.png",
    date: "July 15, 2025",
  },
  {
    id: 4,
    title: "Getting Started with Node.js Backend",
    description:
      "A beginner-friendly introduction to building fast and scalable backend APIs with Node.js.",
    image: "/src/assets/warks/04.png",
    date: "July 12, 2025",
  },
  {
    id: 5,
    title: "SEO Essentials for 2025",
    description:
      "Stay ahead with the latest SEO techniques and tools that boost your website rankings.",
    image: "/src/assets/warks/05.png",
    date: "July 10, 2025",
  },
  {
    id: 6,
    title: "Designing Stunning UI with Tailwind CSS",
    description:
      "Step-by-step guide to build modern user interfaces quickly using Tailwind CSS framework.",
    image: "/src/assets/warks/06.png",
    date: "July 8, 2025",
  },
];

function Blog() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white min-h-screen">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <h2 className="text-5xl font-extrabold tracking-tight mb-3">Latest Blog Posts</h2>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
          Explore our in-depth articles and tutorials to boost your skills and business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {blogs.map(({ id, title, description, image, date }) => (
          <motion.article
            key={id}
            className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-purple-800 via-indigo-900 to-black cursor-pointer group"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center filter brightness-75 transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${image})` }}
              aria-hidden="true"
            ></div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

            {/* Content */}
            <div className="relative p-8 flex flex-col justify-end h-[400px]">
              <time className="text-xs text-gray-400 uppercase tracking-widest mb-2">{date}</time>
              <h3 className="text-3xl font-extrabold mb-4 group-hover:text-pink-500 transition-colors">
                {title}
              </h3>
              <p className="text-gray-300 mb-8 line-clamp-3">{description}</p>

              <Link
                to={`/blog/${id}`}
                className="inline-block self-start bg-pink-600 hover:bg-pink-700 text-white px-7 py-3 rounded-full font-semibold tracking-wide shadow-lg transition"
                aria-label={`Read more about ${title}`}
              >
                Read More
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
