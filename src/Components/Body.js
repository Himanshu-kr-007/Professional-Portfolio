import React from "react";
import { Link } from "react-router-dom";
import profileImage from "../images/Himanshu-Suit.png";

const highlights = [
  { value: "3+", label: "Years Experience" },
  { value: "1.5M+", label: "Daily API Calls" },
  { value: "14", label: "U.S. States Live" },
];

const stack = [
  ".NET",
  "C#",
  "Azure Cosmos DB",
  "SQL Server",
  "Azure Functions",
  "Docker",
  "Kubernetes",
  "Azure DevOps",
];

const FloatingBadge = ({ label, className = "", style }) => (
  <div
    className={`absolute z-10 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-xl bg-gradient-to-br border border-white/20 backdrop-blur-sm ${className}`}
    style={style}
  >
    {label}
  </div>
);

const Body = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 pt-[14vh] pb-20">
      {/* Background accents */}
      <div className="pointer-events-none absolute -top-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-24 w-[28rem] h-[28rem] rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(56,189,248,0.15),transparent_60%)]" />

      <div className="relative container mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-5 text-xs font-semibold tracking-widest uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-full">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Available for opportunities
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Himanshu Kumar
              </span>
            </h1>
            <h2 className="mt-3 text-xl sm:text-2xl font-semibold text-slate-300">
              Software Engineer · .NET &amp; Cloud Developer
            </h2>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
              I build reliable, scalable applications with{" "}
              <span className="text-cyan-300 font-medium">.NET &amp; C#</span>,
              design data layers using{" "}
              <span className="text-cyan-300 font-medium">Azure Cosmos DB</span>{" "}
              and <span className="text-cyan-300 font-medium">SQL Server</span>,
              and ship them end-to-end with modern DevOps practices &mdash;
              containerization, CI/CD and infrastructure as code.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/Projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
              >
                View Projects
                <span aria-hidden>→</span>
              </Link>
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-slate-100 font-semibold hover:bg-white/5 hover:border-cyan-400/40 transition-all"
              >
                Explore Skills
              </Link>
              <a
                href="https://www.linkedin.com/in/kumar--himanshu/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-slate-100 font-semibold hover:bg-white/5 hover:border-purple-400/40 transition-all"
              >
                LinkedIn
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {stack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Profile */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="relative w-[20rem] sm:w-[22rem] lg:w-[24rem] aspect-square">
              {/* Soft outer aura */}
              <div className="absolute -inset-10 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-500/15 to-purple-500/25 blur-3xl animate-pulse" />

              {/* Rotating conic gradient ring */}
              <div
                className="absolute inset-0 rounded-full p-[3px]"
                style={{
                  background:
                    "conic-gradient(from 0deg, #22d3ee, #3b82f6, #a855f7, #22d3ee)",
                  animation: "hkSpin 12s linear infinite",
                }}
              >
                <div className="w-full h-full rounded-full bg-slate-950" />
              </div>

              {/* Dotted/dashed outer ring (counter-rotating) */}
              <div
                className="absolute -inset-4 rounded-full border border-dashed border-cyan-300/30"
                style={{ animation: "hkSpin 30s linear infinite reverse" }}
              />

              {/* Profile image with mask */}
              <div className="absolute inset-[10px] rounded-full overflow-hidden bg-slate-900 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]">
                <img
                  src={profileImage}
                  alt="Himanshu Kumar"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                {/* Subtle inner gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              </div>

              {/* Floating tech badges */}
              <FloatingBadge
                label=".NET"
                className="top-2 -left-4 sm:-left-6 from-violet-500 to-purple-600"
                style={{ animation: "hkFloat 5s ease-in-out infinite" }}
              />
              <FloatingBadge
                label="C#"
                className="top-1/2 -right-5 sm:-right-7 from-emerald-500 to-teal-600"
                style={{ animation: "hkFloat 6s ease-in-out infinite 0.7s" }}
              />
              <FloatingBadge
                label="Azure"
                className="-bottom-2 left-6 from-sky-500 to-blue-600"
                style={{ animation: "hkFloat 5.5s ease-in-out infinite 1.4s" }}
              />

              {/* "Available" status pill */}
              <div className="absolute -bottom-4 right-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-400/30 backdrop-blur-md shadow-lg flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[11px] font-semibold text-emerald-300 tracking-wide">
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="text-center rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-5 hover:border-cyan-400/40 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent">
                {h.value}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-slate-400 tracking-wide uppercase">
                {h.label}
              </div>
            </div>
          ))}
        </div>

        {/* Recognition */}
        <div className="mt-24 max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 mb-3 text-xs font-semibold tracking-widest uppercase text-amber-300 bg-amber-500/10 border border-amber-400/20 rounded-full">
              Recognition
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
              Awards &amp; Appreciation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Gems of the Year */}
            <div className="group relative rounded-2xl bg-gradient-to-br from-amber-500/10 via-white/5 to-transparent border border-amber-400/20 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/50 hover:shadow-[0_15px_50px_-15px_rgba(251,191,36,0.4)]">
              <div className="flex items-start justify-between gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg shadow-amber-500/30">
                  <span aria-hidden>🏆</span>
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-amber-400/30 text-amber-300 bg-amber-500/10">
                  2025
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                Gems of the Year — 2025
              </h3>
              <p className="text-sm text-amber-300/90 mt-1">
                Adrosonic IT Consultancy
              </p>
              <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                Recognized for independently leading scalable backend
                architecture, resolving complex integration challenges, and
                driving measurable performance improvements across enterprise
                platforms.
              </p>
            </div>

            {/* Innovation Champion */}
            <div className="group relative rounded-2xl bg-gradient-to-br from-cyan-500/10 via-white/5 to-transparent border border-cyan-400/20 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-[0_15px_50px_-15px_rgba(34,211,238,0.4)]">
              <div className="flex items-start justify-between gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/30">
                  <span aria-hidden>✨</span>
                </div>
                <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-cyan-400/30 text-cyan-300 bg-cyan-500/10">
                  Certificate
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">
                Innovation Champion
              </h3>
              <p className="text-sm text-cyan-300/90 mt-1">
                Adrosonic IT Consultancy
              </p>
              <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                Honored for dedication, perseverance and meaningful
                contributions to creating an exceptional experience at
                Adrosonic — a recognition of consistent passion and impact
                across enterprise initiatives.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Component-scoped keyframes */}
      <style>{`
        @keyframes hkSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes hkFloat {
          0%, 100% { transform: translateY(0) }
          50% { transform: translateY(-10px) }
        }
      `}</style>
    </section>
  );
};

export default Body;
