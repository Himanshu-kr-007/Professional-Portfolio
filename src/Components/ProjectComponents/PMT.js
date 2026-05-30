import React from "react";

const PMT = () => {
  return (
    <div className="legacy-page">
      {/* Projects Section */}
      <div
        className="container mx-auto text-center  mt-[11vh] py-10"
        id="Projects"
      >
        {/* <p className="text-3xl font-bold">Projects</p> */}
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">PASSWORD MANAGER TOOL</h2>
          <p className="text-lg text-left">
            "Empower your digital security with our Password Manager Tool,
            fortified with AES Encryption 256. Built using cutting-edge
            technologies including CSS3, HTML5, and React, it offers a seamless
            and secure solution for storing and managing your passwords."
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="col-span-2">
            <article className="text-left p-5 bg-white rounded-lg shadow-md">
              <p className="text-sm mb-2">
                April, 2021 by{" "}
                <a href="https://himanshukumar.me/" className="text-blue-500">
                  Himanshu Kumar
                </a>
              </p>
              <h3 className="text-xl font-semibold">Technologies Used</h3>
              <ul className="list-disc list-inside mb-4">
                <li>HTML</li>
                <li>CSS</li>
                <li>React</li>
                <li>AES Encryption 256</li>
              </ul>
              <dl>
                <dt className="font-semibold">Project Description</dt>
                <dd className="text-gray-700">
                  Introducing our Password Manager Tool, a comprehensive
                  solution designed to enhance digital security and streamline
                  password management. With a focus on simplicity and security,
                  this tool provides users with the ability to securely store
                  their passwords under the protection of a single master
                  password, ensuring peace of mind and convenience.
                </dd>
                <dd className="text-gray-700 mt-2">
                  Upon entering the application with the master password, users
                  gain access to their stored passwords, enabling effortless
                  retrieval and utilization across various platforms and
                  accounts. This centralized repository eliminates the need to
                  memorize multiple passwords, simplifying the user experience
                  and enhancing efficiency.
                </dd>
                <dd className="text-gray-700 mt-2">
                  To further bolster security, our Password Manager Tool
                  features an auto-lock mechanism, automatically securing the
                  application window after one minute of inactivity. This
                  proactive measure safeguards sensitive information from
                  unauthorized access, mitigating potential security risks and
                  ensuring confidentiality.
                </dd>
                <dd className="text-gray-700 mt-2">
                  In addition to its security features, our tool offers a
                  seamless and intuitive user experience. Users have the option
                  to customize their password entries by capturing icons
                  corresponding to the associated platforms or accounts. For
                  example, when storing a Facebook password, users can label it
                  as "Facebook," prompting the automatic display of the Facebook
                  logo for easy identification. This visual representation
                  enhances usability and organization, enabling users to quickly
                  locate and manage their passwords with ease.
                </dd>
                <dd className="text-gray-700 mt-2">
                  With a foundation built on AES Encryption 256 and leveraging
                  modern web technologies such as CSS3, HTML5, and React, our
                  Password Manager Tool delivers robust security and exceptional
                  performance. Whether safeguarding personal accounts or
                  managing passwords for professional use, our tool offers a
                  reliable solution tailored to the needs of today's digital
                  landscape. Experience the convenience and peace of mind of
                  streamlined password management with our Password Manager
                  Tool.
                </dd>
              </dl>
            </article>
          </div>
          <div className="col-span-1">
            <div className="p-4 mb-3 bg-gray-200 rounded-lg sticky top-20">
              <h4 className="font-semibold">Quote</h4>
              <p className="text-sm">
                "Unlock the door to seamless security: our Password Manager Tool
                offers peace of mind, one encrypted password at a time."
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

export default PMT;
