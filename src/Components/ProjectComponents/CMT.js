import React from "react";

const CMT = () => {
  return (
    <div className="legacy-page">
      <div
        className="container mx-auto text-center  mt-[11vh] py-10"
        id="Projects"
      >
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">CONTAINER MANAGEMENT TOOL</h2>
          <p className="text-lg text-left">
            Empower users with seamless web application management through an
            intuitive interface crafted with HTML, CSS, and JavaScript.
            Leveraging Docker Container Management Tools, this solution
            integrates Linux and Container Command platforms, streamlining
            operations for enhanced efficiency and control.
          </p>
          <a
            className="inline-block mt-4 px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
            href="#Demo"
          >
            Demo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="col-span-2">
            <article className="text-left p-5 bg-white rounded-lg shadow-md">
              <p className="text-sm mb-2">
                December, 2022 by {" "}
                <a href="https://himanshukumar.me/" className="text-blue-500">
                   Himanshu Kumar
                </a>
              </p>
              <h3 className="text-xl font-semibold">Technologies Used</h3>
              <ul className="list-disc list-inside mb-4">
                <li>
                  <b> Containerization Tool: </b> Docker
                </li>
                <li>
                  <b> Web Development Tool: </b> HTML,CSS, JavaScript{" "}
                </li>
                <li>
                  <b> Backend: </b> Node.js, Express.js{" "}
                </li>
                <li>
                  <b> Cloud: </b>AWS – EC2 Instance (Web Hosting){" "}
                </li>
              </ul>
              <dl>
                <dt className="font-semibold">Project Description</dt>
                <dd className="text-gray-700">
                For those unversed in Docker's functionality, this app serves as an invaluable guide,
                            providing step-by-step assistance and simplifying the utilization process. With just a
                            single click, users gain the ability to easily control Docker engines, initiating or halting
                            services with unparalleled convenience.
                </dd>
                <dd className="text-gray-700 mt-2">
                Harnessing the power of Docker images, the application facilitates the rapid deployment of
                            containers, offering a streamlined approach to packaging programs and preconfigured server
                            environments. Containers are launched within seconds, operating within lightweight, isolated
                            environments that consume minimal system resources.
                </dd>
                <dd className="text-gray-700 mt-2">
                Delving further into functionality, the application provides users with a comprehensive
                            command shell, enabling seamless execution of system commands. From this centralized hub,
                            users gain control over system commands, effortlessly navigating and managing their
                            environment.
                </dd>
                <dd className="text-gray-700 mt-2">
                Moreover, Docker commands are seamlessly integrated into the application, enabling users to
                            specify container names and execute desired commands efficiently. This level of
                            accessibility grants users the ability to access and manipulate system files with ease.
                </dd>
              </dl>
            </article>
          </div>
          <div className="col-span-1">
            <div className="p-4 mb-3 bg-gray-200 rounded-lg sticky top-20">
              <h4 className="font-semibold">Quote</h4>
              <p className="text-sm">
                "Where innovation meets efficiency, empowering seamless deployment and agile scalability in the digital landscape"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      <div className="container mx-auto py-10" id="Demo">
        <div className="bg-white p-5 rounded-lg shadow-lg">
          <iframe
            src="https://drive.google.com/file/d/151aJKxVKLKGOasy5LJmtmC8pPWaggf3X/preview"
            title="Demo Video"
            width="100%"
            height="480"
            className="rounded-lg"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default CMT;
