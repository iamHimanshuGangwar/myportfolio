import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import profilePic from "../../assets/himanshu.png"; // Correct image import

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center pt-20 px-6 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* Greeting Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
          <p className="text-sm text-blue-300">Welcome to my portfolio</p>
        </div>

        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-blue-500 shadow-lg shadow-blue-500/30">
            <img
              src={profilePic}
              alt="Himanshu Gangwar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Hi, I'm Himanshu Gangwar
          </span>
          <br />
          <span className="text-gray-300">Full Stack Developer</span>
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
          I build fast, modern, and scalable web applications using the MERN
          stack. Experienced in real-time chat, video calling apps, REST APIs,
          secure authentication, and optimized backend systems. Passionate about
          clean UI, powerful performance, and seamless user experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <AnchorLink offset={50} href="#portfolio">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition font-semibold text-white">
              View My Work
            </button>
          </AnchorLink>

          {/* Resume Download Button */}
          <a
            href="/Resume.pdf"
            download="Himanshu_Gangwar_Resume.pdf"
          >
            <button className="px-8 py-3 border-2 border-blue-500 rounded-lg hover:bg-blue-500/10 transition font-semibold text-white">
              Resume
            </button>
          </a>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-blue-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
