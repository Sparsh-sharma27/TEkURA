import React from "react";
import { useNavigate } from "react-router-dom"; // 👈 Import useNavigate

const HS1 = () => {
  const navigate = useNavigate(); // 👈 Initialize

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:flex md:items-start md:gap-10 pt-20 md:pt-24">
        
        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left md:pl-10">
          <p className="text-teal-500 font-semibold uppercase mb-3 text-2xl md:text-3xl">
            ECOMMERCE SOLUTIONS!
          </p>
          <h2 className="text-1xl md:text-2xl font-bold mb-4">
            End-to-End Seller Account Solutions
          </h2>
          <p className="text-gray-700 mb-4">
            Our E-commerce solutions make managing your online store effortless. 
            We handle every aspect of your seller account, including product listings, 
            inventory management, and order processing.
          </p>

          <p className="text-gray-700 mb-6">
            By optimizing your store and ensuring smooth operations, we help you 
            focus on growing your business while we take care of daily management 
            tasks to maximize sales and customer satisfaction.
          </p>

          {/* Button to redirect to Contact page */}
          <button
            onClick={() => navigate("/contact")}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
          >
            Explore Solutions
          </button>
        </div>

        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img
            src="/images/Digi3.svg"
            alt="Web Design Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default HS1;
