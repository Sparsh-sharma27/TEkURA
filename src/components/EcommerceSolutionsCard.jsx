import React, { useState, useEffect } from 'react';



const EcommerceSolutionsSections = () => {
   const words = ["Management", "Consultant"];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000); // switches every 2 seconds
    return () => clearInterval(interval);
  }, []);
  
  return (
    <>
    <section className="py-16 bg-gray-50 mb-10">
      <div className="container mx-auto px-6 text-center pt-20 md:pt-24">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
          Best E-Commerce seller account{" "}
          <span className="bg-blue-600 text-white px-2 py-1 rounded-lg">
            {words[currentWordIndex]}
          </span>{" "}
          in India...
        </h1>
        <h2 className="text-sm md:text-base font-semibold text-gray-700 mt-4">
          30,000 CUSTOMERS IN 100 CITIES USE OUR E-COMMERCE{" "}
          <span className="text-blue-600 font-bold">SELLER ACCOUNT MANAGEMENT</span>{" "}
          SERVICE.
        </h2>
      </div>
    </section>
    
     {/* Section 0 - Content on Right, Image on Left */}
      <section 
        className="relative mx-auto h-[600px] md:h-[300px] overflow-hidden bg-gray-100 flex flex-row-reverse"
      >
        {/* Content Right */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center z-10 shadow-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
           AMAZON
          </h2>
          <p className="text-lg md:text-xl font-medium text-gray-700 mb-6 border-l-4 border-yellow-500 pl-3">
            Grow your business effectively.
          </p>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
           We help boost your Amazon sales with complete account management — including A+ Listing, SEO-based product optimization, PPC ads, keyword research, inventory management, and performance analytics to maximize growth.
          </p>
        </div>

        {/* Background Image Left */}
        <div
          className="w-full md:w-1/2 h-[300px] md:h-auto bg-left bg-contain bg-no-repeat"
          style={{
            backgroundImage: `url('/images/amazon logo.jpg')`,
            backgroundAttachment: 'fixed',
          }}
        ></div>
      </section>
      {/* Section 1 - Content on Left, Image on Right */}
      <section 
        className="relative mx-auto h-[600px] md:h-[300px] overflow-hidden bg-gray-100 flex"
      >
        {/* Content Left */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center z-10 shadow-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
           Flipkart
          </h2>
          <p className="text-lg md:text-xl font-medium text-gray-700 mb-6 border-l-4 border-blue-500 pl-3">
            services to grow your business online.
          </p>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            Enhance your Flipkart store performance with expert account management services — covering A+ Content, optimized product listings, keyword targeting, PPC campaign management, inventory control, and detailed sales analytics to drive consistent growth.
          </p>
        </div>

        {/* Background Image Right */}
        <div
          className="w-full md:w-1/2 h-[300px] md:h-auto bg-right bg-contain bg-no-repeat"
          style={{
            backgroundImage: `url('/images/flipkartLogo.svg')`,
            backgroundAttachment: 'fixed',
          }}
        ></div>
      </section>

      {/* Section 2 - Content on Right, Image on Left */}
      <section 
        className="relative mx-auto h-[600px] md:h-[300px] overflow-hidden bg-gray-100 flex flex-row-reverse"
      >
        {/* Content Right */}
        <div className="w-full md:w-1/2 bg-white p-8 md:p-16 flex flex-col justify-center z-10 shadow-xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
           MEESHO
          </h2>
          <p className="text-lg md:text-xl font-medium text-gray-700 mb-6 border-l-4 border-yellow-500 pl-3">
            Meesho Product Listing & Banner Management
          </p>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed">
            Elevate your Meesho store performance with optimized product listings, eye-catching banner designs, strategic keyword placement, catalog management, and data-driven optimization — ensuring higher visibility, better engagement, and increased sales.
          </p>
        </div>

        {/* Background Image Left */}
        <div
          className="w-full md:w-1/2 h-[300px] md:h-auto bg-left bg-contain bg-no-repeat"
          style={{
            backgroundImage: `url('/images/meesho.jpg')`,
            backgroundAttachment: 'fixed',
          }}
        ></div>
      </section>
    </>
  );
};

export default EcommerceSolutionsSections;
