import React from "react";

const services = [
  {
    id: 1,
    title: "Web Development",
    description: "Responsive websites with React, Tailwind, Node.js.",
    price: "$300 - $700",
    image: "/src/assets/services/01.png",
  },
  {
    id: 2,
    title: "WordPress Customization",
    description: "Custom themes, plugins, SEO optimization.",
    price: "$200 - $500",
    image: "/src/assets/services/02.png",
  },
  {
    id: 3,
    title: "Digital Marketing",
    description: "SEO, social media ads, Google Ads, YouTube growth.",
    price: "$250 - $600",
    image: "/src/assets/services/03.png",
  },
  {
    id: 4,
    title: "Graphic Design",
    description: "Logos, banners, thumbnails, branding visuals.",
    price: "$150 - $400",
    image: "/src/assets/services/04.png",
  },
  {
    id: 5,
    title: "YouTube Channel Management",
    description: "Editing, optimization, and channel growth.",
    price: "$200 - $450",
    image: "/src/assets/services/05.png",
  },
  {
    id: 6,
    title: "Backend Support",
    description: "PHP backend fixes and database support.",
    price: "$180 - $400",
    image: "/src/assets/services/06.png",
  },
];

function Price() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-12">Pricing Plans</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map(({ id, title, description, price, image }) => (
            <div
              key={id}
              className="bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transform transition duration-300"
            >
              <img
                src={image}
                alt={title}
                className="w-28 h-28 object-contain mb-4"
              />
              <h3 className="text-2xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-300 mb-4">{description}</p>
              <p className="text-xl font-bold text-purple-400">{price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Price;
