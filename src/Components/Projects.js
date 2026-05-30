import React from "react";
import { Link, useParams } from "react-router-dom";
import SecureLoginImage from "../images/Secure-Login.png";
import CMTImage from "../images/CMT.png";
import WebEnvImage from "../images/Web-Env.png";
import RabbitTurtleImage from "../images/Rabbit-Vs-Turtle.png";
import PMTImage from "../images/PMT.png";

const enterpriseProjects = [
  {
    title: "Submission Management API",
    company: "Adrosonic IT Consultancy",
    period: "Apr 2026 – May 2026",
    description:
      "Scalable REST API powering end-to-end insurance submission workflows in a high-volume production environment. Implemented Cosmos DB continuation-token pagination and a dynamic global search engine across 10+ indexed fields for underwriting.",
    stack: ["Azure Functions", ".NET 8", "C#", "Azure Cosmos DB", "REST APIs"],
    impact: [
      "Owned design through deployment",
      "Zero performance degradation at scale",
      "Mentored junior developers",
    ],
  },
  {
    title: "Extended Risk Data API",
    company: "Adrosonic IT Consultancy",
    period: "Dec 2025 – Apr 2026",
    description:
      "High-performance REST APIs for insurable interest and rating data across multiple product lines. Used SQL Server stored procedures with Table-Valued Parameters and optimized SQL views for paginated queries.",
    stack: ["Azure Functions", ".NET 8", "C#", "SQL Server", "Entity Framework"],
    impact: [
      "Millisecond-level response times",
      "Eliminated N+1 query bottlenecks",
      "Higher bulk-processing throughput",
    ],
  },
  {
    title: "Fusion Gold Layer — Policy & Claims API",
    company: "Adrosonic IT Consultancy",
    period: "Nov 2025 – Present",
    description:
      "Unified REST API integration layer consolidating claims and policy data from multiple upstream systems into a single standardized interface, using a layered Repository → Service → Handler → Mapper architecture.",
    stack: [".NET 8", "C#", "Azure DevOps", "OpenAPI / Swagger"],
    impact: [
      "1.5M+ API calls per day",
      "High availability, low-latency SLAs",
      "Reduced integration onboarding time",
    ],
  },
  {
    title: "Verisk Rating Algorithm Integration",
    company: "Adrosonic IT Consultancy",
    period: "Apr 2024 – Oct 2025",
    description:
      "Azure Logic Apps workflows integrating Verisk Rating-as-a-Service with the Instanda platform to automate insurance rating for commercial and passenger vehicle policies, including request/response mapping and resilient error handling.",
    stack: ["Azure Logic Apps", "Azure Functions", "C#", "Service Bus"],
    impact: [
      "Rollout across 14 U.S. states",
      "40% ahead of industry benchmark",
      "Improved underwriting efficiency",
    ],
  },
];

const personalProjects = [
  { id: "SecureLogin", title: "Secure Login", imgSrc: SecureLoginImage },
  { id: "cmt", title: "Container Management Tool", imgSrc: CMTImage },
  { id: "user-defined-web", title: "User-Defined Web Environment", imgSrc: WebEnvImage },
  { id: "RabbitTurtle", title: "Game: Rabbit vs Turtle", imgSrc: RabbitTurtleImage },
  { id: "pmt", title: "Password Manager Tool", imgSrc: PMTImage },
];

const EnterpriseCard = ({ project }) => (
  <article className="group relative h-full rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_15px_50px_-15px_rgba(34,211,238,0.4)] flex flex-col">
    <div className="flex items-start justify-between gap-4 mb-3">
      <div>
        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-cyan-300/90">
          {project.company} <span className="text-slate-500">·</span>{" "}
          <span className="text-slate-400">{project.period}</span>
        </p>
      </div>
      <span className="shrink-0 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border border-cyan-400/30 text-cyan-300 bg-cyan-500/10">
        Enterprise
      </span>
    </div>

    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
      {project.description}
    </p>

    <ul className="mt-4 space-y-1.5">
      {project.impact.map((point) => (
        <li
          key={point}
          className="flex items-start gap-2 text-sm text-slate-300"
        >
          <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 shrink-0" />
          <span>{point}</span>
        </li>
      ))}
    </ul>

    <div className="mt-5 pt-5 border-t border-white/10 flex flex-wrap gap-2">
      {project.stack.map((tech) => (
        <span
          key={tech}
          className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800/60 border border-white/10 text-slate-300"
        >
          {tech}
        </span>
      ))}
    </div>
  </article>
);

const Projects = () => {
  useParams();

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 pt-[14vh] pb-24">
      <div className="pointer-events-none absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative container mx-auto px-5">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-full">
            Selected Work
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-slate-300">
            Enterprise platforms I&apos;ve delivered with .NET, Azure and SQL,
            alongside personal experiments across cloud and DevOps.
          </p>
        </div>

        {/* Enterprise / Professional projects */}
        <div className="mt-16">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Enterprise Projects
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/40 via-slate-700 to-transparent" />
            <span className="text-xs text-slate-400 uppercase tracking-wider">
              Production
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {enterpriseProjects.map((p) => (
              <EnterpriseCard key={p.title} project={p} />
            ))}
          </div>
        </div>

        {/* Personal projects */}
        <div className="mt-20">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Personal Projects
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/40 via-slate-700 to-transparent" />
            <span className="text-xs text-slate-400 uppercase tracking-wider">
              Open Source
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personalProjects.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_15px_50px_-15px_rgba(34,211,238,0.4)]"
              >
                <div className="aspect-[16/10] bg-slate-900/60 flex items-center justify-center p-4 overflow-hidden">
                  <img
                    className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                    src={project.imgSrc}
                    alt={project.title}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between">
                    <Link
                      to={`/Projects/${project.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
                    >
                      View Details <span aria-hidden>→</span>
                    </Link>
                    <span className="text-xs text-slate-400 uppercase tracking-wider">
                      Case Study
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
