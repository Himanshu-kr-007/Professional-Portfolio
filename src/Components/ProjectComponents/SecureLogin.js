import React from "react";

const SecureLogin = () => {
  return (
    <div className="legacy-page">
      {/* Projects Section */}
      <div className="container mx-auto text-center  mt-[11vh] py-10" id="Projects">
      {/* <p className="text-3xl font-bold">Projects</p> */}
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Secure Login</h2>
          <p className="text-lg text-left">
            Developed a new experiment with my Windows OS. Here, the face
            detection program will start executing once any user tries to log
            into the system. Also, the audio track will play about not
            recognizing me, and the system will get locked again. This is not a
            very secure method of protecting our systems, but we can also use
            this approach.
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
                October, 2022 by{" "}
                <a href="https://himanshukumar.me/" className="text-blue-500">
                  Himanshu Kumar
                </a>
              </p>
              <h3 className="text-xl font-semibold">Technologies Used</h3>
              <ul className="list-disc list-inside mb-4">
                <li>Windows OS</li>
                <li>Bash Script</li>
                <li>Python</li>
                <li>OpenCV</li>
                <li>Harcascade Module</li>
              </ul>
              <dl>
                <dt className="font-semibold">Project Description</dt>
                <dd className="text-gray-700">
                  The Facial Recognition System for Windows OS is an innovative
                  experiment aimed at enhancing the security of personal
                  computers while adding a touch of futuristic technology to
                  everyday computing experiences. This project leverages facial
                  recognition technology to create a novel approach to user
                  authentication and system security.
                </dd>
                <dd className="text-gray-700 mt-2">
                  At its core, the system utilizes a webcam connected to the
                  computer to capture images of the user's face during login
                  attempts. These images are then processed using computer
                  vision algorithms to extract facial features and identify
                  unique biometric patterns. Upon successful recognition of the
                  user's face, the system grants access to the Windows operating
                  system, allowing the user to proceed with their computing
                  tasks seamlessly.
                </dd>
                <dd className="text-gray-700 mt-2">
                  While the Facial Recognition System for Windows OS offers a
                  promising solution for enhancing system security, it is
                  important to note that it is still an experimental project. As
                  such, it may not offer the same level of security as
                  traditional authentication methods such as passwords or
                  biometric fingerprint scanners. However, it serves as a
                  demonstration of the potential applications of facial
                  recognition technology in everyday computing environments.
                </dd>
              </dl>
            </article>
          </div>
          <div className="col-span-1">
            <div className="p-4 mb-3 bg-gray-200 rounded-lg sticky top-20">
              <h4 className="font-semibold">Quote</h4>
              <p className="text-sm">
                "Within every face lies a story waiting to be told, and with the
                power of face detection technology, we unveil the narratives of
                identity, security, and human connection."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      <div className="container mx-auto py-10" id="Demo">
        <div className="bg-white p-5 rounded-lg shadow-lg">
          <iframe
            src="https://drive.google.com/file/d/18Z9BHZqQPQdbdxZu03Kb5x76OBncigqy/preview"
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

export default SecureLogin;
