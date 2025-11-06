"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "./components/sidebar";
import {
  FaLaptopCode,
  FaRobot,
  FaMobileAlt,
  FaCodeBranch,
  FaProjectDiagram,
  FaEnvelope,
  FaCertificate,
} from "react-icons/fa";

export default function HomePage() {
  const roles = [
    "Full stack Developer",
    "Flutter Developer",
    "AI & ML Enthusiast",
    "Creative Designer",
  ];

  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing animation
  useEffect(() => {
    if (index === roles.length) setIndex(0);

    if (!deleting && subIndex === roles[index].length) {
      setTimeout(() => setDeleting(true), 1500);
      return;
    }

    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? 40 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-full lg:w-72 flex-shrink-0">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-blue-50 via-white to-blue-100 text-gray-800">
        {/* Hero Section */}
        <section className="relative flex flex-col justify-center items-center text-center h-[90vh] px-6 overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 animate-[zoomIn_20s_ease-in-out_infinite_alternate]"
            style={{
              backgroundImage: "url('/images/hero-bg.jpg')",
            }}
          ></div>

          <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px]"></div>

          {/* Content */}
          <div className="relative z-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-gray-900 drop-shadow-md">
              Ameesha Batool
            </h1>

            <h3 className="text-xl sm:text-2xl md:text-3xl text-blue-800 font-semibold mb-6">
              I’m{" "}
              <span className="text-blue-900">
                {roles[index].substring(0, subIndex)}
              </span>
              <span className="text-blue-600">|</span>
            </h3>

            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mb-8 leading-relaxed px-2">
              A passionate <span className="font-semibold">developer</span> and{" "}
              <span className="font-semibold">designer</span> who crafts modern
              and responsive digital experiences using{" "}
              <span className="text-blue-700 font-medium">
                Next.js, Flutter, and AI
              </span>
              . I love turning creative ideas into interactive, scalable, and
              intelligent products.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/projects"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition font-medium"
              >
                View My Projects
              </a>
              <a
                href="/contact"
                className="px-6 py-3 bg-white/70 backdrop-blur-sm border border-blue-600 text-blue-700 rounded-lg shadow hover:bg-blue-50 transition font-medium"
              >
                Contact Me
              </a>
            </div>
          </div>
        </section>

        {/* Keyframes for zoom animation */}
        <style jsx global>{`
          @keyframes zoomIn {
            0% {
              transform: scale(1);
            }
            100% {
              transform: scale(1.1);
            }
          }
        `}</style>

        {/* Skills Section */}
        <section className="py-16 px-6 sm:px-8 bg-white text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            What I Do Best
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <FaLaptopCode className="text-5xl text-blue-600 mx-auto mb-4" />,
                title: "Frontend Development",
                desc: "Building clean, responsive, and user-friendly web applications using Next.js, React, and Tailwind CSS.",
              },
              {
                icon: <FaMobileAlt className="text-5xl text-blue-600 mx-auto mb-4" />,
                title: "Flutter Apps",
                desc: "Crafting cross-platform mobile apps that deliver smooth experiences across iOS and Android.",
              },
              {
                icon: <FaRobot className="text-5xl text-blue-600 mx-auto mb-4" />,
                title: "AI & Machine Learning",
                desc: "Designing and training AI models for intelligent, data-driven solutions using Python and ML frameworks.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl shadow-md hover:shadow-lg bg-gradient-to-b from-blue-100 to-white transition"
              >
                {item.icon}
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-20 px-6 sm:px-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">
            My Certifications
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-12">
            Continuous learning is at the heart of my journey. Here are some of
            the professional certifications I’ve earned to sharpen my skills and
            stay updated with modern technologies.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Full stack Development",
                desc: "Certified by Decentral Developers — mastered React, Next.js, and UI best practices.",
              },
              {
                title: "Flutter Development",
                desc: "Google Flutter Bootcamp — built cross-platform mobile apps with Dart and Firebase.",
              },
              {
                title: "Machine Learning Basics",
                desc: " learned supervised and unsupervised ML concepts.",
              },
            ].map((cert, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <FaCertificate className="text-4xl text-blue-600 mx-auto mb-3" />
                <h3 className="text-xl font-semibold mb-1">{cert.title}</h3>
                <p className="text-gray-600 text-sm">{cert.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Work With Me Section */}
        <section className="py-20 px-6 sm:px-8 bg-gradient-to-b from-blue-50 via-white to-blue-100 text-center">
          <h2 className="text-3xl font-bold text-blue-800 mb-6">
            Why Work With Me?
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-10">
            I bring a strong blend of design thinking, development expertise,
            and AI-driven creativity to every project. My goal is to deliver
            visually appealing and technically strong solutions that make an
            impact.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: <FaCodeBranch />, text: "Clean Code & Scalability" },
              { icon: <FaProjectDiagram />, text: "Creative UI/UX" },
              { icon: <FaEnvelope />, text: "Excellent Communication" },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition w-64"
              >
                <div className="text-4xl text-blue-600 mx-auto mb-3">
                  {item.icon}
                </div>
                <p className="font-medium text-gray-800">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 text-center text-gray-500 text-sm bg-white">
          © 2025 Ameesha Batool | Crafted with ❤️ using Next.js
        </footer>
      </main>
    </div>
  );
}
