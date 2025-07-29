import React from "react";
import { useParams, Link } from "react-router-dom";

const works = [
  {
    id: 1,
    title: "E-commerce Website",
    description:
      "A complete online shopping platform with a dynamic cart, product filtering, and secure Stripe payments.",
    technologies: ["React", "TailwindCSS", "Node.js", "MongoDB"],
    duration: "12 Days",
    price: "$600",
    client: "FashionMart",
    challenges: "Integrated live inventory tracking & improved SEO ranking.",
    feedback: "Boosted their sales by 40% in the first month.",
    image: "/src/assets/warks/01.png",
  },
  {
    id: 2,
    title: "Personal Portfolio",
    description:
      "A sleek and animated portfolio for a designer with CMS integration for easy content management.",
    technologies: ["React", "Framer Motion", "Sanity CMS"],
    duration: "5 Days",
    price: "$250",
    client: "Creative Designer",
    challenges: "Implemented smooth animations and SEO-friendly routing.",
    feedback: "Client praised the elegant look and responsive design.",
    image: "/src/assets/warks/02.png",
  },
  {
    id: 3,
    title: "Restaurant Ordering Platform",
    description:
      "Online ordering system with live cart updates, menu filtering, and SMS notifications for customers.",
    technologies: ["React", "Firebase", "TailwindCSS"],
    duration: "8 Days",
    price: "$400",
    client: "Foodies Hub",
    challenges: "Integrated push notifications & optimized mobile UI.",
    feedback: "Helped increase daily orders by 60%.",
    image: "/src/assets/warks/03.png",
  },
  {
    id: 4,
    title: "Corporate Business Site",
    description:
      "Built a corporate site with multiple service pages, lead forms, and fast-loading performance.",
    technologies: ["Next.js", "TailwindCSS", "Node.js"],
    duration: "7 Days",
    price: "$350",
    client: "Skyline Corp",
    challenges: "Optimized for SEO and handled 50K+ traffic monthly.",
    feedback: "Client loved the fast load speed and design.",
    image: "/src/assets/warks/04.png",
  },
  {
    id: 5,
    title: "Blog & News Portal",
    description:
      "A fully dynamic blog site with category filtering, comments, and admin dashboard.",
    technologies: ["React", "Express.js", "MongoDB"],
    duration: "9 Days",
    price: "$300",
    client: "DailyBuzz",
    challenges: "Added secure admin panel and optimized database queries.",
    feedback: "Client reported 2x traffic growth in a month.",
    image: "/src/assets/warks/05.png",
  },
  {
    id: 6,
    title: "YouTube Automation Tool",
    description:
      "A tool to manage YouTube channels, schedule uploads, and optimize SEO automatically.",
    technologies: ["React", "Electron", "Node.js"],
    duration: "14 Days",
    price: "$700",
    client: "MediaBoost",
    challenges: "Automated API integration and reduced manual work by 70%.",
    feedback: "Client saved 10+ hours weekly on video uploads.",
    image: "/src/assets/warks/06.png",
  },
  {
    id: 7,
    title: "Photography Showcase",
    description:
      "Portfolio for a photographer with a lightbox gallery, high-quality images, and booking system.",
    technologies: ["React", "TailwindCSS", "Firebase"],
    duration: "6 Days",
    price: "$280",
    client: "LensCraft",
    challenges: "Optimized for fast loading despite large image files.",
    feedback: "Client got 3x more bookings after launch.",
    image: "/src/assets/warks/07.png",
  },
  {
    id: 8,
    title: "Gym & Fitness App",
    description:
      "Fitness app with class schedules, trainer profiles, and online subscription payments.",
    technologies: ["React Native", "Firebase"],
    duration: "10 Days",
    price: "$500",
    client: "FitZone",
    challenges: "Integrated live class booking and secure payments.",
    feedback: "Helped double their online member sign-ups.",
    image: "/src/assets/warks/08.png",
  },
  {
    id: 9,
    title: "Online Education Platform",
    description:
      "Built an e-learning site with video courses, quizzes, and progress tracking.",
    technologies: ["Next.js", "TailwindCSS", "MongoDB"],
    duration: "15 Days",
    price: "$750",
    client: "EduPro",
    challenges: "Handled video streaming and student analytics dashboard.",
    feedback: "Student engagement improved by 60%.",
    image: "/src/assets/warks/09.png",
  },
  {
    id: 10,
    title: "Real Estate Listings",
    description:
      "Website for property listings with filtering, map integration, and agent dashboards.",
    technologies: ["React", "Leaflet", "Node.js"],
    duration: "12 Days",
    price: "$550",
    client: "CityHomes",
    challenges: "Added live location maps and optimized data filtering.",
    feedback: "Client saw 4x more leads in 2 weeks.",
    image: "/src/assets/warks/10.png",
  },
  {
    id: 11,
    title: "Event Booking Site",
    description:
      "Platform for booking events, with payment integration and QR code ticketing.",
    technologies: ["React", "Express.js", "Stripe"],
    duration: "8 Days",
    price: "$400",
    client: "Eventify",
    challenges: "Created dynamic ticketing and user dashboard.",
    feedback: "Event registrations increased 3x post-launch.",
    image: "/src/assets/warks/11.png",
  },
  {
    id: 12,
    title: "Travel Agency Website",
    description:
      "Travel agency site with destination showcase, booking forms, and dynamic offers.",
    technologies: ["Next.js", "TailwindCSS", "MongoDB"],
    duration: "10 Days",
    price: "$450",
    client: "WanderGo",
    challenges: "Implemented dynamic pricing and responsive booking forms.",
    feedback: "Helped boost travel package sales by 35%.",
    image: "/src/assets/warks/12.png",
  },
  {
    id: 13,
    title: "Online Grocery Store",
    description:
      "E-commerce site for groceries with product management, delivery tracking, and wallet system.",
    technologies: ["React", "Firebase", "Stripe"],
    duration: "12 Days",
    price: "$500",
    client: "FreshMart",
    challenges: "Built real-time delivery tracking & wallet integration.",
    feedback: "Client saw 25% order growth in 3 weeks.",
    image: "/src/assets/warks/13.png",
  },
  {
    id: 14,
    title: "Online Consultation Platform",
    description:
      "Consultation booking platform with live chat, scheduling, and payment system.",
    technologies: ["React", "Node.js", "Socket.io"],
    duration: "14 Days",
    price: "$650",
    client: "ConsultPro",
    challenges: "Added live chat and automated schedule reminders.",
    feedback: "Client retained 80% more customers.",
    image: "/src/assets/warks/14.png",
  },
  {
    id: 15,
    title: "Music Streaming App",
    description:
      "A music app with playlists, user subscriptions, and offline playback.",
    technologies: ["React Native", "Firebase", "Node.js"],
    duration: "15 Days",
    price: "$800",
    client: "TuneFlow",
    challenges: "Implemented offline caching and subscription system.",
    feedback: "Client gained 5K new subscribers in 1 month.",
    image: "/src/assets/warks/15.png",
  },
  {
    id: 16,
    title: "Custom CRM System",
    description:
      "Built a CRM with client management, lead tracking, and reporting dashboards.",
    technologies: ["React", "Express.js", "MongoDB"],
    duration: "20 Days",
    price: "$1200",
    client: "SalesPro",
    challenges: "Automated lead scoring and optimized reporting speed.",
    feedback: "Sales team productivity increased 2x.",
    image: "/src/assets/warks/16.png",
  },
];

