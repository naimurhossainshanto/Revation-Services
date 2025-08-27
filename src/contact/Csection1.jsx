import React from 'react'
import { NavLink } from 'react-router-dom'
import { MdKeyboardArrowRight } from 'react-icons/md'

const Csection1 = () => {
  return (
    <section className="relative w-[100vw] lg:h-[90dvh] h-[50vh] overflow-hidden">

      <img src="/images/home-thum-5.jpg" alt="" className='w-full h-full object-cover object-center'/>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className='flex items-end justify-center absolute inset-0 text-white lg:justify-between'>
        <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-end lg:justify-between justify-center text-white container mx-auto font-play h-full p-4">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center">
            Contact
          </h1>

          <div className="flex gap-2 items-center lg:text-3xl text-xl font-bold justify-center mt-6 lg:mt-0 ">
            <NavLink 
              to="/"
              className={({ isActive }) =>
                isActive 
                  ? "text-yellow-500 font-bold underline" 
                  : "text-white"
              }
            >
              Home
            </NavLink>

            <span><MdKeyboardArrowRight /></span>

            <NavLink 
              to="/contact"
              className={({ isActive }) =>
                isActive 
                  ? "text-yellow-500 font-bold underline" 
                  : "text-gray-300"
              }
            >
              Contact
            </NavLink>
          </div>

        </div>
      </div>

    </section>
  )
}

export default Csection1
