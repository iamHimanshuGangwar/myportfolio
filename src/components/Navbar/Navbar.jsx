import React, { useState } from "react";
import AnchorLink from "react-anchor-link-smooth-scroll";
import {
  Menu,
  X,
  Home,
  User,
  Briefcase,
  Mail,
} from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const navItems = [
    { name: "Home", href: "#home", key: "home", icon: <Home size={18} /> },
    { name: "About Me", href: "#about", key: "about", icon: <User size={18} /> },
    { name: "Work", href: "#portfolio", key: "work", icon: <Briefcase size={18} /> },
    { name: "Contact", href: "#contact", key: "contact", icon: <Mail size={18} /> },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg tracking-wide">
          HG
        </h1>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(true)}
        >
          <Menu size={26} />
        </button>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-10 items-center text-gray-300">
          {navItems.map((item) => (
            <li key={item.key}>
              <AnchorLink
                offset={60}
                href={item.href}
                onClick={() => setActive(item.key)}
                className="relative group flex items-center gap-2"
              >
                {item.icon}
                <span className="hover:text-blue-400 transition">{item.name}</span>

                {active === item.key && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></span>
                )}
              </AnchorLink>
            </li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <AnchorLink offset={60} href="#contact" className="hidden md:block">
          <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold shadow-lg hover:shadow-purple-500/40 transition-all duration-300">
            Contact Me
          </button>
        </AnchorLink>
      </div>

      {/* Mobile Slide-In Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-gray-900/95 backdrop-blur-xl p-6 shadow-xl transform transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button className="text-white mb-6" onClick={() => setOpen(false)}>
          <X size={26} />
        </button>

        <ul className="flex flex-col gap-8 text-gray-300 text-lg">
          {navItems.map((item) => (
            <li key={item.key}>
              <AnchorLink
                href={item.href}
                offset={60}
                onClick={() => {
                  setActive(item.key);
                  setOpen(false);
                }}
                className="flex items-center gap-3 hover:text-blue-400 transition"
              >
                {item.icon}
                {item.name}
              </AnchorLink>

              {active === item.key && (
                <div className="w-full h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mt-1" />
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Contact Button */}
        <AnchorLink offset={60} href="#contact">
          <button className="mt-10 w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white font-semibold shadow-md hover:shadow-blue-500/40 transition-all duration-300">
            Contact Me
          </button>
        </AnchorLink>
      </div>
    </nav>
  );
};

export default Navbar;
