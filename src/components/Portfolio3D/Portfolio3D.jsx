// src/components/portfolio/Portfolio3D.jsx
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, X } from "lucide-react";

//  Import all images from src/assets
import aiBlogImg from "../../assets/Ai blog.png";
import doctorImg from "../../assets/doctor.png";
import foodwalaImg from "../../assets/foodwala.png";
import streamifyImg from "../../assets/streamify.png";
import amazonImg from "../../assets/Amazon.png";
import facebookImg from "../../assets/Facebook.png";
import portfolioImg from "../../assets/Portfolio.png";
import calculatorImg from "../../assets/calculator.png";
import todoieImg from "../../assets/todoie.png";

/* -------------------------
   Projects Data
   ------------------------- */
const projectsData = [
  {
  id: 1,
  title: "AiBlog",
  desc: "All-in-One Blogging & Career Platform (MERN)",
  color: "#6366F1",
  tech: ["MongoDB", "Express", "React", "Node.js", "AI"],
  image: aiBlogImg,
  category: "fullstack",
  details:
    "AiBlog is a full-stack MERN platform that combines AI-powered blogging, resume building, job listings, authentication, admin CMS, and modern UI/UX. It helps creators publish smarter content and helps job seekers manage their careers in one place.",
  live: "http://localhost:5173", // or deployed URL
  github: "https://github.com/iamHimanshuGangwar/AiBlog-All-in-One-Blogging-Career-Platform",
},

  {
    id: 9,
    title: "DoctorCare",
    desc: "Telehealth Platform (MERN)",
    color: "#3b82f6",
    tech: ["React", "Node", "MongoDB", "Express", "WebRTC"],
    image: doctorImg,
    category: "fullstack",
    details:
      "A comprehensive health platform connecting patients with healthcare providers. Features include video consultations, appointment scheduling, and medical records management.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar",
  },
  {
    id: 2,
    title: "FoodWala",
    desc: "Food Ordering Platform (MERN)",
    color: "#ef4444",
    tech: ["React", "Node", "MongoDB", "Express"],
    image: foodwalaImg,
    category: "fullstack",
    details:
      "A food ordering website similar to Zomato. Includes restaurant listings, menu browsing, cart, authentication, and order management.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/food-App",
  },
  {
    id: 3,
    title: "Streamify",
    desc: "Messaging & Video Call App (MERN)",
    color: "#06b6d4",
    tech: ["React", "Socket.io", "WebRTC", "Node"],
    image: streamifyImg,
    category: "fullstack",
    details:
      "A real-time chat and video calling application like WhatsApp. Built using MERN, WebRTC, and Socket.io.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/real-time-chat-video-web-application",
  },
  // frontend projects
  {
    id: 4,
    title: "Amazon UI Clone",
    desc: "Frontend Ecommerce UI",
    color: "#f59e0b",
    tech: ["React", "JS", "CSS"],
    image: amazonImg,
    category: "frontend",
    details:
      "A frontend clone of Amazon focusing on clean UI, product listing, cart layout, and responsiveness.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/amazon-frontend",
  },
  {
    id: 5,
    title: "Facebook UI Clone",
    desc: "Social Media UI",
    color: "#3b5998",
    tech: ["React", "Tailwind"],
    image: facebookImg,
    category: "frontend",
    details:
      "A frontend replica of Facebook with responsive layout, stories, and feed UI.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/facebook-frontend",
  },
  {
    id: 6,
    title: "Portfolio Website",
    desc: "Personal Website (React)",
    color: "#10b981",
    tech: ["React", "Tailwind", "Framer Motion"],
    image: portfolioImg,
    category: "frontend",
    details:
      "Modern portfolio website showcasing skills, projects, and contact details with animations.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/Portfolio",
  },
  {
    id: 7,
    title: "Web Calculator",
    desc: "Interactive Calculator",
    color: "#8b5cf6",
    tech: ["HTML", "CSS", "JS"],
    image: calculatorImg,
    category: "frontend",
    details: "A simple and responsive calculator built with JavaScript.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/web-calculator",
  },
  {
    id: 8,
    title: "ToDoie List",
    desc: "Task Manager App",
    color: "#9333ea",
    tech: ["React"],
    image: todoieImg,
    category: "frontend",
    details:
      "A clean and functional To-Do list app to manage daily tasks, goals, and activities.",
    live: "#",
    github: "https://github.com/iamHimanshuGangwar/Todoie-app",
  },
];

/* -------------------------
   ProjectCard Component
   ------------------------- */
const ProjectCard = ({ project, index, onClick }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.06 }}
    whileHover={{ scale: 1.03, y: -6 }}
    className="relative rounded-2xl overflow-hidden shadow-xl cursor-pointer"
    onClick={onClick}
    style={{ border: `1px solid rgba(255,255,255,0.04)` }}
  >
    <div className="relative w-full h-52 md:h-44 lg:h-56 overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.0) 30%, rgba(2,6,23,0.7) 100%)",
        }}
      />
    </div>

    <div className="p-5 bg-gradient-to-r from-gray-900/60 to-gray-900/80">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          <p className="text-sm text-gray-400 mt-1">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mt-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-full bg-gray-800/50 border border-gray-700 text-gray-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
            style={{ background: project.color }}
          >
            {project.title.charAt(0)}
          </div>
          <div className="text-xs text-gray-400"> {project.category} </div>
        </div>
      </div>
    </div>
  </motion.div>
);

/* -------------------------
   ProjectModal Component
   ------------------------- */
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="relative max-w-3xl w-full bg-gradient-to-b from-gray-900 to-gray-800 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md bg-gray-800/60 hover:bg-gray-700 transition"
          aria-label="Close"
        >
          <X size={18} className="text-gray-200" />
        </button>

        <div className="md:flex">
          <div className="md:w-1/2">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="md:w-1/2 p-6">
            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            <p className="text-sm text-gray-300 mt-2">{project.desc}</p>
            <p className="text-gray-300 mt-4">{project.details}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full bg-gray-800/60 border border-gray-700 text-gray-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={project.github || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-800/60 border border-gray-700 hover:scale-[1.02] transition"
              >
                <Github size={16} />
                GitHub
              </a>

              <a
                href={project.live || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg transition"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* -------------------------
   Portfolio3D main export
   ------------------------- */
export default function Portfolio3D() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");
  const sectionRef = useRef(null);

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === filter);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
        className="relative w-full min-h-screen py-20 px-6 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800"
    >
      {/* subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-purple-500/8 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 left-0 w-96 h-96 bg-blue-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: -18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </motion.h2>
          <p className="text-gray-400 text-lg mb-6">
            Explore my latest fullstack and frontend work
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { label: "All Projects", value: "all" },
            { label: "Fullstack", value: "fullstack" },
            { label: "Frontend", value: "frontend" },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                filter === btn.value
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/50"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        {/* CTA */}
        <div className="mt-16 text-center p-8 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30">
          <h3 className="text-2xl font-bold text-white mb-4">
            Want to see more projects?
          </h3>
          <p className="text-gray-400 mb-6">
            Check out my GitHub for more code and contributions
          </p>
          <a
            href="https://github.com/iamHimanshuGangwar"
            target="_blank"
            rel="noreferrer"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition font-semibold text-white"
          >
            Visit My GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
