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
    className="bg-white/5 p-5 rounded-lg shadow-md"
  >
    <h4 className="font-bold text-lg md:text-xl text-white mb-4">{title}</h4>
    <div className="space-y-2 text-sm md:text-base text-gray-300">{children}</div>
  </motion.div>
);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-white">
      <div className="container py-16 grid md:grid-cols-4 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">TekuraTech</h3>
          <p className="text-sm md:text-base text-gray-300">
            IT services & digital solutions. We build reliable software, websites, and mobile apps.
          </p>
          <div className="mt-6 flex items-center gap-3 text-white">
            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, idx) => (
              <a
                href="#"
                key={idx}
                className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        <FooterCol title="Company">
          <Link to="/about" className="hover:text-indigo-300 transition">About</Link>
          <Link to="/services" className="hover:text-indigo-300 transition">Services</Link>
          <Link to="/products" className="hover:text-indigo-300 transition">Products</Link>
          <Link to="/contact" className="hover:text-indigo-300 transition">Contact</Link>
        </FooterCol>

        <FooterCol title="Resources">
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-indigo-300 transition">Blog</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-indigo-300 transition">Case Studies</a>
          <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-indigo-300 transition">Careers</a>
        </FooterCol>

        <FooterCol title="Newsletter">
          <p className="text-sm md:text-base text-gray-300 mb-3">
            Subscribe to our newsletter for latest updates
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-2 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-gray-900"
            />
            <button className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-md text-white font-semibold transition">
              Subscribe
            </button>
          </div>
        </FooterCol>
      </div>

      <div className="border-t border-white/20">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between text-sm md:text-base text-gray-300 gap-4">
          <p>© {year} TekuraTech. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-indigo-300 transition">Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-indigo-300 transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
