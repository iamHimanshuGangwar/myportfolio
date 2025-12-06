import React from "react";
import { motion } from "framer-motion";
import { Code2, Layers, Rocket, Download } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import profilePic from "../../assets/himanshu.png";
import Resume from "../../assets/Resume.pdf";

export default function ModernHeroSection() {
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center pt-24 px-6 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 overflow-hidden">

      {/* Floating Gradient Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-spin-slow" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6 backdrop-blur-md"
        >
<span className="relative flex h-3 w-3">
  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-700"></span>
</span>
          <p className="text-sm text-blue-300">Welcome to my portfolio</p>
        </motion.div>

        {/* Profile Image with Glowing Ring + 3D Tilt */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08, rotateX: 10, rotateY: -10 }}
          transition={{ type: "spring", stiffness: 150, damping: 10 }}
          className="relative mb-6"
        >
          {/* Animated Glowing Ring */}
          <div className="absolute inset-0 w-48 h-48 rounded-full border-4 border-transparent 
            bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
            animate-spin-slow blur-sm"></div>

          <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-blue-500 shadow-xl shadow-blue-500/40">
            <img src={profilePic} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        {/* Your Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight mb-2"
        >
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hello, I'm Himanshu Gangwar
          </span>
        </motion.h1>

        {/* Typing Animation */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-2xl md:text-3xl font-semibold text-gray-300 mb-8 h-10"
        >
          <Typewriter
            words={[
              "Full Stack Developer",
              "MERN Specialist",
              "Backend & Frontend Engineer",
              "Clean UI Designer",
            ]}
            loop={true}
            cursor
            cursorStyle="|"
            cursorColor="#60A5FA"
            typeSpeed={70}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-xl text-gray-300 max-w-2xl leading-relaxed mb-10"
        >
          I build modern, clean, scalable, and high-performance digital experiences using the MERN stack.
        </motion.p>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl mb-12"
        >
          <div className="p-6 bg-gray-800/40 rounded-2xl border border-gray-700 backdrop-blur-md hover:scale-105 transition cursor-pointer">
            <Code2 className="w-10 h-10 mx-auto text-blue-400 mb-4" />
            <h3 className="text-xl text-white font-semibold">MERN Expertise</h3>
            <p className="text-gray-400 text-sm mt-2">React, Node, Express, MongoDB</p>
          </div>

          <div className="p-6 bg-gray-800/40 rounded-2xl border border-gray-700 backdrop-blur-md hover:scale-105 transition cursor-pointer">
            <Layers className="w-10 h-10 mx-auto text-purple-400 mb-4" />
            <h3 className="text-xl text-white font-semibold">Clean UI</h3>
            <p className="text-gray-400 text-sm mt-2">Beautiful layouts & animations</p>
          </div>

          <div className="p-6 bg-gray-800/40 rounded-2xl border border-gray-700 backdrop-blur-md hover:scale-105 transition cursor-pointer">
            <Rocket className="w-10 h-10 mx-auto text-pink-400 mb-4" />
            <h3 className="text-xl text-white font-semibold">Performance</h3>
            <p className="text-gray-400 text-sm mt-2">Smooth & fast experiences</p>
          </div>
        </motion.div>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <a href="#portfolio">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white font-semibold shadow-md hover:shadow-xl transition">
              Explore Projects
            </button>
          </a>

          <a href={Resume} download>
            <button className="px-8 py-3 border-2 border-blue-500 rounded-xl text-white font-semibold hover:bg-blue-500/10 transition flex items-center gap-2">
              <Download className="w-5 h-5" /> Download Resume
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
