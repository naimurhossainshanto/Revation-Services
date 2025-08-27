import { HiMiniDeviceTablet } from "react-icons/hi2"; 


const Section2 = () => {
  return (
    <section className='container mx-auto bg-red-400 h-full  flex md:flex-row flex-col justify-center '>
        <div className="leftpart flex flex-col justify-center items-center bg-[#1a237e] text-white px-6 py-7 gap-4 md:w-1/2 w-full text-center">
            <div className="logo-phoneIcon"> <HiMiniDeviceTablet size={50}/> </div>
            <span>For 24/7 Emergency Suppport</span>
            <span>000 111 000 111</span>
        </div>
        <div className='rightpart w-1/1  bg-yellow-500  px-6 py-7 text-black'>
            <h1 className="font-play py-2 font-bold text-3xl">Request Your Roof Quote</h1>
            <form className="grid md:grid-cols-2 grid-cols-1 gap-3">
               <input type="text" placeholder="FIRST NAME"  className="w-1/1 bg-white p-1 rounded-xl"/>
                  <input type="text" placeholder="LAST NAME"  className="w-1/1 bg-white p-1  rounded-xl"/>
                     <input type="email" placeholder="ENTER YOUR EMAIL"  className="w-1/1 bg-white p-1  rounded-xl"/>
                        <input type="tel" placeholder="PHONE NUMBER"  className="w-1/1 bg-white p-1  rounded-xl"/>
                       
            </form>
            <div className="my-3 w-full py-3 flex justify-center ">

             <span className="uppercase bg-[#1a237e] w-full text-center p-1 rounded-2xl text-white transition-colors duration-1000 hover:text-black hover:bg-white">
  Submit
</span>

            </div>

        </div>
      </section>
  )
}

export default Section2