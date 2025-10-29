import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    requirement: "",
    budget: "",
    message: "",
  });
  
const navigate = useNavigate();

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbyQQL7u3PGM5SUcZLtqQ3T8tDswDric5mcUk-3SlarLrfxseQfMw7rpmXO0eo2r6k8p/exec", {
        method: "POST",
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (result.status === "success") {
        setStatus("Your request has been submitted successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          requirement: "",
          budget: "",
          message: "",
        });
      } else {
        setStatus("Failed to submit. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error submitting form. Please try again.");
    }
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: "url('/images/Header4.png')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 container mx-auto px-6 grid md:grid-cols-2 gap-10">
        {/* Left text */}
        <div className="text-white flex flex-col justify-center ml-10">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
           Grow Your Business with Tekura
          </h1>
          <p className="mt-6 text-lg">
          We help you expand your Business online with our comprehensive Website Services and Ecommerce Solutions.          </p>
          <button
  onClick={() => navigate("/contact")}
  className="mt-6 w-fit bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
>
  Get Started
</button>
        </div>

        {/* Right contact form */}
        <div className="p-6 rounded-xl shadow-lg">
           <img
            src="/images/Header5.png"
            alt="Web Design Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
