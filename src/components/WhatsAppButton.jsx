import React from "react";
import { FaWhatsapp } from "react-icons/fa"; // npm install react-icons
import '../components/WhatsAppButton.css';

const WhatsAppButton = () => {
  const phoneNumber = "919149387793"; // replace with your WhatsApp number
  const message = "Hello! I'm interested in your services.";

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 flex items-center z-50"
    >
      {/* Tooltip bubble */}
      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 mr-3 bg-yellow-400 text-black font-medium text-sm px-3 py-2 rounded-lg relative">
        Contact us
        <span className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-yellow-400"></span>
      </div>

      {/* WhatsApp Icon */}
      <div className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform transform hover:scale-110 pulse">
        <FaWhatsapp size={28} />
      </div>
    </a>
  );
};

export default WhatsAppButton;
