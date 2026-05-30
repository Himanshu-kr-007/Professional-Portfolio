import React from "react";
import { Link, useParams } from "react-router-dom";
import JenkinsDoc from "../images/Jenkins-Doc.png";
import DockerDoc from "../images/Docker-Doc.png";
import TerraformDoc from "../images/Terraform-Doc.png";
import CryptographyDoc from "../images/Cryptography-Doc.png";
import AWSDoc from "../images/AWS-Doc.png";
import AnsibleDoc from "../images/Ansible-Doc.png";

const Blogs = () => {
  const blogsData = [
    {
      title: "Jenkins Mastery",
      imgSrc: JenkinsDoc,
      id: "Jenkins",
    },
    {
      title: "Docker Mastery",
      imgSrc: DockerDoc,
      id: "Docker",
    },
    {
      title: "Terraform Mastery",
      imgSrc: TerraformDoc,
      id: "Terraform",
    },
    {
      title: "Cryptography Basics",
      imgSrc: CryptographyDoc,
      id: "Cryptography",
    },
    {
      title: "Amazon Web Services Basics",
      imgSrc: AWSDoc,
      id: "AWS",
    },
    {
      title: "Ansible Basics",
      imgSrc: AnsibleDoc,
      id: "Ansible",
    },
  ];

  const { ProjectName } = useParams();
  console.log(ProjectName);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 pt-[14vh] pb-24">
      <div className="pointer-events-none absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="relative container mx-auto px-5 text-center">
        <span className="inline-block px-4 py-1 mb-4 text-xs font-semibold tracking-widest uppercase text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 rounded-full">
          Knowledge Hub
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
          Blogs &amp; Documentation
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-slate-300">
          Hands-on guides and reference notes on the cloud, container and
          automation tooling I use day-to-day.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {blogsData.map((post) => (
            <div
              key={post.id}
              className="group relative rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_15px_50px_-15px_rgba(34,211,238,0.4)]"
            >
              <div className="aspect-[16/9] bg-slate-900/60 flex items-center justify-center p-4 overflow-hidden">
                <img
                  className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  src={post.imgSrc}
                  alt={post.title}
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  {post.title}
                </h3>
                <div className="mt-4 flex items-center justify-between">
                  <Link
                    to={`/Blogs/${post.id}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition-all"
                  >
                    Read More <span aria-hidden>→</span>
                  </Link>
                  <span className="text-xs text-slate-400 uppercase tracking-wider">
                    Guide
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
