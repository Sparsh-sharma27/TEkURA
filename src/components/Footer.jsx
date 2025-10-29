import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const FooterCol = ({ title, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="bg-white/5 p-6 rounded-xl shadow-lg backdrop-blur-sm"
  >
    <h4 className="font-bold text-lg md:text-xl text-white mb-4">{title}</h4>
    <div className="space-y-3 text-sm md:text-base text-gray-300">{children}</div>
  </motion.div>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
   <footer className="bg-gradient-to-r from-blue-950 to-blue-800 text-white">
  <div className="container py-16 grid md:grid-cols-4 gap-10">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-wide">TekuraTech</h3>
      <p className="text-sm md:text-base text-gray-300 leading-relaxed">
        IT services & digital solutions. We build reliable software, websites, and mobile apps.
      </p>
      <div className="mt-6 flex items-center gap-4 text-white">
        {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, idx) => (
          <a
            href="#"
            key={idx}
            className="p-3 bg-white/10 hover:bg-blue-600 rounded-full transition-all duration-300 ease-in-out transform hover:scale-110"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </motion.div>

    <FooterCol title="Company">
      <Link to="/about" className="hover:text-blue-300 transition-colors duration-300">About</Link>
      {/* <Link to="/services" className="hover:text-blue-300 transition-colors duration-300">Services</Link> */}
      {/* <Link to="/products" className="hover:text-blue-300 transition-colors duration-300">Products</Link> */}
      <Link to="/contact" className="hover:text-blue-300 transition-colors duration-300">Contact</Link>
    </FooterCol>

    <FooterCol title="Resources">
      <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-300 transition-colors duration-300">Blog</a>
      <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-300 transition-colors duration-300">Case Studies</a>
      <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-300 transition-colors duration-300">Careers</a>
    </FooterCol>

    <FooterCol title="Newsletter">
      <p className="text-sm md:text-base text-gray-300 mb-3">
        Subscribe to our newsletter for latest updates
      </p>
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="Your email"
          className="w-full px-4 py-2 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white/90 text-gray-900 placeholder-gray-500"
        />
        <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-all duration-300 hover:scale-105">
          Subscribe
        </button>
      </div>
    </FooterCol>
  </div>

  <div className="border-t border-white/20">
    <div className="container py-6 flex flex-col md:flex-row items-center justify-between text-sm md:text-base text-gray-300 gap-4">
      <p>© {new Date().getFullYear()} TekuraTech. All rights reserved.</p>
      <div className="flex items-center gap-4">
        <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-300 transition-colors duration-300">Privacy</a>
        <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-blue-300 transition-colors duration-300">Terms</a>
      </div>
    </div>
  </div>
</footer>

  );
}
