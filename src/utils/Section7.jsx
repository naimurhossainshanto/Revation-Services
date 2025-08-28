import React from 'react'

const Section7 = () => {
  return (
    <div>
         <div className='h-auto'>
<div className="w-screen md:h-72 h-[56vh] relative my-20">
  {/* background ঘুরানো div */}
  <div className="absolute inset-0 bg-cover bg-center bg-[url('/images/divs-bg.jpg')] -rotate-3  filter grayscale"></div>
  <div className='absolute inset-0 bg-white/60 -rotate-3'></div>

  {/* text আলাদা রাখা যাতে rotate না হয় */}
  <div className="relative flex items-center md:gap-x-20 md:flex-row flex-col h-full mx-10">
    <div className='flex flex-col leftpart lg:w-1/1  w-full'>
    <div className="flex items-center gap-6">
            <div className="leftpart h-1 w-10 bg-amber-400"></div>
            <div className="rightpart font-play font-bold text-xl my-3">
              Roofer in Gulshan, Dhaka
            </div>
          </div>
          <div className='text-4xl font-play '>ROOFING DONE RIGHT, THE VERY FIRST TIME</div>
          </div>
    <div className="rightpart md:w-1/1 w-full">Dev Roofing and Construction has been serving Tyler with superior roofing and maintenance services for decades. Every new roof project is supervised from start to finish and our highly skilled professional roofers work diligently to provide our clients with beautiful, trouble-free roofs. We only use premium, top-quality materials and offer a variety of warranties to give you peace of mind.</div>
  </div>
</div>



</div>
    </div>
  )
}

export default Section7