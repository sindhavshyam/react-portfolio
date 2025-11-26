import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Project from './components/Project'
import Contact from './components/Contact'


function App() {  

  return (
    <div className='w-full bg-black text-white overflow-x-hidden'>
      <Navbar className="overflow-x-hidden"/>
      <Hero/>
      <AboutUs/>
      <Project/>
      <Contact/>
    </div>
  )
}

export default App
