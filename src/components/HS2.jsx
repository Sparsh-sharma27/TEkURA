import React from "react";
import { useNavigate } from "react-router-dom"; // 👈 Import this

const HS2 = () => {
  const navigate = useNavigate(); // 👈 Initialize inside component

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 md:flex md:items-start md:gap-10 pt-20 md:pt-24">
        
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img
            src="/images/ecom1.png"
            alt="Web Design Illustration"
            className="w-full max-w-sm h-auto"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-teal-500 font-semibold uppercase mb-2 text-2xl md:text-3xl">
            DIGITAL SOLUTIONS!
          </p>
          <h2 className="text-1xl md:text-2xl font-bold mb-4">
            Boost Your Brand
          </h2>
          <p className="text-gray-700 mb-4">
            At Tekura, we help your business grow online with targeted digital marketing strategies. 
            Our services include SEO, Google Ads, Google My Business (GMB) management, social media 
            marketing, and many more solutions designed to boost your online visibility and engagement.
          </p>

          <p className="text-gray-700 mb-6">
            We create customized campaigns that drive traffic, generate leads, and maximize your ROI. 
            Using the latest tools and industry best practices, we ensure your brand gets noticed 
            and achieves measurable results.
          </p>

          {/* Button to redirect to Contact page */}
          <button
            onClick={() => navigate("/contact")}
            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
          >
            Explore Marketing Solutions
          </button>
        </div>
      </div>
    </section>
  );
};

export default HS2;
