import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Sparsh Sharma ",
    role: "Founder, Talent Research socitey ",
    quote: "Our website is now fast, mobile-friendly, and easy to use thanks to Tekura.",
    // image: "/images/profiles/aarav.jpg",
  },
  {
    name: "Neha P.",
    role: "CTO, Finvest",
    quote: "Clean architecture and documentation—hand-off was smooth.",
    // image: "/images/profiles/neha.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
  {
    name: "Rahul K.",
    role: "Ops Head, SwiftLog",
    quote: "Performance improved dramatically; infra costs went down 20%.",
    // image: "/images/profiles/rahul.jpg",
  },
];

// Duplicate slides if less than needed for loop
const slides = testimonials.length < 3 ? [...testimonials, ...testimonials] : testimonials;

export default function TestimonialsSlider() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
          What Our Clients Say
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12">
          Hear directly from our clients who trusted us and achieved success.
        </p>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          loop={true} // now safe because slides duplicated if needed
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {slides.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-teal-400"
                />
                <p className="text-gray-800 italic mb-4 text-center font-medium">
                  “{t.quote}”
                </p>
                <div className="text-center">
                  <h3 className="font-bold text-gray-900 text-lg">{t.name}</h3>
                  <p className="text-teal-500 text-sm">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
