import { motion } from "motion/react"

const ICsection2 = () => {
  return (
    <div className=" lg:h-dvh h-auto w-screen bg-cover bg-center bg-[url('/images/bg-1.svg')]">
      <div className="container mx-auto flex flex-col lg:flex-row">
        <div className="leftpart lg:w-1/2 w-full">
          <div className="flex items-center gap-6">
            <div className="leftpart h-1 w-10 bg-amber-400"></div>
            <div className="rightpart font-play font-bold text-xl my-5">
             Roof Insurance Claims
            </div>
          </div>
          <div className="text-3xl font-extrabold my-4">
            INSURANCE CLAIMS FOR YOUR ROOF
          </div>
          <div>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus consequatur beatae architecto mollitia dolore laboriosam ut libero amet dicta voluptatum soluta accusamus, similique quasi quo ipsam tempore et numquam facere, modi aspernatur vel corrupti. Esse animi facilis numquam voluptatem dignissimos? Ab ipsam unde neque ad soluta magnam inventore asperiores! Enim nesciunt laudantium aliquam similique fugiat beatae quaerat recusandae quibusdam. Debitis assumenda quis necessitatibus sit sunt, et, labore nihil aut, vel ullam eius culpa quos ab? Velit fuga earum cum ratione quae molestiae numquam amet, nihil laboriosam id maiores. Sunt odio, fuga tenetur voluptatem corporis inventore saepe adipisci natus quibusdam eum!
            </p>
          </div>
          
        </div>
<div className="rightpart lg:w-1/2 w-full flex justify-center lg:justify-end items-center relative gap-4 mt-10 lg:mt-0">
  {/* Main Image */}
  <div className="relative w-screen h-full lg:w-80 lg:h-80 shadow-2xl z-10">
    <img
      src="/images/home-thum-3.jpg"
      alt="Not found"
      className="w-full h-full object-cover rounded-xl"
    />
  </div>

  {/* Decorative Box */}
  <div className="hidden lg:block absolute w-80 h-80 bg-amber-500/20 rounded-xl right-1/6 top-1/3"></div>
</div>

      </div>
    </div>
  )
}

export default ICsection2