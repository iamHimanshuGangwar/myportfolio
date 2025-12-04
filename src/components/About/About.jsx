import React from "react";
import { motion } from "framer-motion";
import { Code2, Briefcase, Wrench, Layers } from "lucide-react";

const About = () => {
  const skills = [
    { name: "HTML & CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "React JS", level: 92 },
    { name: "Tailwind CSS", level: 94 },
    { name: "Node.js", level: 85 },
    { name: "MongoDB", level: 82 },
    { name: "C++", level: 88 },
    { name: "Java", level: 80 },
  ];

  const tools = [
    "VS Code",
    "Git & GitHub",
    "Firebase",
    "MongoDB Compass",
    "Postman",
    "Figma",
    "Docker",
    "Nginx",
    "Redis",
  ];

  return (
    <section
      id="about"
        className="relative w-full min-h-screen py-24 px-6 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Card – About Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl"
          >
            <h3 className="text-2xl font-bold text-white flex items-center gap-3 mb-6">
              <Layers className="text-blue-400" /> Who I Am
            </h3>

            <p className="text-gray-300 leading-relaxed mb-4">
              I'm a passionate Fullstack Developer experienced in building
              responsive, scalable, and user-friendly applications. I love turning
              complex ideas into elegant, real-world digital solutions.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              My goal is to build experiences that are fast, intuitive, and beautifully designed.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-5 bg-gradient-to-br from-blue-500/20 to-blue-500/10 rounded-xl border border-blue-500/30"
              >
                <h4 className="text-3xl font-bold text-blue-400">10+</h4>
                <p className="text-gray-300 text-sm">Projects Done</p>
              </motion.div>
            </div>

            {/* Tools */}
            <h3 className="text-xl font-semibold text-white mt-10 mb-4 flex items-center gap-3">
              <Wrench className="text-purple-400" /> Tools I Use
            </h3>

            <div className="flex flex-wrap gap-3">
              {tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg border border-gray-700 text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Card – Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gray-900/50 backdrop-blur-xl p-8 rounded-2xl border border-gray-700 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
              <Code2 className="text-purple-400" /> Technical Skills
            </h3>

            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-blue-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
