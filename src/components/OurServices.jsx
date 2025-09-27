import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

const features = [
  { 
    title: "Website Development", 
    desc: "We can create a custom website design that reflects your brand and meets your business needs.", 
    icon: "fa-solid fa-desktop", 
    color: "text-blue-600", 
    bg: "bg-blue-100" 
  },
  { 
    title: "Ecommerce Store", 
    desc: "We can create an online store that will help you sell your products or services online with shipping integration.", 
    icon: "fa-solid fa-cart-shopping", 
    color: "text-purple-600", 
    bg: "bg-purple-100" 
  },
  { 
    title: "Custom Software", 
    desc: "We create custom software applications that are designed specifically for your business needs.", 
    icon: "fa-solid fa-code", 
    color: "text-green-600", 
    bg: "bg-green-100" 
  },
  { 
    title: "App Development", 
    desc: "End-to-end mobile app development tailored for iOS and Android platforms.", 
    icon: "fa-solid fa-mobile-screen-button", 
    color: "text-red-600", 
    bg: "bg-red-100" 
  },
  { 
    title: "AI Chatbot Design", 
    desc: "We specialize in AI bot solutions to enhance customer experience and automate workflows.", 
    icon: "fa-solid fa-robot", 
    color: "text-teal-600", 
    bg: "bg-teal-100" 
  },
  { 
    title: "Web Hosting Service", 
    desc: "We provide shared web hosting services for individuals and businesses with full support.", 
    icon: "fa-solid fa-server", 
    color: "text-orange-600", 
    bg: "bg-orange-100" 
  },
];

export default function OurServices() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-gray-800 mb-4 uppercase">
          Our Services
        </h2>
        
        {/* Section Subtitle */}
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Empowering businesses with bespoke web design and software solutions. Let us transform your digital presence and streamline your operations.
        </p>

        {/* Features Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="p-8 border border-gray-200 rounded-2xl bg-white shadow-sm hover:shadow-lg transition duration-300 text-center group"
            >
              <div 
                className={`h-16 w-16 ${f.bg} flex items-center justify-center rounded-full mx-auto transition-all duration-300 group-hover:scale-110`}
              >
                <i className={`${f.icon} text-2xl ${f.color}`}></i>
              </div>
              <h3 className="mt-5 font-semibold text-lg text-gray-800 group-hover:text-primary transition">
                {f.title}
              </h3>
              <p className="mt-3 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
