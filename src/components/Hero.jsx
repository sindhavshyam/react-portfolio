import React from 'react'
import shyam  from "../assets/shyam.jpg";
import { Link } from 'react-router-dom';
import Tilt from 'react-parallax-tilt';

function Hero() {
  return (
    <div id='Home' className='hero h-auto w-full flex flex-col gap-5'>
        <div className="right h-full w-full flex justify-center items-center mt-10 ">
            <Tilt>

        <div><img className='shadow h-50 w-50 rounded-2xl mt-10 ' src={shyam} alt="shyam img" /></div>
          </Tilt>
        </div>
        <div className="left h-full w-full flex flex-col gap-2 justify-center items-center py-20 md:py-10">
        <h2 className='gradient logo text-5xl md:text-5xl py-2 font-semibold '>Sindhav Shyam</h2>
        <p className='text-md w-[80%] md:w-[60%] lg:w-[40%] text-center text-sm md:text-lg lg:text-xl'>I am a Frontend Developer,Strong skills with HTML, CSS, JAVASCRIPT AND REACT JS, There are many projects completed in Frontend developer</p>
        <Link to={"https://drive.google.com/file/d/1sfqqg7zkOARVsJDm2dW-5zxkYLCuPPns/view?usp=sharing"} className='btn px-4 md:px-4 py-2 md:py-2 md:my-6 bg-blue-600 text-sm md:text-sm hover:scale-105 border border-zinc-400 w-fit rounded-md'>My Resume</Link>
        </div>
    </div>
  )
}

export default Hero
