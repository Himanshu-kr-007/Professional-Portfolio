import React from "react";
import RHCSA from "../images/RHCSA.png";
import RHCE from "../images/RHCE.png";

const Certifications = () => {
  const Certificates = [
    { name: "RHCSA", image: RHCSA },
    { name: "RHCE", image: RHCE },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 pt-[14vh] pb-24">
      <div className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="relative container mx-auto px-5">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-full">
            Verified Credentials
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Certifications
          </h1>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {Certificates.map((cert, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm p-6 sm:p-10 grid md:grid-cols-2 gap-8 items-center hover:border-cyan-400/40 transition-colors"
            >
              <div className="flex flex-col items-center text-center">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {cert.name}
                </h2>
                <div className="rounded-xl overflow-hidden border border-white/10 bg-slate-900/60 p-2">
                  <img
                    className="w-full max-w-sm object-contain transition-transform duration-300 hover:scale-105"
                    alt={cert.name}
                    src={cert.image}
                  />
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed text-justify">
                {index === 0
                  ? "I have mastered the use of essential tools and the creation of simple shell scripts. I have learned to efficiently operate and maintain running systems, ensuring their optimal performance. Additionally, I have gained expertise in configuring local storage, creating and managing file systems, and deploying, configuring, and maintaining systems. My training also included managing basic networking, overseeing user and group administration, and implementing robust security measures to protect systems and data."
                  : "I have completed certifications that provided me with extensive knowledge and practical skills in Ansible — installing and configuring Ansible, running ad-hoc commands, building plays and playbooks, working with templates, variables, facts and roles, leveraging Ansible Galaxy, and securing sensitive data with Ansible Vault for IT automation and orchestration."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;