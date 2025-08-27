import { IoIosStarHalf } from "react-icons/io";
import { IoIosStar } from "react-icons/io";
import { FcGoogle } from "react-icons/fc";

const ReviewTemp = ({title}) => {
  return (
    <div className="bg-black shadow-md flex justify-center">
    <div className='h-72 lg:w-80 bg-white w-full'>
      <div className='toppart flex items-center gap-x-3'>
         <div className='pictures w-16 h-16 bg-black flex justify-center items-center rounded-full'></div>
         <div className='flex flex-col gap-y-2'>
            <h1>{title}</h1>
            <h1>5 years ago</h1>
            <div className="flex"><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStarHalf /></div>
         </div>
         <div className="">
            <FcGoogle />
         </div>
      </div>
      <div className="overflow-auto mx-2 h-50 scrollbar-hide ">
        <p className="overflow-y-hidden">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto accusantium facilis pariatur dolores molestiae ut veniam maiores. Autem aliquam laboriosam dolorem voluptate itaque quisquam, sed porro facere ipsa alias dolor nam quam nostrum sunt omnis aliquid accusamus, dignissimos quae minus, sequi eum. Cupiditate, aut in aliquam fugiat corrupti harum ab ea sequi deserunt eius! Tempora dolores qui porro sit exercitationem.</p>
      </div>
    </div>
    </div>
  )
}

export default ReviewTemp