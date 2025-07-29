import React from "react";
import { useParams, Link } from "react-router-dom";

const services = [
  {
    id: 1,
    title: "Web Development",
    details:
      "I create fast, secure, and modern web applications using React, Tailwind CSS, Node.js, and MongoDB. Every website is SEO-optimized, fully responsive, and built for speed.",
    features: [
      "Responsive design for all devices",
      "SEO-friendly website structure",
      "Dynamic backend with Node.js & MongoDB",
      "1 month free maintenance & support",
      "Optional e-commerce features",
    ],
    price: "Starts from $300",
    deliveryTime: "7-10 Days",
    faq: [
      { q: "What technologies do you use?", a: "React, Tailwind CSS, Node.js, and MongoDB." },
      { q: "Do you provide hosting?", a: "Hosting is not included but I can guide you." },
      { q: "Can you build custom dashboards?", a: "Yes, I can create admin dashboards with custom APIs." },
    ],
    image: "/src/assets/services/01.png",
  },
  {
    id: 2,
    title: "WordPress Customization",
    details:
      "I offer professional WordPress website design, theme customization, and speed optimization. I also integrate plugins, WooCommerce, and SEO for better reach.",
    features: [
      "Custom WordPress theme setup",
      "Speed & performance optimization",
      "WooCommerce integration",
      "On-page SEO setup",
      "1 month free support",
    ],
    price: "Starts from $200",
    deliveryTime: "5-7 Days",
    faq: [
      { q: "Will you provide free support?", a: "Yes, 1 month of free support is included." },
      { q: "Can you migrate my old website?", a: "Yes, migration and redesign are available." },
      { q: "Do you handle custom plugins?", a: "Yes, I can configure and customize plugins as needed." },
    ],
    image: "/src/assets/services/02.png",
  },
  {
    id: 3,
    title: "Digital Marketing",
    details:
      "I help businesses grow through SEO, social media marketing, Google Ads, and YouTube promotion strategies tailored for maximum results.",
    features: [
      "Complete SEO campaigns",
      "Social media management (Facebook, Instagram)",
      "Google Ads setup & optimization",
      "YouTube channel growth strategies",
      "Monthly performance reports",
    ],
    price: "Starts from $150",
    deliveryTime: "Ongoing / Campaign-based",
    faq: [
      { q: "How soon can I see results?", a: "SEO usually takes 1-3 months; Ads give instant results." },
      { q: "Can you manage my entire online presence?", a: "Yes, full social media and SEO management is available." },
    ],
    image: "/src/assets/services/03.png",
  },
  {
    id: 4,
    title: "Graphic Design",
    details:
      "I create professional designs for brands, including logos, banners, posters, thumbnails, and social media creatives using Photoshop & Illustrator.",
    features: [
      "Logo & branding design",
      "YouTube thumbnails & social media posts",
      "Business cards & flyers",
      "Custom illustrations",
      "Quick delivery options",
    ],
    price: "Starts from $50",
    deliveryTime: "2-5 Days",
    faq: [
      { q: "Can I request unlimited revisions?", a: "Yes, within reason (for the agreed project scope)." },
      { q: "Do you provide source files?", a: "Yes, PSD or AI files will be provided on request." },
    ],
    image: "/src/assets/services/04.png",
  },
  {
    id: 5,
    title: "YouTube Channel Management",
    details:
      "I manage YouTube channels end-to-end, including video editing, keyword optimization, thumbnails, and content strategy for faster growth.",
    features: [
      "Professional video editing",
      "SEO-friendly titles, tags & descriptions",
      "Custom thumbnails",
      "Channel growth strategies",
      "Monthly analytics & reporting",
    ],
    price: "Starts from $100",
    deliveryTime: "Ongoing (Monthly Package)",
    faq: [
      { q: "Can you help grow my subscribers?", a: "Yes, through SEO, quality content, and marketing." },
      { q: "Do you create videos too?", a: "Yes, I can edit and produce videos if needed." },
    ],
    image: "/src/assets/services/05.png",
  },
  {
    id: 6,
    title: "Backend Support",
    details:
      "I provide backend development and troubleshooting, including PHP support, database fixes, API integration, and website performance optimization.",
    features: [
      "Basic PHP development",
      "Bug fixing & troubleshooting",
      "Database optimization",
      "Custom API integrations",
      "Performance improvements",
    ],
    price: "Starts from $120",
    deliveryTime: "3-7 Days",
    faq: [
      { q: "Do you work with Laravel or frameworks?", a: "Yes, basic Laravel support is also available." },
      { q: "Can you fix my slow website?", a: "Yes, performance optimization is included." },
    ],
    image: "/src/assets/services/06.png",
  },
];

function ServiceDetail() {
  const { id } = useParams();
  const service = services.find((srv) => srv.id === parseInt(id));

  if (!service) {
    return <div className="text-center text-white py-20">Service Not Found</div>;
  }

  return (
    <section className="py-20 bg-gray-900 text-white px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        {/* Image & Title */}
        <div className="text-center mb-12">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-80 object-cover rounded-lg mb-8 shadow-lg"
          />
          <h2 className="text-4xl font-bold mb-4">{service.title}</h2>
          <p className="text-gray-300 text-lg">{service.details}</p>
        </div>

        {/* Features */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg mb-10">
          <h3 className="text-2xl font-semibold mb-4">What You’ll Get</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            {service.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        {/* Pricing & Delivery Info */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-purple-800 p-6 rounded-lg shadow-lg mb-10">
          <div className="text-xl">
            <strong>Price:</strong> {service.price}
          </div>
          <div className="text-xl">
            <strong>Delivery Time:</strong> {service.deliveryTime}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg mb-10">
          <h3 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {service.faq.map((item, idx) => (
              <div key={idx}>
                <p className="font-semibold text-purple-400">Q: {item.q}</p>
                <p className="text-gray-300">A: {item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-6">
          <Link
            to="/contact"
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-full text-white font-semibold"
          >
            Contact Me
          </Link>
          <Link
            to="/"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-800 rounded-full text-white font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetail;
