import { FcGoogle } from "react-icons/fc";
import { FaShop } from "react-icons/fa6";
import { IoIosStar, IoIosStarHalf } from "react-icons/io";
import ReviewTemp from "./ReviewTemp";

const ReviewSectionCard = () => {
  return (
    <div className=' h-auto '>
      <div className='flex gap-4 items-center font-play '>
        <span className='inline-block h-1 w-8 bg-yellow-500'></span>
        <h1 className='font-extrabold text-2xl'>Roofer in Gulshan, Dhaka</h1>
      </div>
      <h1 className='text-center my-5 font-roboto text-6xl font font-extrabold'>Customer Reviews</h1>

      <div className="flex flex-col lg:flex-row gap-2">
        <div className="leftpart lg:w-1/4 w-full  px-3 md:px-0 h-40">
        <div className='toppart flex justify-end '><FcGoogle size={12}/></div>
        <div className="middlepart flex items-center justify-center">
         <div className="leftpart lg:w-1/4 mx-3 text-[#1a237e]"><FaShop size={48}/></div>
         <div className="flex flex-col">
          <div className="textpart font-play w-1/1 font-semibold text-[12px]">Excellent
Dev Roofing and Constru...</div>
<div className="flex items-center text-yellow-600"><h1 className="font-semibold  gap-2">4.7</h1> <IoIosStar /> <IoIosStar /> <IoIosStar /> <IoIosStar /> <IoIosStarHalf />
 </div>
 <span className="text-[12px] font-semibold font-play">Based on 100 reviews</span>

         </div>
        </div>
        <div className="bottompart flex items-center gap-2 lg:justify-end justify-center my-0.5 font-play">
          <div><span className="transition-all duration-300 bg-blue-500 px-1 py-1 text-white cursor-pointer rounded-xl text-[10px] flex gap-0.5 items-center hover:bg-blue-900">See all reviews <FcGoogle size={1}/></span></div>
           <div><span className="transition-all duration-300  bg-blue-500 px-1 py-1 text-white cursor-pointer rounded-xl text-[10px] flex gap-0.5 items-center hover:bg-blue-900">Reviews us on <FcGoogle size={8}/></span></div>
        </div>
        </div>
      <div className="rightpart md:w-1/1 w-full flex flex-col lg:flex-row gap-2 justify-center">
          <ReviewTemp/>
            <ReviewTemp/>
            <ReviewTemp/>
          

      </div>
      </div>
    </div>
  )
}

export default ReviewSectionCard