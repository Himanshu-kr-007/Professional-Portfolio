import React from "react";
import Ansible from "../images/Ansible.png";
import AWS from "../images/AWS.png";
import AzureDevOps from "../images/Azure-DevOps.png";
import AzureLogicApps from "../images/logic-apps.png";
import Docker from "../images/Docker.png";
import GitHub from "../images/GitHub.png";
import Jenkins from "../images/Jenkins.png";
import K8s from "../images/K8s.png";
import Linux from "../images/Linux.png";
import Salesforce from "../images/Salesforce.png";
import ShellScripting from "../images/Shell-Scripting.png";
import Terraform from "../images/Terraform.png";

const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "C#", image: `${CDN}/csharp/csharp-original.svg` },
      { name: "Shell Scripting", image: ShellScripting },
    ],
  },
  {
    title: "Frameworks & Platforms",
    skills: [
      { name: ".NET", image: `${CDN}/dot-net/dot-net-original.svg` },
      { name: "Salesforce", image: Salesforce },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "Azure Cosmos DB", image: `${CDN}/cosmosdb/cosmosdb-original.svg` },
      { name: "SQL Server", image: `${CDN}/microsoftsqlserver/microsoftsqlserver-plain.svg` },
    ],
  },
  {
    title: "Cloud",
    skills: [
      { name: "AWS", image: AWS },
      { name: "Azure DevOps", image: AzureDevOps },
      { name: "Azure Logic Apps", image: AzureLogicApps },
    ],
  },
  {
    title: "DevOps & Tools",
    skills: [
      { name: "Ansible", image: Ansible },
      { name: "Docker", image: Docker },
      { name: "Jenkins", image: Jenkins },
      { name: "Kubernetes", image: K8s },
      { name: "Terraform", image: Terraform },
      { name: "GitHub", image: GitHub },
      { name: "Linux", image: Linux },
    ],
  },
];

const SkillCard = ({ name, image }) => (
  <div className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_10px_40px_-10px_rgba(34,211,238,0.5)]">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-cyan-500/10 group-hover:via-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500" />
    <div className="relative w-20 h-20 flex items-center justify-center mb-4 rounded-xl bg-white p-3 shadow-inner">
      <img
        alt={name}
        src={image}
        className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
    </div>
    <h3 className="relative text-sm font-semibold text-slate-100 tracking-wide">
      {name}
    </h3>
  </div>
);

const Skills = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 pt-[14vh] pb-24 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative container mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-full">
            What I work with
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-5 bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Skills &amp; Technologies
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            A focused toolkit spanning modern application development with{" "}
            <span className="text-cyan-300 font-medium">.NET &amp; C#</span>,
            scalable data with{" "}
            <span className="text-cyan-300 font-medium">Azure Cosmos DB</span>{" "}
            and <span className="text-cyan-300 font-medium">SQL Server</span>,
            and end-to-end delivery through cloud and DevOps tooling.
          </p>
        </div>

        <div className="space-y-14">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {group.title}
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/40 via-slate-700 to-transparent" />
                <span className="text-xs text-slate-400">
                  {group.skills.length} item{group.skills.length > 1 ? "s" : ""}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
                {group.skills.map((skill) => (
                  <SkillCard key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;