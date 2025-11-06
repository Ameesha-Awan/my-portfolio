"use client";
import { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting me! I’ll get back to you soon 😊");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-4 sm:px-8 md:px-12 lg:px-16 py-16 lg:ml-72 transition-all">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-3">
          Contact Me
        </h1>
        <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
          Let’s connect! Feel free to reach out via the form or through my
          social platforms below.
        </p>
        <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Section */}
        <div className="space-y-6">
          {[
            {
              icon: <FaEnvelope className="text-blue-600 text-2xl" />,
              title: "Email",
              text: "ameeshaawan@gmail.com",
            },
            {
              icon: <FaPhoneAlt className="text-blue-600 text-2xl" />,
              title: "Phone",
              text: "+92 3414038465",
            },
            {
              icon: <FaMapMarkerAlt className="text-blue-600 text-2xl" />,
              title: "Location",
              text: "Lahore, Pakistan",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-all"
            >
              {item.icon}
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">{item.text}</p>
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className="flex gap-5 mt-8 justify-center sm:justify-start">
            <a
              href="https://linkedin.com/in/ameesha-awan-901a38314"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 text-2xl transition-transform transform hover:scale-110"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Ameesha-Awan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-black text-2xl transition-transform transform hover:scale-110"
            >
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Right Section (Form) */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-md rounded-xl p-6 sm:p-8"
        >
          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Enter your name"
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-5">
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
              placeholder="Write your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-medium transition-all"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
