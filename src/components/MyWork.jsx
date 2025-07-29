import React from "react";
import { Link } from "react-router-dom";

const works = Array.from({ length: 16 }, (_, idx) => ({
  id: idx + 1,
  title: `Project ${idx + 1}`,
  shortDesc: `A professional showcase of project ${idx + 1}.`,
  image: `/src/assets/warks/${String(idx + 1).padStart(2, "0")}.png`,
}));

function MyWork() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-950 via-purple-950 to-black text-white px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-12">My Works</h2>

        {/* Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {works.map((work) => (
            <Link
              key={work.id}
              to={`/works/${work.id}`}
              className="group block overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transform transition duration-300 hover:-translate-y-2"
            >
              <img
                src={work.image}
                alt={work.title}
                className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="p-4 bg-gray-900">
                <h3 className="text-xl font-bold text-purple-400">{work.title}</h3>
                <p className="text-gray-400 text-sm mt-2">{work.shortDesc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MyWork;
