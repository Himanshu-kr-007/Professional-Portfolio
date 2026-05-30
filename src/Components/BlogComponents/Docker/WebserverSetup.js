import React from "react";

const WebserverSetup = () => {
  return (
    <div className="legacy-page">
      <div className="container mx-auto text-center mt-[10vh] py-10" id="Projects">
        <div className="bg-white p-5 rounded-lg shadow-lg animate-fadeIn">
          <h2 className="text-5xl font-bold mb-3">Docker - Webserver Setup inside Docker</h2>
        </div>

        <div className="col-sm-12 Jenkins-Doc my-5 animate-fadeIn">
          <iframe
            src="https://docs.google.com/viewer?url=https://github.com/Himanshu-kr-007/Himanshu-kr-007.github.io/raw/main/Documents/Docker/2%20Webserver%20Setup%20Inside%20Docker.pdf&embedded=true"
            width="100%"
            height="600px"
            title="Docker  Document"
            className="shadow-lg rounded-lg border-2 border-gray-300"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default WebserverSetup;
