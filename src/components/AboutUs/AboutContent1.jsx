import React from "react";

export default function AboutContent1() {
  return (
    <section className="mt-32 px-4 md:px-16 relative">
      {/* Heading Section */}
      <div className="text-center mb-16 relative z-10">
        {/* Top angular line for tech style */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full rotate-6"></div>

        <h3
          className="mt-12 text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-lg mb-8 leading-snug tracking-tight"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Turning Your Imagination<br />into Digital Impact.
        </h3>

        {/* Minimal tech-style accents */}
        <span className="absolute top-14 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
        <span className="absolute top-24 right-1/4 w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>

        {/* Accent line below */}
        <div className="mx-auto w-24 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full mb-6"></div>

       

        {/* Bottom angular line */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full -rotate-6"></div>
      </div>
       {/* Welcome Paragraph with unique font & subtle UI enhancement */}
        <p
          className="mt-6 text-base md:text-xl text-gray-700 font-medium bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-4 md:p-6 shadow-inner leading-relaxed"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          Welcome to <span className="font-extrabold text-cyan-500">Tekura</span>! We are a digital agency specializing in website design, e-commerce management, and online sales growth. We help businesses build a strong online presence, optimize platforms like Shopify and Amazon, and increase sales through creative and effective strategies. Our goal is to deliver beautiful, high-performing digital solutions that help your business grow online.
        </p>

      <div className="container mx-auto px-6 md:flex md:items-start md:gap-10 pt-20 md:pt-24">
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center md:justify-start mb-8 md:mb-0">
          <img
            src="/Public/images/OurMission.svg"
            alt="Web Design Illustration"
            className="w-full max-w-md"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left flex flex-col justify-start">
          <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-3 tracking-tight">
            OUR MISSION!
          </h2>

          {/* Decorative line */}
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 rounded-full mb-4"></div>

          <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
            At Tekura, we understand that your online presence is crucial to your success. 
            That's why we take the time to understand your goals, target audience, and brand identity 
            to create a website that truly reflects your business. <br/> 
          </p>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed mt-6">
             We leverage the latest technologies and industry best practices to develop websites that are responsive, fast, and optimized for search engines.
          </p>
        </div>
      </div>
      <div className="mt-32 flex justify-center items-center gap-6">
  {/* Left Image */}
  <div className="flex justify-center">
    <img
      src="/Public/images/1.webp"
      alt="Left Illustration"
      className="w-full max-w-md"
    />
  </div>

  {/* Right Image */}
  <div className="flex justify-center">
    <img
      src="/Public/images/2.jpg"
      alt="Right Illustration"
      className="w-full max-w-md"
    />
    
  </div>
</div>

                
    </section>
  );
}
