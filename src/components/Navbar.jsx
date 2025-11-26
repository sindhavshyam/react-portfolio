import React, { useEffect, useState } from "react";
import { CiMenuFries } from "react-icons/ci";
import { FaGithub, FaLinkedin, FaLinkedinIn } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";
import { Link, Links } from "react-router-dom";
import ReactDOM from 'react-dom'
import AnchorLink from 'react-anchor-link-smooth-scroll'

function Navbar() {
  const links = ["Home", "AboutUs", "Projects", "Contact"];
  const [open, setOpen] = useState(false);
  const [active,setActive] = useState("")

  const handleActive = (activeId) =>{
    setActive(activeId);
  }


   

  return (
    <>
    {/* Mobile Responsive Menu */}
      <div className="navbar fixed  w-full flex items-center justify-between px-2 py-4 border-b border-zinc-600 overflow-hidden">
        <h1 className="gradient logo text-3xl">Shyam</h1>
        <div className="px-2 md:hidden">
          {open ? (
            <IoMdClose
              onClick={() => {
                setOpen(!open);
              }}
              size={30}
            />
          ) : (
            <CiMenuFries
              onClick={() => {
                setOpen(!open);
              }}
              size={30}
            />
          )}
        </div>
       {/* Responsive for Desktop  */}
       <div className="hidden md:flex items-center gap-8 mx-4">
        {links.map((items,index)=>{
          return <AnchorLink onClick={()=>handleActive(index)}  href={`#${items}`} key={index} className={`text-lg md:text-[1.3vw] hover:cursor-pointer hover:scale-105 ${active === index ? "text-amber-400 font-semibold" : ""} `}>
            {items}
          </AnchorLink>
        })}
       </div>
       {/* Social icons links */}
       <div className="hidden md:flex gap-2">
       <Link className="hover:scale-120" to="https://github.com/sindhavshyam"><FaGithub color="white" size={24}/></Link>
       <Link className="hover:scale-120" to="https://www.linkedin.com/in/shyam-sindhav-053b96351/"><FaLinkedin color="white" size={24}/></Link>
       </div>
      </div>
        
        {/* Mobile Responsive Links  */}
      <div
         className={`navbar fixed top-18 right-0 h-[90%] w-[50%] z-50 py-10 flex flex-col items-center justify-between transition-transform duration-500 ease-in
  ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col gap-5">
          {links.map((items, index) => {
          return (
            <AnchorLink key={index}
              href={`#${items}`}
              onClick={() => {
                setOpen(!open),
                handleActive(index)

              }}
              className={`list-none text-2xl font-light  ${active === index ? "text-amber-400 font-semibold" : ""}`}
            >
              {items}
            </AnchorLink>
          );
        })}
        </div>
        <div className="flex-col">
          <div className="flex gap-2 justify-center">
       <Link onClick={() => {
                setOpen(!open);
              }} to="https://github.com/sindhavshyam"><FaGithub color="white" size={24}/></Link>
       <Link onClick={() => {
                setOpen(!open);
              }} to="https://www.linkedin.com/in/shyam-sindhav-053b96351/"><FaLinkedin color="white" size={24}/></Link>
       </div>
        <h1 className="handwrite text-zinc-300  py-2">Created by 😉 Sindhav Shyam</h1>

        </div>
      
        </div>
        
       
    </>
  );
}


export default Navbar;
