import { motion } from "motion/react"
import { NavLink } from "react-router-dom"
import { IoArrowForward } from "react-icons/io5";


const MotionNavLink = motion(NavLink);

const Section10 = () => {
  return (
    <div className="relative w-screen h-dvh">
      <div className="bg-[url('/images/home-thum-3.jpg')] bg-cover bg-center font-montserrat flex items-center absolute inset-0 ">
        <div className="absolute inset-0 bg-white/90"></div>
        <div className="container mx-auto relative z-10 text-center">
          <h1 className='lg:text-6xl text-4xl font-bold '>Quality Workmanship Done Right The First Time.</h1>
          <p className='my-10 font-bold text-[14px] '>
            Too often do we hear the story of customers being overcharged and under serviced by other roofing companies. Dev Roofing and construction has an extensive record of being straightforward and dependable with our clients. Schedule an appointment with us to find out how we can help!
          </p>
          <div className='flex justify-center'>
            <MotionNavLink 
              to="/contact"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className='cursor-pointer bg-yellow-500 px-2 py-1 transition-colors duration-300 font-play rounded-b-md hover:bg-[#1a237e] text-white font-bold flex items-center justify-center gap-2'>
              contact us <IoArrowForward/>
            </MotionNavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section10
