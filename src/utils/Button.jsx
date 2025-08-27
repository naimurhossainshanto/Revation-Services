import React from 'react'

const Button = ({
  text,
  px ,
  py, main_bg,hover_bg,hover_text,main_text
}) => {
  return (
    <span className={`relative inline-block group ${main_text} ext-font-semibold font-quicksand ${px} ${py} rounded-xl ${main_bg} overflow-hidden cursor-pointer md:text-[10px] lg:text-[16px] `}>
      
      {/* Hover overlay bar */}
      <span className={`absolute bottom-0 left-1/2 w-0 h-full ${hover_bg} transition-all duration-500 ease-out transform -translate-x-1/2 group-hover:w-full`}></span>

      {/* Text */}
      <span className={`relative z-10 transition-colors duration-500 ${hover_text} group-hover:font-semibold`}>
        {text}
      </span>
    </span>
  )
}

export default Button
