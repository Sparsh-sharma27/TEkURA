import React from "react";

const images = [
  "/images/Scroll card/1.png",
  "/images/Scroll card/2.png",
  "/images/Scroll card/3.jpeg",
  "/images/Scroll card/4.jpeg",
  "/images/Scroll card/5.jpeg",
  "/images/Scroll card/6.jpeg",
  "/images/Scroll card/7.jpeg",
  "/images/Scroll card/8.jpeg",
  "/images/Scroll card/9.jpeg",
  "/images/Scroll card/10.jpeg",
  "/images/Scroll card/11.jpeg",
  "/images/Scroll card/12.jpeg",
  "/images/Scroll card/13.jpeg",
   "/images/Scroll card/14.jpeg",
    "/images/Scroll card/15.jpeg",
     "/images/Scroll card/16.jpeg",
      "/images/Scroll card/17.jpeg",
       "/images/Scroll card/18.jpeg",
];

const WebSolutionsCard = () => {
  // Split images by rows
  const row1 = images.slice(0, 6);   // 1–6
  const row2 = images.slice(6, 12);  // 7–12
  const row3 = images.slice(12,18)  // 13–18

  return (
    <section className="bg-black-100 py-12   overflow-hidden">
      <div className="relative z-10 max-w-3xl mx-auto text-center text-black px-6">
        <h2 className="text-2xl md:text-4xl font-extrabold mb-8">
      Smart Solutions for Modern Businesses
        </h2>
      </div>
      <div className="flex flex-col gap-8">
        {/* Row 1 - Move Left */}
        <Marquee images={row1} direction="left" />

        {/* Row 2 - Move Right */}
        <Marquee images={row2} direction="right" />
        {/* Row 2 - Move Right */}
        <Marquee images={row2} direction="left" />
      </div>
    </section>
  );
};

const Marquee = ({ images, direction = "left" }) => {
  return (
    <div
      className={`flex gap-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]`}
    >
      <div
        className={`flex gap-6 animate-scroll ${
          direction === "right" ? "animate-scroll-reverse" : ""
        }`}
      >
        {images.concat(images).map((src, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-72 h-48 bg-white shadow-md rounded-xl overflow-hidden"
          >
            <img
              src={src}
              alt={`Website preview ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WebSolutionsCard;