function WorkDetail() {
  const { id } = useParams();
  const work = works.find((item) => item.id === parseInt(id));

  if (!work) {
    return <div className="text-center text-white py-20">Work Not Found</div>;
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-950 to-black text-white px-6 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Image */}
        <div>
          <img
            src={work.image}
            alt={work.title}
            className="w-full h-96 object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Title & Description */}
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-purple-400">{work.title}</h2>
          <p className="text-gray-300 text-lg">{work.description}</p>
        </div>

        {/* Technologies */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
          <h3 className="text-2xl font-semibold mb-4">Technologies Used</h3>
          <ul className="flex flex-wrap gap-3">
            {work.technologies.map((tech, idx) => (
              <li
                key={idx}
                className="px-4 py-2 bg-purple-700 rounded-lg shadow text-white"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-purple-900 p-6 rounded-lg shadow-lg text-center">
          <div>
            <h4 className="text-lg font-bold">Client</h4>
            <p className="text-gray-300">{work.client}</p>
          </div>
          <div>
            <h4 className="text-lg font-bold">Duration</h4>
            <p className="text-gray-300">{work.duration}</p>
          </div>
          <div>
            <h4 className="text-lg font-bold">Price</h4>
            <p className="text-gray-300">{work.price}</p>
          </div>
        </div>

        {/* Insights */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg space-y-4">
          <h3 className="text-2xl font-semibold text-purple-400">
            Project Insights
          </h3>
          <p className="text-gray-300">
            <strong>Challenges Solved:</strong> {work.challenges}
          </p>
          <p className="text-gray-300">
            <strong>Client Feedback:</strong> {work.feedback}
          </p>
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
            to="/works"
            className="px-6 py-3 bg-gray-700 hover:bg-gray-800 rounded-full text-white font-semibold"
          >
            Back to Works
          </Link>
        </div>
      </div>
    </section>
  );
}

export default WorkDetail;
