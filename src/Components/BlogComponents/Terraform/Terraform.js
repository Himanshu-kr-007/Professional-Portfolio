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

const Terraform = () => {
  // Array to hold blog link data
  const blogLinks = [
    { to: "/Blogs/Terraform/TerraformCompute", title: "📝 Terraform Compute" },
    { to: "/Blogs/Terraform/TerraformWorkflow", title: "📝 Workflows with Terraform" },
    { to: "/Blogs/Terraform/TerraformModules", title: "📝 Terraform Modules" },
    { to: "/Blogs/Terraform/TerraformConcept1", title: "📝 Terraform Concept - 1" },
    { to: "/Blogs/Terraform/TerraformConcept2", title: "📝 Terraform Concept - 2" },
  ];

  return (
    <div className="legacy-page">
      <div className="container mx-auto text-center mt-[11vh] py-10" id="Blogs">
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          {/* Responsive Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Terraform - Mastery</h2>
          <p className="text-lg text-left">
            If you're here to revolutionize your infrastructure management with Terraform, you're in the right place. Dive into my comprehensive document where I've meticulously covered a myriad of topics crucial for mastering Terraform. From understanding how to leverage modules effectively to orchestrating complex deployments with ease, and even delving into the intricacies of dynamic blocks and managing sensitive information securely, this document serves as your ultimate guide. Explore the power of Terraform's time-saving features like loops, conditionals, and functions, and learn how to craft robust, scalable infrastructure solutions. Whether you're a seasoned DevOps engineer or a curious newcomer, there's valuable insight waiting for you. Don't miss the chance to elevate your Terraform skills and streamline your workflow. Explore the document now and unlock the full potential of infrastructure as code.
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

export default Terraform;