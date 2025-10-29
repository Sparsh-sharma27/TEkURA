import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Discounts Planning ",
    image: "/images/Brand Strategies/1.webp",
  },
  {
    name: "Guranteed Sales Growth ",
    image: "/images/Brand Strategies/2.webp",
  },
  {
    name: "Strategy Planning ",
    image: "/images/Brand Strategies/3.webp",
  },
  {
    name: "Market Competitor Analysis ",
    image: "/images/Brand Strategies/4.webp",
  },
  {
    name: "Inventory Planning ",
    image: "/images/Brand Strategies/5.webp",
  },
  {
    name: "Discounts Planning ",
    image: "/images/Brand Strategies/6.webp",
  },

  
];

// Duplicate slides if less than needed for loop
const slides = testimonials.length < 3 ? [...testimonials, ...testimonials] : testimonials;

export default function Home7() {
  return (
    <section className="py-16 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
          Our Strategy for your Brand
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12">
          Smarter strategies. Stronger brands. Powerful results.
        </p>

        <Swiper
          modules={[Pagination, Autoplay]}
          slidesPerView={1}
          spaceBetween={30}
          loop={true} // now safe because slides duplicated if needed
          pagination={{ clickable: true }}
          autoplay={{ delay: 2000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4  },
          }}
        >
          {slides.map((t, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col items-center">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-20 h-20 rounded-full object-cover mb-4 "
                />
                <div className="text-center">
                  <h3 className="font-bold text-gray-900 text-lg">{t.name}</h3>
                  
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
