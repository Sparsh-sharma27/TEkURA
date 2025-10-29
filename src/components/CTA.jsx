import React from 'react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold uppercase">
              Ready to Go Digital?
            </h2>
            <p className="mt-3 text-black/90 text-base md:text-lg leading-relaxed">
              Embrace the digital age with our cutting-edge web design and software development solutions. Let's digitize your business and propel it to new heights.
            </p>
          </div>

          {/* Right Content */}
          <div className="flex-1 mt-6 md:mt-0">
            <p className="text-black/90 text-base md:text-lg leading-relaxed mb-4">
              Let’s discuss your web design and software development needs and craft a tailored strategy for success
            </p>
           <Link 
  to="/contact" 
  className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
>
  Book Free Consultation →
</Link>

          </div>

        </div>
      </div>
    </section>
  );
}
