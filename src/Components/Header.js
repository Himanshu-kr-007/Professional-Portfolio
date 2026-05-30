import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ContactModal from "./ContactModal";

const navItems = [
  { to: "/home", label: "Home" },
  { to: "/skills", label: "Skills" },
  { to: "/Certifications", label: "Certifications" },
  { to: "/Projects", label: "Projects" },
  { to: "/Blogs", label: "Blogs" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen((p) => !p);
  const close = () => setIsMenuOpen(false);
  const openContact = () => {
    setIsContactOpen(true);
    setIsMenuOpen(false);
  };

  const linkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
      isActive ? "text-cyan-300" : "text-slate-200 hover:text-white"
    } after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-cyan-400 after:to-purple-400 after:transition-transform after:duration-300 ${
      "after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[10vh] min-h-[64px] backdrop-blur-md bg-slate-950/70 border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="h-full max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-3 group" onClick={close}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-slate-900 font-extrabold text-lg shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
            HK
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold text-white">Himanshu Kumar</span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/80">
              Software Engineer
            </span>
          </div>
        </Link>

        <button
          className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg className={`h-6 w-6 ${isMenuOpen ? "hidden" : "block"}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
          <svg className={`h-6 w-6 ${isMenuOpen ? "block" : "hidden"}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={openContact}
            className="ml-3 inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
          >
            Let&apos;s Connect
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden absolute top-full inset-x-0 bg-slate-950/95 backdrop-blur-lg border-b border-white/10 transition-all duration-300 origin-top ${
          isMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-4 gap-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={close}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-300"
                      : "text-slate-200 hover:bg-white/5"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={openContact}
              className="mt-2 w-full block text-center px-4 py-3 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            >
              Let&apos;s Connect
            </button>
          </li>
        </ul>
      </div>
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </header>
  );
};

export default Header;
