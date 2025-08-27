import { motion } from "motion/react";

const Asection2 = () => {
  return (
     <div className=" lg:h-dvh h-auto w-screen bg-cover bg-center bg-[url('/images/bg-1.svg')]">
      <div className="container mx-auto flex flex-col lg:flex-row">
        <div className="leftpart lg:w-1/2 w-full">
          <div className="flex items-center gap-6">
            <div className="leftpart h-1 w-10 bg-amber-400"></div>
            <div className="rightpart font-play font-bold text-xl my-5">
              About Dev Roofing & Construction
            </div>
          </div>
          <div className="text-3xl font-extrabold my-4">
            The Roofing Company of Dhaka, Bangladesh
          </div>
          <div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat
              ratione iure hic ab dignissimos, enim deleniti voluptatibus
              deserunt harum repellat molestias aut, quos assumenda cum soluta!
              Consequatur tenetur, quis, iure nemo impedit repellendus rem sunt
              itaque dolor voluptatum, delectus odio magnam quae.
            </p>
          </div>
          <div className="flex justify-between flex-col-reverse lg:flex-row my-4">
            <div className="w-full flex lg:block justify-center lg:justify-start my-1 lg:my-0">
              <span
                
                className="inline-block px-4 py-1 text-black font-play rounded-2xl font-semibold cursor-pointer"
              >
                Read more
              </span>
            </div>
            <div className="w-full justify-center flex">
              <img src="/images/a-p.png" alt="" className="w-60 h-60 lg:w-full lg:h-full object-center object-cover"/>
            </div>
          </div>
        </div>
<div className="rightpart lg:w-1/2 w-full flex justify-center lg:justify-end items-center relative gap-4 mt-10 lg:mt-0">
  {/* Main Image */}
  <div className="relative w-screen h-full lg:w-80 lg:h-80 shadow-2xl z-10">
    <img
      src="/images/contact-thum-1.jpg"
      alt="Not found"
      className="w-full h-full object-cover rounded-xl"
    />
  </div>

  {/* Decorative Box */}
  <div className="hidden lg:block absolute w-80 h-80 bg-amber-500/20 rounded-xl right-1/6 top-1/3"></div>
</div>

      </div>
    </div>
  )
}

export default Asection2