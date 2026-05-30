import React from "react";

const RabbitTurtle = () => {
  return (
    <div className="legacy-page">
      {/* Projects Section */}
      <div
        className="container mx-auto text-center  mt-[11vh] py-10"
        id="Projects"
      >
        {/* <p className="text-3xl font-bold">Projects</p> */}
        <div className="bg-white p-5 rounded-lg shadow-lg mt-5 my-5">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Rabbit v/s Turtle</h2>
          <p className="text-lg text-left">
            "A unique game crafted with HTML, CSS, and JavaScript for endless
            enjoyment and engagement."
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
                August, 2022 by {" "}
                <a href="https://himanshukumar.me/" className="text-blue-500">
                  Himanshu Kumar
                </a>
              </p>
              <h3 className="text-xl font-semibold">Technologies Used</h3>
              <ul className="list-disc list-inside mb-4">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
               
              </ul>
              <dl>
                <dt className="font-semibold">Project Description</dt>
                <dd className="text-gray-700">
                An immersive digital world where adventure awaits! Step into the vibrant jungle where Rabbit and Turtle reside, each with their own unique abilities. As the user navigates through the lush landscape, they encounter a friendly invitation from the Rabbit to partake in an exhilarating race. But beware, for the Turtle boasts astonishing speed akin to that of Sonic the Hedgehog. The challenge is set: take on the role of the Rabbit and guide it to victory against the swift Turtle.
                </dd>
                <dd className="text-gray-700 mt-2">
                An immersive digital world where adventure awaits! Step into the vibrant jungle where Rabbit and Turtle reside, each with their own unique abilities. As the user navigates through the lush landscape, they encounter a friendly invitation from the Rabbit to partake in an exhilarating race. But beware, for the Turtle boasts astonishing speed akin to that of Sonic the Hedgehog. The challenge is set: take on the role of the Rabbit and guide it to victory against the swift Turtle.
                </dd>
               
              </dl>
            </article>
          </div>
          <div className="col-span-1">
            <div className="p-4 mb-3 bg-gray-200 rounded-lg sticky top-20">
              <h4 className="font-semibold">Quote</h4>
              <p className="text-sm">
              "In the race of life, whether swift as a rabbit or steady as a turtle, it's not always about speed but the persistence to keep moving forward."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Section */}
      <div className="container mx-auto py-10" id="Demo">
        <div className="bg-white p-5 rounded-lg shadow-lg">
          <iframe
            src="https://drive.google.com/file/d/1mimnr8ZLrYelmPUs87p64LiitEBDcc_Z/preview"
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

export default RabbitTurtle;
