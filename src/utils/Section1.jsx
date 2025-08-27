import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../utils/Button";

const Section1 = () => {
      const images = [
    "/images/home-thum-1.jpg",
    "/images/home-thum-2.jpg"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000); // 7 sec
    return () => clearInterval(interval);
  }, [images.length]);
  return (
     <section className="relative w-[100vw] h-[100dvh] overflow-hidden">
        <AnimatePresence>
       <motion.img
  src={images[current]}
  alt="slideshow"
  className="object-cover object-center w-full h-full"
  animate={{ scale: [1, 1.1] }}  // continuous zoom
  transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
/>
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute left-0 right-0 top-40 bottom-0 flex items-center justify-center text-white z-10  flex-col ">
            <h4 className="font-play text-2xl font-bold ">Estes Roofing & Construction</h4>
            <h1 className="font-roboto font-extrabold md:text-6x text-3xl flex flex-col text-center text-yellow-500 my-4"><span>A Roofing Company</span><span> Serving Gulshan, Dhaka</span></h1>
            <p className="text-yellow-500  font-play font-bold md:text-3xl text-xl text-center">The Best Rated Roofing Contractors in Dhaka, Bangladesh</p>
            <div className="flex flex-col md:flex-row md:gap-6 md:mt-10 mt-4 gap-y-3">
              <Button
              text='Get A Quote'
              px='px-7'
              py='py-1'
              main_bg='bg-yellow-500'
              hover_bg='bg-white '
              hover_text='group-hover:text-black'
              main_text='text-white'

               />

              <Button
              text='Request Estimate'
              px='px-4'
              py='py-1'
              main_bg='bg-yellow-500'
              hover_bg='bg-white '
              hover_text='group-hover:text-black'
              main_text='text-white'
               />
            </div>
            
  </div>
      </section>
  )
}

export default Section1