import React from "react";
import { Link } from "react-router-dom";

// Reusable BlogLink Component
const BlogLink = ({ to, title }) => (
  <div className="w-full md:w-full lg:w-1/5 p-2">
    <Link
      to={to}
      className="list-group-item list-group-item-action flex gap-3 py-3 rounded transform transition-transform duration-300 hover:scale-105"
    >
      <div className="flex items-center gap-3 py-3 rounded bg-gradient-to-r from-blue-500 to-green-600 text-white p-5 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition duration-300 ease-in-out transform hover:scale-105 cursor-pointer w-full">
        <h6 className="mb-0 font-bold">{title}</h6>
      </div>
    </Link>
  </div>
);

const Docker = () => {
  // Array to hold blog link data
  const blogLinks = [
    { to: "/Blogs/Docker/DockerBasic", title: "📝 Docker Basics" },
    { to: "/Blogs/Docker/DIND", title: "📝 Docker Inside Docker" },
    { to: "/Blogs/Docker/WebserverSetup", title: "📝 Webserver Setup Using Docker" },
  ];

  return (
    <div className="legacy-page">
      <div className="container mx-auto text-center mt-[11vh] py-10" id="Blogs">
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          {/* Responsive Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Docker - Blog</h2>
          <p className="text-lg text-left">
            If you're intrigued by the world of Docker and its vast potential for simplifying software deployment, you're in for a treat. In my detailed document, I've meticulously covered a range of essential topics that will demystify Docker for you. From grasping the fundamentals of Docker to setting up web servers seamlessly within Docker containers, and even exploring the intriguing concept of Docker within Docker through an engaging video demonstration, there's something for everyone looking to harness the power of containerization. Whether you're a seasoned developer seeking to optimize your workflow or a newcomer eager to explore cutting-edge technology, this document holds valuable insights waiting to be discovered. Dive in and embark on a journey towards mastering Docker, revolutionizing your development process along the way. Don't miss out on this opportunity to expand your knowledge and skill set in the ever-evolving landscape of containerization.
          </p>
        </div>
        <hr className="my-4 border-gray-300" />
        <div className="flex flex-wrap justify-center md:justify-between gap-1">
          {/* Render BlogLink components dynamically */}
          {blogLinks.map((link, index) => (
            <BlogLink key={index} to={link.to} title={link.title} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Docker;