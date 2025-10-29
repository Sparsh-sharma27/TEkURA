// src/components/Contact.jsx

import React, { useState } from 'react';
// Lucide Icons ka istemal kiya gaya hai. Agar aap Lucide use nahi kar rahe, toh in lines ko hata kar simple text use kar sakte hain.
import { Mail, Phone, MapPin, Share2 } from 'lucide-react'; 

// ⚠️ STEP 1: ISKO APNE DEPLOYED GOOGLE APPS SCRIPT WEB APP URL SE BADLEIN ⚠️
const WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbw63cLyLyuL7hReF4mpTq-L79vPZlCajwtYNT85ywt8pmSbn2kxYSPLuW8k9SeInsV0-w/exec'; 

// --- CONTACT INFO CARD COMPONENT (Internal) ---
const ContactInfoCard = () => {
  return (
    // Left Card styling: Light gray background, high padding, modern rounded corners
    <div className="p-8 sm:p-12 lg:p-16 bg-gray-100 lg:rounded-l-2xl 
                    rounded-t-2xl lg:rounded-t-none flex flex-col justify-between">
      
      <div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Contact Us</h1>
        
        <p className="text-lg text-gray-600 mb-10">
          Share your requirements with us — we'll respond within one business day.
        </p>

        {/* Contact Details List */}
        <div className="space-y-6">
          
          <div className="flex items-start text-gray-800">
            <Mail className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <p className="font-semibold">Email:</p>
              <a href="mailto:tekruratech@gmail.com" className="text-blue-600 hover:underline">
                tekuratech@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start text-gray-800">
            <Phone className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <p className="font-semibold">Phone:</p>
              <a href="tel:+919149387793" className="text-blue-600 hover:underline">
                +91 9149387793
              </a>
            </div>
          </div>

          <div className="flex items-start text-gray-800">
            <MapPin className="h-6 w-6 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <p className="font-semibold">Address:</p>
              <p>Meerut, UP, India</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Follow Us Section */}
      <div className="mt-12">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Follow Us</h3>
        <div className="flex space-x-4">
          {/* Yahan apne Social Media Icons aur Links add karein */}
          <Share2 className="h-6 w-6 text-gray-500 hover:text-blue-600 transition" />
        </div>
      </div>
    </div>
  );
};


// --- CONTACT FORM COMPONENT (Internal, modified from your code) ---
const QueryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState(''); // 'loading', 'success', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await fetch(WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors', 
        cache: 'no-cache',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), 
      });

      setStatus('success');
      setFormData({ // Clear form fields
        name: '',
        phone: '',
        email: '',
        subject: '',
        message: '',
      });

    } catch (error) {
      console.error('Submission Error:', error);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8">
      
      {/* Name and Email - Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="flex flex-col">
          <label htmlFor="name" className="text-base font-medium mb-2 text-gray-700">Name</label>
          <input
            type="text"
            id="name"
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            required
            className="w-full p-4 border border-gray-200 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="email" className="text-base font-medium mb-2 text-gray-700">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-4 border border-gray-200 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
      </div>
      
      {/* Phone and Subject - Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-base font-medium mb-2 text-gray-700">Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-4 border border-gray-200 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="subject" className="text-base font-medium mb-2 text-gray-700">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-4 border border-gray-200 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>
      </div>

      {/* Message Field */}
      <div className="flex flex-col">
        <label htmlFor="message" className="text-base font-medium mb-2 text-gray-700">Message</label>
        <textarea
          id="message"
          name="message"
          rows="6" 
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full p-4 border border-gray-200 rounded-xl shadow-inner focus:ring-blue-500 focus:border-blue-500 transition resize-y"
        ></textarea>
      </div>
      
      {/* Submission Status */}
      <div className="pt-2">
          {status === 'loading' && (
            <p className="text-blue-600 font-semibold">Sending message...</p>
          )}
          {status === 'success' && (
            <p className="text-green-600 font-semibold">✅ Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="text-red-600 font-semibold">❌ Submission failed. Check URL or console.</p>
          )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full py-4 px-6 bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-blue-700 transition duration-300 disabled:bg-gray-400"
      >
        {status === 'loading' ? 'Sending...' : 'Submit Message'}
      </button>
    </form>
  );
};


// --- MAIN CONTACT PAGE COMPONENT (Exported) ---
export default function Contact() {
  return (
    // Outer Container: Sets the background color and centers the content.
    <div className="min-h-screen bg-gray-200 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Card Wrapper: Creates the two-column grid layout (for desktop) */}
      <div className="max-w-6xl mx-auto shadow-xl rounded-2xl overflow-hidden
                    grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
        
        {/* Card 1: Contact Information (Left Side) */}
        <ContactInfoCard />

        {/* Card 2: Query Form (Right Side) */}
        <div className="p-8 sm:p-12 lg:p-16 bg-white rounded-r-2xl">
          <h2 className="text-4xl font-bold text-gray-800 mb-8">Send a Message</h2>
          <QueryForm />
        </div>

      </div>
    </div>
  );
}