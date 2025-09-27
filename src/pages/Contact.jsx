import React from 'react';
import ContactForm from '../components/ContactForm.jsx';

export default function Contact() {
  return (
    <section className="relative min-h-screen py-24 bg-white">
      {/* Animated Dots */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <span className="absolute w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ top: '10%', left: '20%' }}></span>
        <span className="absolute w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ top: '40%', left: '70%' }}></span>
        <span className="absolute w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ top: '70%', left: '30%' }}></span>
        <span className="absolute w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ top: '50%', left: '50%' }}></span>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-start">
        {/* Contact Info */}
        <div
          className="p-10 rounded-3xl shadow-lg border border-gray-200 flex flex-col gap-6 text-gray-900"
          style={{
            // backgroundImage: "url('/images/5.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg">
            Share your requirements with us — we’ll respond within one business day.
          </p>

          <div className="space-y-4 mt-6 text-gray-700">
            <div className="flex items-center gap-4">
              <span className="text-blue-500 text-2xl">📧</span>
              <p><strong>Email:</strong> support@example.com</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-blue-500 text-2xl">📞</span>
              <p><strong>Phone:</strong> +91 98765 43210</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-blue-500 text-2xl">📍</span>
              <p><strong>Address:</strong> Lucknow, UP, India</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
            <div className="flex gap-4 text-2xl">
              <a href="#" className="hover:text-blue-500 transition">🔗</a>
              <a href="#" className="hover:text-purple-500 transition">🔗</a>
              <a href="#" className="hover:text-pink-500 transition">🔗</a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className="p-10 rounded-3xl shadow-lg border border-gray-200 text-gray-900"
          style={{
            backgroundImage: "url('/images/card-bg-2.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <h2 className="text-3xl font-bold mb-6">Send a Message</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
