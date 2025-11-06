"use client";

import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaFolderOpen,
  FaEnvelope,
  FaFileAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import Link from "next/link";

const navLinks = [
  { icon: <FaHome />, text: "Home", href: "/home" },
  { icon: <FaUser />, text: "About", href: "/about" },
  { icon: <FaFolderOpen />, text: "Projects", href: "/projects" },
  { icon: <FaFileAlt />, text: "Resume", href: "/resume" },
  { icon: <FaEnvelope />, text: "Contact", href: "/contact" },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* === Mobile Toggle Button === */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-3 rounded-lg shadow-lg focus:outline-none"
      >
        {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* === Sidebar === */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl flex flex-col items-center py-8 px-3 z-40 transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Profile Info */}
        <div className="text-center mb-6">
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            Ameesha Batool
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Frontend | Flutter | AI Enthusiast
          </p>
        </div>

        {/* Navigation Links */}
        <nav className="w-full mt-6">
          {navLinks.map((nav, idx) => (
            <Link
              key={idx}
              href={nav.href}
              onClick={() => setIsOpen(false)} // close menu on mobile click
              className="flex items-center gap-3 px-5 py-3 rounded-lg hover:bg-blue-600 hover:text-white text-gray-700 transition-all text-lg mb-1"
            >
              {nav.icon}
              <span>{nav.text}</span>
            </Link>
          ))}
        </nav>

        {/* Download Resume Button */}
        <div className="mt-8">
        <a
  href="/ameesha.pdf"
  download
  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium shadow-md transition-all duration-300"
>
  📄 Download Resume
</a>

        </div>

        {/* Footer */}
        <div className="mt-auto text-gray-400 text-sm pt-6">
          © 2025 Ameesha Batool
        </div>
      </aside>

      {/* === Dark Overlay for Mobile === */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
