import { FaMapLocationDot, FaFacebookF } from "react-icons/fa6";
import { BsPhoneFill, BsTwitterX } from "react-icons/bs";

const Csection2 = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row items-center lg:items-stretch relative mx-2 gap-2">
        
        {/* Left Part */}
        <div className="leftpart h-[50vh] lg:h-[80vh] w-full lg:w-1/2 ">
          <img 
            src="/images/contact-thum-1.jpg" 
            alt="Contact" 
            className="w-full h-full object-cover object-center" 
          />
        </div>

        {/* Right Part */}
        <div className="rightpart h-auto lg:h-[80vh] w-full lg:w-1/2 bg-[#F5F5F5] font-play shadow-2xl p-10 flex flex-col justify-center ">
          <h1 className="text-4xl lg:text-5xl font-extrabold font-roboto">Get In Touch</h1>
          <p className="my-2">
            Dev Roofing is the premier Roofing and construction company in Dhaka, Bangladesh.
            We serve Bullard, Flint, Lindale, Troup, Whitehouse, and other surrounding areas.
          </p>
          <p>
            If you have any questions about our services or service areas, please let us know and we will promptly reply.
          </p>

          {/* Address */}
          <div className="flex my-4 items-center gap-x-6">
            <div className="logo text-[#1a237e]">
              <FaMapLocationDot size={40} />
            </div>
            <div className="flex flex-col text-xl lg:text-2xl">
              <div className="font-extrabold">Main Office</div>
              <div>Gulshan 2, Dhaka</div>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-x-6">
            <div className="logo text-[#1a237e]">
              <BsPhoneFill size={40} />
            </div>
            <div className="flex flex-col text-xl lg:text-2xl">
              <div className="font-extrabold">Call Us</div>
              <div><span>000 111 000 111</span></div>
            </div>
          </div>

          <hr className="mt-3" />
          <div className="text-lg lg:text-xl my-4 font-extrabold">Follow Us On Social Media ...</div>
          
          {/* Socials */}
          <div className="flex gap-x-2">
            <div className="flex justify-center items-center h-12 w-12 rounded-full bg-[#1a237e] text-white">
              <FaFacebookF size={22} />
            </div>
            <div className="flex justify-center items-center h-12 w-12 rounded-full bg-[#1a237e] text-white">
              <BsTwitterX size={22} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Csection2;
