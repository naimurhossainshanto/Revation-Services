import React from 'react'
import { NavLink } from 'react-router-dom'

const Asection3 = () => {
  return (
    <div className='container mx-auto h-auto'>
      <div className="flex flex-col lg:flex-row w-full justify-between lg:gap-y-5 gap-y-5 px-2 lg:px-0">
        <div className="img lg:h-[80vh] h-[60vh] lg:w-1/3 w-full leftpart ">
             <img src="/images/contact-thum-1.jpg" alt="not found" className='w-full h-full object-cover object-center'/> 
        </div> 
        <div className='lg:w-1/2 w-full'>
          <div className='flex items-center gap-2'>
            <div className='w-8 h-1 bg-yellow-500'></div>
            <div className='font-play text-xl font-bold'>Roofing & Construction Dhaka, Bangladesh</div>
          </div>
          <div className="font-extrabold font-roboto text-4xl my-2 ">
  <h1>
    Construction Company  <br /> in Dhaka,Bangladesh
  </h1>
</div>

          <div>
            <p className='text-lg'>Dev Roofing and Construction is the reliable roofing contractor of Tyler, Longview and the entire East Dhaka Area. We are the dependable, family owned choice for all of your premier roofing needs whether Residential Roofing or Commercial Roofing. Our award winning roofers strive for excellence in quality and customer service while providing an affordable price tag.

Estes Roofing and Construction provides professional roofing including commercial roofing, residential roofing, roofing repairs and sheet metal fabrication services throughout Tyler and East Texas.

We are more than just another local Tyler roofing contractor.  We have the experience, safety record, equipment and manpower to handle any large scale roofing project.  We are also licensed and fully bonded and hold a A+ Rating with the BBB.</p>
          </div>
          <div className='my-3'><NavLink to='/appointment' className='px-3 py-1.5 bg-yellow-500 transition-all duration-300 rounded-b-sm font-play'>Schedule Appointment</NavLink></div>
        </div>
      </div>
    </div>
  )
}

export default Asection3