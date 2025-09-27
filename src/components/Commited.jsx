import React from "react";

const Commited = () => {
  return (
    <section className="py-16 bg-gray-50"> {/* Section me sirf padding */}
      <div className="container mx-auto px-6 md:flex md:items-start md:gap-10 pt-20 md:pt-24"> {/* Container me top padding for moving content down */}
        
        {/* Left Image */}
        <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
          <img
            src="/Public/images/Sittingman.webp"
            alt="Web Design Illustration"
            className="w-full max-w-md"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-teal-500 font-semibold uppercase mb-2">Committed!</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Top Web Design Service Company
          </h2>
          <p className="text-gray-700 mb-6">
            At Tekura, we understand that your online presence is crucial to your success. That's why we take the time to understand your goals, target audience, and brand identity to create a website that truly reflects your business. We leverage the latest technologies and industry best practices to develop websites that are responsive, fast, and optimized for search engines.
          </p>

          <div className="flex justify-center md:justify-start gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">80+</h3>
              <p className="text-gray-600">Global Clients</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">100+</h3>
              <p className="text-gray-600">Projects Done</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">95%</h3>
              <p className="text-gray-600">Client Retention</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Commited;
