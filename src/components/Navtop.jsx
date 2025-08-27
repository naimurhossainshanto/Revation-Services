
import { FaPhoneVolume } from "react-icons/fa"
import { FaLocationDot} from "react-icons/fa6"
import Button from "../utils/Button"


const Navtop = () => {
  return (
    <section className="md:p-4 p-2  font-montserrat text-white bg-blue-900 relative z-50">
  <div className="flex justify-center md:justify-between items-center">
    {/* Logo - সবসময় visible */}
    <div className="logo font-lobster text-lg">
      dev construction
    </div>


    <div className="hidden md:flex items-center gap-2">
      <div className="icon">
        <FaPhoneVolume size={30} />
      </div>
      <div className="flex flex-col-reverse">
        <span>000 111 111 000</span>
        <span>Call For a quote</span>
      </div>
    </div>

  
    <div className="hidden md:flex items-center gap-2">
      <div className="icon">
        <FaLocationDot size={32} />
      </div>
      <div className="flex flex-col-reverse">
        <span>Dhaka</span>
        <span>Gulshan 2</span>
      </div>
    </div>

    
    <div className="hidden md:block">
      <Button text='Request Estimate'
              px='px-4'
              py='py-1'
              main_bg='bg-white'
              hover_bg='bg-yellow-500'
              hover_text='text-blue-950'
              main_text='text-[#1a237e]'
      />
    </div>
  </div>
</section>
  )
}

export default Navtop