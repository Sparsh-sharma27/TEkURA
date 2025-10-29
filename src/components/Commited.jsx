import React from "react";
import { useNavigate } from "react-router-dom";

const Commited = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:flex md:items-start md:gap-10 pt-20 md:pt-24">
        
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img
            src="/images/Sittingman.webp"
            alt="Web Design Illustration"
            className="w-full max-w-sm md:max-w-md"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left md:pl-6 lg:pl-10">
          
          {/* Main Heading */}
          <p className="text-teal-500 font-semibold uppercase mb-4 text-2xl md:text-3xl">
            WEB SOLUTIONS!
          </p>

          {/* Subheading */}
          <h2 className="text-xl md:text-2xl font-bold mb-4">
            Websites That Define You
          </h2>

          {/* Paragraphs */}
          <p className="text-gray-700 mb-4">
            At Tekura, we specialize in creating custom websites that help your business stand out online. From responsive designs to seamless user experiences, our websites are crafted to engage visitors, reflect your brand, and drive results.
          </p>

          <p className="text-gray-700 mb-6">
            We use the latest technologies to ensure your website is fast, secure, and optimized for all devices.
          </p>

          {/* Button */}
          <button
            onClick={() => navigate("/contact")}
            className="mt-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
          >
            Let’s Go
          </button>
        </div>

      </div>
    </section>
  );
};

export default Commited;
