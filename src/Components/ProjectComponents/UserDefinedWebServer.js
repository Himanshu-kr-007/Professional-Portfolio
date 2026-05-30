import React from "react";

const UserDefinedWebServer = () => {
  return (
    <div className="legacy-page">
      {/* Projects Section */}
      <div
        className="container mx-auto text-center  mt-[11vh] py-10"
        id="Projects"
      >
        {/* <p className="text-3xl font-bold">Projects</p> */}
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">User Defined Web Environment</h2>
          <p className="text-lg text-left">
          "Discover the power of metadata analysis with this transformative tool! Understand user data, streamline web server setup without getting lost in the complexities of the operating system, and print the system's public IP address directly on a webpage. Unlock the potential of your system's public IP address effortlessly."
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="col-span-2">
            <article className="text-left p-5 bg-white rounded-lg shadow-md">
              <p className="text-sm mb-2">
                November, 2022 by {" "}
                <a href="https://himanshukumar.me/" className="text-blue-500">
                   Himanshu Kumar
                </a>
              </p>
              <h3 className="text-xl font-semibold">Technologies Used</h3>
              <ul className="list-disc list-inside mb-4">
                <li>
                  AWS - EC2 Instance
                </li>
                <li>
                  Bash Script
                </li>
              </ul>
              <dl>
                <dt className="font-semibold">Project Description</dt>
                <dd className="text-gray-700">
                User data, the cornerstone of personalized experiences, is demystified as you uncover its intricacies and learn how it shapes interactions within systems. Similarly, delve into the world of metadata, exploring its role as the backbone of information management, enabling efficient categorization and retrieval of data.
                </dd>
                <dd className="text-gray-700 mt-2">
                The project guides you through the process of launching an EC2-Instance, unraveling the complexities of cloud computing with simplicity. Step-by-step instructions empower you to navigate the AWS console with confidence, setting up EC2 instances effortlessly.
                </dd>
                <dd className="text-gray-700 mt-2">
                The project demonstrates how to pass user data seamlessly, enabling the customization of EC2 instances to suit specific requirements. Unlock the power of automation as you learn to streamline instance configuration, optimizing efficiency and productivity.
                </dd>
                <dd className="text-gray-700 mt-2">
                A highlight of the project lies in its ability to capture metadata and dynamically display it on a webpage. Witness the fusion of technology and creativity as metadata from the EC2 instance is retrieved and elegantly presented in a user-friendly format. From system specifications to configuration details, the webpage serves as a window into the inner workings of the deployed instance.
                </dd>
              </dl>
            </article>
          </div>
          <div className="col-span-1">
            <div className="p-4 mb-3 bg-gray-200 rounded-lg sticky top-20">
              <h4 className="font-semibold">Quote</h4>
              <p className="text-sm">
              <b>"Unveil the secrets of your digital infrastructure: </b> where AWS user data and metadata converge, unlocking insights that drive innovation and elevate your cloud journey."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      {/* <div className="container mx-auto py-10" id="Demo">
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
      </div> */}
    </div>
  );
};

export default UserDefinedWebServer;
