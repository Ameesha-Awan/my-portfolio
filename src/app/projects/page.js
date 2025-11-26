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
              : category === "AI/ML"
              ? "bg-green-100 text-green-700"
              : category === "Networking"
              ? "bg-yellow-100 text-yellow-700"
              : category === "Database"
              ? "bg-orange-100 text-orange-700"
              : "bg-gray-100 text-gray-700"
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
    // 🌐 WEB DEVELOPMENT PROJECTS
    {
      title: "Growvy Website",
      category: "Web",
      description:
        "Designed and developed a modern business web application using Next.js and Tailwind CSS. Focused on elegant UI, responsive design, page transitions, and smooth navigation.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Real Estate Website",
      category: "Web",
      description:
        "Built a dynamic property listing platform using Next.js and Strapi. Created an admin panel, property detail pages, and API-based content management with database integration.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Netflix Clone",
      category: "Web",
      description:
        "Developed a responsive Netflix UI clone using HTML, CSS, and JavaScript. Includes interactive navigation, layout replication, and responsive design.",
      github: "https://github.com/Ameesha-Awan",
    },

    // 🗄️ DATABASE / SQL PROJECTS
    {
      title: "School Management System",
      category: "Database",
      description:
        "Designed and implemented database schemas (SQL) for managing students, teachers, attendance, and courses as an academic project at Superior University.",
      github: "https://github.com/Ameesha-Awan",
    },

    // 🖥️ C++ PROJECTS
    {
      title: "Customer & Contact Management System",
      category: "C++",
      description:
        "Developed C++ applications for customer record handling and contact management. Implemented FIFO scheduling algorithm and file handling.",
      github: "https://github.com/Ameesha-Awan",
    },

    // 🌐 Networking (Cisco Packet Tracer)
    {
      title: "Company Network System",
      category: "Networking",
      description:
        "Designed and simulated a complete enterprise network using Cisco Packet Tracer. Configured VLANs, Inter-VLAN routing, EIGRP, DHCP, DNS, and STP.",
      github: "",
    },

    // 📱 Flutter Projects
   {
  title: "Flutter Calculator App",
  category: "Flutter",
  description:
    "Created a professional and responsive calculator UI using Flutter and Dart. Demonstrates state management, widget structure, and component styling.",
  github: "https://github.com/Ameesha-Awan",
},
{
  title: "Galaxy Music App Player",
  category: "Flutter",
  description:
    "Developed a music player app named Galaxy using Flutter and Firebase. Features include playlists, album & artist screens, now playing interface, and smooth animations.",
  github: "https://github.com/Ameesha-Awan",
},

    // 🤖 AI / ML Projects
    {
      title: "Cats vs Dogs Image Classifier",
      category: "AI/ML",
      description:
        "Built an ML model using Logistic Regression and SVM to classify images as cats or dogs. Worked with datasets, preprocessing, and model evaluation.",
      github: "https://github.com/Ameesha-Awan",
    },
    {
      title: "Student Performance Predictor",
      category: "AI/ML",
      description:
        "Developed a machine learning model using scikit-learn to predict student performance based on dataset features. Applied logistic regression and visualization.",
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
          A collection of my work in <b>Web Development</b>, <b>Flutter</b>,{" "}
          <b>C++</b>, <b>Database Systems</b>, <b>Networking</b>, and{" "}
          <b>AI/ML</b>.  
          Every project reflects strong problem-solving and real-world implementation.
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
