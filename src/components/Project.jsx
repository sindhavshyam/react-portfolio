import React from 'react'
import {project} from "../assets/projects" 
import { Link, useNavigate } from 'react-router-dom';

    const arr = [1,2,3,4,5];
    

function Project() {
  return (
    <div id='Projects' className='hero h-auto w-full mx-auto py-20  '>
      <div className='flex justify-center'>
        <h1 className='text-3xl font-bold border-b-2 border-zinc-700'>Our Projcts</h1>
      </div>
        <div className='flex flex-wrap gap-10 my-10 justify-center'>
            {project.map((items,index)=>{
                return <div key={index} className='border rounded-md h-auto w-70 '>
                <div className='img-box h-50 w-full bg-white overflow-hidden object-fit' >
                    <img className='h-full w-full object-contain' src={items.img} alt="" />
                </div>
                <div className='details flex flex-col gap-5 mx-2'>
                    <h2 className='text-3xl mt-4'>{items.name}</h2>
                    <p className='text-sm'>{items.Description}</p>
                </div>
                <div className='h-15 mt-4'>
                  <Link to={items.link} className='px-6 py-2 rounded m-2 bg-blue-600'>Explore</Link>
                </div>

            </div>
            })}
        </div>
    </div>
  )
}

export default Project
