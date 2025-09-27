import React from "react";

export default function AboutHeader() {
  return (
   <section
      className="relative h-40 md:h-50 flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/AboutHeaderImage.png')",
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Centered Text */}
      <div className="relative text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-wide drop-shadow-lg">
          About Us
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-gray-200 font-medium">
          Learn more about our journey, mission, and values
        </p>
      </div>
    </section>
  );
}
