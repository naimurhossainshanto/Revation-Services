import React from "react";
import { motion } from "framer-motion";

const ImgCard = () => {
  return (
    <div className="relative w-screen h-dvh">
      {/* Background Image */}
      <div className="absolute inset-0 bg-[url('/images/home-thum-3.jpg')] bg-cover bg-center filter grayscale"></div>

      {/* White Overlay */}
      <div className="absolute inset-0 bg-white/90"></div>

      {/* Foreground Image */}
      <div className="relative z-10 flex items-center justify-center w-full h-full">
        <div className="relative group">
          {/* Image */}
          <img 
            src="https://estesroofingtx.com/wp-content/uploads/2023/11/miniature-house-model-with-house-layout-plan.jpg" 
            alt="Foreground" 
            className="w-[90%] h-[80dvh] object-center object-cover rounded-xl shadow-lg"
          />

          {/* Crazy Animation Text */}
          <motion.div
            initial={{ opacity: 0, y: 100, rotate: -10, scale: 0.8 }}
            whileHover={{ 
              opacity: 1, 
              y: 0, 
              rotate: 0, 
              scale: 1, 
              transition: { 
                type: "spring", 
                stiffness: 120, 
                damping: 10, 
                duration: 0.8 
              }
            }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 rounded-xl"
          >
            <h1 className="text-4xl font-bold text-white drop-shadow-lg font-play text-center">
              Under every roof,<br /> a story, just as <br /> behind every <br /> brow, a history.
            </h1>
            <motion.span 
              initial={{ opacity: 0, y: 50 }}
              whileHover={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-lg font-semibold text-white"
            >
              - NAIMUR HOSSAIN SHANTO
            </motion.span>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ImgCard;


