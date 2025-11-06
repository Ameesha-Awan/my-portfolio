"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";

// ✅ Reusable Project Card
function ProjectCard({ title, category, description, github }) {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg hover:-translate-y-2 transition-all border border-gray-100"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="flex justify-between items-center mb-3">
        <span
          className={`px-3 py-1 text-sm rounded-full font-medium ${
            category === "Web"
              ? "bg-blue-100 text-blue-700"
              : category === "Flutter"
              ? "bg-purple-100 text-purple-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {category}
        </span>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-800 transition"
          >
            <Github size={20} />
          </a>
        )}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-[15px] leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const projects = [
    // 🌐 Web Development Projects
    {
      title: "Growvy Website",
      category: "Web",
      description:
        "Designed and developed a modern business web application using Next.js and Tailwind CSS. Focused on elegant UI, responsive design, and smooth user navigation.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Real Estate Website",
      category: "Web",
      description:
        "Built a property listing platform integrated with Strapi backend. Implemented dynamic routing, property detail pages, and API-based data handling.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Netflix Clone",
      category: "Web",
      description:
        "Developed a Netflix UI clone using HTML, CSS, and JavaScript. Focused on responsive design and smooth scrolling experience.",
      github: "https://github.com/Ameesha-Awan",
    },

    // 📱 Flutter Projects
    {
      title: "Flutter Calculator App",
      category: "Flutter",
      description:
        "Created a responsive calculator app with Flutter, showcasing strong grasp of widget structure, state management, and material design principles.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Travel Booking App UI",
      category: "Flutter",
      description:
        "Designed a beautiful travel app UI with multiple screens, tab navigation, and animations for enhanced UX using Flutter and Dart.",
      github: "https://github.com/Ameesha-Awan",
    },

    // 🤖 AI / ML Projects
    {
      title: "Cats vs Dogs Image Classifier",
      category: "AI/ML",
      description:
        "Trained an image classification model using Logistic Regression and SVM on Kaggle dataset to differentiate between cats and dogs.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Student Performance Predictor",
      category: "AI/ML",
      description:
        "Built a basic ML model in Python to predict student performance using scikit-learn and pandas. Applied logistic regression and visualization techniques.",
      github: "https://github.com/Ameesha-Awan",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-6 md:px-20 py-16">
      {/* ======= Header ======= */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-extrabold text-gray-900 mb-3">
          My <span className="text-blue-600">Projects</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
          A collection of my work in <b>Web Development</b>, <b>Flutter</b>, and <b>AI/ML</b>.  
          Each project reflects my passion for problem-solving, design, and innovation.
        </p>
      </motion.div>

      {/* ======= Project Grid ======= */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {projects.map((proj, index) => (
          <ProjectCard key={index} {...proj} />
        ))}
      </motion.div>
    </section>
  );
}
