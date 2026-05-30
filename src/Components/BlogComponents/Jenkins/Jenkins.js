import React from "react";
import { Link } from "react-router-dom";

// Reusable component for each link item
const JenkinsLink = ({ to, title }) => (
  <div className="w-full md:w-full lg:w-1/5 p-2">
    <Link
      to={to}
      className="flex items-center gap-3 py-3 rounded bg-gradient-to-r from-blue-500 to-green-600 text-white p-5 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer w-full"
    >
      <div className="w-full text-center">
        <h6 className="mb-0 font-bold">{title}</h6>
      </div>
    </Link>
  </div>
);

const Jenkins = () => {
  // Array of links to render
  const links = [
    { to: "/Blogs/Jenkins/JenkinsOverview", title: "📝 Jenkins Overview" },
    { to: "/Blogs/Jenkins/JenkinsBasics", title: "📝 Jenkins Basic" },
    { to: "/Blogs/Jenkins/JenkinsWebServerSetup", title: "📝 Webserver Setup Using Automation" },
    { to: "/Blogs/Jenkins/JenkinsMasterSlaveArchitecture", title: "📝 Master Slave Architecture" },
    { to: "/Blogs/Jenkins/JenkinsMasterSlaveArchitectureUsingDocker", title: "📝 Master Slave Architecture using Docker" },
    { to: "/Blogs/Jenkins/JenkinsMavenAppDeployment", title: "📝 JAVA - Maven App Deployment" },
    { to: "/Blogs/Jenkins/JenkinsPipeline", title: "📝 Jenkins Pipeline" },
    { to: "/Blogs/Jenkins/JenkinsPipelineasCode", title: "📝 Jenkins Pipeline as Code" },
  ];

  return (
    <div className="legacy-page">
      <div className="container mx-auto text-center mt-[11vh] py-10" id="Blogs">
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          {/* Responsive Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Jenkins - Blog</h2>
          <p className="text-lg text-left">
            If you're here to explore the world of automation and streamline
            your development processes, then you're in the right place. In my
            comprehensive document, I've covered a range of topics that are
            essential for anyone looking to leverage the power of Jenkins, a
            leading automation tool. From understanding the basics of Jenkins to
            setting up web servers automatically, delving into master-slave
            architecture both traditionally and with Docker, and deploying
            Java-Maven applications seamlessly, you'll find a wealth of
            knowledge here. Dive into the intricacies of Jenkins pipelines and
            discover the art of treating your pipelines as code for maximum
            efficiency and flexibility. Whether you're a beginner or an
            experienced developer, there's something valuable for everyone in
            this document. So, don't miss out on the opportunity to enhance your
            skills and elevate your automation game with Jenkins.
          </p>
        </div>
        <hr className="my-4 border-gray-300" />
        <div className="flex flex-wrap justify-center md:justify-between gap-2">
          {/* Map through the links array to render JenkinsLink components */}
          {links.map((link, index) => (
            <JenkinsLink key={index} to={link.to} title={link.title} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jenkins;