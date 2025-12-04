// src/components/common/Footer.jsx
import React from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, ArrowUp } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-4 tracking-wide">
              HG
            </h3>
            <p className="text-sm leading-relaxed">
              Passionate Fullstack Developer creating fast, modern, and immersive digital experiences with clean code and aesthetic UI.
            </p>

            <div className="flex gap-4 mt-4">
              <a
                href="https://github.com/himanshu59943"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-gray-800/40 hover:bg-gray-700/80 transition shadow-lg hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/himanshu-gangwar-6191882a9"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-gray-800/40 hover:bg-gray-700/80 transition shadow-lg hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>

              <a
                href="https://x.com/hg_himanshu_"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-full bg-gray-800/40 hover:bg-gray-700/80 transition shadow-lg hover:scale-110"
                aria-label="X"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-3">
              {["home", "about", "work", "contact"].map((link) => (
                <li key={link}>
                  <AnchorLink
                    href={`#${link}`}
                    offset={50}
                    className="hover:text-blue-400 transition font-medium text-sm"
                  >
                    {link.charAt(0).toUpperCase() + link.slice(1)}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                "Full-Stack Web Development",
                "Backend API Architecture",
                "Modern UI/UX Development",
                "Technical Consulting",
              ].map((service) => (
                <li key={service} className="hover:text-blue-400 transition">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400" />
                <a href="mailto:Himanshugangwar59943@gmail.com" className="hover:text-blue-400 transition">
                  Himanshugangwar59943@gmail.com
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue-400" />
                <a href="tel:+919149320985" className="hover:text-blue-400 transition">
                  +91 9149320985
                </a>
              </li>

              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-400" />
                <span>Bareilly, Uttar Pradesh, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 my-10"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="mb-4 md:mb-0">
            © {currentYear} <span className="text-white">Himanshu Gangwar</span>. 
            All rights reserved. Built with <span className="text-red-500">❤️</span>.
          </p>

          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <a key={item} href="#" className="hover:text-blue-400 transition">
                {item}
              </a>
            ))}
          </div>
        </div>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 p-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/50 hover:scale-110 transition duration-300 text-white"
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
