import React from "react";

const Cryptography = () => {
  return (
    <div className="legacy-page">
      <div className="container mx-auto text-center mt-[10vh] py-10" id="Projects">
        <div className="bg-white p-5 rounded-lg shadow-lg animate-fadeIn">
          {/* Responsive Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Cryptography</h2>
        </div>

        <div className="col-sm-12 Jenkins-Doc my-5 animate-fadeIn">
          <iframe
            src="https://docs.google.com/viewer?url=https://github.com/Himanshu-kr-007/Himanshu-kr-007.github.io/raw/main/Documents/1-CryptoGraphy%20Basics.pdf&embedded=true"
            width="100%"
            height="600px"
            title="Cryptography Basics"
            className="shadow-lg rounded-lg border-2 border-gray-300"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Cryptography;