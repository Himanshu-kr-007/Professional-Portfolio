import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-slate-950 border-t border-white/10 text-slate-300">
      <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-slate-900 font-extrabold shadow-lg shadow-cyan-500/20">
            HK
          </div>
          <div>
            <div className="font-semibold text-white">Himanshu Kumar</div>
            <div className="text-xs text-slate-400">
              Software Engineer · .NET &amp; Cloud
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-400 text-center">
          © {year} Himanshu Kumar. Crafted with{" "}
          <span className="text-cyan-300">React</span> &amp;{" "}
          <span className="text-cyan-300">Tailwind</span>.
        </p>

        <div className="flex items-center gap-3">
          <a
            href="mailto:himanshukr0007@gmail.com"
            aria-label="Email"
            className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center hover:border-cyan-400/50 hover:text-cyan-300 transition"
          >
            ✉
          </a>
          <a
            href="https://www.linkedin.com/in/kumar--himanshu/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center hover:border-cyan-400/50 hover:text-cyan-300 transition"
          >
            in
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center hover:border-cyan-400/50 hover:text-cyan-300 transition"
          >
            GH
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
