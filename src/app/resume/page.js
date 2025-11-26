"use client";
import { University } from "lucide-react";
import React from "react";

const ResumePage = () => {
  const education = [
    {
      title: "Bachelor in Software Engineering",
      school: "Superior university of Lahore",
      year: "2023 - Present",
      description:
        "Currently pursuing a Bachelor's degree focusing on Software Engineering",
    },
    {
      title: "Intermediate",
      school: "Government ayesha post graduate college Lahore",
      year: "2019 - 2021",
      description:
        "Completed with distinction, majoring in Pre-medical subjects including biology, Physics, and Chemistry.",
    },
  ];

  const experience = [
    {
      title: "Frontend Developer (Next.js & Flutter)",
      company: "Freelance / Self Projects",
      year: "2022 - Present",
      description:
        "Developed responsive, interactive UIs using Next.js, React, and Tailwind CSS. Designed mobile apps with Flutter for Android platforms.",
    },
    {
      title: "AI & ML Enthusiast",
      company: "Independent Learning",
      year: "2023 - Present",
      description:
        "Trained basic machine learning models using Python, Scikit-learn, and TensorFlow. Explored logistic regression, SVM, and image classifiers.",
    },
  ];

  const skills = [
    { name: "Next.js / React", level: 92 },
    { name: "Flutter", level: 88 },
    { name: "Tailwind CSS", level: 95 },
    { name: "Python (AI/ML)", level: 85 },
    { name: "JavaScript", level: 90 },
    { name: "UI/UX Design", level: 80 },
  ];

  const achievements = [
    "Developed multiple full-stack web and mobile applications.",
    "Created and deployed Flutter apps with Firebase integration.",
    "Built and trained ML models for binary classification projects.",
    "Active GitHub contributor and open-source enthusiast.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-6 md:px-20 py-12 text-gray-900">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-blue-600 mb-3">Resume</h1>
        <p className="text-gray-600">
          A quick look at my journey, skills, and achievements
        </p>

        {/* ✅ Download CV button */}
        <a
          href="/ameesha.pdf"
          download
          className="inline-block mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium shadow-md transition-all duration-300"
        >
          📄 Download CV
        </a>
      </div>

      {/* Timeline Section */}
      <div className="grid md:grid-cols-2 gap-16">
        {/* Education Timeline */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-500 mb-6">
            🎓 Education
          </h2>
          <div className="relative border-l-4 border-blue-200 pl-6 space-y-10">
            {education.map((item, index) => (
              <div
                key={index}
                className="relative bg-white shadow-lg p-5 rounded-xl hover:shadow-xl transition"
              >
                <span className="absolute -left-3 top-4 w-5 h-5 bg-blue-500 rounded-full border-4 border-white"></span>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.school}</p>
                <p className="text-sm text-blue-600 font-medium mt-1">
                  {item.year}
                </p>
                <p className="text-gray-700 mt-3">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div>
          <h2 className="text-2xl font-semibold text-blue-500 mb-6">
            💼 Experience
          </h2>
          <div className="relative border-l-4 border-blue-200 pl-6 space-y-10">
            {experience.map((item, index) => (
              <div
                key={index}
                className="relative bg-white shadow-lg p-5 rounded-xl hover:shadow-xl transition"
              >
                <span className="absolute -left-3 top-4 w-5 h-5 bg-blue-500 rounded-full border-4 border-white"></span>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.company}</p>
                <p className="text-sm text-blue-600 font-medium mt-1">
                  {item.year}
                </p>
                <p className="text-gray-700 mt-3">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold text-blue-500 mb-8 text-center">
          ⚙️ Technical Skills
        </h2>
        <div className="max-w-3xl mx-auto space-y-5">
          {skills.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between mb-1">
                <span className="font-medium">{skill.name}</span>
                <span className="text-sm text-gray-500">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-20 mb-10">
        <h2 className="text-2xl font-semibold text-blue-500 mb-6 text-center">
          🏆 Achievements
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <p className="text-gray-800">✅ {item}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
