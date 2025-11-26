import React from "react";
import photo1 from "../assets/photo-1.jpg"
import photo2 from "../assets/photo-2.jpg"
import photo3 from "../assets/photo-3.jpg"

function AboutUs() {
  return (
    <div id="AboutUs" className="hero h-screen md:h-auto w-full">
     <div className="flex justify-center">
         <h1 className="text-center text-4xl font-semibold my-5 border-zinc-600">
        About Us
      </h1> 
     </div>
      <div className="w-full flex flex-col md:flex-row md:px-6 lg:px-10 ">
        <div className="left w-full h-96 relative">
          <img className="h-30 lg:h-50 w-30 lg:w-50 object-cover rounded-lg absolute border-4 border-blue-700 top-15 lg:top-5 left-20" src={photo1} alt="" />
          <img className="h-30 lg:h-50 w-30 lg:w-50 object-cover rounded-lg absolute border-4 border-blue-700 top-50 lg:top-70 left-20" src={photo2} alt="" />
          <img className="h-30 lg:h-50 w-30 lg:w-50 object-cover rounded-lg absolute border-4 border-blue-700 top-33 lg:top-44 left-43 lg:left-80" src={photo3} alt="" />
        </div>
        <div className="right w-full h-auto flex flex-col justify-center items-center gap-10">
          <h1 className="text-center text-2xl font-semibold">
            Frontend Developer
          </h1>
          <p className="text-sm md:text-xs lg:text-xl text-center w-[80%]">
            Hi, I’m Sindhav Shyam — a frontend developer who loves bringing
            creativity to code. I specialize in crafting responsive, accessible,
            and visually appealing interfaces using modern technologies like
            React, Tailwind CSS, and JavaScript. My goal is to build web
            experiences that not only look great but also feel seamless to
            users.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
