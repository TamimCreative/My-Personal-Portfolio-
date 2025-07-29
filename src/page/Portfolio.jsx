import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const works = Array.from({ length: 16 }, (_, idx) => ({
  id: idx + 1,
  title: `Project ${idx + 1}`,
  subtitle: "Creative & Professional Design",
  image: `/src/assets/warks/${String(idx + 1).padStart(2, "0")}.png`,
}));

function Portfolio() {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-extrabold mb-4">My Portfolio</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Explore some of my featured works, designed with modern technologies and creativity.
        </p>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {works.map((work, idx) => (
          <motion.div
            key={idx}
            className="relative rounded-2xl overflow-hidden group shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: idx * 0.05 }}
            viewport={{ once: true }}
          >
            {/* Background Image */}
            <div
              className="w-full h-64 bg-cover bg-center transform group-hover:scale-110 transition duration-700"
              style={{ backgroundImage: `url(${work.image})` }}
            ></div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center text-center p-6">
              <h3 className="text-2xl font-bold text-purple-400">{work.title}</h3>
              <p className="text-gray-300 mt-2">{work.subtitle}</p>
              <Link
                to={`/works/${work.id}`}
                className="mt-4 inline-block px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold text-white transition"
              >
                View Details
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Portfolio;
