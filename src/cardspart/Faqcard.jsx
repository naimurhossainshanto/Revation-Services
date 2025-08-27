import { FaPlus } from "react-icons/fa6";
import { IoMdArrowDropright } from "react-icons/io";

const Faqcard = () => {
  return (
    <div className="flex bg-[#F5F5F5] text-black w-full items-center gap-5 p-1 my-3  transition-all duration-700 hover:bg-black hover:text-white group font-roboto text-lg">
        {/* Plus Icon */}
        <div className="transition-transform duration-300 group-hover:rotate-45">
            <FaPlus size={28}/>
        </div>

        {/* Question Text */}
        <div className="flex-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita eveniet aliquid minima?
        </div>

        {/* Arrow Icon */}
        <div className="transition-opacity duration-300 group-hover:opacity-0">
            <IoMdArrowDropright size={28} />
        </div>
    </div>
  )
}

export default Faqcard;
