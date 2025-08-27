import { FaHandshake } from "react-icons/fa6";
import { SlBadge } from "react-icons/sl";
import { FaHandHoldingHeart } from "react-icons/fa6";

const Section4 = () => {
  return (
   <div className=" h-auto  w-screen bg-cover bg-center bg-[url('/images/bg-2.svg')]">
  <div className="container mx-auto flex flex-col lg:flex-row md:flex-row py-4 gap-6">
    
    {/* Left Part */}
    <div className="leftpart lg:w-1/1 md:w-1/2 w-full flex flex-col justify-center px-4 ">
      <h1 className="lg:text-6xl md:text-5xl text-3xl font-play font-extrabold pb-5">
        Roofing Done Right, The Very First Time
      </h1>
      <p className="my-3 text-gray-800">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Neque, et magnam tenetur quas amet est rerum animi dolorem voluptates dolores nesciunt adipisci. Ipsa assumenda necessitatibus minus dolore id quasi possimus!
      </p>

      <div className="flex flex-col lg:flex-row gap-4 mt-4">
        <img
          src="/images/home-thum-4.jpg"
          alt=""
          className="w-full md:w-72 h-48 md:h-72 object-top object-cover rounded-2xl"
        />
        <img
          src="/images/home-thum-5.jpg"
          alt=""
          className="w-full md:w-72 h-48 md:h-72 object-center object-cover rounded-2xl"
        />
      </div>
    </div>

    {/* Right Part */}
    <div className="rightpart lg:w-1/2 md:w-1/2  w-full bg-yellow-500 flex flex-col  md:justify-center md:items-center lg:h-auto space-y-10 lg:rounded-2xl rounded-sm  text-gray-900 py-2  ">
      <h1 className='font-play font-bold mx-2 text-3xl '> Why Choose Us ! </h1>
      <div className='flex  gap-6 mx-2         '>
        <div className='h-10 w-[50%] bg-[#1a237e] rounded-full flex justify-center items-center'>
            <span  className='text-white'><SlBadge size={28}/></span>
        </div>
        <div className='flex flex-col '>
            <h1 className='font-bold font-play'>Great History</h1>
            <p className='text-sm'>Serving Tyler for over 10 years, offering a full range of professional roofing, construction, and building experience for all of your residential and commercial roofing needs.</p>
        </div>
      </div>
      {/* end.............. */}
       <div className='flex justify-center gap-6 mx-2          '>
        <div className='h-10 w-[50%] bg-[#1a237e] rounded-full flex justify-center items-center'>
            <span className='text-white'><FaHandHoldingHeart size={28}/></span>
        </div>
        <div className='flex flex-col'>
            <h1 className='font-bold font-play'>Satisfaction Guaranteed</h1>
            <p className='text-sm'>Serving Tyler for over 10 years, offering a full range of professional roofing, construction, and building experience for all of your residential and commercial roofing needs.</p>
        </div>
      </div>
      {/* end.............. */}
       <div className='flex justify-center gap-6 mx-2             '>
        <div className='h-10 w-[50%] bg-[#1a237e] rounded-full flex justify-center items-center'>
            <span  className='text-white'><FaHandshake size={28}/></span>
        </div>
        <div className='flex flex-col'>
            <h1 className='font-bold font-play'>Affordable Price</h1>
            <p className='text-sm'>From our free roof inspections to our full insurance assistance with all claims, Dev Roofing strives to be your affordable roofing contractor.</p>
        </div>
      </div>
      {/* end.............. */}

    </div>

  </div>
</div>

  )
}

export default Section4