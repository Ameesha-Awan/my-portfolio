"use client";

import { motion } from "framer-motion";

// ✅ Reusable Skill Bar
function SkillBar({ label, percent }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between text-sm font-medium text-gray-800 mb-1">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="h-2 bg-blue-600 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${percent}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 to-white px-6 md:px-20 py-16">
      {/* ======= Header ======= */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-extrabold text-gray-900 mb-3">
          About <span className="text-blue-600">Me</span>
        </h1>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
          Hi, I’m <span className="font-semibold text-blue-700">Ameesha Batool</span> — 
          a passionate <b>Frontend, Flutter & AI Developer</b> from Lahore, Pakistan.
          I love building elegant, high-performing applications that combine design, logic,
          and intelligence.
        </p>
      </motion.div>

      {/* ======= Personal Info ======= */}
      <motion.div
        className="bg-white rounded-2xl shadow-md p-8 md:p-12 max-w-5xl mx-auto mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4 border-l-4 border-blue-600 pl-3">
          Personal Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-800 text-[16px]">
          <ul className="space-y-2">
            <li>
              <span className="font-semibold text-blue-700">&gt; Name:</span> Ameesha Batool
            </li>
            <li>
              <span className="font-semibold text-blue-700">&gt; Email:</span>{" "}
              <a href="mailto:ameeshaawan@gmail.com" className="text-blue-700 underline">
                ameeshaawan@gmail.com
              </a>
            </li>
            <li>
              <span className="font-semibold text-blue-700">&gt; City:</span> Lahore, Pakistan
            </li>
            <li>
              <span className="font-semibold text-blue-700">&gt; Freelance:</span> Available
            </li>
          </ul>
          <ul className="space-y-2">
            <li>
              <span className="font-semibold text-blue-700">&gt; Education:</span> BS Software Engineering (Ongoing)
            </li>
            <li>
              <span className="font-semibold text-blue-700">&gt; LinkedIn:</span>{" "}
              <a
                href="https://www.linkedin.com/in/ameesha-awan-901a38314"
                target="_blank"
                className="text-blue-700 underline"
              >
                linkedin.com/in/ameesha-awan
              </a>
            </li>
            <li>
              <span className="font-semibold text-blue-700">&gt; GitHub:</span>{" "}
              <a
                href="https://github.com/Ameesha-Awan"
                target="_blank"
                className="text-blue-700 underline"
              >
                github.com/Ameesha-Awan
              </a>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* ======= Skills (Fixed Readability) ======= */}
      <motion.div
        className="bg-white rounded-2xl shadow-md p-8 md:p-12 max-w-5xl mx-auto mb-16 border-t-4 border-blue-600"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Technical Skills
        </h2>
        <div className="w-16 h-1 bg-blue-600 mb-6"></div>
        <p className="text-gray-700 mb-8 max-w-3xl">
          I specialize in frontend development, mobile app design, and machine learning.
          My focus is on crafting seamless interfaces and integrating AI-powered features.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <SkillBar label="HTML / CSS / Tailwind CSS" percent={100} />
            <SkillBar label="JavaScript / React.js / Next.js" percent={95} />
            <SkillBar label="Flutter / Dart (Mobile Apps)" percent={90} />
            <SkillBar label="UI/UX Design (Figma)" percent={85} />
          </div>
          <div>
            <SkillBar label="Machine Learning / Python" percent={80} />
            <SkillBar label="AI Model Training / Classification" percent={75} />
            <SkillBar label="SQL / MySQL / Data Handling" percent={80} />
            <SkillBar label="Git / GitHub / Agile Workflow" percent={90} />
          </div>
        </div>
      </motion.div>

      {/* ======= Experience ======= */}
      <motion.div
        className="bg-white rounded-2xl shadow-md p-8 md:p-12 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-4 border-l-4 border-blue-600 pl-3">
          Experience
        </h2>
        <div className="space-y-8">
          <div className="border-l-4 border-blue-600 pl-4">
            <h3 className="text-xl font-semibold text-gray-900">
              Frontend, Flutter & AI Developer (Internship) — BTech Solutions
            </h3>
            <p className="text-gray-600 text-sm mb-2">June 2025 – August 2025</p>
            <p className="text-gray-700 leading-relaxed">
              Worked on modern frontend and mobile app projects using React.js, Next.js, Tailwind CSS, and Flutter. 
              Collaborated with senior developers to enhance UI/UX and application performance.
              Also trained basic AI/ML models and contributed to integrating smart features in web apps.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
