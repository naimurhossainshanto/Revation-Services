import React from 'react'
import { FaBuildingColumns } from "react-icons/fa6";
import { MdFamilyRestroom } from "react-icons/md";
import { BsAwardFill } from "react-icons/bs";

const BigCard = () => {
  return (
  <div className="relative w-screen h-full">
  {/* Background Image with grayscale */}
  <div className="absolute inset-0 bg-[url('/images/home-thum-3.jpg')] bg-cover bg-center filter grayscale"></div>

  {/* Optional white overlay */}
  <div className='absolute inset-0 bg-white/90'></div>

  {/* Content */}
  <div className='relative z-10 flex flex-col h-full'>
    <div className="flex items-center gap-10 mx-2 py-3">
      <span className='h-1 w-10 bg-yellow-500'></span>
      <h1 className='font-play font-semibold text-2xl'>Roofing Company in Dhaka, Bangladesh</h1>
    </div>
    <h1 className='font-extrabold font-roboto text-center my-3 text-5xl'>Why Choose Dev-construction Roofing & Construction?</h1>
    <div className='md:w-[70%] w-[90%]  mx-auto '>
      <p className='text-center'>If you’re in need of a reputable, experienced and locally-owned roofing contractor, there’s only one clear choice in Tyler – Dev Roofing & Construction. Our expert roofers will deliver the finest finished product without bloated costs or hidden fees. Our professional quote will be the price you pay, and our inspection process – which is free of charge – will ensure all the work needed is identified before anything is done.</p>
    </div>
    <div className='flex flex-col md:flex-row items-center w-[80%] justify-between mx-auto my-20 font-play'>
           <div className='flex flex-col items-center w-[26%]'>
                  <div className='icon text-yellow-500'> <FaBuildingColumns size={60}/> </div>
                  <div className='text-lg font-semibold py-4'>10+ Years Experience</div>
           </div>


            <div className='flex flex-col items-center w-[26%]'>
                  <div className='icon text-yellow-500'> <MdFamilyRestroom size={60}/> </div>
                  <div className='text-lg font-semibold py-4'>Family Owned & Operated</div>
           </div>




            <div className='flex flex-col items-center w-[26%]'>
                  <div className='icon text-yellow-500'> <BsAwardFill  size={60}/> </div>
                  <div className='text-lg font-semibold text-center py-4'>Multi-Year Excellence Awards</div>
           </div>


    </div>
  </div>
</div>

  )
}

export default BigCard