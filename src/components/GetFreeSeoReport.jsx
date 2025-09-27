import React from "react";

export default function GetFreeSeoReport() {
  return (
    <section className="relative py-20">
      {/* Background Image with blur */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/seo1.png')",
          backgroundAttachment: "fixed", // fixed background
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center text-white px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          GET A FREE SEO REPORT
        </h2>
        <p className="text-lg md:text-xl mb-8">
          Fill out our form with all the required details, and we’ll send you a
          FREE SEO report tailored to your website!
        </p>
        <a
          href="/contact "
          className="inline-block bg-white text-gray-900 px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition shadow-md"
        >
          Get My Free Report →
        </a>
      </div>
    </section>
  );
}
