import React, { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "CEO, TechCorp",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
    review:
      "Tamim's work exceeded our expectations. Professional, on-time, and great communication. Highly recommend!",
  },
  {
    id: 2,
    name: "Michael Lee",
    position: "Founder, StartupX",
    photo: "https://randomuser.me/api/portraits/men/44.jpg",
    review:
      "Outstanding design skills and very responsive. Our website traffic increased significantly thanks to his SEO strategies.",
  },
  {
    id: 3,
    name: "Emma Williams",
    position: "Marketing Manager, BrightAds",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
    review:
      "Creative and detail-oriented. The branding package was perfect for our business needs.",
  },
  {
    id: 4,
    name: "James Brown",
    position: "Product Owner, Innovatech",
    photo: "https://randomuser.me/api/portraits/men/52.jpg",
    review:
      "Very professional and reliable. Delivered everything as promised with excellent quality.",
  },
];

function ClientReviewCard({ review }) {
  const [style, setStyle] = useState({});

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setStyle({
      transform: `perspective(600px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
      transition: "transform 0.1s ease-out",
      boxShadow: `rgba(0, 0, 0, 0.25) 0px 20px 30px -10px`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)",
      transition: "transform 0.3s ease-in-out",
      boxShadow: "rgba(0, 0, 0, 0.1) 0px 4px 6px -1px",
    });
  };

  return (
    <div
      className="bg-gradient-to-tr from-purple-900 via-indigo-900 to-black rounded-xl p-8 max-w-md mx-auto text-white cursor-pointer select-none"
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <p className="mb-6 italic text-lg leading-relaxed">“{review.review}”</p>
      <div className="flex items-center gap-4">
        <img
          src={review.photo}
          alt={review.name}
          className="w-16 h-16 rounded-full object-cover border-2 border-purple-600"
        />
        <div>
          <h4 className="text-xl font-semibold">{review.name}</h4>
          <p className="text-purple-400 text-sm">{review.position}</p>
        </div>
      </div>
    </div>
  );
}

function Review() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-black px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-5xl font-bold text-white">Client Reviews</h2>
        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          What my clients say about my work and professionalism.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {reviews.map((review) => (
          <ClientReviewCard key={review.id} review={review} />
        ))}
      </div>
    </section>
  );
}

export default Review;
